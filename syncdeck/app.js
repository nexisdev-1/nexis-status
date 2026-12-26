var Vd=0,nh=1,Wd=2;var ya=1,Xd=2,Mr=3,ji=0,Kt=1,sn=2,Es=0,Sr=1,va=2,ih=3,sh=4,qd=5;var Ts=100,Yd=101,$d=102,Zd=103,Jd=104,Kd=200,jd=201,Qd=202,ef=203,rh=204,ah=205,tf=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,Lo=0,No=1,Do=2,ir=3,Uo=4,Fo=5,Oo=6,Bo=7,oh=0,uf=1,df=2,di=0,lh=1,ch=2,hh=3,Ma=4,uh=5,dh=6,fh=7;var ph=300,Li=301,Qi=302,Sa=303,ba=304,wn=1e3,Hn=1001,sr=1002,St=1003,br=1004;var wa=1005;var Nt=1006,rl=1007;var An=1008;var _n=1009,mh=1010,gh=1011,wr=1012,al=1013,ni=1014,Rn=1015,Cn=1016,ol=1017,ll=1018,As=1020,xh=35902,_h=35899,yh=1021,vh=1022,In=1023,li=1026,fi=1027,Er=1028,cl=1029,es=1030,hl=1031;var ul=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,xl=37492,_l=37496,yl=37488,vl=37489,Ca=37490,Ml=37491,Sl=37808,bl=37809,wl=37810,El=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Nl=37819,Dl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,Ia=36285,Hl=36286;var Ms=2300,rr=2301,Co=2302,qc=2303,Yc=2400,$c=2401,Zc=2402;var ff=3200;var Gl=0,pf=1,ii="",$t="srgb",Jr="srgb-linear",Kr="linear",dt="srgb";var Io=7680;var mf=519,gf=512,xf=513,_f=514,Mh=515,yf=516,vf=517,Sh=518,bh=519,Mf=35044;var wh="300 es",Gn=2e3,ar=2001;function wm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Em.Float16Array=Float16Array);function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=or("canvas");return i.style.display="block",i}var rd={},lr=null;function Eh(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function bf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=bf(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=bf(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in rd||(rd[e]=!0,De(...i))}function wf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ef={[Lo]:Lo,[Do]:Oo,[Uo]:Uo,[ir]:Fo,[No]:No,[Oo]:Do,[Bo]:Bo,[Fo]:ir},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,tr=Math.PI/180,cr=180/Math.PI;function Tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Th(i,e){return(i%e+e)%e}function Am(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rm(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function Cm(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Im(i,e=1){return e-Math.abs(Th(i,e*2)-e)}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dm(i,e){return i+Math.random()*(e-i)}function Um(i){return i*(.5-Math.random())}function Fm(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(i){return i*tr}function Bm(i){return i*cr}function zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function km(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Pa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Af(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rn={DEG2RAD:tr,RAD2DEG:cr,generateUUID:Tr,clamp:Qe,euclideanModulo:Th,mapLinear:Am,inverseLerp:Rm,lerp:Zr,damp:Cm,pingpong:Im,smoothstep:Pm,smootherstep:Lm,randInt:Nm,randFloat:Dm,randFloatSpread:Um,seededRandom:Fm,degToRad:Om,radToDeg:Bm,isPowerOfTwo:zm,ceilPowerOfTwo:km,floorPowerOfTwo:Pa,setQuaternionFromProperEuler:Hm,normalize:Af,denormalize:Tf},ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new L,od=new xn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],p=s[3],g=s[6],S=s[1],T=s[4],b=s[7],E=s[2],w=s[5],x=s[8];return r[0]=a*_+o*S+l*E,r[3]=a*p+o*T+l*w,r[6]=a*g+o*b+l*x,r[1]=c*_+h*S+u*E,r[4]=c*p+h*T+u*w,r[7]=c*g+h*b+u*x,r[2]=d*_+f*S+m*E,r[5]=d*p+f*T+m*w,r[8]=d*g+f*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new Ve,ld=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var rt=Gm();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,hr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=or("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,Ai=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Wm=0,Ec=new L,Zt=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Nt,a=An,o=In,l=_n,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Tr(),this.name="",this.source=new Ai(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=ph;Zt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(f+1)/2,E=(g+1)/2,w=(h+d)/4,x=(u+_)/4,y=(m+p)/4;return T>b&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ai(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,_,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,qm)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Hi.crossVectors(n,Sn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Hi.crossVectors(n,Sn)),Hi.normalize(),Za.crossVectors(Sn,Hi),s[0]=Hi.x,s[4]=Za.x,s[8]=Sn.x,s[1]=Hi.y,s[5]=Za.y,s[9]=Sn.y,s[2]=Hi.z,s[6]=Za.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],S=n[3],T=n[7],b=n[11],E=n[15],w=s[0],x=s[4],y=s[8],C=s[12],R=s[1],U=s[5],O=s[9],N=s[13],B=s[2],G=s[6],$=s[10],z=s[14],Q=s[3],q=s[7],ee=s[11],fe=s[15];return r[0]=a*w+o*R+l*B+c*Q,r[4]=a*x+o*U+l*G+c*q,r[8]=a*y+o*O+l*$+c*ee,r[12]=a*C+o*N+l*z+c*fe,r[1]=h*w+u*R+d*B+f*Q,r[5]=h*x+u*U+d*G+f*q,r[9]=h*y+u*O+d*$+f*ee,r[13]=h*C+u*N+d*z+f*fe,r[2]=m*w+_*R+p*B+g*Q,r[6]=m*x+_*U+p*G+g*q,r[10]=m*y+_*O+p*$+g*ee,r[14]=m*C+_*N+p*z+g*fe,r[3]=S*w+T*R+b*B+E*Q,r[7]=S*x+T*U+b*G+E*q,r[11]=S*y+T*O+b*$+E*ee,r[15]=S*C+T*N+b*z+E*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],p=e[11],g=e[15],S=l*f-c*d,T=o*f-c*u,b=o*d-l*u,E=a*f-c*h,w=a*d-l*h,x=a*u-o*h;return t*(_*S-p*T+g*b)-n*(m*S-p*E+g*w)+s*(m*T-_*E+g*x)-r*(m*b-_*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],p=e[14],g=e[15],S=t*o-n*a,T=t*l-s*a,b=t*c-r*a,E=n*l-s*o,w=n*c-r*o,x=s*c-r*l,y=h*_-u*m,C=h*p-d*m,R=h*g-f*m,U=u*p-d*_,O=u*g-f*_,N=d*g-f*p,B=S*N-T*O+b*U+E*R-w*C+x*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=(o*N-l*O+c*U)*G,e[1]=(s*O-n*N-r*U)*G,e[2]=(_*x-p*w+g*E)*G,e[3]=(d*w-u*x-f*E)*G,e[4]=(l*R-a*N-c*C)*G,e[5]=(t*N-s*R+r*C)*G,e[6]=(p*b-m*x-g*T)*G,e[7]=(h*x-d*b+f*T)*G,e[8]=(a*O-o*R+c*y)*G,e[9]=(n*R-t*O-r*y)*G,e[10]=(m*w-_*b+g*S)*G,e[11]=(u*b-h*w-f*S)*G,e[12]=(o*C-a*U-l*y)*G,e[13]=(t*U-n*C+s*y)*G,e[14]=(_*T-m*E-p*S)*G,e[15]=(h*E-u*T+d*S)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,p=a*u,g=o*u,S=l*c,T=l*h,b=l*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(f+b)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(d+g))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(m+T)*x,s[9]=(p-S)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Gn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ar)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Gn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===ar)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new L,Jn=new at,Xm=new L(0,0,0),qm=new L(1,1,1),Hi=new L,Za=new L,Sn=new L,hd=new at,ud=new xn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,dd=new L,Gs=new xn,Mi=new at,Ja=new L,Gr=new L,$m=new L,Zm=new xn,fd=new L(1,0,0),pd=new L(0,1,0),md=new L(0,0,1),gd={type:"added"},Jm={type:"removed"},Vs={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ac=!0,Rc=!0,It=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Ri,n=new xn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ve}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(fd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Gr,Ja,this.up):Mi.lookAt(Ja,Gr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,$m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=e}};It.DEFAULT_UP=new L(0,1,0);var zt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Th(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Cc(a,r,e+1/3),this.g=Cc(a,r,e),this.b=Cc(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return rt.workingToColorSpace(tn.copy(this),e),Math.round(Qe(tn.r*255,0,255))*65536+Math.round(Qe(tn.g*255,0,255))*256+Math.round(Qe(tn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=$t){rt.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(gs),Kn.s===0&&(Kn.h=gs.h),gs.s===0&&(gs.h=Kn.h);let n=Zr(Kn.h,gs.h,t),s=Zr(Kn.s,gs.s,t),r=Zr(Kn.l,gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ce;Ce.NAMES=Rf;var Qr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new L,Si=new L,Ic=new L,bi=new L,Ws=new L,Xs=new L,xd=new L,Pc=new L,Lc=new L,Nc=new L,Dc=new ft,Uc=new ft,Fc=new ft,fr=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),Si.subVectors(n,t),Ic.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Si),l=jn.dot(Ic),c=Si.dot(Si),h=Si.dot(Ic),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Dc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Dc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),Si.subVectors(e,t),jn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),jn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),Pc.subVectors(e,n);let l=Ws.dot(Pc),c=Xs.dot(Pc);if(l<=0&&c<=0)return t.copy(n);Lc.subVectors(e,s);let h=Ws.dot(Lc),u=Xs.dot(Lc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ws,a);Nc.subVectors(e,r);let f=Ws.dot(Nc),m=Xs.dot(Nc);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Xs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return xd.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(xd,o);let g=1/(p+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),ja.subVectors(this.max,Vr),qs.subVectors(e.a,Vr),Ys.subVectors(e.b,Vr),$s.subVectors(e.c,Vr),!Oc(jm,qs,Ys,$s,ja)))return!1;Gi.subVectors(Ys,qs),Vi.subVectors($s,Ys),xs.subVectors(qs,$s);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-xs.z,xs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,xs.z,0,-xs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-xs.y,xs.x,0];return Oc(t,qs,Ys,$s,ja)?(Qa.crossVectors(Gi,Vi),t=[Qa.x,Qa.y,Qa.z],Oc(t,qs,Ys,$s,ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Ka=new En,qs=new L,Ys=new L,$s=new L,Gi=new L,Vi=new L,xs=new L,Vr=new L,ja=new L,Qa=new L,_s=new L,jm=[1,0,0,0,1,0,0,0,1];function Oc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ft=new L,eo=new ke,Qm=0,Ze=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Ah(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.array)}};var ea=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},eg=new En,Wr=new L,Bc=new L,hi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):eg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(Bc)),this.expandByPoint(Wr.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tg=0,kn=new at,zc=new It,Zs=new L,bn=new En,Xr=new En,ai=new L,to=new L,no=new L,gt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wm(e)?ta:ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,bn.min),no.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(to.addVectors(bn.min,Xr.min),no.addVectors(bn.max,Xr.max),bn.expandByPoint(to),bn.expandByPoint(no)):(bn.expandByPoint(Xr.min),bn.expandByPoint(Xr.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ai.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ai));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),ai.add(Zs)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let h=new L,u=new L,d=new L,f=new ke,m=new ke,_=new ke,p=new L,g=new L;function S(C,R,U){c[C]=c[R]=c[U]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(O),o[C].add(p),o[R].add(p),o[U].add(p),l[C].add(g),l[R].add(g),l[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,R=T.length;C<R;++C){let U=T[C],O=U.start,N=U.count;for(let B=O,G=Math.min(e.count,O+N);B<G;B+=3)S(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new L,E=new L,w=new L,x=new L;function y(C){w.fromBufferAttribute(s,C),x.copy(w);let R=o[C];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,R);let O=E.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,O)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=new L,ng=new L,ig=new Ve,hn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kc.subVectors(n,t).cross(ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ig.getNormalMatrix(e),s=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sg=0,ui=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=Sr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ah,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new L,Hc=new L,io=new L,so=new L,Ss=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),so.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(io),o=so.dot(this.direction),l=-so.dot(io),c=so.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector(io,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=n.x-a.x,S=n.y-a.y,T=n.z-a.z,b=Math.abs(l),E=Math.abs(c),w=Math.abs(h),x,y,C,R,U,O,N,B,G,$,z,Q;if(b>=E&&b>=w?(C=l,O=u,G=m,Q=g,l>=0?(x=c,y=h,R=d,U=f,N=_,B=p,$=S,z=T):(x=h,y=c,R=f,U=d,N=p,B=_,$=T,z=S)):E>=w?(C=c,O=d,G=_,Q=S,c>=0?(x=h,y=l,R=f,U=u,N=p,B=m,$=T,z=g):(x=l,y=h,R=u,U=f,N=m,B=p,$=g,z=T)):(C=h,O=f,G=p,Q=T,h>=0?(x=l,y=c,R=u,U=d,N=m,B=_,$=g,z=S):(x=c,y=l,R=d,U=u,N=_,B=m,$=S,z=g)),C===0)return null;let q=x/C,ee=y/C,fe=1/C,Me=R-q*O,Ke=U-ee*O,J=N-q*G,pe=B-ee*G,Se=$-q*Q,Ne=z-ee*Q,ye=Se*pe-Ne*J,qe=Me*Ne-Ke*Se,Dt=J*Ke-pe*Me;if(s){if(ye<0||qe<0||Dt<0)return null}else if((ye<0||qe<0||Dt<0)&&(ye>0||qe>0||Dt>0))return null;let Oe=ye+qe+Dt;if(Oe===0)return null;let pt=fe*(ye*O+qe*G+Dt*Q);return(Oe>0?pt<0:pt>0)?null:this.at(pt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pr=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new at,ys=new Ss,ro=new hi,yd=new L,ao=new L,oo=new L,lo=new L,vd=new L,Md=new L,Sd=new L,co=new ke,ho=new ke,uo=new ke,Gc=new ft,fo=new ft,bd=new L,po=new L,_t=class extends It{constructor(e=new gt,t=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){fo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Gc.fromBufferAttribute(a[c],t),o?fo.addScaledVector(Gc,u):fo.addScaledVector(Gc.sub(n),u))}n.add(fo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(ro.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ro,yd)===null||ys.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(_d.copy(r).invert(),ys.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,E=T;b<E;b+=3){let w=o.getX(b),x=o.getX(b+1),y=o.getX(b+2);s=mo(this,g,e,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let S=o.getX(p),T=o.getX(p+1),b=o.getX(p+2);s=mo(this,a,e,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,E=T;b<E;b+=3){let w=b,x=b+1,y=b+2;s=mo(this,g,e,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let S=p,T=p+1,b=p+2;s=mo(this,a,e,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function rg(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ao),i.getVertexAttribute("position",l,oo),i.getVertexAttribute("position",c,lo);let h=rg(i,e,t,n,ao,oo,lo,bd);if(h){let u=new L;fr.getBarycoord(bd,ao,oo,lo,u),s&&(i.getVertexAttribute("uv",o,co),i.getVertexAttribute("uv",l,ho),i.getVertexAttribute("uv",c,uo),h.uv=new ke().addScaledVector(co,u.x).addScaledVector(ho,u.y).addScaledVector(uo,u.z)),r&&(i.getVertexAttribute("uv1",o,co),i.getVertexAttribute("uv1",l,ho),i.getVertexAttribute("uv1",c,uo),h.uv1=new ke().addScaledVector(co,u.x).addScaledVector(ho,u.y).addScaledVector(uo,u.z)),a&&(i.getVertexAttribute("normal",o,vd),i.getVertexAttribute("normal",l,Md),i.getVertexAttribute("normal",c,Sd),h.normal=new L().addScaledVector(vd,u.x).addScaledVector(Md,u.y).addScaledVector(Sd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};fr.getNormal(ao,oo,lo,d.normal),h.face=d,h.barycoord=u}return h}var bs=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=St,h=St,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends Ze{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new at,wd=new at,go=[],Ed=new En,ag=new at,qr=new _t,Yr=new hi,Ii=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Ed.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Yr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),wd.multiplyMatrices(n,Js),qr.matrixWorld=wd,qr.raycast(e,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=r,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,Er,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new hi,og=new ke(.5,.5),xo=new L,Xi=class{constructor(e=new hn,t=new hn,n=new hn,s=new hn,r=new hn,a=new hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],S=r[12],T=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-m,E-S).normalize(),s[1].setComponents(c+a,f+h,g+m,E+S).normalize(),s[2].setComponents(c+o,f+u,g+_,E+T).normalize(),s[3].setComponents(c-o,f-u,g-_,E-T).normalize(),n)s[4].setComponents(l,d,p,b).normalize(),s[5].setComponents(c-l,f-d,g-p,E-b).normalize();else if(s[4].setComponents(c-l,f-d,g-p,E-b).normalize(),t===Gn)s[5].setComponents(c+l,f+d,g+p,E+b).normalize();else if(t===ar)s[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=og.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new at,Ho=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ei=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Go=new L,Vo=new L,Ad=new at,$r=new Ss,_o=new hi,Vc=new L,Rd=new L,mr=class extends It{constructor(e=new gt,t=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Go.fromBufferAttribute(t,s-1),Vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Go.distanceTo(Vo);e.setAttribute("lineDistance",new mt(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Ad.copy(s).invert(),$r.copy(e.ray).applyMatrix4(Ad);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=c){let g=h.getX(_),S=h.getX(_+1),T=yo(this,e,$r,l,g,S,_);T&&t.push(T)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(f),g=yo(this,e,$r,l,_,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=c){let g=yo(this,e,$r,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=yo(this,e,$r,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Go.fromBufferAttribute(o,s),Vo.fromBufferAttribute(o,r),t.distanceSqToSegment(Go,Vo,Vc,Rd)>n)return;Vc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vc);if(!(c<e.near||c>e.far))return{distance:c,point:Rd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Cd=new L,Id=new L,qi=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cd.fromBufferAttribute(t,s),Id.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cd.distanceTo(Id);e.setAttribute("lineDistance",new mt(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gr=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new at,Jc=new Ss,vo=new hi,Mo=new L,Yi=class extends It{constructor(e=new gt,t=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Pd.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Pd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let p=c.getX(m);Mo.fromBufferAttribute(u,p),Ld(Mo,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Mo.fromBufferAttribute(u,m),Ld(Mo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ld(i,e,t,n,s,r,a){let o=Jc.distanceSqToPoint(i);if(o<t){let l=new L;Jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $i=class extends Zt{constructor(e=[],t,n,s,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var ia=class extends Zt{constructor(e=[],t=Li,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Zt{constructor(e,t,n=ni,s,r,a,o=St,l=St,c,h=li,u=1){if(h!==li&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ai(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends Pi{constructor(e,t=ni,n=Li,s,r,a=St,o=St,l,c=li){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dn=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function m(_,p,g,S,T,b,E,w,x,y,C){let R=b/x,U=E/y,O=b/2,N=E/2,B=w/2,G=x+1,$=y+1,z=0,Q=0,q=new L;for(let ee=0;ee<$;ee++){let fe=ee*U-N;for(let Me=0;Me<G;Me++){let Ke=Me*R-O;q[_]=Ke*S,q[p]=fe*T,q[g]=B,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[g]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(Me/x),u.push(1-ee/y),z+=1}}for(let ee=0;ee<y;ee++)for(let fe=0;fe<x;fe++){let Me=d+fe+G*ee,Ke=d+fe+G*(ee+1),J=d+(fe+1)+G*(ee+1),pe=d+(fe+1)+G*ee;l.push(Me,Ke,pe),l.push(Ke,J,pe),Q+=6}o.addGroup(f,Q,C),f+=Q,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xr=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],p=n/2,g=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function S(){let b=new L,E=new L,w=0,x=(t-e)/n;for(let y=0;y<=r;y++){let C=[],R=y/r,U=R*(t-e)+e;for(let O=0;O<=s;O++){let N=O/s,B=N*l+o,G=Math.sin(B),$=Math.cos(B);E.x=U*G,E.y=-R*n+p,E.z=U*$,u.push(E.x,E.y,E.z),b.set(G,x,$).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-R),C.push(m++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let R=_[C][y],U=_[C+1][y],O=_[C+1][y+1],N=_[C][y+1];(e>0||C!==0)&&(h.push(R,U,N),w+=3),(t>0||C!==r-1)&&(h.push(U,O,N),w+=3)}c.addGroup(g,w,0),g+=w}function T(b){let E=m,w=new ke,x=new L,y=0,C=b===!0?e:t,R=b===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let U=m;for(let O=0;O<=s;O++){let B=O/s*l+o,G=Math.cos(B),$=Math.sin(B);x.x=C*$,x.y=p*R,x.z=C*G,u.push(x.x,x.y,x.z),d.push(0,R,0),w.x=G*.5+.5,w.y=$*.5*R+.5,f.push(w.x,w.y),m++}for(let O=0;O<s;O++){let N=E+O,B=U+O;b===!0?h.push(B,B+1,N):h.push(B+1,B,N),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oa=class i extends xr{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wo=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let T=new L,b=new L,E=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],T),f(t[w+1],b),f(t[w+2],E),l(T,b,E,S)}function l(S,T,b,E){let w=E+1,x=[];for(let y=0;y<=w;y++){x[y]=[];let C=S.clone().lerp(b,y/w),R=T.clone().lerp(b,y/w),U=w-y;for(let O=0;O<=U;O++)O===0&&y===w?x[y][O]=C:x[y][O]=C.clone().lerp(R,O/U)}for(let y=0;y<w;y++)for(let C=0;C<2*(w-y)-1;C++){let R=Math.floor(C/2);C%2===0?(d(x[y][R+1]),d(x[y+1][R]),d(x[y][R])):(d(x[y][R+1]),d(x[y+1][R+1]),d(x[y+1][R]))}}function c(S){let T=new L;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(S),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let S=new L;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let b=p(S)/2/Math.PI+.5,E=g(S)/Math.PI+.5;a.push(b,1-E)}m(),u()}function u(){for(let S=0;S<a.length;S+=6){let T=a[S+0],b=a[S+2],E=a[S+4],w=Math.max(T,b,E),x=Math.min(T,b,E);w>.9&&x<.1&&(T<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),E<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,T){let b=S*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function m(){let S=new L,T=new L,b=new L,E=new L,w=new ke,x=new ke,y=new ke;for(let C=0,R=0;C<r.length;C+=9,R+=6){S.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),E.copy(S).add(T).add(b).divideScalar(3);let U=p(E);_(w,R+0,S,U),_(x,R+2,T,U),_(y,R+4,b,U)}}function _(S,T,b,E){E<0&&S.x===1&&(a[T]=S.x-1),b.x===0&&b.z===0&&(a[T]=E/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var So=new L,bo=new L,Wc=new L,wo=new fr,la=class extends gt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(tr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:p,c:g}=wo;if(_.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),wo.getNormal(Wc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let T=(S+1)%3,b=u[S],E=u[T],w=wo[h[S]],x=wo[h[T]],y=`${b}_${E}`,C=`${E}_${b}`,R=d.get(C);R?(Wc.dot(R.normal)<=r&&(f.push(w.x,w.y,w.z),f.push(x.x,x.y,x.z)),d.set(C,null)):d.has(y)||d.set(y,{index0:c[S],index1:c[T],normal:Wc.clone()})}}for(let m of d.values())if(m){let{index0:_,index1:p}=m;So.fromBufferAttribute(o,_),bo.fromBufferAttribute(o,p),f.push(So.x,So.y,So.z),f.push(bo.x,bo.y,bo.z)}this.setAttribute("position",new mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var ca=class i extends Wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ti=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let S=g*d-a;for(let T=0;T<c;T++){let b=T*u-r;m.push(b,-S,0),_.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let T=S+c*g,b=S+c*(g+1),E=S+1+c*(g+1),w=S+1+c*g;f.push(T,b,w),f.push(b,E,w)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nd(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Vl={clone:Rs,merge:an},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xo=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qo=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=e,o=2*t-n;break;case Zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=e,l=2*n-t;break;case Zc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,S=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,T=(-1-f)*p+(1.5+f)*_+.5*m,b=f*p-f*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+S*a[c+E]+T*a[l+E]+b*a[u+E];return r}},Zo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Jo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ko=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=f*d+m*2,S=u[g],T=u[g+1],b=e*d+m*2,E=h[b],w=h[b+1],x=dg(n,t,S,E,s);r[m]=Cf(x,_,T,w,p)}return r}};function Cf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ug(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Cf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ug(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Eo(e.settings)&&(n.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Eo(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Eo(this.settings)&&(Ud(this.settings.inTangents,e),Ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=rr;var Ji=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ms;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="number";var el=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ms;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="vector";var Po={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new nl,_r=class{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,il=class extends _r{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Po.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=js.get(a);u===void 0&&(u=[],js.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=or("img");function l(){h(),t&&t(this);let u=js.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Po.remove(`image:${e}`);let d=js.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Po.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ua=class extends _r{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new il(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},da=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new at,Od=new L,Bd=new L,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},To=new L,Ao=new xn,oi=new L,pa=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(To,Ao,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(To,Ao,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new L,zd=new ke,kd=new ke,nn=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,zd,kd),t.subVectors(kd,zd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kc=class extends fa{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},ma=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ws=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends fa{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qs=-90,er=1,vr=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new nn(Qs,er,e,t);r.layers=this.layers,this.add(r);let a=new nn(Qs,er,e,t);a.layers=this.layers,this.add(a);let o=new nn(Qs,er,e,t);o.layers=this.layers,this.add(o);let l=new nn(Qs,er,e,t);l.layers=this.layers,this.add(l);let c=new nn(Qs,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sl=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",fg=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",pg="[^"+Ch.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",Ih),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),yg=new RegExp("^"+mg+gg+xg+_g+"$"),vg=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],Qc=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(e){let t=yg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(t.objectIndex)||Ro.includes(s)||Ro.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Qc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var Hd=new at,xa=class{constructor(e,t,n=0,s=1/0){this.ray=new Ss(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(e,t=!0,n=[]){return eh(e,this,n,t),n.sort(Gd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)eh(e[s],this,n,t);return n.sort(Gd),n}};function Gd(i,e){return i.distance-e.distance}function eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)eh(r[a],e,t,!0)}}var th=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var _a=class extends qi{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new gt;r.setIndex(new Ze(n,1)),r.setAttribute("position",new mt(s,3)),super(r,new ei({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ph(i,e,t,n){let s=Mg(n);switch(t){case yh:return i*e;case Er:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case es:return i*e*2/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case vh:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case xl:case yl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Ca:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mg(i){switch(i){case _n:case mh:return{byteLength:1,components:1};case wr:case gh:case Cn:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case ni:case al:case Rn:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sg(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let _=d[f],p=d[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ANISOTROPY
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,v0=`uniform sampler2D dfgLUT;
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
}`,M0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,zx=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:bg,alphahash_pars_fragment:wg,alphamap_fragment:Eg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Ig,batching_pars_vertex:Pg,batching_vertex:Lg,begin_vertex:Ng,beginnormal_vertex:Dg,bsdfs:Ug,iridescence_fragment:Fg,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Hg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:$g,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:a0,fog_fragment:o0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:y0,lights_physical_pars_fragment:v0,lights_fragment_begin:M0,lights_fragment_maps:S0,lights_fragment_end:b0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:I0,map_particle_fragment:P0,map_particle_pars_fragment:L0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:D0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:k0,normal_fragment_maps:H0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:Z0,opaque_fragment:J0,packing:K0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ax,shadowmask_pars_fragment:ox,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:xx,uv_pars_fragment:_x,uv_pars_vertex:yx,uv_vertex:vx,worldpos_vertex:Mx,background_vert:Sx,background_frag:bx,backgroundCube_vert:wx,backgroundCube_frag:Ex,cube_vert:Tx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distance_vert:Ix,distance_frag:Px,equirect_vert:Lx,equirect_frag:Nx,linedashed_vert:Dx,linedashed_frag:Ux,meshbasic_vert:Fx,meshbasic_frag:Ox,meshlambert_vert:Bx,meshlambert_frag:zx,meshmatcap_vert:kx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:Yx,meshtoon_vert:$x,meshtoon_frag:Zx,points_vert:Jx,points_frag:Kx,shadow_vert:jx,shadow_frag:Qx,sprite_vert:e_,sprite_frag:t_},Da=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Es});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===An&&(t.minFilter=Nt),new vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ql=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vr(1,10,null),this._boxMesh=new _t(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(i,e,t){return new Da(i,{minFilter:An,generateMipmaps:e,type:Cn,colorSpace:Jr,depthBuffer:t})}function Cr(i,e,t){return new fn({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Kt,blending:Es,depthTest:!1,depthWrite:!1})}function Pf(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lf(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n_=256,Nf=256,i_=512,Dh=class{constructor(e){this._cubeMapGenerator=new ql(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pa(6/r),16),n_),o=Math.min(2*a,Nf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yl(a,!1,!1),n.texture.minFilter=Nt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Li||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Pa(s),Nf),i_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s_(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},mi={basic:{uniforms:an([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:an([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:an([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:an([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:an([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:an([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:an([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:an([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:an([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:an([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:an([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:an([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:an([xe.lights,xe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};mi.physical={uniforms:an([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Wl={r:0,b:0,g:0},r_=new at,Qf=new Ve;Qf.set(-1,0,0,0,1,0,0,0,1);function a_(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function _(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Li||x===Qi||x===Sa||x===ba)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(E):w=e.get(w)}return w}function p(E){let w=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==y){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Dh(i)),x.renderTarget=m.fromTexture(w,y,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(E){let w=!1,x=_(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new _t(new dn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Rs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qf),c.material.toneMapped=rt.getTransfer(x.colorSpace)!==dt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _t(new ti(2,2),new fn({name:"BackgroundMaterial",uniforms:Rs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,w){E.getRGB(Wl,Rh(i)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:g,addToRenderList:S,dispose:b}}function o_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,O,N,B,G){let $=!1,z=u(U,B,N,O);r!==z&&(r=z,c(r.object)),$=f(U,B,N,G),$&&m(U,B,N,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(U,O,N,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,O,N,B){let G=B.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let z=U.isInstancedMesh===!0?U.id:0,Q=$[z];Q===void 0&&(Q={},$[z]=Q);let q=Q[N.id];q===void 0&&(q={},Q[N.id]=q);let ee=q[G];return ee===void 0&&(ee=d(l()),q[G]=ee),ee}function d(U){let O=[],N=[],B=[];for(let G=0;G<t;G++)O[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:B,object:U,attributes:{},index:null}}function f(U,O,N,B){let G=r.attributes,$=O.attributes,z=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let fe=G[q],Me=$[q];if(Me===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Me=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Me=U.instanceColor)),fe===void 0||fe.attribute!==Me||Me&&fe.data!==Me.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function m(U,O,N,B){let G={},$=O.attributes,z=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let fe=$[q];fe===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor));let Me={};Me.attribute=fe,fe&&fe.data&&(Me.data=fe.data),G[q]=Me,z++}r.attributes=G,r.attributesNum=z,r.index=B}function _(){let U=r.newAttributes;for(let O=0,N=U.length;O<N;O++)U[O]=0}function p(U){g(U,0)}function g(U,O){let N=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;N[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),G[U]!==O&&(i.vertexAttribDivisor(U,O),G[U]=O)}function S(){let U=r.newAttributes,O=r.enabledAttributes;for(let N=0,B=O.length;N<B;N++)O[N]!==U[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function T(U,O,N,B,G,$,z){z===!0?i.vertexAttribIPointer(U,O,N,G,$):i.vertexAttribPointer(U,O,N,B,G,$)}function b(U,O,N,B){_();let G=B.attributes,$=N.getAttributes(),z=O.defaultAttributeValues;for(let Q in $){let q=$[Q];if(q.location>=0){let ee=G[Q];if(ee===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let fe=ee.normalized,Me=ee.itemSize,Ke=e.get(ee);if(Ke===void 0)continue;let J=Ke.buffer,pe=Ke.type,Se=Ke.bytesPerElement,Ne=pe===i.INT||pe===i.UNSIGNED_INT||ee.gpuType===al;if(ee.isInterleavedBufferAttribute){let ye=ee.data,qe=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Dt=ee.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Oe=0;Oe<q.locationSize;Oe++)g(q.location+Oe,ye.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)p(q.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Oe=0;Oe<q.locationSize;Oe++)T(q.location+Oe,Me/q.locationSize,pe,fe,qe*Se,(Dt+Me/q.locationSize*Oe)*Se,Ne)}else{if(ee.isInstancedBufferAttribute){for(let ye=0;ye<q.locationSize;ye++)g(q.location+ye,ee.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<q.locationSize;ye++)p(q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ye=0;ye<q.locationSize;ye++)T(q.location+ye,Me/q.locationSize,pe,fe,Me*Se,Me/q.locationSize*ye*Se,Ne)}}else if(z!==void 0){let fe=z[Q];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(q.location,fe);break;case 3:i.vertexAttrib3fv(q.location,fe);break;case 4:i.vertexAttrib4fv(q.location,fe);break;default:i.vertexAttrib1fv(q.location,fe)}}}}S()}function E(){C();for(let U in n){let O=n[U];for(let N in O){let B=O[N];for(let G in B){let $=B[G];for(let z in $)h($[z].object),delete $[z];delete B[G]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let N in O){let B=O[N];for(let G in B){let $=B[G];for(let z in $)h($[z].object),delete $[z];delete B[G]}}delete n[U.id]}function x(U){for(let O in n){let N=n[O];for(let B in N){let G=N[B];if(G[U.id]===void 0)continue;let $=G[U.id];for(let z in $)h($[z].object),delete $[z];delete G[U.id]}}}function y(U){for(let O in n){let N=n[O],B=U.isInstancedMesh===!0?U.id:0,G=N[B];if(G!==void 0){for(let $ in G){let z=G[$];for(let Q in z)h(z[Q].object),delete z[Q];delete G[$]}delete N[B],Object.keys(N).length===0&&delete n[O]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function l_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==In&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_n&&x!==Rn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,maxSamples:E,samples:w}}function h_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,T=S*4,b=g.clippingState||null;l.value=b,b=h(m,d,T,f);for(let E=0;E!==T;++E)b[E]=t[E];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,b=f;T!==_;++T,b+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Df=256,u_=3,d_=20,ep=256,tp=16,f_=3,p_=new L,m_=new Ce,Rr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=p_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(m_));let p=new vr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Df,Pa(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===Qi?this._setSize(e.image.length===0?Df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yl(e,!1,!1),n=Math.log2(e)-u_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=x_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=__());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function g_(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`)}function x_(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function __(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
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
	`)}function y_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sa||f===ba)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Da(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Sa||f===ba,_=f===Li||f===Qi;if(m||_){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Rr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return m&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new Rr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Sa?d.mapping=Li:f===ba&&(d.mapping=Qi),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function v_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let S=_!==null?_.count:p.count-1,T=p.count>=65535?ta:ea,b=new T(Math.ceil(S/3)*6,1),E=b.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,C=0;y<S;y+=3){let R=x[y+0],U=x[y+1],O=x[y+2];E[C++]=R,E[C++]=U,E[C++]=U,E[C++]=O,E[C++]=O,E[C++]=R}}else{g=p.version;for(let x=0,y=0;x<S;x+=3){let C=x+0,R=x+1,U=x+2;E[y++]=C,E[y++]=R,E[y++]=R,E[y++]=U,E[y++]=U,E[y++]=C}}b.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,b)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function S_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function b_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let b=o.attributes.position.count*T,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*E*4*u),x=new jr(w,b,E,u);x.type=Rn,x.needsUpdate=!0;let y=T*4;for(let R=0;R<u;R++){let U=p[R],O=g[R],N=S[R],B=b*E*4*R;for(let G=0;G<U.count;G++){let $=G*y;f===!0&&(s.fromBufferAttribute(U,G),w[B+$+0]=s.x,w[B+$+1]=s.y,w[B+$+2]=s.z,w[B+$+3]=0),m===!0&&(s.fromBufferAttribute(O,G),w[B+$+4]=s.x,w[B+$+5]=s.y,w[B+$+6]=s.z,w[B+$+7]=0),_===!0&&(s.fromBufferAttribute(N,G),w[B+$+8]=s.x,w[B+$+9]=s.y,w[B+$+10]=s.z,w[B+$+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ke(b,E)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function E_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var T_={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[Ma]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function A_(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new gt;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let u=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _t(h,u),f=new ws(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,S=null,T=[],b=!1,E=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let y=0;y<T.length;y++){let C=T[y];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let x=a.width,y=a.height;T.length>0&&o===null&&(o=new un(x,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new un(x,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Pi(x,y),r===!0&&(c.format=fi,c.type=As)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){let U=T[R];U.setSize&&U.setSize(x,y),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,x){if(p||w.toneMapping===di&&T.length===0)return!1;if(S=x,x!==null){let y=x.width,C=x.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return b===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=di,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,p=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let C=a,R=o;for(let U=0;U<T.length;U++){let O=T[U];O.enabled!==!1&&(O.render(w,R,C,y),O.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,u.defines={},rt.getTransfer(m)===dt&&(u.defines.SRGB_TRANSFER="");let U=T_[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(S),w.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var np=new Zt,ip=new Pi(1,1),sp=new ra(1),rp=new jr,ap=new ko,op=new ia,Uf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zl(i,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function L_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Ht(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),Ht(t,n)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),Ht(t,n)}}function U_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Jl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(ip):r=np,t.setTexture2D(e||r,s)}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ap,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(sp):r=op,t.setTextureCube(e||r,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rp,s)}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return N_;case 35676:return D_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function $_(i,e){i.uniform1fv(this.addr,e)}function Z_(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function J_(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function K_(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function j_(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q_(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function ay(i,e){i.uniform2uiv(this.addr,e)}function oy(i,e){i.uniform3uiv(this.addr,e)}function ly(i,e){i.uniform4uiv(this.addr,e)}function cy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jl(ip):a=np;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ap,r[a])}function uy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jl(sp):a=op;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function dy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rp,r[a])}function fy(i){switch(i){case 5126:return $_;case 35664:return Z_;case 35665:return J_;case 35666:return K_;case 35674:return j_;case 35675:return Q_;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y_(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fy(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function kf(i,e){i.seq.push(e),i.map[e.id]=e}function py(i,e,t){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kf(t,c===void 0?new Uh(o,i,e):new Fh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Oh(o),kf(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);py(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var my=37297,gy=0;function xy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gf=new Ve;function _y(i){rt._getMatrix(Gf,rt.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Kr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xy(i.getShaderSource(e),o)}else return r}function yy(i,e){let t=_y(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vy={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[Ma]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function My(i,e){let t=vy[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new L;function Sy(){rt.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ey(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Na(i){return i!==""}function Wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(Ty,Ay)}function Ay(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bh(t)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(Ry,Cy)}function Cy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Iy={[ya]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Py(i){return Iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[Qi]:"ENVMAP_MODE_REFRACTION"};function Ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[oh]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[i.combine]||"ENVMAP_BLENDING_NONE"}function Fy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Py(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ny(t),u=Uy(t),d=by(t),f=wy(r),m=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),p.length>0&&(p+=`
`)):(_=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),p=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Je.tonemapping_pars_fragment:"",t.toneMapping!==di?My("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),Sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Bh(a),a=Wf(a,t),a=Xf(a,t),o=Bh(o),o=Wf(o,t),o=Xf(o,t),a=qf(a),o=qf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+_+a,T=g+p+o,b=Hf(s,s.VERTEX_SHADER,S),E=Hf(s,s.FRAGMENT_SHADER,T);s.attachShader(m,b),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(E)||"",B=U.trim(),G=O.trim(),$=N.trim(),z=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,E);else{let q=Vf(s,b,"vertex"),ee=Vf(s,E,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+q+`
`+ee)}else B!==""?De("WebGLProgram: Program Info Log:",B):(G===""||$==="")&&(Q=!1);Q&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:G,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(E),x=new Ar(s,m),y=Ey(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,my)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var Oy=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};function By(i){return i===es||i===Ca||i===Ia}function zy(i,e,t,n,s,r){let a=new ur,o=new zh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,C,R,U,O){let N=R.fog,B=U.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||G,$),Q=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=ee!==void 0?ee.length:0,Me=0;B.morphAttributes.position!==void 0&&(Me=1),B.morphAttributes.normal!==void 0&&(Me=2),B.morphAttributes.color!==void 0&&(Me=3);let Ke,J,pe,Se;if(Q){let ge=mi[Q];Ke=ge.vertexShader,J=ge.fragmentShader}else{Ke=x.vertexShader,J=x.fragmentShader;let ge=o.getVertexShaderStage(x),$e=o.getFragmentShaderStage(x);o.update(x,ge,$e),pe=ge.id,Se=$e.id}let Ne=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),qe=U.isInstancedMesh===!0,Dt=U.isBatchedMesh===!0,Oe=!!x.map,pt=!!x.matcap,bt=!!z,it=bt&&z.isPMREMTexture===!0,qt=!!x.aoMap,Rt=!!x.lightMap,Fn=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,Yn=!!x.displacementMap,Yt=!!x.emissiveMap,Mn=!!x.metalnessMap,On=!!x.roughnessMap,Bn=x.anisotropy>0,F=x.clearcoat>0,zn=x.diffuseRoughness>0,Et=x.dispersion>0,Tt=x.retroreflectivity>0,le=x.iridescence>0,Ot=x.sheen>0,Be=x.transmission>0,Xe=Bn&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,v=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,te=zn&&!!x.diffuseRoughnessMap,j=le&&!!x.iridescenceMap,re=le&&!!x.iridescenceThicknessMap,ce=Ot&&!!x.sheenColorMap,Z=Ot&&!!x.sheenRoughnessMap,K=!!x.specularMap,oe=!!x.specularColorMap,be=!!x.specularIntensityMap,I=Be&&!!x.transmissionMap,Y=Be&&!!x.thicknessMap,ne=!!x.gradientMap,se=!!x.alphaMap,de=x.alphaTest>0,me=!!x.alphaHash,ze=!!x.extensions,ie=di;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ye=it?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ae={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ke,fragmentShader:J,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Dt,batchingColor:Dt&&U._colorsTexture!==null,instancing:qe,instancingColor:qe&&U.instanceColor!==null,instancingMorph:qe&&U.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:pt,envMap:bt,envMapMode:bt&&z.mapping,envMapPMREM:it,envMapMaxLod:it?Ye.length-1:null,envMapSize:it?Ye[0].width:null,aoMap:qt,lightMap:Rt,bumpMap:Fn,normalMap:wt,displacementMap:Yn,emissiveMap:Yt,normalMapObjectSpace:wt&&x.normalMapType===pf,normalMapTangentSpace:wt&&x.normalMapType===Gl,packedNormalMap:wt&&x.normalMapType===Gl&&By(x.normalMap.format),metalnessMap:Mn,roughnessMap:On,anisotropy:Bn,anisotropyMap:Xe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:zn,diffuseRoughnessMap:te,dispersion:Et,retroreflection:Tt,iridescence:le,iridescenceMap:j,iridescenceThicknessMap:re,sheen:Ot,sheenColorMap:ce,sheenRoughnessMap:Z,specularMap:K,specularColorMap:oe,specularIntensityMap:be,transmission:Be,transmissionMap:I,thicknessMap:Y,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Sr&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:de,alphaHash:me,combine:x.combine,mapUv:Oe&&f(x.map.channel),aoMapUv:qt&&f(x.aoMap.channel),lightMapUv:Rt&&f(x.lightMap.channel),bumpMapUv:Fn&&f(x.bumpMap.channel),normalMapUv:wt&&f(x.normalMap.channel),displacementMapUv:Yn&&f(x.displacementMap.channel),emissiveMapUv:Yt&&f(x.emissiveMap.channel),metalnessMapUv:Mn&&f(x.metalnessMap.channel),roughnessMapUv:On&&f(x.roughnessMap.channel),anisotropyMapUv:Xe&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:be&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:se&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(wt||Bn),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Oe||se),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:Yt&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===sn,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let y=d[x.type],C;if(y){let R=mi[y];C=Vl.clone(R.uniforms)}else C=x.uniforms;return C}function T(x,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Fy(i,y,x,s),c.push(C),h.set(y,C)),C}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function ky(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,p,g){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=m,S.materialVariant=a(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=p,S.group=g),e++,S}function l(d,f,m,_,p,g,S){S.reversedDepth===!0&&(p=-p);let T=o(d,f,m,_,p,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(d,f,m,_,p,g){let S=o(d,f,m,_,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||Hy),n.length>1&&n.sort(f||$f),s.length>1&&s.sort(f||$f)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Gy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zf,i.set(n,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ce};break;case"SpotLight":t={position:new L,direction:new L,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xy=0;function qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yy(i){let e=new Vy,t=Wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new at,a=new at;function o(c){let h=0,u=0,d=0,f=0,m=0,_=0,p=0,g=0,S=0,T=0,b=0,E=0,w=0,x=0,y=0,C=0;c.sort(qy);for(let U=0,O=c.length;U<O;U++){let N=c[U],B=N.color,G=N.intensity,$=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===es?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*G,u+=B.g*G,d+=B.b*G;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=z;let fe=q.getViewportCount();for(let Me=0;Me<fe;Me++)n.sunShadowMatrix[_+Me]=q.getMatrix(Me),n.sunShadowCascade[_+Me]=q._cascadeData[Me];_+=fe,m++}n.sun[f]=Q,f++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=N.shadow.matrix,E++}n.directional[p]=Q,p++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(B).multiplyScalar(G),Q.distance=$,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[S]=Q;let q=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,q.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[S]=q.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=z,x++}S++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(B).multiplyScalar(G),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=Q,T++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let q=N.shadow,ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=Q,g++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(G),Q.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[b]=Q,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==T||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=S,R.rectAreaLength=T,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=y,n.version=Xy++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let b=c[S];if(b.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(b.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Jf(i){let e=new Yy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $y(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jf(i),e.set(s,[o])):r>=a.length?(o=new Jf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`,Ky=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],jy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Kf=new at,La=new L,Nh=new L;function Qy(i,e,t){let n=new Xi,s=new ke,r=new ke,a=new ft,o=new qo,l=new Yo,c={},h=t.maxTextureSize,u={[ji]:Kt,[Kt]:ji,[sn]:sn},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new gt;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let g=this.type;this.render=function(w,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Xd&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=w.length;B<G;B++){let $=w[B],z=$.shadow;if(z===void 0){De("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Mr){if($.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new un(s.x,s.y,{format:es,type:Cn,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new Pi(s.x,s.y,Rn),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=li,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=St,z.map.depthTexture.magFilter=St}else $.isPointLight?(z.map=new Da(s.x),z.map.depthTexture=new ra(s.x,ni)):(z.map=new un(s.x,s.y),z.map.depthTexture=new Pi(s.x,s.y,ni)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=li,this.type===ya?(z.map.depthTexture.compareFunction=q?Sh:Mh,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=St,z.map.depthTexture.magFilter=St);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ee=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,y);let fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Me=0;Me<ee;Me++){let Ke=z.getCamera(Me);if($.isPointLight){let J=z.camera,pe=z.matrix,Se=$.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),La.setFromMatrixPosition($.matrixWorld),J.position.copy(La),Nh.copy(J.position),Nh.add(Ky[Me]),J.up.copy(jy[Me]),J.lookAt(Nh),J.updateMatrixWorld(),pe.makeTranslation(-La.x,-La.y,-La.z),Kf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Kf,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(Me);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=z.getFrustum(Me),b(x,y,Ke,$,fe,this.type)}z.isPointLightShadow!==!0&&this.type===Mr&&S(z,y),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,U)};function S(w,x){let y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(s.x,s.y,{format:es,type:Cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function T(w,x,y,C){let R=null,U=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,N=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let G=B[N];G===void 0&&(G=R.clone(),B[N]=G,x.addEventListener("dispose",E)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Mr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=y}return R}function b(w,x,y,C,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Mr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let B=e.update(w),G=w.material;if(Array.isArray(G)){let $=B.groups;for(let z=0,Q=$.length;z<Q;z++){let q=$[z],ee=G[q.materialIndex];if(ee&&ee.visible){let fe=T(w,ee,C,U);w.onBeforeShadow(i,w,x,y,B,fe,q),i.renderBufferDirect(y,null,B,fe,w,q),w.onAfterShadow(i,w,x,y,B,fe,q)}}}else if(G.visible){let $=T(w,G,C,U);w.onBeforeShadow(i,w,x,y,B,$,null),i.renderBufferDirect(y,null,B,$,w,null),w.onAfterShadow(i,w,x,y,B,$,null)}}let N=w.children;for(let B=0,G=N.length;B<G;B++)b(N[B],x,y,C,R,U)}function E(w){w.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function ev(i,e){function t(){let I=!1,Y=new ft,ne=null,se=new ft(0,0,0,0);return{setMask:function(de){ne!==de&&!I&&(i.colorMask(de,de,de,de),ne=de)},setLocked:function(de){I=de},setClear:function(de,me,ze,ie,Ye){Ye===!0&&(de*=ie,me*=ie,ze*=ie),Y.set(de,me,ze,ie),se.equals(Y)===!1&&(i.clearColor(de,me,ze,ie),se.copy(Y))},reset:function(){I=!1,ne=null,se.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,ne=null,se=null,de=null;return{setReversed:function(me){if(Y!==me){let ze=e.get("EXT_clip_control");me?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Y=me;let ie=de;de=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(me){me?ye(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(me){ne!==me&&!I&&(i.depthMask(me),ne=me)},setFunc:function(me){if(Y&&(me=Ef[me]),se!==me){switch(me){case Lo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=me}},setLocked:function(me){I=me},setClear:function(me){de!==me&&(de=me,Y&&(me=1-me),i.clearDepth(me))},reset:function(){I=!1,ne=null,se=null,de=null,Y=!1}}}function s(){let I=!1,Y=null,ne=null,se=null,de=null,me=null,ze=null,ie=null,Ye=null;return{setTest:function(Ae){I||(Ae?ye(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Ae){Y!==Ae&&!I&&(i.stencilMask(Ae),Y=Ae)},setFunc:function(Ae,ge,$e){(ne!==Ae||se!==ge||de!==$e)&&(i.stencilFunc(Ae,ge,$e),ne=Ae,se=ge,de=$e)},setOp:function(Ae,ge,$e){(me!==Ae||ze!==ge||ie!==$e)&&(i.stencilOp(Ae,ge,$e),me=Ae,ze=ge,ie=$e)},setLocked:function(Ae){I=Ae},setClear:function(Ae){Ye!==Ae&&(i.clearStencil(Ae),Ye=Ae)},reset:function(){I=!1,Y=null,ne=null,se=null,de=null,me=null,ze=null,ie=null,Ye=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,S=null,T=null,b=null,E=null,w=null,x=null,y=new Ce(0,0,0),C=0,R=!1,U=null,O=null,N=null,B=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=Q>=2);let ee=null,fe={},Me=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),J=new ft().fromArray(Me),pe=new ft().fromArray(Ke);function Se(I,Y,ne,se){let de=new Uint8Array(4),me=i.createTexture();i.bindTexture(I,me),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ne;ze++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(Y+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return me}let Ne={};Ne[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(ir),wt(!1),Yn(nh),ye(i.CULL_FACE),Rt(Es);function ye(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function qe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Dt(I,Y){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[I]===Y?!1:(i.bindFramebuffer(I,Y),d[I]=Y,!0)}function Oe(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function pt(I,Y){let ne=m,se=!1;if(I){ne=f.get(Y),ne===void 0&&(ne=[],f.set(Y,ne));let de=I.textures;if(ne.length!==de.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ze=de.length;me<ze;me++)ne[me]=i.COLOR_ATTACHMENT0+me;ne.length=de.length,se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,se=!0);se&&i.drawBuffers(ne)}function bt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let it={[Ts]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};it[Zd]=i.MIN,it[Jd]=i.MAX;let qt={[Kd]:i.ZERO,[jd]:i.ONE,[Qd]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(I,Y,ne,se,de,me,ze,ie,Ye,Ae){if(I===Es){p===!0&&(qe(i.BLEND),p=!1);return}if(p===!1&&(ye(i.BLEND),p=!0),I!==qd){if(I!==g||Ae!==R){if((S!==Ts||E!==Ts)&&(i.blendEquation(i.FUNC_ADD),S=Ts,E=Ts),Ae)switch(I){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",I);break}else switch(I){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",I);break}T=null,b=null,w=null,x=null,y.set(0,0,0),C=0,g=I,R=Ae}return}de=de||Y,me=me||ne,ze=ze||se,(Y!==S||de!==E)&&(i.blendEquationSeparate(it[Y],it[de]),S=Y,E=de),(ne!==T||se!==b||me!==w||ze!==x)&&(i.blendFuncSeparate(qt[ne],qt[se],qt[me],qt[ze]),T=ne,b=se,w=me,x=ze),(ie.equals(y)===!1||Ye!==C)&&(i.blendColor(ie.r,ie.g,ie.b,Ye),y.copy(ie),C=Ye),g=I,R=!1}function Fn(I,Y){I.side===sn?qe(i.CULL_FACE):ye(i.CULL_FACE);let ne=I.side===Kt;Y&&(ne=!ne),wt(ne),I.blending===Sr&&I.transparent===!1?Rt(Es):Rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let se=I.stencilWrite;o.setTest(se),se&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function Yn(I){I!==Vd?(ye(i.CULL_FACE),I!==O&&(I===nh?i.cullFace(i.BACK):I===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),O=I}function Yt(I){I!==N&&(z&&i.lineWidth(I),N=I)}function Mn(I,Y,ne){I?(ye(i.POLYGON_OFFSET_FILL),(B!==Y||G!==ne)&&(B=Y,G=ne,a.getReversed()&&(Y=-Y,ne=-ne),i.polygonOffset(Y,ne))):qe(i.POLYGON_OFFSET_FILL)}function On(I){I?ye(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function Bn(I){I===void 0&&(I=i.TEXTURE0+$-1),ee!==I&&(i.activeTexture(I),ee=I)}function F(I,Y,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+$-1:ne=ee);let se=fe[ne];se===void 0&&(se={type:void 0,texture:void 0},fe[ne]=se),(se.type!==I||se.texture!==Y)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(I,Y||Ne[I]),se.type=I,se.texture=Y)}function zn(){let I=fe[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function le(){try{i.texSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function re(I,Y){u[I]!==Y&&(i.pixelStorei(I,Y),u[I]=Y)}function ce(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){pe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function K(I,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let se=ne.get(I);se===void 0&&(se=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,se,se),ne.set(I,se))}function oe(I,Y,ne){let de=c.get(Y).get(I);l[de]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ne),l[de]=ne)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,fe={},d={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,S=null,T=null,b=null,E=null,w=null,x=null,y=new Ce(0,0,0),C=0,R=!1,U=null,O=null,N=null,B=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:qe,bindFramebuffer:Dt,getBoundFramebuffer:Oe,drawBuffers:pt,useProgram:bt,setBlending:Rt,setMaterial:Fn,setFlipSided:wt,setCullFace:Yn,setLineWidth:Yt,setPolygonOffset:Mn,setScissorTest:On,activeTexture:Bn,bindTexture:F,unbindTexture:zn,compressedTexImage2D:Et,compressedTexImage3D:Tt,texImage2D:k,texImage3D:te,pixelStorei:re,getParameter:j,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:A,texStorage3D:v,texSubImage2D:le,texSubImage3D:Ot,compressedTexSubImage2D:Be,compressedTexSubImage3D:Xe,scissor:ce,viewport:Z,reset:be}}function tv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):or("canvas")}function S(A,v,k){let te=1,j=Xe(A);if((j.width>k||j.height>k)&&(te=k/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let re=Math.floor(te*j.width),ce=Math.floor(te*j.height);d===void 0&&(d=g(re,ce));let Z=v?g(re,ce):d;return Z.width=re,Z.height=ce,Z.getContext("2d").drawImage(A,0,0,re,ce),De("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+ce+")."),Z}else return"data"in A&&De("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function T(A){return A.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,v,k,te,j,re=!1){if(A!==null){if(i[A]!==void 0)return i[A];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),k===i.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),v===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),k===i.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),k===i.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let K=re?Kr:rt.getTransfer(j);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=K===dt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),k===i.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(A,v){let k;return A?v===null||v===ni||v===As?k=i.DEPTH24_STENCIL8:v===Rn?k=i.DEPTH32F_STENCIL8:v===wr&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ni||v===As?k=i.DEPTH_COMPONENT24:v===Rn?k=i.DEPTH_COMPONENT32F:v===wr&&(k=i.DEPTH_COMPONENT16),k}function y(A,v){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==St&&A.minFilter!==Nt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=new WeakRef(A);n.get(A).__ref=v,m.add(v),_.register(A,v,v)}function R(A){let v=n.get(A).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function U(A){N(A.target)}function O(A){B(A.target)}function N(A){A.removeEventListener("dispose",U),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function B(A){A.removeEventListener("dispose",O),R(A),Q(A)}function G(){for(let A of m){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):N(v))}m.clear(),u.clear()}function $(A){let v=n.get(A);if(v.__webglInit===void 0)return;let k=A.source,te=f.get(k);if(te){let j=te[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(A),Object.keys(te).length===0&&f.delete(k)}n.remove(A)}function z(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let k=A.source,te=f.get(k);delete te[v.__cacheKey],a.memory.textures--}function Q(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&N(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let re=0;re<v.__webglFramebuffer[j].length;re++)i.deleteFramebuffer(v.__webglFramebuffer[j][re]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=A.textures;for(let j=0,re=te.length;j<re;j++){let ce=n.get(te[j]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(A)}let q=0;function ee(){q=0}function fe(){return q}function Me(A){q=A}function Ke(){let A=q;return A>=s.maxTextures&&De("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function J(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function pe(A,v){let k=n.get(A);if(A.isVideoTexture&&Ot(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let te=A.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function Se(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Rt(k,A,v);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function Ne(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Rt(k,A,v);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function ye(A,v){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Fn(k,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let qe={[wn]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},Dt={[St]:i.NEAREST,[br]:i.NEAREST_MIPMAP_NEAREST,[wa]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[rl]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},Oe={[gf]:i.NEVER,[bh]:i.ALWAYS,[xf]:i.LESS,[Mh]:i.LEQUAL,[_f]:i.EQUAL,[Sh]:i.GEQUAL,[yf]:i.GREATER,[vf]:i.NOTEQUAL};function pt(A,v){let k=v.magFilter,te=v.minFilter;if(v.type===Rn&&v.format!==li&&v.format!==fi&&e.has("OES_texture_float_linear")===!1&&((k!==St||te!==St&&te!==br)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=St,te=te!==St&&te!==Nt&&v.mipmaps.length>0?br:St),i.texParameteri(A,i.TEXTURE_WRAP_S,qe[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,qe[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,qe[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Dt[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Dt[te]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Oe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===St||v.minFilter!==wa&&v.minFilter!==An||v.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function bt(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",U),C(v));let te=v.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let re=J(v);if(re!==A.__cacheKey){j[re]===void 0&&(j[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[re].usedTimes++;let ce=j[A.__cacheKey];ce!==void 0&&(j[A.__cacheKey].usedTimes--,ce.usedTimes===0&&z(v)),A.__cacheKey=re,A.__webglTexture=j[re].texture}return k}function it(A,v,k){return Math.floor(Math.floor(A/k)/v)}function qt(A,v,k,te){let re=A.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,te,v.data);else{re.sort((be,I)=>be.start-I.start);let ce=0;for(let be=1;be<re.length;be++){let I=re[ce],Y=re[be],ne=I.start+I.count,se=it(Y.start,v.width,4),de=it(I.start,v.width,4);Y.start<=ne+1&&se===de&&it(Y.start+Y.count-1,v.width,4)===se?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ce,re[ce]=Y)}re.length=ce+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let be=0,I=re.length;be<I;be++){let Y=re[be],ne=Math.floor(Y.start/4),se=Math.ceil(Y.count/4),de=ne%v.width,me=Math.floor(ne/v.width),ze=se,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,de,me,ze,ie,k,te,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Rt(A,v,k){let te=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=i.TEXTURE_3D);let j=bt(A,v),re=v.source;t.bindTexture(te,A.__webglTexture,i.TEXTURE0+k);let ce=n.get(re);if(re.version!==ce.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=rt.getPrimaries(rt.workingColorSpace),Ye=v.colorSpace===ii?null:rt.getPrimaries(v.colorSpace),Ae=v.colorSpace===ii||ie===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let K=S(v.image,!1,s.maxTextureSize);K=Be(v,K);let oe=r.convert(v.format,v.colorSpace),be=r.convert(v.type),I=w(v.internalFormat,oe,be,v.normalized,v.colorSpace,v.isVideoTexture);pt(te,v);let Y,ne=v.mipmaps,se=v.isVideoTexture!==!0,de=ce.__version===void 0||j===!0,me=re.dataReady,ze=y(v,K);if(v.isDepthTexture)I=x(v.format===fi,v.type),de&&(se?t.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,oe,be,null));else if(v.isDataTexture)if(ne.length>0){se&&de&&t.texStorage2D(i.TEXTURE_2D,ze,I,ne[0].width,ne[0].height);for(let ie=0,Ye=ne.length;ie<Ye;ie++)Y=ne[ie],se?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,be,Y.data):t.texImage2D(i.TEXTURE_2D,ie,I,Y.width,Y.height,0,oe,be,Y.data);v.generateMipmaps=!1}else se?(de&&t.texStorage2D(i.TEXTURE_2D,ze,I,K.width,K.height),me&&qt(v,K,oe,be)):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,oe,be,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){se&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,I,ne[0].width,ne[0].height,K.depth);for(let ie=0,Ye=ne.length;ie<Ye;ie++)if(Y=ne[ie],v.format!==In)if(oe!==null)if(se){if(me)if(v.layerUpdates.size>0){let Ae=Ph(Y.width,Y.height,v.format,v.type);for(let ge of v.layerUpdates){let $e=Y.data.subarray(ge*Ae/Y.data.BYTES_PER_ELEMENT,(ge+1)*Ae/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ge,Y.width,Y.height,1,oe,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,oe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,I,Y.width,Y.height,K.depth,0,Y.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,oe,be,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,I,Y.width,Y.height,K.depth,0,oe,be,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{se&&de&&t.texStorage2D(i.TEXTURE_2D,ze,I,ne[0].width,ne[0].height);for(let ie=0,Ye=ne.length;ie<Ye;ie++)Y=ne[ie],v.format!==In?oe!==null?se?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,I,Y.width,Y.height,0,Y.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,be,Y.data):t.texImage2D(i.TEXTURE_2D,ie,I,Y.width,Y.height,0,oe,be,Y.data)}else if(v.isDataArrayTexture)if(se){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,I,K.width,K.height,K.depth),me)if(v.layerUpdates.size>0){let ie=Ph(K.width,K.height,v.format,v.type);for(let Ye of v.layerUpdates){let Ae=K.data.subarray(Ye*ie/K.data.BYTES_PER_ELEMENT,(Ye+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,K.width,K.height,1,oe,be,Ae)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,be,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,oe,be,K.data);else if(v.isData3DTexture)se?(de&&t.texStorage3D(i.TEXTURE_3D,ze,I,K.width,K.height,K.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,be,K.data)):t.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,oe,be,K.data);else if(v.isFramebufferTexture){if(de)if(se)t.texStorage2D(i.TEXTURE_2D,ze,I,K.width,K.height);else{let ie=K.width,Ye=K.height;for(let Ae=0;Ae<ze;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,I,ie,Ye,0,oe,be,null),ie>>=1,Ye>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),u.add(v),ie.onpaint=$e=>{let Ut=$e.changedElements;for(let $n of u)Ut.includes($n.image)&&($n.needsUpdate=!0)},ie.requestPaint();return}let Ye;try{Ye=ie.getElementImageDefaultSize(K)}catch($e){if($e.name!=="InvalidStateError")throw $e;ie.requestPaint();return}let Ae=Math.ceil(Ye.width),ge=Math.ceil(Ye.height);if(Ae===0||ge===0)return;(de||A.__width!==Ae||A.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ae,A.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ae,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&de){let ie=Xe(ne[0]);t.texStorage2D(i.TEXTURE_2D,ze,I,ie.width,ie.height)}for(let ie=0,Ye=ne.length;ie<Ye;ie++)Y=ne[ie],se?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,oe,be,Y):t.texImage2D(i.TEXTURE_2D,ie,I,oe,be,Y);v.generateMipmaps=!1}else if(se){if(de){let ie=Xe(K);t.texStorage2D(i.TEXTURE_2D,ze,I,ie.width,ie.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,be,K)}else t.texImage2D(i.TEXTURE_2D,0,I,oe,be,K);T(v)&&v.mipmapsAutoUpdate===!0&&b(te),ce.__version=re.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Fn(A,v,k){if(v.image.length!==6)return;let te=bt(A,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let re=n.get(j);if(j.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let ce=rt.getPrimaries(rt.workingColorSpace),Z=v.colorSpace===ii?null:rt.getPrimaries(v.colorSpace),K=v.colorSpace===ii||ce===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=v.isCompressedTexture||v.image[0].isCompressedTexture,be=v.image[0]&&v.image[0].isDataTexture,I=[];for(let ge=0;ge<6;ge++)!oe&&!be?I[ge]=S(v.image[ge],!0,s.maxCubemapSize):I[ge]=be?v.image[ge].image:v.image[ge],I[ge]=Be(v,I[ge]);let Y=I[0],ne=r.convert(v.format,v.colorSpace),se=r.convert(v.type),de=w(v.internalFormat,ne,se,v.normalized,v.colorSpace),me=v.isVideoTexture!==!0,ze=re.__version===void 0||te===!0,ie=j.dataReady,Ye=y(v,Y);pt(i.TEXTURE_CUBE_MAP,v);let Ae;if(v.isDepthTexture){if(de=x(v.format===fi,v.type),ze)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,Y.width,Y.height,0,ne,se,null)}else if(oe){me&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,de,Y.width,Y.height);for(let ge=0;ge<6;ge++){Ae=I[ge].mipmaps;for(let $e=0;$e<Ae.length;$e++){let Ut=Ae[$e];v.format!==In?ne!==null?me?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,Ut.width,Ut.height,ne,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,de,Ut.width,Ut.height,0,Ut.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,Ut.width,Ut.height,ne,se,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,de,Ut.width,Ut.height,0,ne,se,Ut.data)}}}else{if(Ae=v.mipmaps,me&&ze){Ae.length>0&&Ye++;let ge=Xe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,de,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(be){me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,I[ge].width,I[ge].height,ne,se,I[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,I[ge].width,I[ge].height,0,ne,se,I[ge].data);for(let $e=0;$e<Ae.length;$e++){let $n=Ae[$e].image[ge].image;me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,$n.width,$n.height,ne,se,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,de,$n.width,$n.height,0,ne,se,$n.data)}}else{me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ne,se,I[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,ne,se,I[ge]);for(let $e=0;$e<Ae.length;$e++){let Ut=Ae[$e];me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,ne,se,Ut.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,de,ne,se,Ut.image[ge])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),re.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function wt(A,v,k,te,j,re){let ce=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),K=w(k.internalFormat,ce,Z,k.normalized,k.colorSpace),oe=n.get(v),be=n.get(k);if(be.__renderTarget=v,!oe.__hasExternalTextures){let I=Math.max(1,v.width>>re),Y=Math.max(1,v.height>>re);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,re,K,I,Y,v.depth,0,ce,Z,null):t.texImage2D(j,re,K,I,Y,0,ce,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,be.__webglTexture,0,Tt(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,be.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yn(A,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let te=v.depthTexture,j=te&&te.isDepthTexture?te.type:null,re=x(v.stencilBuffer,j),ce=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(v),re,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(v),re,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,re,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,A)}else{let te=v.textures;for(let j=0;j<te.length;j++){let re=te[j],ce=r.convert(re.format,re.colorSpace),Z=r.convert(re.type),K=w(re.internalFormat,ce,Z,re.normalized,re.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(v),K,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(v),K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(A,v,k){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let re=te?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||re.width!==v.width||re.height!==v.height)&&(re.width=v.width,re.height=v.height,v.depthTexture.needsUpdate=!0),te?ye(v.depthTexture,0):pe(v.depthTexture,0);let ce=j.__webglTexture,Z=Tt(v),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,oe=v.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===li)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,ce,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,ce,0);else if(v.depthTexture.format===fi)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,ce,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(A){let v=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let te=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=te}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Yt(v.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?Yt(v.__webglFramebuffer[0],A,0):Yt(v.__webglFramebuffer,A,0);else if(k){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=i.createRenderbuffer(),Yn(v.__webglDepthbuffer[te],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Yn(v.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(A,v,k){let te=n.get(A);v!==void 0&&wt(te.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Mn(A)}function Bn(A){let v=A.texture,k=n.get(A),te=n.get(v);A.addEventListener("dispose",O),C(A);let j=A.textures,re=A.isWebGLCubeRenderTarget===!0,ce=j.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=v.version,a.memory.textures++),re){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[Z][K]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Z=0,K=j.length;Z<K;Z++){let oe=n.get(j[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&le(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let K=j[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let oe=r.convert(K.format,K.colorSpace),be=r.convert(K.type),I=w(K.internalFormat,oe,be,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=Tt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Yn(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),pt(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)wt(k.__webglFramebuffer[Z][K],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else wt(k.__webglFramebuffer[Z],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Z=0,K=j.length;Z<K;Z++){let oe=j[Z],be=n.get(oe),I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,be.__webglTexture),pt(I,oe),wt(k.__webglFramebuffer,A,oe,i.COLOR_ATTACHMENT0+Z,I,0),T(oe)&&b(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),pt(Z,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)wt(k.__webglFramebuffer[K],A,v,i.COLOR_ATTACHMENT0,Z,K);else wt(k.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,Z,0);T(v)?b(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Mn(A)}function F(A){let v=A.textures;for(let k=0,te=v.length;k<te;k++){let j=v[k];if(T(j)&&j.mipmapsAutoUpdate===!0){let re=E(A),ce=n.get(j).__webglTexture;t.bindTexture(re,ce),b(re),t.unbindTexture()}}}let zn=[];function Et(A){if(A.samples>0){if(le(A)===!1){let v=A.textures,k=A.width,te=A.height,j=i.COLOR_BUFFER_BIT,re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(A),Z=v.length>1;if(Z)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let be=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,j,i.NEAREST),l===!0&&(zn.length=0,zn.push(i.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&zn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let be=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Tt(A){return Math.min(s.maxSamples,A.samples)}function le(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ot(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Be(A,v){let k=A.colorSpace,te=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Jr&&k!==ii&&(rt.getTransfer(k)===dt?(te!==In||j!==_n)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",k)),v}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=ee,this.getTextureUnits=fe,this.setTextureUnits=Me,this.setTexture2D=pe,this.setTexture2DArray=Se,this.setTexture3D=Ne,this.setTextureCube=ye,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=le,this.dispose=G}function nv(i,e){function t(n,s=ii){let r,a=rt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===vh)return i.RGB;if(n===In)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Er)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===_l||n===yl||n===vl||n===Ca||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===Ia||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new Hh,g={},S=t.getContextAttributes(),T=null,b=null,E=[],w=[],x=new ke,y=null,C=null,R=new nn;R.viewport=new ft;let U=new nn;U.viewport=new ft;let O=[R,U],N=new sl,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=E[J];return pe===void 0&&(pe=new dr,E[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=E[J];return pe===void 0&&(pe=new dr,E[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=E[J];return pe===void 0&&(pe=new dr,E[J]=pe),pe.getHandSpace()};function $(J){let pe=w.indexOf(J.inputSource);if(pe===-1)return;let Se=E[pe];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||a),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<E.length;J++){let pe=w[J];pe!==null&&(w[J]=null,E[J].disconnect(pe))}B=null,G=null,p.reset();for(let J in g)delete g[J];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,b=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ne=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?fi:li,Ne=S.stencil?As:ni);let qe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new un(d.textureWidth,d.textureHeight,{format:In,type:_n,depthTexture:new Pi(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new un(f.framebufferWidth,f.framebufferHeight,{format:In,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let pe=0;pe<J.removed.length;pe++){let Se=J.removed[pe],Ne=w.indexOf(Se);Ne>=0&&(w[Ne]=null,E[Ne].disconnect(Se))}for(let pe=0;pe<J.added.length;pe++){let Se=J.added[pe],Ne=w.indexOf(Se);if(Ne===-1){for(let qe=0;qe<E.length;qe++)if(qe>=w.length){w.push(Se),Ne=qe;break}else if(w[qe]===null){w[qe]=Se,Ne=qe;break}if(Ne===-1)break}let ye=E[Ne];ye&&ye.connect(Se)}}function q(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,Se=J.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),N.near=U.near=R.near=pe,N.far=U.far=R.far=Se,(B!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,G=N.far),N.layers.mask=J.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Ne=J.parent,ye=N.cameras;q(N,Ne);for(let qe=0;qe<ye.length;qe++)q(ye[qe],Ne);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),ee(J,N,Ne)};function ee(J,pe,Se){Se===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(J){return g[J]};let fe=null;function Me(J,pe){if(h=pe.getViewerPose(c||a),m=pe,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ne=!1;Se.length!==N.cameras.length&&(N.cameras.length=0,Ne=!0);for(let Oe=0;Oe<Se.length;Oe++){let pt=Se[Oe],bt=null;if(f!==null)bt=f.getViewport(pt);else{let qt=u.getViewSubImage(d,pt);bt=qt.viewport,Oe===0&&(e.setRenderTargetTextures(b,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(b))}let it=O[Oe];it===void 0&&(it=new nn,it.layers.enable(Oe),it.viewport=new ft,O[Oe]=it),it.matrix.fromArray(pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(bt.x,bt.y,bt.width,bt.height),Oe===0&&(N.matrix.copy(it.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ne===!0&&N.cameras.push(it)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Oe=u.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let pt=Se[Oe].camera;if(pt){let bt=g[pt];bt||(bt=new aa,g[pt]=bt);let it=u.getCameraImage(pt);bt.sourceTexture=it}}}}for(let Se=0;Se<E.length;Se++){let Ne=w[Se],ye=E[Se];Ne!==null&&ye!==void 0&&ye.update(Ne,pe,c||a)}fe&&fe(J,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Ke=new jf;Ke.setAnimationLoop(Me),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}},rv=new at,lp=new Ve;lp.set(-1,0,0,0,1,0,0,0,1);function av(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Kt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Kt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=e.get(g),T=S.envMap,b=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,e,t,n){let s={},r={};function a(S,T){let b=T.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,T){let b=s[S.id];b===void 0&&(m(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",p));let E=T.program;n.updateUBOMapping(S,E);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let T=i.createBuffer(),b=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],b=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=b.length;w<x;w++){let y=b[w];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)h(y[C],w,C,E);else h(y,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,b,E){if(d(S,T,b,E)===!0){let w=S.__offset,x=S.value;if(Array.isArray(x)){let y=0;for(let C=0;C<x.length;C++){let R=x[C],U=_(R,!0);u(R,S.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function u(S,T,b){typeof S=="number"||typeof S=="boolean"?T[b]=S:S.isMatrix3?(T[b]=S.elements[0],T[b+1]=S.elements[1],T[b+2]=S.elements[2],T[b+3]=0,T[b+4]=S.elements[3],T[b+5]=S.elements[4],T[b+6]=S.elements[5],T[b+7]=0,T[b+8]=S.elements[6],T[b+9]=S.elements[7],T[b+10]=S.elements[8],T[b+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-b),b):S.toArray(T,b)}function d(S,T,b,E){let w=S.value,x=T+"_"+b;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let y=E[x],C=!1;for(let R=0;R<w.length;R++)f(w[R],y,R)===!0&&(C=!0);return C}return f(w,E,x)}function f(S,T,b){if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:ArrayBuffer.isView(S)?T[b]=S.slice():T[b]=S.clone(),!0;{let E=T[b];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return T[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function m(S){let T=S.uniforms,b=0,E=16;for(let x=0,y=T.length;x<y;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,U=C.length;R<U;R++){let O=C[R],N=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[x])||Array.isArray(O.value),G=b;for(let z=0,Q=N.length;z<Q;z++){let q=N[z],ee=_(q,B),fe=b%E,Me=fe%ee.boundary,Ke=fe+Me;b+=Me,Ke!==0&&E-Ke<ee.storage&&(b+=E-Ke),z===0&&(G=b),b+=ee.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((b-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let w=b%E;return w>0&&(b+=E-w),S.__size=b,S.__cache={},this}function _(S,T){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):De("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let T=S.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function cv(){return pi===null&&(pi=new bs(lv,16,16,es,Cn),pi.name="DFG_LUT",pi.minFilter=Nt,pi.magFilter=Nt,pi.wrapS=Hn,pi.wrapT=Hn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var $l=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([ul,hl,cl]),g=new Set([_n,ni,wr,As,ol,ll]),S=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,O=null,N=null,B=null,G=null;this._outputColorSpace=$t;let $=0,z=0,Q=null,q=-1,ee=null,fe=new ft,Me=new ft,Ke=null,J=new Ce(0),pe=0,Se=t.width,Ne=t.height,ye=1,qe=null,Dt=null,Oe=new ft(0,0,Se,Ne),pt=new ft(0,0,Se,Ne),bt=!1,it=new Xi,qt=new Ho,Rt=!1,Fn=!1,wt=new at,Yn=new L,Yt=new ft,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return Q===null?ye:1}let F=n;function zn(M,P){return t.getContext(M,P)}let Et,Tt,le,Ot,Be,Xe,A,v,k,te,j,re,ce,Z,K,oe,be,I,Y,ne,se,de,me;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){let P="webgl2";if(F=zn(P,M),F===null)throw zn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(M){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue("WebGLRenderer: "+M.message),M}function ze(){Et=new v_(F),Et.init(),se=new nv(F,Et),Tt=new c_(F,Et,e,se),le=new ev(F,Et),Tt.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),N=F.createFramebuffer(),B=F.createFramebuffer(),G=F.createFramebuffer(),Ot=new b_(F),Be=new ky,Xe=new tv(F,Et,le,Be,Tt,se,Ot),A=new y_(R),v=new Sg(F),de=new o_(F,v),k=new M_(F,v,Ot,de),te=new E_(F,k,v,de,Ot),I=new w_(F,Tt,Xe),K=new h_(Be),j=new zy(R,A,Et,Tt,de,K),re=new av(R,Be),ce=new Gy,Z=new $y(Et),be=new a_(R,A,le,te,m,l),oe=new Qy(R,te,Tt),me=new ov(F,Ot,Tt,le),Y=new l_(F,Et,Ot),ne=new S_(F,Et,Ot),Ot.programs=j.programs,R.capabilities=Tt,R.extensions=Et,R.properties=Be,R.renderLists=ce,R.shadowMap=oe,R.state=le,R.info=Ot}_!==_n&&(C=new A_(_,t.width,t.height,o,s,r));let ie=new Gh(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Et.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Et.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(M){M===void 0||M===ye||(ye=M,this.setSize(Se,Ne,!1))},this.getSize=function(M){return M.set(Se,Ne)},this.setSize=function(M,P,W=!0){if(ie.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=M,Ne=P,t.width=Math.floor(M*ye),t.height=Math.floor(P*ye),W===!0&&(t.style.width=M+"px",t.style.height=P+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(Se*ye,Ne*ye).floor()},this.setDrawingBufferSize=function(M,P,W){Se=M,Ne=P,ye=W,t.width=Math.floor(M*W),t.height=Math.floor(P*W),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(_===_n){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(fe)},this.getViewport=function(M){return M.copy(Oe)},this.setViewport=function(M,P,W,H){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,P,W,H),le.viewport(fe.copy(Oe).multiplyScalar(Bn()).round())},this.getScissor=function(M){return M.copy(pt)},this.setScissor=function(M,P,W,H){M.isVector4?pt.set(M.x,M.y,M.z,M.w):pt.set(M,P,W,H),le.scissor(Me.copy(pt).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(M){le.setScissorTest(bt=M)},this.setOpaqueSort=function(M){qe=M},this.setTransparentSort=function(M){Dt=M},this.getClearColor=function(M){return M.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,W=!0){let H=0;if(M){let V=!1;if(Q!==null){let he=Q.texture.format;V=p.has(he)}if(V){let he=Q.texture.type,we=g.has(he),ue=be.getClearColor(),ve=be.getClearAlpha(),Ie=ue.r,He=ue.g,st=ue.b;we?(S[0]=Ie,S[1]=He,S[2]=st,S[3]=ve,F.clearBufferuiv(F.COLOR,0,S)):(T[0]=Ie,T[1]=He,T[2]=st,T[3]=ve,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}P&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),be.dispose(),ce.dispose(),Z.dispose(),Xe.dispose(),Be.dispose(),A.dispose(),te.dispose(),k.dispose(),de.dispose(),me.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Zu),ie.removeEventListener("sessionend",Ju),fs.stop()};function Ye(M){M.preventDefault(),Eh("WebGLRenderer: Context Lost."),U=!0}function Ae(){Eh("WebGLRenderer: Context Restored."),U=!1;let M=Ot.autoReset,P=oe.enabled,W=oe.autoUpdate,H=oe.needsUpdate,V=oe.type;ze(),Ot.autoReset=M,oe.enabled=P,oe.autoUpdate=W,oe.needsUpdate=H,oe.type=V}function ge(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $e(M){let P=M.target;P.removeEventListener("dispose",$e),Ut(P)}function Ut(M){$n(M),Be.remove(M)}function $n(M){let P=Be.get(M).programs;P!==void 0&&(P.forEach(function(W){j.releaseProgram(W)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,W,H,V,he){P===null&&(P=Mn);let we=V.isMesh&&V.matrixWorld.determinantAffine()<0,ue=Mm(M,P,W,H,V);le.setMaterial(H,we);let ve=W.index,Ie=1;if(H.wireframe===!0){if(ve=k.getWireframeAttribute(W),ve===void 0)return;Ie=2}let He=W.drawRange,st=W.attributes.position,Te=He.start*Ie,je=(He.start+He.count)*Ie;he!==null&&(Te=Math.max(Te,he.start*Ie),je=Math.min(je,(he.start+he.count)*Ie)),ve!==null?(Te=Math.max(Te,0),je=Math.min(je,ve.count)):st!=null&&(Te=Math.max(Te,0),je=Math.min(je,st.count));let Ct=je-Te;if(Ct<0||Ct===1/0)return;de.setup(V,H,ue,W,ve);let yt,xt=Y;if(ve!==null&&(yt=v.get(ve),xt=ne,xt.setIndex(yt)),V.isMesh)H.wireframe===!0?(le.setLineWidth(H.wireframeLinewidth*Bn()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(V.isLine){let jt=H.linewidth;jt===void 0&&(jt=1),le.setLineWidth(jt*Bn()),V.isLineSegments?xt.setMode(F.LINES):V.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else V.isPoints?xt.setMode(F.POINTS):V.isSprite&&xt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let jt=V._multiDrawStarts,Ee=V._multiDrawCounts,cn=V._multiDrawCount,ht=ve?v.get(ve).bytesPerElement:1,ps=Be.get(H).currentProgram.getUniforms();for(let Qt=0;Qt<cn;Qt++)ps.setValue(F,"_gl_DrawID",Qt),xt.render(jt[Qt]/ht,Ee[Qt])}else if(V.isInstancedMesh)xt.renderInstances(Te,Ct,V.count);else if(W.isInstancedBufferGeometry){let jt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,jt);xt.renderInstances(Te,Ct,Ee)}else xt.render(Te,Ct)};function $u(M,P,W,H){O!==null&&M.isNodeMaterial&&O.setObject(H,M),Rt===!0&&K.setState(M,W,!1),M.transparent===!0&&M.side===sn&&M.forceSinglePass===!1?(M.side=Kt,M.needsUpdate=!0,Hr(M,P,H),M.side=ji,M.needsUpdate=!0,Hr(M,P,H),M.side=sn):Hr(M,P,H)}this.compile=function(M,P,W=null){W===null&&(W=M),O!==null&&O.renderStart(M,P,W),w=Z.get(W),w.init(P),y.push(w),W.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),M!==W&&M.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Fn=this.localClippingEnabled,Rt=K.init(this.clippingPlanes,Fn),Rt===!0&&K.setGlobalState(this.clippingPlanes,P),O!==null&&oe.render(w.state.shadowsArray,W,P);let H=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let he=V.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){let ue=he[we];$u(ue,W,P,V),H.add(ue)}else $u(he,W,P,V),H.add(he)}),w=y.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(M,P,W=null){let H=this.compile(M,P,W);return new Promise(V=>{function he(){if(H.forEach(function(we){let ve=Be.get(we).currentProgram;(ve===void 0||ve.isReady())&&H.delete(we)}),H.size===0){V(M);return}setTimeout(he,10)}Et.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let vc=null;function ym(M){vc&&vc(M)}function Zu(){fs.stop()}function Ju(){fs.start()}let fs=new jf;fs.setAnimationLoop(ym),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(M){vc=M,ie.setAnimationLoop(M),M===null?fs.stop():fs.start()},ie.addEventListener("sessionstart",Zu),ie.addEventListener("sessionend",Ju),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(M,P);let W=ie.enabled===!0&&ie.isPresenting===!0,H=C!==null&&(Q===null||W)&&C.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,P,Q),w=Z.get(M,y.length),w.init(P),w.state.textureUnits=Xe.getTextureUnits(),y.push(w),wt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?qt.setFromArrayCamera(P):it.setFromProjectionMatrix(wt,Gn,P.reversedDepth),Fn=this.localClippingEnabled,Rt=K.init(this.clippingPlanes,Fn),E=ce.get(M,x.length),E.init(),x.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&Mc(we,P,-1/0,R.sortObjects)}Mc(M,P,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(qe,Dt),On=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,On&&be.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&K.beginShadows();let V=w.state.shadowsArray;if(oe.render(V,M,P),Rt===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let we=E.opaque,ue=E.transmissive;if(w.setupLights(),P.isArrayCamera){let ve=P.cameras;if(ue.length>0)for(let Ie=0,He=ve.length;Ie<He;Ie++){let st=ve[Ie];ju(we,ue,M,st)}On&&be.render(M);for(let Ie=0,He=ve.length;Ie<He;Ie++){let st=ve[Ie];Ku(E,M,st,st.viewport)}}else ue.length>0&&ju(we,ue,M,P),On&&be.render(M),Ku(E,M,P)}Q!==null&&z===0&&(Xe.updateMultisampleRenderTarget(Q),Xe.updateRenderTargetMipmap(Q)),H&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,P),de.resetDefaultState(),q=-1,ee=null,y.pop(),y.length>0?(w=y[y.length-1],Xe.setTextureUnits(w.state.textureUnits),Rt===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,O!==null&&O.renderEnd()};function Mc(M,P,W,H){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let we=P.isArrayCamera?qt:it;if(!M.frustumCulled||M.intersectsFrustum(we)){H&&Yt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(wt);let ue=te.update(M),ve=M.material;ve.visible&&E.push(M,ue,ve,W,Yt.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let we=P.isArrayCamera?qt:it;if(!M.frustumCulled||M.intersectsFrustum(we)){let ue=te.update(M),ve=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Yt.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Yt.copy(ue.boundingSphere.center)),Yt.applyMatrix4(M.matrixWorld).applyMatrix4(wt)),Array.isArray(ve)){let Ie=ue.groups;for(let He=0,st=Ie.length;He<st;He++){let Te=Ie[He],je=ve[Te.materialIndex];je&&je.visible&&E.push(M,ue,je,W,Yt.z,Te,P)}}else ve.visible&&E.push(M,ue,ve,W,Yt.z,null,P)}}}let he=M.children;for(let we=0,ue=he.length;we<ue;we++)Mc(he[we],P,W,H)}function Ku(M,P,W,H){let{opaque:V,transmissive:he,transparent:we}=M;w.setupLightsView(W),Rt===!0&&K.setGlobalState(R.clippingPlanes,W),H&&le.viewport(fe.copy(H)),V.length>0&&Ya(V,P,W),he.length>0&&Ya(he,P,W),we.length>0&&Ya(we,P,W),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function ju(M,P,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Te=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new un(1,1,{generateMipmaps:!0,type:Te?Cn:_n,minFilter:An,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let he=w.state.transmissionRenderTarget[H.id],we=H.viewport||fe;he.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),ve=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(J),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),On&&be.render(W);let He=R.toneMapping;R.toneMapping=di;let st=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Rt===!0&&K.setGlobalState(R.clippingPlanes,H),Ya(M,W,H),Xe.updateMultisampleRenderTarget(he),Xe.updateRenderTargetMipmap(he),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let je=0,Ct=P.length;je<Ct;je++){let yt=P[je],{object:xt,geometry:jt,material:Ee,group:cn}=yt;if(Ee.side===sn&&xt.layers.test(H.layers)){let ht=Ee.side;Ee.side=Kt,Ee.needsUpdate=!0,Qu(xt,W,H,jt,Ee,cn),Ee.side=ht,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(Xe.updateMultisampleRenderTarget(he),Xe.updateRenderTargetMipmap(he))}R.setRenderTarget(ue,ve,Ie),R.setClearColor(J,pe),st!==void 0&&(H.viewport=st),R.toneMapping=He}function Ya(M,P,W){let H=P.isScene===!0?P.overrideMaterial:null;for(let V=0,he=M.length;V<he;V++){let we=M[V],{object:ue,geometry:ve,group:Ie}=we,He=we.material;He.allowOverride===!0&&H!==null&&(He=H),ue.layers.test(W.layers)&&Qu(ue,P,W,ve,He,Ie)}}function Qu(M,P,W,H,V,he){O!==null&&V.isNodeMaterial&&O.setObject(M,V),M.onBeforeRender(R,P,W,H,V,he),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(R,P,W,H,M,he),V.transparent===!0&&V.side===sn&&V.forceSinglePass===!1?(V.side=Kt,V.needsUpdate=!0,R.renderBufferDirect(W,P,H,V,M,he),V.side=ji,V.needsUpdate=!0,R.renderBufferDirect(W,P,H,V,M,he),V.side=sn):R.renderBufferDirect(W,P,H,V,M,he),M.onAfterRender(R,P,W,H,V,he)}function ed(M){let P=0;for(let W of M)W.texture!==null&&P++;return P}function Hr(M,P,W){P.isScene!==!0&&(P=Mn);let H=Be.get(M),V=w.state.lights,he=w.state.shadowsArray,we=V.state.version,ue=j.getParameters(M,V.state,he,P,W,w.state.lightProbeGridArray),ve=j.getProgramCacheKey(ue),Ie=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;let He=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=A.get(M.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",$e),Ie=new Map,H.programs=Ie,H.programVariants=new Map);let st=Ie.get(ve);if(st!==void 0){if(H.currentProgram===st&&H.lightsStateVersion===we)return nd(M,ue),st}else ue.uniforms=j.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,W,ue),M.onBeforeCompile(ue,R),st=j.acquireProgram(ue,ve),Ie.set(ve,st),H.uniforms=ue.uniforms;let Te=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=K.uniform),nd(M,ue),H.needsLights=bm(M),H.lightsStateVersion=we,H.needsLights&&(Te.ambientLightColor.value=V.state.ambient,Te.sunLights.value=V.state.sun,Te.sunLightShadows.value=V.state.sunShadow,Te.directionalLights.value=V.state.directional,Te.directionalLightShadows.value=V.state.directionalShadow,Te.spotLights.value=V.state.spot,Te.spotLightShadows.value=V.state.spotShadow,Te.rectAreaLights.value=V.state.rectArea,Te.ltc_1.value=V.state.rectAreaLTC1,Te.ltc_2.value=V.state.rectAreaLTC2,Te.pointLights.value=V.state.point,Te.pointLightShadows.value=V.state.pointShadow,Te.hemisphereLights.value=V.state.hemi,Te.sunShadowMatrix.value=V.state.sunShadowMatrix,Te.sunShadowCascade.value=V.state.sunShadowCascade,Te.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Te.spotLightMatrix.value=V.state.spotLightMatrix,Te.spotLightMap.value=V.state.spotLightMap,Te.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=ed(w.state.lightProbeGridArray),H.currentProgram=st,H.uniformsList=null,st}function vm(M,P,W,H,V){let he=Be.get(M),we=he.currentProgram.id+","+H+","+V,ue=he.programVariants.get(we);return ue===void 0?(ue=Hr(M,P,W),he.programVariants.set(we,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=H,he.toneMapping=V),ue}function td(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=Ar.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function nd(M,P){let W=Be.get(M);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function Mm(M,P,W,H,V){P.isScene!==!0&&(P=Mn),Xe.resetTextureUnits();let he=P.fog,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,ue=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:rt.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ie=A.get(H.envMap||we,ve),He=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,st=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Te=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,Ct=!!W.morphAttributes.color,yt=di;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(yt=R.toneMapping);let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,jt=xt!==void 0?xt.length:0,Ee=Be.get(H),cn=w.state.lights;if(Rt===!0&&(Fn===!0||M!==ee)){let Mt=M===ee&&H.id===q;K.setState(H,M,Mt)}let ht=!1,ps=!1;H.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==cn.state.version||V.isBatchedMesh&&Ee.batching===!1||!V.isBatchedMesh&&Ee.batching===!0||V.isBatchedMesh&&Ee.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ee.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ee.instancing===!1||!V.isInstancedMesh&&Ee.instancing===!0||V.isSkinnedMesh&&Ee.skinning===!1||!V.isSkinnedMesh&&Ee.skinning===!0||V.isInstancedMesh&&Ee.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ee.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ee.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ee.instancingMorph===!1&&V.morphTexture!==null||Ee.envMap!==Ie||H.fog===!0&&Ee.fog!==he||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==He||Ee.vertexTangents!==st||Ee.morphTargets!==Te||Ee.morphNormals!==je||Ee.morphColors!==Ct||Ee.morphTargetsCount!==jt||Ee.numLightProbeGrids!==ed(w.state.lightProbeGridArray)?ht=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==yt)&&(ps=!0):(ht=!0,Ee.__version=H.version);let Qt=Ee.currentProgram;(ht===!0||ps===!0)&&(Qt=ps===!0?vm(H,P,V,ue,yt):Hr(H,P,V),O&&H.isNodeMaterial&&O.onUpdateProgram(H,Qt,Ee));let $a=!1,ki=!1,ms=!1,ct=Qt.getUniforms(),Wt=Ee.uniforms;if(le.useProgram(Qt.program)&&($a=!0,ki=!0,ms=!0),H.id!==q&&(q=H.id,ki=!0),$a||ee!==M){le.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ct.setValue(F,"projectionMatrix",M.projectionMatrix),ct.setValue(F,"viewMatrix",M.matrixWorldInverse);let Bt=ct.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,Yn.setFromMatrixPosition(M.matrixWorld)),Tt.logarithmicDepthBuffer&&ct.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),ee!==M&&(ee=M,ki=!0,ms=!0)}if(Ee.needsLights&&(cn.state.sunShadowMap.length>0&&ct.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Xe),cn.state.directionalShadowMap.length>0&&ct.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Xe),cn.state.spotShadowMap.length>0&&ct.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Xe),cn.state.pointShadowMap.length>0&&ct.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Xe)),V.isSkinnedMesh){ct.setOptional(F,V,"bindMatrix"),ct.setOptional(F,V,"bindMatrixInverse");let Mt=V.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ct.setValue(F,"boneTexture",Mt.boneTexture,Xe))}V.isBatchedMesh&&(ct.setOptional(F,V,"batchingTexture"),ct.setValue(F,"batchingTexture",V._matricesTexture,Xe),ct.setOptional(F,V,"batchingIdTexture"),ct.setValue(F,"batchingIdTexture",V._indirectTexture,Xe),ct.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ct.setValue(F,"batchingColorTexture",V._colorsTexture,Xe));let Zn=W.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&I.update(V,W,Qt),(ki||Ee.receiveShadow!==V.receiveShadow)&&(Ee.receiveShadow=V.receiveShadow,ct.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null&&(Wt.envMapIntensity.value=P.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=cv()),ki){if(ct.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Sm(Wt,ms),he&&H.fog===!0&&re.refreshFogUniforms(Wt,he),re.refreshMaterialUniforms(Wt,H,ye,Ne,w.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Mt=b,Bt=0;for(let ri of w.state.lightProbeGridArray)ri.texture!==null&&(Mt.textures[Bt]=ri.texture,Mt.min[Bt]=ri.boundingBox.min,Mt.max[Bt]=ri.boundingBox.max,Mt.resolution[Bt]=ri.resolution,Mt.intensity[Bt]=ri.intensity,Bt++);for(let ri in Mt)Mt[ri].length=Bt;Wt.probesSH.value=Mt.textures,Wt.probesMin.value=Mt.min,Wt.probesMax.value=Mt.max,Wt.probesResolution.value=Mt.resolution,Wt.probesIntensity.value=Mt.intensity}Ar.upload(F,td(Ee),Wt,Xe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ar.upload(F,td(Ee),Wt,Xe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(F,"center",V.center),ct.setValue(F,"modelViewMatrix",V.modelViewMatrix),ct.setValue(F,"normalMatrix",V.normalMatrix),ct.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Mt=H.uniformsGroups;for(let Bt=0,ri=Mt.length;Bt<ri;Bt++){let sd=Mt[Bt];me.update(sd,Qt),me.bind(sd,Qt)}}return Qt}function Sm(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function bm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,P,W){let H=Be.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Be.get(M.texture).__webglTexture=P,Be.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let W=Be.get(M);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,W=0){Q=M,$=P,z=W;let H=null,V=!1,he=!1;if(M){let ue=Be.get(M);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,ue.__webglFramebuffer),fe.copy(M.viewport),Me.copy(M.scissor),Ke=M.scissorTest,le.viewport(fe),le.scissor(Me),le.setScissorTest(Ke),q=-1;return}else if(ue.__webglFramebuffer===void 0)Xe.setupRenderTarget(M);else if(ue.__hasExternalTextures)Xe.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let He=M.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&Be.has(He)&&(M.width!==He.image.width||M.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(M)}}let ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);let Ie=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ie[P])?H=Ie[P][W]:H=Ie[P],V=!0):M.samples>0&&Xe.useMultisampledRTT(M)===!1?H=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ie)?H=Ie[W]:H=Ie,fe.copy(M.viewport),Me.copy(M.scissor),Ke=M.scissorTest}else fe.copy(Oe).multiplyScalar(ye).round(),Me.copy(pt).multiplyScalar(ye).round(),Ke=bt;if(W!==0&&(H=N),le.bindFramebuffer(F.FRAMEBUFFER,H)&&le.drawBuffers(M,H),le.viewport(fe),le.scissor(Me),le.setScissorTest(Ke),V){let ue=Be.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,W)}else if(he){let ue=P;for(let ve=0;ve<M.textures.length;ve++){let Ie=Be.get(M.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,Ie.__webglTexture,W,ue)}}else if(M!==null&&W!==0){let ue=Be.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,W)}q=-1};function id(M){let P=Be.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=Tt.textureFormatReadable(M.format),P.__typeReadable=Tt.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,W,H,V,he,we,ue=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ie=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ve);try{let He=M.textures[ue],st=He.format,Te=He.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let je=id(He);if(je.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-H&&W>=0&&W<=M.height-V&&F.readPixels(P,W,H,V,se.convert(st),se.convert(Te),he)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(M,P,W,H,V,he,we,ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve)if(P>=0&&P<=M.width-H&&W>=0&&W<=M.height-V){let Ie=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ve);let He=M.textures[ue],st=He.format,Te=He.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let je=id(He);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(P,W,H,V,se.convert(st),se.convert(Te),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);let yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wf(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ct),F.deleteSync(yt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,W=0){let H=Math.pow(2,-W),V=Math.floor(M.image.width*H),he=Math.floor(M.image.height*H),we=P!==null?P.x:0,ue=P!==null?P.y:0;Xe.setTexture2D(M,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,we,ue,V,he),le.unbindTexture()},this.copyTextureToTexture=function(M,P,W=null,H=null,V=0,he=0){let we,ue,ve,Ie,He,st,Te,je,Ct,yt=M.isCompressedTexture?M.mipmaps[he]:M.image;if(W!==null)we=W.max.x-W.min.x,ue=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Ie=W.min.x,He=W.min.y,st=W.isBox3?W.min.z:0;else{let ct=Math.pow(2,-V);we=Math.floor(M.width*ct),ue=Math.floor(M.height*ct),M.isDataArrayTexture?ve=yt.depth:M.isData3DTexture?ve=Math.floor(yt.depth*ct):ve=1,Ie=0,He=0,st=0}H!==null?(Te=H.x,je=H.y,Ct=H.z):(Te=0,je=0,Ct=0);let xt=se.convert(P.format),jt=se.convert(P.type),Ee;P.isData3DTexture?(Xe.setTexture3D(P,0),Ee=F.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Xe.setTexture2DArray(P,0),Ee=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(P,0),Ee=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,P.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,P.unpackAlignment);let cn=le.getParameter(F.UNPACK_ROW_LENGTH),ht=le.getParameter(F.UNPACK_IMAGE_HEIGHT),ps=le.getParameter(F.UNPACK_SKIP_PIXELS),Qt=le.getParameter(F.UNPACK_SKIP_ROWS),$a=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,yt.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Ie),le.pixelStorei(F.UNPACK_SKIP_ROWS,He),le.pixelStorei(F.UNPACK_SKIP_IMAGES,st);let ki=M.isDataArrayTexture||M.isData3DTexture,ms=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let ct=Be.get(M),Wt=Be.get(P),Zn=Be.get(ct.__renderTarget),Mt=Be.get(Wt.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,Zn.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Bt=0;Bt<ve;Bt++)ki&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,V,st+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(P).__webglTexture,he,Ct+Bt)),F.blitFramebuffer(Ie,He,Ie+we,He+ue,Te,je,Te+we,je+ue,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Be.has(M)){let ct=Be.get(M),Wt=Be.get(P);le.bindFramebuffer(F.READ_FRAMEBUFFER,B),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Zn=0;Zn<ve;Zn++)ki?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.__webglTexture,V,st+Zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,V),ms?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.__webglTexture,he,Ct+Zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Wt.__webglTexture,he),V!==0?F.blitFramebuffer(Ie,He,Ie+we,He+ue,Te,je,Te+we,je+ue,F.COLOR_BUFFER_BIT,F.NEAREST):ms?F.copyTexSubImage3D(Ee,he,Te,je,Ct+Zn,Ie,He,we,ue):F.copyTexSubImage2D(Ee,he,Te,je,Ie,He,we,ue);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ms?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Ee,he,Te,je,Ct,we,ue,ve,xt,jt,yt.data):P.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,he,Te,je,Ct,yt.width,yt.height,ve,xt,yt.data):F.texSubImage3D(Ee,he,Te,je,Ct,we,ue,ve,xt,jt,yt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,Te,je,we,ue,xt,jt,yt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,Te,je,yt.width,yt.height,xt,yt.data):F.texSubImage2D(F.TEXTURE_2D,he,Te,je,we,ue,xt,jt,yt);le.pixelStorei(F.UNPACK_ROW_LENGTH,cn),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),le.pixelStorei(F.UNPACK_SKIP_PIXELS,ps),le.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),le.pixelStorei(F.UNPACK_SKIP_IMAGES,$a),he===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&F.generateMipmap(Ee),le.unbindTexture()},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&Xe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xe.setTextureCube(M,0):M.isData3DTexture?Xe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xe.setTexture2DArray(M,0):Xe.setTexture2D(M,0),le.unbindTexture()},this.resetState=function(){$=0,z=0,Q=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var cp={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},ts=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Zh(e)}),this.register(function(e){return new Jh(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new tu(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new iu(e)}),this.register(function(e){return new Kh(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new lu(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new $h,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},et={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Xh="KHR_mesh_quantization",Pn={};Pn[St]=et.NEAREST;Pn[br]=et.NEAREST_MIPMAP_NEAREST;Pn[wa]=et.NEAREST_MIPMAP_LINEAR;Pn[Nt]=et.LINEAR;Pn[rl]=et.LINEAR_MIPMAP_NEAREST;Pn[An]=et.LINEAR_MIPMAP_LINEAR;Pn[Hn]=et.CLAMP_TO_EDGE;Pn[wn]=et.REPEAT;Pn[sr]=et.MIRRORED_REPEAT;var hp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},hv=new Ce,up=12,uv=1179937895,dv=2,dp=8,fv=1313821514,pv=5130562;function Ni(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function mv(i){return new TextEncoder().encode(i).buffer}function gv(i){return Ni(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function xv(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let a;i.itemSize>4?a=i.array[s*i.itemSize+r]:(r===0?a=i.getX(s):r===1?a=i.getY(s):r===2?a=i.getZ(s):r===3&&(a=i.getW(s)),i.normalized===!0&&(a=rn.normalize(a,i.array))),n.min[r]=Math.min(n.min[r],a),n.max[r]=Math.max(n.max[r],a)}return n}function fp(i){return Math.ceil(i/4)*4}function qh(i,e=0){let t=fp(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function Yh(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function _v(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var $h=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,a=s.json;n=s.options;let o=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(o),u=Object.keys(l);if(h.length>0&&(a.extensionsUsed=h),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),n.copyright&&(a.asset.copyright=n.copyright),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let f=qh(d.result),m=new DataView(new ArrayBuffer(dp));m.setUint32(0,f.byteLength,!0),m.setUint32(4,pv,!0);let _=qh(mv(JSON.stringify(a)),32),p=new DataView(new ArrayBuffer(dp));p.setUint32(0,_.byteLength,!0),p.setUint32(4,fv,!0);let g=new ArrayBuffer(up),S=new DataView(g);S.setUint32(0,uv,!0),S.setUint32(4,dv,!0);let T=up+p.byteLength+_.byteLength+m.byteLength+f.byteLength;S.setUint32(8,T,!0);let b=new Blob([g,p,_,m,f],{type:"application/octet-stream"}),E=new FileReader;E.readAsArrayBuffer(b),E.onloadend=function(){t(E.result)}}}else if(a.buffers&&a.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let f=d.result;a.buffers[0].uri=f,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in r.gltfExtensions)t.extensions[a]=r.gltfExtensions[a],s[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new L;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new L;for(let r=0,a=n.count;r<a;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(f){return f.colorSpace===$t?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof $i&&(e=await this.decompressTextureAsync(e)),t instanceof $i&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,a=Math.max(s?s.width:0,r?r.width:0),o=Math.max(s?s.height:0,r?r.height:0),l=Yh();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let h=c.getImageData(0,0,a,o);if(s){c.drawImage(s,0,0,a,o);let f=n(e),m=c.getImageData(0,0,a,o).data;for(let _=2;_<m.length;_+=4)h.data[_]=f(m[_]/256)*256}if(r){c.drawImage(r,0,0,a,o);let f=n(t),m=c.getImageData(0,0,a,o).data;for(let _=1;_<m.length;_+=4)h.data[_]=f(m[_]/256)*256}c.putImageData(h,0,0);let d=(e||t).clone();return d.source=new Ai(l),d.colorSpace=ii,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async buildNormalMapTextureAsync(e,t,n){e instanceof $i&&(e=await this.decompressTextureAsync(e));let s=e.image,r=Yh();r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0,r.width,r.height);let o=a.getImageData(0,0,r.width,r.height),l=o.data;for(let h=0;h<l.length;h+=4)t&&(l[h+0]=255-l[h+0]),n&&(l[h+1]=255-l[h+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new Ai(r),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case et.BYTE:case et.UNSIGNED_BYTE:o=1;break;case et.SHORT:case et.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;r===et.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=fp(s*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let m=n;m<n+s;m++){for(let _=0;_<e.itemSize;_++){let p;e.itemSize>4?p=e.array[m*e.itemSize+_]:(_===0?p=e.getX(m):_===1?p=e.getY(m):_===2?p=e.getZ(m):_===3&&(p=e.getW(m)),e.normalized===!0&&(p=rn.normalize(p,e.array))),t===et.FLOAT?h.setFloat32(u,p,!0):t===et.INT?h.setInt32(u,p,!0):t===et.UNSIGNED_INT?h.setUint32(u,p,!0):t===et.SHORT?h.setInt16(u,p,!0):t===et.UNSIGNED_SHORT?h.setUint16(u,p,!0):t===et.BYTE?h.setInt8(u,p):t===et.UNSIGNED_BYTE&&h.setUint8(u,p),u+=o}u%l!==0&&(u+=l-u%l)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(d.target=r),r===et.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,a.bufferViews.push(d),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let a=qh(r.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,s(n.bufferViews.push(o)-1)}})}processAccessor(e,t,n,s){let r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=et.FLOAT;else if(e.array.constructor===Int32Array)o=et.INT;else if(e.array.constructor===Uint32Array)o=et.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=et.SHORT;else if(e.array.constructor===Uint16Array)o=et.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=et.BYTE;else if(e.array.constructor===Uint8Array)o=et.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let l=xv(e,n,s),c;t!==void 0&&(c=e===t.index?et.ELEMENT_ARRAY_BUFFER:et.ARRAY_BUFFER);let h=this.processBufferView(e,o,n,s,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:o,count:s,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,a=r.cache,o=r.json,l=r.options,c=r.pending;a.images.has(e)||a.images.set(e,{});let h=a.images.get(e),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];o.images||(o.images=[]);let d={mimeType:s},f=Yh();f.width=Math.min(e.width,l.maxTextureSize),f.height=Math.min(e.height,l.maxTextureSize);let m=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(m.translate(0,f.height),m.scale(1,-1)),e.data!==void 0){t!==In&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let p=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<p.length;g+=4)p[g+0]=e.data[g+0],p[g+1]=e.data[g+1],p[g+2]=e.data[g+2],p[g+3]=e.data[g+3];m.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(_v(f,s).then(p=>r.processBufferViewImage(p)).then(p=>{d.bufferView=p})):d.uri=hr.getDataURL(f,s);let _=o.images.push(d)-1;return h[u]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Pn[e.magFilter],minFilter:Pn[e.minFilter],wrapS:Pn[e.wrapS],wrapT:Pn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof $i&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),l={sampler:this.processSampler(e)};a==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(e,l)});let c=r.textures.push(l)-1;return s.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,s=this.json,r=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+r:e.uuid;if(n.materials.has(a))return n.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;s.materials||(s.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(Ni(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let h=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),u={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(u,h),o.pbrMetallicRoughness.metallicRoughnessTexture=u}if(e.map){let h={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(h,e.map),o.pbrMetallicRoughness.baseColorTexture=h}if(e.emissive){let h=e.emissive;if(Math.max(h.r,h.g,h.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let d={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(d,e.emissiveMap),o.emissiveTexture=d}}if(e.normalMap){let h=e.normalScale,u=h.x<0,d=r?h.y<0:h.y>0,f=e.normalMap;if(u||d){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let _=n.normalMaps.get(e.normalMap),p=`${u}:${d}`;_[p]===void 0&&(_[p]=await this.buildNormalMapTextureAsync(e.normalMap,u,d)),f=_[p]}let m={index:await this.processTextureAsync(f),texCoord:e.normalMap.channel};Math.abs(h.x)!==1&&(m.scale=Math.abs(h.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let h={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(h.strength=e.aoMapIntensity),this.applyTextureTransform(h,e.aoMap),o.occlusionTexture=h}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===sn&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(e,o)});let c=s.materials.push(o)-1;return n.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let b=0,E=e.material.length;b<E;b++)s.push(e.material[b].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let a=e.geometry,o;e.isLineSegments?o=et.LINES:e.isLineLoop?o=et.LINE_LOOP:e.isLine?o=et.LINE_STRIP:e.isPoints?o=et.POINTS:o=e.material.wireframe?et.LINES:et.TRIANGLES;let l={},c={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=a.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let m=null;for(let b in a.attributes){if(b.slice(0,5)==="morph")continue;let E=a.attributes[b];if(b=d[b]||b.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(b)&&!b.startsWith("_")&&(b="_"+b),t.attributes.has(this.getUID(E))){c[b]=t.attributes.get(this.getUID(E));continue}m=null;let x=E.array;b==="JOINTS_0"&&!(x instanceof Uint16Array)&&!(x instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=ts.Utils.toTypedBufferAttribute(E,Uint16Array)):(x instanceof Uint32Array||x instanceof Int32Array)&&!b.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${b}" converted to type FLOAT.`),m=ts.Utils.toTypedBufferAttribute(E,Float32Array));let y=this.processAccessor(m||E,a);y!==null&&(b.startsWith("_")||this.detectMeshQuantization(b,E),c[b]=y,t.attributes.set(this.getUID(E),y))}if(f!==void 0&&a.setAttribute("normal",f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let b=[],E=[],w={};if(e.morphTargetDictionary!==void 0)for(let x in e.morphTargetDictionary)w[e.morphTargetDictionary[x]]=x;for(let x=0;x<e.morphTargetInfluences.length;++x){let y={},C=!1;for(let R in a.morphAttributes){if(R!=="position"&&R!=="normal"){C||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),C=!0);continue}let U=a.morphAttributes[R][x],O=R.toUpperCase(),N=a.attributes[R];if(t.attributes.has(this.getUID(U,!0))){y[O]=t.attributes.get(this.getUID(U,!0));continue}let B=U.clone();if(!a.morphTargetsRelative)for(let G=0,$=U.count;G<$;G++)for(let z=0;z<U.itemSize;z++)z===0&&B.setX(G,U.getX(G)-N.getX(G)),z===1&&B.setY(G,U.getY(G)-N.getY(G)),z===2&&B.setZ(G,U.getZ(G)-N.getZ(G)),z===3&&B.setW(G,U.getW(G)-N.getW(G));y[O]=this.processAccessor(B,a),t.attributes.set(this.getUID(N,!0),y[O])}u.push(y),b.push(e.morphTargetInfluences[x]),e.morphTargetDictionary!==void 0&&E.push(w[x])}l.weights=b,E.length>0&&(l.extras={},l.extras.targetNames=E)}let _=Array.isArray(e.material);if(_&&a.groups.length===0)return null;let p=!1;if(_&&a.index===null){let b=[];for(let E=0,w=a.attributes.position.count;E<w;E++)b[E]=E;a.setIndex(b),p=!0}let g=_?e.material:[e.material],S=_?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let b=0,E=S.length;b<E;b++){let w={mode:o,attributes:c};if(this.serializeUserData(a,w),u.length>0&&(w.targets=u),a.index!==null){let y=this.getUID(a.index);(S[b].start!==void 0||S[b].count!==void 0)&&(y+=":"+S[b].start+":"+S[b].count),t.attributes.has(y)?w.indices=t.attributes.get(y):(w.indices=this.processAccessor(a.index,a,S[b].start,S[b].count),t.attributes.set(y,w.indices)),w.indices===null&&delete w.indices}let x=await this.processMaterialAsync(g[S[b].materialIndex],a);x!==null&&(w.material=x),h.push(w)}p===!0&&a.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(b){b.writeMesh&&b.writeMesh(e,l)});let T=n.meshes.push(l)-1;return t.meshes.set(r,T),T}detectMeshQuantization(e,t){if(this.extensionsUsed[Xh])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];cp[s]&&cp[s].includes(n)&&(this.extensionsUsed[Xh]=!0,this.extensionsRequired[Xh]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:rn.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.name),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=ts.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,a=[],o=[];for(let c=0;c<r.length;++c){let h=r[c],u=ut.parseTrackName(h.name),d=ut.findNode(t,u.nodeName),f=hp[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let m=1,_=h.values.length/h.times.length;f===hp.morphTargetInfluences&&(_/=d.morphTargetInfluences.length);let p;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(p="CUBICSPLINE",_/=3):h.getInterpolation()===Ms?p="STEP":p="LINEAR",o.push({input:this.processAccessor(new Ze(h.times,m)),output:this.processAccessor(new Ze(h.values,_)),interpolation:p}),a.push({sampler:o.length-1,target:{node:s.get(d),path:f}})}let l={name:e.name||"clip_"+n.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(r.bones.length*16),c=new at;for(let u=0;u<r.bones.length;++u)o.push(n.get(r.bones[u])),c.copy(r.boneInverses[u]),c.multiply(e.bindMatrix).toArray(l,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Ze(l,16)),joints:o,skeleton:n.get(a)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(n.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Ni(o,[0,0,0,1])||(r.rotation=o),Ni(l,[0,0,0])||(r.translation=l),Ni(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),gv(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(r)-1;if(s.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&o.push(u)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),a}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,s=this.nodeMap,r=e.pivot,a={},o=e.quaternion.toArray(),l=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],c=e.scale.toArray();Ni(o,[0,0,0,1])||(a.rotation=o),Ni(l,[0,0,0])||(a.translation=l),Ni(c,[1,1,1])||(a.scale=c),a.extras={pivot:r.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let h=t.nodes.push(a)-1;s.set(e,h);let u={},d=[-r.x,-r.y,-r.z];if(Ni(d,[0,0,0])||(u.translation=d),e.isMesh||e.isLine||e.isPoints){let _=await this.processMeshAsync(e);_!==null&&(u.mesh=_)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let m=[t.nodes.push(u)-1];if(e.children.length>0){let _=[];for(let p=0,g=e.children.length;p<g;p++){let S=e.children[p];if(S.visible||n.onlyVisible===!1){let T=await this.processNodeAsync(S);T!==null&&_.push(T)}}_.length>0&&(u.children=_)}return a.children=m,await this._invokeAllAsync(function(_){_.writeNode&&_.writeNode(e,a)}),h}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new Ci;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof Ci?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);if(e.length===1)for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);else for(let s=0;s<e.length;s++){let r=t.animations[s]||[];for(let a=0;a<r.length;++a)this.processAnimation(r[a],e[s])}await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Zh=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let o=s.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Jh=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Kh=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(a,e.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(a,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(a,e.clearcoatNormalMap),r.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},jh=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Qh=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(a,e.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(a,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},eu=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(a,e.transmissionMap),r.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},tu=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(a,e.thicknessMap),r.thicknessTexture=a}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},nu=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},iu=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(hv)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let a={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(a,e.specularIntensityMap),r.specularTexture=a}if(e.specularColorMap){let a={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(a,e.specularColorMap),r.specularColorTexture=a}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},su=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let a={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(a,e.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(a,e.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ru=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let a={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(a,e.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},au=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ou=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let a={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(a,e.bumpMap),r.bumpTexture=a}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},lu=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),a=new Float32Array(s.count*4),o=new Float32Array(s.count*3),l=s.instanceColor?new Float32Array(s.count*3):null,c=new at,h=new L,u=new xn,d=new L,f=new Ce;for(let _=0;_<s.count;_++)s.getMatrixAt(_,c),c.decompose(h,u,d),h.toArray(r,_*3),u.toArray(a,_*4),d.toArray(o,_*3),l!==null&&(s.getColorAt(_,f),f.toArray(l,_*3));let m={TRANSLATION:n.processAccessor(new Ze(r,3)),ROTATION:n.processAccessor(new Ze(a,4)),SCALE:n.processAccessor(new Ze(o,3))};l!==null&&(m._COLOR_0=n.processAccessor(new Ze(l,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:m},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};ts.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),a=i.createInterpolant(new i.ValueBufferType(n)),o;if(i.times.length===0){s[0]=e;for(let l=0;l<n;l++)r[l]=0;o=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(a.evaluate(e),0),r.set(i.values,n),o=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(a.evaluate(e),i.values.length),o=s.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){s.set(i.times.slice(0,l+1),0),s[l+1]=e,s.set(i.times.slice(l+1),l+2),r.set(i.values.slice(0,(l+1)*n),0),r.set(a.evaluate(e),(l+1)*n),r.set(i.values.slice((l+1)*n),(l+2)*n),o=l+1;break}}return i.times=s,i.values=r,o},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let a=s[r],o=ut.parseTrackName(a.name),l=ut.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(rr)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[o.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let u;if(n[l.uuid]===void 0){u=a.clone();let f=new u.ValueBufferType(c*u.times.length);for(let m=0;m<u.times.length;m++)f[m*c+h]=u.values[m];u.name=(o.nodeName||"")+".morphTargetInfluences",u.values=f,n[l.uuid]=u,t.push(u);continue}let d=a.createInterpolant(new a.ValueBufferType(1));u=n[l.uuid];for(let f=0;f<u.times.length;f++)u.values[f*c+h]=d.evaluate(u.times[f]);for(let f=0;f<a.times.length;f++){let m=this.insertKeyframe(u,a.times[f]);u.values[m*c+h]=a.values[f]}}return i.tracks=t,i},toTypedBufferAttribute:function(i,e){let t=new Ze(new e(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let n=0,s=i.count;n<s;n++)for(let r=0;r<i.itemSize;r++)t.setComponent(n,r,i.getComponent(n,r));return t}};var hu=512,mp=32,pp=new ft;function yv(i,e){let t=i.value;Object.defineProperty(i,"value",{get:()=>t,set:n=>{Vn(e),t=n}})}var Ua=class i extends _t{constructor(){let e=i.SkyShader,t=new fn({name:e.name,uniforms:Vl.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Kt,depthWrite:!1});super(new dn(1,1,1),t),yv(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new un(hu,hu,{type:Cn,format:Er,depthBuffer:!1,generateMipmaps:!0,minFilter:An,magFilter:Nt,wrapS:wn,wrapT:wn});let n=new gt;n.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new mt([0,2,0,0,2,0],2)),this._noiseMesh=new _t(n,new fn({name:cu.name,vertexShader:cu.vertexShader,fragmentShader:cu.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let s=new ws(-1,1,1,-1,0,1),r=this._noiseTarget,a=this._noiseMesh,o=!0;t.uniforms.noiseMap.value=r.texture,t.onBeforeRender=function(c,h,u){o===!0&&(o=!1,l(c,u)),c.getCurrentViewport(pp),t.uniforms.pixelAngle.value=2/(u.projectionMatrix.elements[5]*pp.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(u.matrixWorld,2).negate()};function l(c,h){let u=c.getRenderTarget(),d=c.getActiveCubeFace(),f=c.getActiveMipmapLevel(),m=c.xr.enabled,_=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(a,s),c.xr.enabled=m,c.shadowMap.autoUpdate=_,c.setRenderTarget(u,d,f);let p=h.viewport;p!==void 0&&c.state.viewport(p)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},cu={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${mp}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};Ua.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new Ce(.451084,.681483,1)},mieAlbedo:{value:new Ce(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new Ce(.3125,1,.04375)},sunPosition:{value:new L},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new L(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${hu}.0;
		const float NOISE_CELLS = ${mp}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};It.DEFAULT_UP.set(0,0,1);var xp=async i=>{for(let e=0;;e++)try{return await i()}catch(t){if(e===3)throw t;await new Promise(n=>setTimeout(n,600*(e+1)))}},gp=(i,e)=>xp(async()=>{let t=await fetch(i);if(!t.ok)throw new Error(i);return t[e]()});async function _p(i,e){let[t,n]=await Promise.all([gp(i+"kit.json?v=2","json"),gp(i+"kit.bin?v=2","arrayBuffer")]);e(.4);let s=new ua,r=["concrete","plaster","brick","wood","panel","black","marble","tile","corrugated","steel","asphalt","grass"],a=0,o=async(u,d)=>{let f=await xp(()=>s.loadAsync(i+"tex/"+u+".jpg?v=2"));return f.wrapS=f.wrapT=wn,f.flipY=!1,f.anisotropy=8,d&&(f.colorSpace=$t),e(.4+.6*(++a/(r.length*2))),f},l={steel:[.32,.85],marble:[.18,0],tile:[.22,0],black:[.42,.1],panel:[.45,.35],corrugated:[.45,.55]},c={};await Promise.all(r.map(async u=>{let[d,f]=await Promise.all([o(u,!0),o(u+"_n")]),[m,_]=l[u]||[.85,0];c[u]=new Jt({map:d,normalMap:f,roughness:m,metalness:_,vertexColors:!0})})),c.glass=new Jt({color:10465981,roughness:.04,metalness:.3,transparent:!0,opacity:.3,side:sn,depthWrite:!1,envMapIntensity:1.6}),c.light=new Jt({color:16777215,emissive:16777215,emissiveIntensity:1.2});let h={};for(let u of t.pieces)u.geo=u.parts.map(([d,f,m,_])=>{let p=new gt,g=new Int16Array(n,f,m*4),S=new Int8Array(n,f+m*8,m*4),T=new Float32Array(n,f+m*12,m*2),b=new Uint16Array(n,f+m*20,_),E=new Float32Array(m*3),w=new Float32Array(m*3),x=new Float32Array(m*3);for(let y=0;y<m;y++)for(let C=0;C<3;C++)E[y*3+C]=g[y*4+C]/2e3,w[y*3+C]=S[y*4+C]/127,x[y*3+C]=g[y*4+3]/32767;return p.setAttribute("position",new Ze(E,3)),p.setAttribute("normal",new Ze(w,3)),p.setAttribute("color",new Ze(x,3)),p.setAttribute("uv",new Ze(T,2)),p.setIndex(new Ze(b,1)),p.normalizeNormals(),[d,p]}),h[u.id]=u;return{pieces:h,slots:t.slots,mats:c,material:(u,d)=>c[u==="A"?d:t.slots[u]]}}var Kl=class{constructor(e,t,n){this.kit=t,this.phone=n;let s=this.renderer=new $l({canvas:e,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.5:2)),s.toneMapping=Ma,s.shadowMap.enabled=!0,this.scene=new Ci,this.camera=new nn(50,1,.1,3e4),this.scene.fog=new Qr(16777215,.0042),this.sky=new Ua,this.sky.scale.setScalar(28e3);let r=this.sky.material;r.vertexShader=r.vertexShader.replace("vWorldPosition = worldPosition.xyz","vWorldPosition = worldPosition.xzy").replace("normalize( sunPosition )","normalize( sunPosition.xzy )"),r.fragmentShader=r.fragmentShader.replace("vWorldPosition - cameraPosition","vWorldPosition - cameraPosition.xzy").replace("dot( direction, cameraDirection )","dot( direction, cameraDirection.xzy )").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb += mix(vec3(.034,.045,.075),vec3(.006,.01,.024),smoothstep(0.,.6,direction.y));
#include <tonemapping_fragment>`),this.scene.add(this.sky),this.sun=new ga(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(n?1536:3072),this.sun.shadow.normalBias=.04,this.sun.shadow.bias=-3e-4;let a=this.sun.shadow.camera;a.near=1,a.far=260,this.scene.add(this.sun,this.sun.target),this.fill=new da(16777215,5592405,.5),this.fill.position.set(0,0,1),this.scene.add(this.fill),this.pmrem=new Rr(s),this.envScene=new Ci,this.lamps=Array.from({length:n?5:10},()=>{let o=new ma(16773597,0,24,1.7);return this.scene.add(o),o}),this.batches=new Map,this.holder=new zt,this.scene.add(this.holder),this.ground(),this.grid(),this.glow(),this.time(17.6)}ground(){let e=this.kit.mats.asphalt.map.clone(),t=this.kit.mats.asphalt.normalMap.clone();e.repeat.setScalar(400),t.repeat.setScalar(400);let n=this.floor=new _t(new ti(1600,1600),new Jt({map:e,normalMap:t,normalScale:new ke(.45,.45),roughness:.92,color:14211292}));n.position.z=-.02,n.receiveShadow=!0,this.scene.add(n)}glow(){let e=document.createElement("canvas"),t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);e.width=e.height=64,n.addColorStop(0,"rgba(255,255,255,.75)"),n.addColorStop(.2,"rgba(255,255,255,.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new sa(e),r=(o,l,c)=>{let h=new Yi(new gt,new gr({map:s,size:o,color:l,sizeAttenuation:c,transparent:!0,depthWrite:!1,blending:va,fog:!1}));return h.frustumCulled=!1,this.scene.add(h),h};this.halos=r(4.5,16771532,!0),this.stars=r(3,16777215,!1);let a=[];for(let o=0;o<700;o++){let l=Math.random()*6.283,c=Math.random()**1.2*.96+.04,h=Math.sqrt(1-c*c);a.push(Math.cos(l)*h*13e3,Math.sin(l)*h*13e3,c*13e3)}this.stars.geometry.setAttribute("position",new mt(a,3))}grid(){let e=new fn({transparent:!0,depthWrite:!1,uniforms:{c:{value:new ke},k:{value:1}},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"varying vec3 w;uniform vec2 c;uniform float k;float g(float s,float t){vec2 q=w.xy/s,f=abs(fract(q-.5)-.5)/fwidth(q);return 1.-min(min(f.x,f.y)/t,1.);}void main(){float d=1.-smoothstep(12.,46.,distance(w.xy,c));float a=max(g(1.,1.)*.12,g(4.,1.3)*.36)*d*k;if(a<.004)discard;gl_FragColor=vec4(vec3(1.),a);}"});this.lines=new _t(new ti(120,120),e),this.lines.renderOrder=3,this.scene.add(this.lines)}time(e){this.hour=e;let t=Math.sin((e-5.5)/13.5*Math.PI)*(e<5.5||e>19?40:62),n=rn.degToRad((e-6)*14-60),s=rn.degToRad(Math.max(t,-6)),r=rn.smoothstep(t,-5,14),a=1-rn.smoothstep(t,4,32),o=this.dir=new L(Math.cos(s)*Math.cos(n),Math.cos(s)*Math.sin(n),Math.sin(s)),l=this.sky.material.uniforms;l.sunPosition.value.copy(o),l.rayleigh.value=1+a*1.4,l.mieCoefficient.value=.006+a*.008,l.mieDirectionalG.value=.8,l.cloudCoverage.value=.4,l.cloudDensity.value=.4;let c=new L(-.4,-.5,.75).normalize();this.light=t>1?o:c,this.sun.color.setHSL(.085,.75*a*r,.5+.5*(1-a*.42)),this.sun.intensity=t>1?6*rn.smoothstep(t,0,18)+.5:1.1,t<=1&&this.sun.color.set(11452384),this.fill.intensity=1.1-r*.85,this.fill.color.set(r>.5?14674431:9413320),this.fill.groundColor.set(5920595),this.renderer.toneMappingExposure=.46+(1-r)*.5;let h=new Ce(1317414).lerp(new Ce(12174546),r).lerp(new Ce(13082496),a*r*.55);this.scene.fog.color.copy(h),this.dark=1-rn.smoothstep(t,-2,16),this.map?.look(this.map.clay.value,this.dark),this.halos.material.opacity=this.dark,this.stars.material.opacity=rn.smoothstep(this.dark,.8,1),this.halos.visible=this.dark>.05&&this.studio!==!1,this.stars.visible=this.dark>.8&&this.studio!==!1,this.kit.mats.light.emissiveIntensity=1.4+this.dark*3.4,clearTimeout(this.envTimer),this.envTimer=setTimeout(()=>this.env(),this.envRT?90:0),this.studio===!1?(this.sun.color.set(16777215),this.sun.intensity=2.1,this.light=new L(-.62,-.38,.5).normalize(),this.fill.color.set(16777215),this.fill.groundColor.set(3158586),this.fill.intensity=.75,this.scene.fog.color.set(526602),this.scene.background=new Ce(526602),this.renderer.toneMappingExposure=1.3,this.sky.visible=!1):(this.sky.visible=!0,this.scene.background=null),this.lampsDirty=!0,this.dirty=!0}env(){let e=this.sky.visible;this.sky.visible=!0,this.envScene.add(this.sky);let t=this.pmrem.fromScene(this.envScene,0,.1,4e4);this.scene.add(this.sky),this.sky.visible=e,this.scene.environment=t.texture,this.scene.environmentIntensity=this.studio===!1?.12:1.1-(1-this.dark)*.55,this.envRT?.dispose(),this.envRT=t,this.dirty=!0}sync(e){let t=new Map;for(let s of e){let r=s.p+"|"+s.f,a=t.get(r);a||t.set(r,a=[]),a.push(s)}for(let[s,r]of this.batches)t.has(s)||(r.meshes.forEach(a=>{this.holder.remove(a),a.dispose()}),this.batches.delete(s));let n=new at;for(let[s,r]of t){let a=this.batches.get(s),[o,l]=s.split("|");if(!a||a.cap<r.length){a?.meshes.forEach(h=>{this.holder.remove(h),h.dispose()});let c=Math.max(8,Math.ceil(r.length*1.6));a={cap:c,meshes:this.kit.pieces[o].geo.map(([h,u])=>{let d=new Ii(u,this.kit.material(h,l),c);return d.castShadow=h!=="G",d.receiveShadow=h!=="E",d.userData.key=s,d.frustumCulled=!1,this.holder.add(d),d})},this.batches.set(s,a)}a.list=r,r.forEach((c,h)=>{wv(n,c),a.meshes.forEach(u=>u.setMatrixAt(h,n))}),a.meshes.forEach(c=>{c.count=r.length,c.instanceMatrix.needsUpdate=!0,c.boundingSphere=null})}this.lit=e.filter(s=>this.kit.pieces[s.p].light).map(s=>{let[r,a,o]=this.kit.pieces[s.p].light,l=s.r*Math.PI/180;return new L(s.x+r*Math.cos(l)-a*Math.sin(l),s.y+r*Math.sin(l)+a*Math.cos(l),s.z+o)}),this.halos.geometry.dispose(),this.halos.geometry=new gt().setFromPoints(this.lit.length?this.lit:[new L(0,0,-50)]),this.lampsDirty=!0,this.dirty=!0}hit(e){let t=e.intersectObject(this.holder,!0)[0];if(!t)return null;let n=this.batches.get(t.object.userData.key).list[t.instanceId],s=new at;return t.object.getMatrixAt(t.instanceId,s),{o:n,point:t.point,distance:t.distance,normal:t.face.normal.clone().transformDirection(s)}}ghost(e,t){let n=new zt;for(let[s,r]of this.kit.pieces[e].geo){let a=new _t(r,this.kit.material(s,t));a.castShadow=s!=="G",n.add(a)}return n.add(this.frame(e)),n}frame(e,t){let{min:n,max:s}=this.kit.pieces[e],r=new dn(s[0]-n[0]+.06,s[1]-n[1]+.06,s[2]-n[2]+.06);r.translate((s[0]+n[0])/2,(s[1]+n[1])/2,(s[2]+n[2])/2);let a=new zt;return a.add(new qi(new la(r),new ei({color:16777215,toneMapped:!1,depthTest:!t,transparent:!0}))),t&&a.add(new _t(r,new pr({color:16777215,transparent:!0,opacity:.13,depthWrite:!1}))),a.renderOrder=5,a}scale(e,t){this.scene.fog.density=e,Math.abs(this.camera.near-t)>t*.1&&(this.camera.near=t,this.camera.updateProjectionMatrix())}attach(e){this.map=e,this.floor.visible=!1,e.look(e.clay.value,this.dark),this.dirty=!0}quality(e){this.renderer.setPixelRatio(Math.min(devicePixelRatio,[1,1.5,2][e]));let t=[1024,2048,4096][e];this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.setScalar(t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.lampsDirty=this.dirty=!0}render(e,t){let n=rn.clamp(t*1.1,22,75),s=this.sun.shadow.camera;if(Math.abs((this.span||0)-n)>2&&(this.span=n,s.left=s.bottom=-n,s.right=s.top=n,s.updateProjectionMatrix()),this.sun.target.position.set(Math.round(e.x),Math.round(e.y),0),this.sun.position.copy(this.sun.target.position).addScaledVector(this.light,130),this.lampsDirty||!this.last||this.last.distanceTo(e)>3){this.last=e.clone(),this.lampsDirty=!1;let r=(this.lit||[]).map(a=>[a,a.distanceToSquared(e)]).sort((a,o)=>a[1]-o[1]);this.lamps.forEach((a,o)=>{let l=r[o];a.intensity=l?this.dark*85:0,l&&a.position.copy(l[0])})}this.sky.position.copy(this.camera.position),this.stars.position.copy(this.camera.position),this.renderer.render(this.scene,this.camera)}size(e,t){this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=Math.min(100,(this.fov||48)*(e<t?1.28:1)),this.camera.updateProjectionMatrix(),this.dirty=!0}},vv=new xn,Mv=new L(1,1,1),Sv=new L(0,0,1),bv=new L,wv=(i,e)=>i.compose(bv.set(e.x,e.y,e.z),vv.setFromAxisAngle(Sv,e.r*Math.PI/180),Mv);var Ev=[[.03,.04,.05],[.085,.115,.05],[.27,.2,.125],[.045,.08,.035],[.42,.34,.23],[.115,.115,.115]],Tv=[[.012,.013,.015],[.075,.077,.08],[.1,.102,.105],[.06,.062,.065],[.15,.152,.156],[.05,.051,.053]],Av=(i,e,t)=>rn.smoothstep(t,i,e);async function yp(i){let[e,t]=await Promise.all([fetch(i+"world.json?v=3").then(a=>{if(!a.ok)throw 0;return a.json()}),fetch(i+"world.bin.gz?v=3").then(a=>{if(!a.ok)throw 0;return a.arrayBuffer()})]),n=new Uint8Array(t),s=n[0]===31?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():t,r=(a,o)=>new o(s,...e.secs[a]);return{...e,h:r("h",Int16Array),kind:r("kind",Uint8Array),zone:r("zone",Uint8Array),nodes:r("nodes",Int16Array),ab:r("ab",Uint16Array),ea:r("ea",Uint8Array),build:r("build",Int16Array),lamps:r("lamps",Int16Array),signals:r("signals",Int16Array),track:r("rail",Int16Array)}}var jl=class{constructor(e,t,n){this.d=e,this.world=t,this.root=new zt,this.group=new zt,this.root.add(this.group),this.site=null,this.night={value:1},this.clay={value:1},this.clock={value:0},this.spot={value:new ft(0,0,0,-1)},[this.x0,this.y0,this.s,this.w,this.hh]=e.grid,this.level=n,this.terrain(),this.sea(),this.roads(),this.houses(),this.trees(),this.points(),this.traffic(),this.nearby=new zt,this.group.add(this.nearby),t.scene.add(this.root)}at(e,t){return this.d.h[Math.max(0,Math.min(this.hh-1,t))*this.w+Math.max(0,Math.min(this.w-1,e))]/32}height(e,t){let n=(e-this.x0)/this.s,s=(t-this.y0)/this.s,r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a;return o+l<1?this.at(r,a)*(1-o-l)+this.at(r+1,a)*o+this.at(r,a+1)*l:this.at(r+1,a+1)*(o+l-1)+this.at(r,a+1)*(1-o)+this.at(r+1,a)*(1-l)}node(e,t,n=60){let{nodes:s,ab:r,ea:a}=this.d,o=null,l=n*n;for(let c=0;c<r.length/2;c++){let h=r[c*2]*3,u=r[c*2+1]*3,d=s[h]/4,f=s[h+1]/4,m=s[u]/4-d,_=s[u+1]/4-f;if(Math.abs(d-e)>200||Math.abs(f-t)>200)continue;let p=Math.max(0,Math.min(1,((e-d)*m+(t-f)*_)/(m*m+_*_||1))),g=(d+m*p-e)**2+(f+_*p-t)**2;g<l&&(l=g,o={d:Math.sqrt(g),z:(s[h+2]+(s[u+2]-s[h+2])*p)/32,street:a[c*4+2]+a[c*4+3]*256,turn:Math.atan2(_,m)*180/Math.PI})}return o}describe(e,t){let n=this.node(e,t,18),s=this.node(e,t,260),r=Math.round((e-this.x0)/this.s),a=Math.round((t-this.y0)/this.s),o=r>=0&&a>=0&&r<this.w&&a<this.hh,l=o&&this.d.zone[a*this.w+r],c="",h=1e9;for(let[m,_,p]of this.d.streets){let g=(_-e)**2+(p-t)**2;g<h&&(h=g,c=m)}s?.street&&(c=this.d.streets[s.street-1]?.[0]||c);let u="",d=1e9;for(let[m,_,p]of this.d.postal){let g=(_-e)**2+(p-t)**2;g<d&&(d=g,u=m)}let f=!o||this.d.kind[a*this.w+r]===0;return{x:e,y:t,z:Math.max(f?0:-50,n&&Math.abs(n.z-this.height(e,t))<14?n.z:this.height(e,t)+.3),zone:l?this.d.zones[l-1][0]:f?"Pacific Ocean":"San Andreas",street:c,postal:u,water:f,turn:s?s.turn:0}}terrain(){let e=this.level>0?1:2,t=Math.floor((this.w-1)/e)+1,n=Math.floor((this.hh-1)/e)+1,s=new Float32Array(t*n*3),r=new Float32Array(t*n*3),a=new Float32Array(t*n*3),o=new Uint32Array((t-1)*(n-1)*6);this.tw=t,this.th=n,this.step=e;for(let u=0,d=0;u<n;u++)for(let f=0;f<t;f++,d+=3){let m=f*e,_=u*e,p=this.d.kind[_*this.w+m],g=((m*73^_*179)&31)/31*.16+.92,S=Math.min(1,(Math.abs(this.at(m+1,_)-this.at(m-1,_))+Math.abs(this.at(m,_+1)-this.at(m,_-1)))/34);s[d]=this.x0+m*this.s,s[d+1]=this.y0+_*this.s,s[d+2]=this.at(m,_);for(let T=0;T<3;T++)r[d+T]=(Ev[p][T]*(1-S*.6)+[.15,.125,.1][T]*S*.6)*g,a[d+T]=Tv[p][T]*g}for(let u=0,d=0;u<n-1;u++)for(let f=0;f<t-1;f++){let m=u*t+f;o.set([m,m+1,m+t,m+1,m+t+1,m+t],d),d+=6}let l=this.geo=new gt;l.setAttribute("position",new Ze(s,3)),l.setAttribute("color",new Ze(r,3)),l.setAttribute("tint",new Ze(a,3)),l.setIndex(new Ze(o,1)),l.computeVertexNormals(),this.original=s.slice();let c=new Jt({vertexColors:!0,roughness:1,envMapIntensity:.65});c.onBeforeCompile=u=>{Object.assign(u.uniforms,{clay:this.clay}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 tint;uniform float clay;varying vec3 gp;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb=mix(vColor.rgb,tint,clay);gp=position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gp;uniform float clay;float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.8+.28*n2(gp.xy*.11)+.16*n2(gp.xy*.9);float hz=gp.z/20.,fw=fwidth(hz);diffuseColor.rgb+=clay*.055*(1.-smoothstep(0.,1.3,abs(fract(hz-.5)-.5)/max(fw,1e-4)))*step(fw,.45)*step(3.,gp.z);`)};let h=this.land=new _t(l,c);h.receiveShadow=!0,h.frustumCulled=!1,this.group.add(h)}sea(){let t=new Uint8Array(65536);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=0,c=0;for(let[h,u,d,f]of[[1,2,1,0],[3,-1,.7,2],[-2,5,.5,4],[7,3,.3,1],[5,-9,.22,3],[-11,6,.16,5]]){let m=Math.cos((h*o+u*a)/128*6.2832+f)*d;l+=m*h/6,c+=m*u/6}t.set([128+l*34,128+c*34,255,255],(a*128+o)*4)}let n=this.ripple=new bs(t,128,128);n.wrapS=n.wrapT=wn,n.magFilter=Nt,n.minFilter=An,n.generateMipmaps=!0,n.repeat.setScalar(700),n.needsUpdate=!0,this.waterMat=new Jt({color:1780792,roughness:.22,metalness:.1,normalMap:n,normalScale:new ke(.35,.35)});let s=new _t(new ti(42e3,42e3),this.waterMat);s.position.set(250,1950,0);let r=new _t(new ti(3100,1500),this.waterMat.clone());r.material.normalMap=n.clone(),r.material.normalMap.repeat.setScalar(38),r.position.set(1e3,4150,30),this.water=[s,r],this.group.add(s,r)}roads(){let{nodes:e,ab:t,ea:n}=this.d,s=t.length/2,r=new Float32Array(s*12),a=new Float32Array(s*12),o=new Uint32Array(s*6);for(let p=0;p<s;p++){let g=t[p*2]*3,S=t[p*2+1]*3,T=n[p*4],b=n[p*4+1],E=Math.max(1,(T>>4)+(T&15)),w=(b&4)>0,x=E*(w?3.4:5)/2+(w?0:.8),y=e[g]/4,C=e[g+1]/4,R=e[g+2]/32,U=e[S]/4,O=e[S+1]/4,N=e[S+2]/32,B=Math.hypot(U-y,O-C)||1,G=(U-y)/B,$=(O-C)/B,z=x*.42,Q=.04+p%6*.012+(w?0:b&1?.16:.09),q=T>>4&&T&15?1:0,ee=(b&1?2:w?0:1)+q*.5;[[y-G*z,C-$*z,R,-1,-z],[y-G*z,C-$*z,R,1,-z],[U+G*z,O+$*z,N,-1,B+z],[U+G*z,O+$*z,N,1,B+z]].forEach(([fe,Me,Ke,J,pe],Se)=>{r.set([fe-$*x*J,Me+G*x*J,Ke+Q],(p*4+Se)*3),a.set([J*x,pe,ee],(p*4+Se)*3)}),o.set([0,2,1,1,2,3].map(fe=>fe+p*4),p*6)}let l=new gt;l.setAttribute("position",new Ze(r,3)),l.setAttribute("lane",new Ze(a,3)),l.setIndex(new Ze(o,1));let c=new Int8Array(s*16);for(let p=2;p<c.length;p+=4)c[p]=127;l.setAttribute("normal",new Ze(c,4,!0));let h=new Jt({color:16777215,roughness:1,envMapIntensity:.4,side:sn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});h.onBeforeCompile=p=>{Object.assign(p.uniforms,{clay:this.clay,night:this.night,spot:this.spot}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 spot;attribute vec3 lane;varying vec3 ln;varying vec2 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
ln=lane;wp=position.xy;if(distance(wp,spot.xy)<spot.w&&abs(transformed.z-spot.z)<4.)transformed.z=spot.z-.07+fract(transformed.z*31.)*.02;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 ln;varying vec2 wp;uniform float clay,night;`).replace("#include <color_fragment>",`#include <color_fragment>
float w=fwidth(ln.x)+.0001,tp=floor(ln.z),bo=fract(ln.z)*2.;float fade=smoothstep(1.2,.25,w);vec3 rc=mix(vec3(.075,.074,.07),vec3(.036,.037,.039),step(.5,tp));float mid=bo*(1.-smoothstep(.09,.09+w,abs(abs(ln.x)-.16)));float q=abs(fract(ln.x/5.+(bo>.5?0.:.5)+.5)-.5)*5.;float dash=(1.-smoothstep(.07,.07+w,q))*step(.55,fract(ln.y/9.))*step(.4,abs(ln.x));rc=mix(rc,vec3(.5),max(mid,dash*.8)*step(.5,tp)*fade);diffuseColor.rgb=mix(rc,vec3(.2+.14*tp),clay);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=clay*vec3(.86,.93,1.)*(.05+.2*tp+.16*step(1.5,tp))*(.35+night);`)};let u=this.road=new _t(l,h);u.receiveShadow=!0,u.frustumCulled=!1,this.group.add(u);let d=[],f=this.d.track,m=0;for(let p of this.d.rail){for(let g=m;g<m+p-1;g++){let S=[f[g*3]/4,f[g*3+1]/4,f[g*3+2]/32+.3],T=[f[g*3+3]/4,f[g*3+4]/4,f[g*3+5]/32+.3];Math.hypot(S[0]-T[0],S[1]-T[1])<200&&d.push(...S,...T)}m+=p}let _=new gt;_.setAttribute("position",new mt(d,3)),this.rails=new qi(_,new ei({color:9278105,transparent:!0,opacity:.5})),this.rails.frustumCulled=!1,this.group.add(this.rails)}houses(){let e=this.d.build,t=e.length/7,n=new Map;for(let o=0;o<t;o++){let[l,c,h,u,d,f,m]=[e[o*7]/4,e[o*7+1]/4,e[o*7+2]/32,e[o*7+3]/16,e[o*7+4]/16,e[o*7+5]/16,e[o*7+6]/64],_=Math.floor(l/700)+":"+Math.floor(c/700);n.has(_)||n.set(_,[]);let p=n.get(_),g=o*7919%97/97;if(f>34){let S=.62+g*.22;p.push([l,c,h-2,u,d,f*S+2,m],[l,c,h+f*S,u*.74,d*.74,f*(1-S),m],[l,c,h+f,u*.2,d*.2,3.5,m])}else p.push([l,c,h-2,u,d,f+2,m]),f>7&&this.level>0&&p.push([l+(g-.5)*u*.4,c+(g-.5)*d*.3,h+f,3+g*3,2.6,1.7,m])}let s=new dn(1,1,1);s.translate(0,0,.5);let r=this.houseMat=new Jt({roughness:.78});r.onBeforeCompile=o=>{Object.assign(o.uniforms,{clay:this.clay,night:this.night}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lp,ln;flat varying vec3 sz;flat varying float id;float hv(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <begin_vertex>",`#include <begin_vertex>
sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));lp=position*sz;ln=normal;id=hv(floor(instanceMatrix[3].xy));`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lp,ln;flat varying vec3 sz;flat varying float id;uniform float clay,night;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 bc=mix(vec3(.3,.27,.23),mix(vec3(.36,.29,.22),vec3(.13,.14,.155),step(.55,id)),step(.3,id));if(sz.z>45.)bc=mix(vec3(.05,.065,.085),vec3(.19,.195,.2),id);diffuseColor.rgb=mix(bc,vec3(.15+.2*id),clay);diffuseColor.rgb*=.5+.5*smoothstep(0.,9.,lp.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(abs(ln.z)<.5&&sz.z>4.){vec2 g=vec2(abs(ln.x)>.5?lp.y:lp.x,lp.z-2.)/vec2(2.9,3.3);vec2 c=floor(g),f=fract(g);float fw=max(fwidth(g.x),fwidth(g.y));float near=1.-smoothstep(.35,.9,fw);float wi=step(.24,f.x)*step(f.x,.8)*step(.3,f.y)*step(f.y,.78);diffuseColor.rgb*=1.-.5*wi*near;float on=step(.68,hh(c+floor(id*91.)+floor(ln.xy*7.+.5)));totalEmissiveRadiance+=mix(vec3(1.,.8,.55),vec3(.85,.93,1.),max(clay,step(.7,hh(c.yy+id))))*mix(.13,wi*on,near)*night*(sz.z>40.?.95:.6);}else if(ln.z>.5&&clay>.5)diffuseColor.rgb*=1.25;`)},this.cells=[];let a=new It;for(let o of n.values()){let l=new Ii(s,r,o.length);o.forEach(([c,h,u,d,f,m,_],p)=>{a.position.set(c,h,u),a.rotation.z=_*Math.PI/180,a.scale.set(d,f,m),a.updateMatrix(),l.setMatrixAt(p,a.matrix)}),l.computeBoundingSphere(),l.userData={list:o,saved:l.instanceMatrix.array.slice(),c:l.boundingSphere.center.clone(),r:l.boundingSphere.radius},l.receiveShadow=!0,this.cells.push(l),this.group.add(l)}}trees(){let e=[2500,9e3,16e3][this.level],t=new oa(1,1,this.level?7:5,1),n=new ca(1,this.level?1:0),s=new Map,r=new It,a=new Ce;t.rotateX(Math.PI/2),t.translate(0,0,.5),n.scale(1.1,1.1,.42),n.translate(0,0,.66);let o=77,l=0,c=0,h=()=>(o=o*48271%2147483647)/2147483647;for(;c<e&&l++<e*12;){let u=Math.floor(h()*this.w),d=Math.floor(h()*this.hh),f=this.d.kind[d*this.w+u];if(!(f===3&&h()<.9)&&!(f===1&&h()<.3))continue;let m=this.x0+(u+h()-.5)*this.s,_=this.y0+(d+h()-.5)*this.s,p=this.height(m,_);if(p<3)continue;let g=f+":"+Math.floor(m/1400)+":"+Math.floor(_/1400);s.has(g)||s.set(g,[]),s.get(g).push([m,_,p-.5,f===3?1.7+h()*1.3:2+h()*1.8,f===3?10+h()*12:5+h()*5,h()]),c++}this.woods=[],this.leafMat=new Jt({roughness:1,flatShading:!0});for(let[u,d]of s){let f=new Ii(u[0]==="3"?t:n,this.leafMat,d.length);d.forEach(([m,_,p,g,S,T],b)=>{r.position.set(m,_,p),r.rotation.z=T*6,r.scale.set(g,g,S),r.updateMatrix(),f.setMatrixAt(b,r.matrix),f.setColorAt(b,a.setRGB(.045+T*.03,.08+T*.04,.03+T*.015))}),f.computeBoundingSphere(),f.userData={list:d,saved:f.instanceMatrix.array.slice(),c:f.boundingSphere.center.clone(),r:f.boundingSphere.radius},this.woods.push(f),this.group.add(f)}}points(){let e=this.d.lamps,t=e.length/4,n=new Float32Array(t*3);for(let r=0;r<t;r++)n.set([e[r*4]/4,e[r*4+1]/4,e[r*4+2]/32+7],r*3);let s=new gt;s.setAttribute("position",new Ze(n,3)),this.glow=new Yi(s,this.world.halos.material.clone()),this.glow.material.size=15,this.glow.frustumCulled=!1,this.group.add(this.glow)}traffic(){let{nodes:e,ab:t,ea:n}=this.d,s=new Map,r=[350,1100,2200][this.level];this.lanes=[];for(let o=0;o<t.length/2;o++){let l=n[o*4];if(n[o*4+1]&4)continue;let h=t[o*2],u=t[o*2+1],d=(f,m)=>{s.has(f)||s.set(f,[]),s.get(f).push(m)};l>>4&&(d(h,u),this.lanes.push([h,u])),l&15&&(d(u,h),this.lanes.push([u,h]))}this.next=s,this.cars=Array.from({length:r},(o,l)=>{let[c,h]=this.lanes[Math.floor(Math.random()*this.lanes.length)];return{a:c,b:h,t:Math.random(),v:13+Math.random()*17,i:l}});let a=new gt;a.setAttribute("position",new Ze(new Float32Array(r*3),3)),this.moving=new Yi(a,this.world.halos.material.clone()),this.moving.material.size=13,this.moving.material.color.set(16777215),this.moving.frustumCulled=!1,this.group.add(this.moving),this.nodes=e}drive(e){let t=this.moving.geometry.attributes.position,n=this.nodes;for(let s of this.cars){let r=n[s.a*3]/4,a=n[s.a*3+1]/4,o=n[s.b*3]/4,l=n[s.b*3+1]/4,c=Math.hypot(o-r,l-a)||1;if(s.t+=s.v*e/c,s.t>=1){let h=(this.next.get(s.b)||[]).filter(u=>u!==s.a);if(h.length){let u=h[Math.floor(Math.random()*h.length)];s.a=s.b,s.b=u,s.t=0}else{let[u,d]=this.lanes[Math.floor(Math.random()*this.lanes.length)];s.a=u,s.b=d,s.t=0}r=n[s.a*3]/4,a=n[s.a*3+1]/4,o=n[s.b*3]/4,l=n[s.b*3+1]/4,c=Math.hypot(o-r,l-a)||1}t.setXYZ(s.i,r+(o-r)*s.t+(l-a)/c*2.4,a+(l-a)*s.t-(o-r)/c*2.4,(n[s.a*3+2]+(n[s.b*3+2]-n[s.a*3+2])*s.t)/32+1)}t.needsUpdate=!0}look(e,t){this.clay.value=e,this.night.value=Math.max(t,.02),this.glow.material.opacity=Math.max(0,t)*(e?.55:.85),this.glow.visible=t>.05,this.moving.material.opacity=.25+t*.75,this.moving.visible=t>.15||e>0;for(let n of this.water)n.material.color.set(e?460810:1454143).lerp(new Ce(329740),t*.8),n.material.roughness=e?.34:.2;this.leafMat.color.set(e?9080211:16777215)}place(e,t=26){this.site=e,e?this.spot.value.set(e.x,e.y,e.z,t+14):this.spot.value.setW(-1);let n=this.geo.attributes.position;if(!!(e||this.dug)){if(n.array.set(this.original),e){let r=Math.max(t,14)+this.s*this.step,a=r+60,o=this.s*this.step,l=Math.max(0,Math.floor((e.x-a-this.x0)/o)),c=Math.min(this.tw-1,Math.ceil((e.x+a-this.x0)/o)),h=Math.max(0,Math.floor((e.y-a-this.y0)/o)),u=Math.min(this.th-1,Math.ceil((e.y+a-this.y0)/o));for(let d=h;d<=u;d++)for(let f=l;f<=c;f++){let m=(d*this.tw+f)*3+2,_=Math.hypot(n.array[m-2]-e.x,n.array[m-1]-e.y),p=1-Av(r,a,_);n.array[m]+=(e.z-.15-n.array[m])*p}}n.needsUpdate=!0,this.geo.computeVertexNormals()}this.dug=!!e;for(let r of[...this.cells,...this.woods])!r.userData.cut&&!(e&&r.userData.c.distanceTo(new L(e.x,e.y,e.z))<r.userData.r+t+30)||(r.instanceMatrix.array.set(r.userData.saved),r.userData.cut=!1,e&&r.userData.list.forEach(([a,o,,l],c)=>{Math.hypot(a-e.x,o-e.y)<t+l*.6&&(r.instanceMatrix.array.fill(0,c*16,c*16+15),r.userData.cut=!0)}),r.instanceMatrix.needsUpdate=!0);if(this.nearby.clear(),e){this.root.rotation.z=-e.h*Math.PI/180,this.group.position.set(-e.x,-e.y,-e.z);let r=new xr(.08,.13,7.2,6),a=new dn(.1,2.6,.1),o=new Jt({color:3816769,roughness:.5,metalness:.6}),l=new It,c=d=>{let f=[];for(let m=0;m<d.length;m+=4){let _=[d[m]/4,d[m+1]/4,d[m+2]/32,d[m+3]/64*Math.PI/180],p=Math.hypot(_[0]-e.x,_[1]-e.y);p>t&&p<420&&f.push(_)}return f};r.rotateX(Math.PI/2),r.translate(0,0,3.6),a.translate(0,-1.2,7.1);let h=c(this.d.lamps),u=c(this.d.signals);for(let[d,f,m]of[[r,h,1],[a,h,1],[r,u,.8]]){if(!f.length)continue;let _=new Ii(d,o,f.length);f.forEach(([p,g,S,T],b)=>{l.position.set(p,g,S),l.rotation.z=T,l.scale.setScalar(m),l.updateMatrix(),_.setMatrixAt(b,l.matrix)}),_.castShadow=this.level>0,this.nearby.add(_)}}else this.root.rotation.z=0,this.group.position.set(0,0,0);this.root.updateMatrixWorld(!0)}local(e,t){let n=this.site,s=n.h*Math.PI/180;return this.height(n.x+e*Math.cos(s)-t*Math.sin(s),n.y+e*Math.sin(s)+t*Math.cos(s))-n.z}ground(e,t){let n=this.site;if(!n||Math.hypot(e,t)<26)return 0;let r=n.h*Math.PI/180,a=n.x+e*Math.cos(r)-t*Math.sin(r),o=n.y+e*Math.sin(r)+t*Math.cos(r),l=this.s*this.step,c=(a-this.x0)/l,h=(o-this.y0)/l,u=Math.floor(c),d=Math.floor(h),f=this.geo.attributes.position.array,m=(S,T)=>f[(Math.max(0,Math.min(this.th-1,T))*this.tw+Math.max(0,Math.min(this.tw-1,S)))*3+2],_=c-u,p=h-d,g=_+p<1?m(u,d)*(1-_-p)+m(u+1,d)*_+m(u,d+1)*p:m(u+1,d+1)*(_+p-1)+m(u,d+1)*(1-_)+m(u+1,d)*(1-p);return Math.max(g,0)-n.z}pick(e){let t=e.origin,n=e.direction,s=new L,r=0;for(let a=1;a<26e3;a+=Math.max(4,(t.z+n.z*a-0)*.02)){if(s.copy(t).addScaledVector(n,a),s.z<=Math.max(0,this.height(s.x,s.y))){let o=r,l=a;for(let c=0;c<14;c++){let h=(o+l)/2;s.copy(t).addScaledVector(n,h),s.z<=Math.max(0,this.height(s.x,s.y))?l=h:o=h}return s}r=a}return null}update(e,t,n){this.clock.value+=e,this.ripple.offset.set(this.clock.value*.012,this.clock.value*.017);let s=t.position.clone().applyMatrix4(this.group.matrixWorld.clone().invert());for(let r of this.cells)r.visible=s.distanceTo(r.userData.c)-r.userData.r<n;for(let r of this.woods)r.visible=s.distanceTo(r.userData.c)-r.userData.r<n*.8;this.moving.visible&&this.drive(e)}};function uu({w:i=2,d:e=2,floors:t=1,wall:n="plaster",floor:s="concrete",win:r="wall_window",roof:a="flat",x:o=0,y:l=0,balcony:c=!1,front:h=null,inside:u=!0}){let d=[],f=(E,w,x,y=0,C=0,R="")=>d.push({p:E,f:R,x:o+w,y:l+x,z:y,r:C}),m=i*4,_=e*4,p=E=>-m/2+2+E*4,g=E=>-_/2+2+E*4,S=t>1,T=E=>E%2?0:i-1;for(let E=0;E<t;E++){let w=E*3.4;for(let y=0;y<i;y++)for(let C=0;C<e;C++)E&&y===T(E-1)&&C===e-1||f("floor4",p(y),g(C),w,0,s);let x=Math.floor((i-1)/2);for(let y=0;y<i;y++){let C=!E&&y===x,R=C?"wall_door":h&&!E?h:r;f(R,p(y),-_/2,w,0,R==="wall_glass"?"":n),C&&f("door",p(y),-_/2,w,0,"wood"),f(y%2||i<3?r:"wall4",p(y),_/2,w,180,r==="wall_glass"&&(y%2||i<3)?"":n),c&&E&&y===x&&f("balcony",p(y),-_/2-.1,w,0,s)}for(let y=0;y<e;y++)for(let C of[-1,1]){let R=(y+(C>0?1:0))%2?"wall4":r;f(R,C*m/2,g(y),w,C*90,R==="wall_glass"?"":n)}for(let y of[-1,1])for(let C of[-1,1])f("pillar",y*m/2,C*_/2,w,0,n);if(S&&E<t-1&&f("stairs",p(T(E)),g(e-1),w,180,"concrete"),u)for(let y=0;y<i;y++)f("ceiling",p(y),g(0),w+3.2)}let b=t*3.4;if(a==="gable"&&e===2){for(let E=0;E<i;E++)f("floor4",p(E),g(0),b,0,s),f("floor4",p(E),g(1),b,0,s),f("roof_slope",p(E),g(0),b,0,"panel"),f("roof_slope",p(E),g(1),b,180,"panel");for(let E of[-1,1])f("roof_end",E*(m/2-.1),g(0),b,0,n),f("roof_end",E*(m/2-.1),g(1),b,180,n)}else{for(let E=0;E<i;E++){for(let w=0;w<e;w++)f("floor4",p(E),g(w),b,0,s);f("parapet",p(E),-_/2,b,0,n),f("parapet",p(E),_/2,b,0,n)}for(let E=0;E<e;E++)for(let w of[-1,1])f("parapet",w*m/2,g(E),b,90,n);f("ac",p(0),g(e-1),b,0,"plaster")}return d}var du=(i,e)=>e.forEach(([t,n,s,r=0,a="",o=0])=>i.push({p:t,f:a,x:n,y:s,z:o,r})),Ql={house:["Modern house","\u05D1\u05D9\u05EA \u05DE\u05D5\u05D3\u05E8\u05E0\u05D9",()=>{let i=uu({w:3,d:2,floors:2,wall:"plaster",floor:"wood",win:"wall_window",roof:"gable",balcony:!0});du(i,[["grass",-4,-8],["grass",4,-8],["grass",-10,0],["grass",10,0],["grass",-12,-8],["grass",12,-8],["road",-8,-16,90],["road",0,-16,90],["road",8,-16,90],["tree",-8.5,-7],["tree",9,-6,40],["tree",-10,2,80],["planter",-3,-5,0,"concrete"],["planter",5,-5,0,"concrete"],["bench",5,-8,0,"wood"],["lamp",-6,-11.6,0],["lamp",6,-11.6,0],["sofa",-3.5,1.5,0,"panel"],["table",-3.5,0,0,"wood"],["screen",-3.5,-3.7,180]]);for(let e=-2;e<=2;e++)i.push({p:"fence",f:"black",x:e*4+(e<0?-2:2),y:-11.8,z:0,r:0});return i}],arena:["PvP arena","\u05D6\u05D9\u05E8\u05EA PvP",()=>{let i=[];for(let e=-2;e<2;e++)for(let t=-2;t<2;t++)i.push({p:"floor8",f:"concrete",x:e*8+4,y:t*8+4,z:0,r:0});for(let e=-3;e<=3;e++)i.push({p:"fade_m",f:"concrete",x:e*4,y:14,z:0,r:0},{p:"fade_m",f:"concrete",x:e*4,y:-14,z:0,r:180}),Math.abs(e)<3&&i.push({p:"fade_m",f:"concrete",x:14,y:e*4,z:0,r:-90},{p:"fade_m",f:"concrete",x:-14,y:e*4,z:0,r:90});return du(i,[["spine",0,0,0,"black"],["spine",4,0,0,"black"],["spine",-4,0,0,"black"],["container",-8,6,35,"corrugated"],["container",8,-6,35,"panel"],["cover_low",0,6,0,"panel"],["cover_low",0,-6,0,"panel"],["cover_tall",7,5,90,"panel"],["cover_tall",-7,-5,90,"panel"],["crate",3,8,12,"wood"],["crate",4.3,8.2,-8,"wood"],["crate",3.6,8.1,30,"wood",1.2],["crate",-3.4,-8,20,"wood"],["barrel",-9,-1,0,"steel"],["barrel",-9.6,-.5,0,"steel"],["tires",9,1],["tires",9.8,.6],["sandbags",-5,3,60,"plaster"],["sandbags",5,-3,60,"plaster"],["spot",-16,-16,-45],["spot",16,-16,45],["spot",16,16,135],["spot",-16,16,-135],["neon",-15.5,0,90],["neon",15.5,0,-90]]),i}],garage:["Garage and shop","\u05DE\u05D5\u05E1\u05DA \u05D5\u05D7\u05E0\u05D5\u05EA",()=>{let i=uu({w:2,d:2,floors:1,wall:"panel",floor:"tile",win:"wall_band",front:"wall_glass",x:6}),e=(t,n,s,r=0,a="",o=0)=>i.push({p:t,f:a,x:n,y:s,z:o,r});for(let t of[0,1])for(let n of[0,1])e("floor4",-8+t*4,-2+n*4,0,"concrete"),e("floor4",-8+t*4,-2+n*4,0,"concrete",3.4);for(let t of[-8,-4])e("wall_wide",t,-4,0,"corrugated"),e("wall_band",t,4,180,"corrugated"),e("parapet",t,-4,0,"corrugated",3.4),e("parapet",t,4,0,"corrugated",3.4);e("garage",-8,-4,0,"black");for(let t of[-2,2])for(let n of[-10,-2])e("wall4",n,t,90,"corrugated"),e("parapet",n,t,90,"corrugated",3.4);e("sign",-6,-4.2,0,"black",3.3),e("sign",8,-4.2,0,"black",3.3),e("canopy",8,-4,0,"black"),e("tires",-9,2.6),e("tires",-8,2.9),e("barrel",-3,2.8,0,"steel"),e("ceiling",-6,0,0,"",3.2),e("table",6,1.5,0,"marble"),e("pc",9,2.6,180,"black");for(let t of[-8,0,8])e("parking",t,-8.2),e("road",t,-16.2,90);return e("lamp",-11,-11.6),e("lamp",11,-11.6),e("dumpster",12,3,90,"panel"),e("barrier",-13,-8,90,"concrete"),i}],tower:["Office tower","\u05DE\u05D2\u05D3\u05DC \u05DE\u05E9\u05E8\u05D3\u05D9\u05DD",()=>{let i=uu({w:3,d:3,floors:6,wall:"black",floor:"marble",win:"wall_glass",roof:"flat"});for(let e of[-8,0,8])i.push({p:"road",f:"",x:e,y:-16,z:0,r:90});for(let e=-3;e<=3;e++)i.push({p:"sidewalk",f:"tile",x:e*4,y:-10,z:0,r:0});return du(i,[["tree",-9,-4],["tree",9,-4,50],["tree",9,3,90],["bollard",-5,-8.6,0,"",.15],["bollard",0,-8.6,0,"",.15],["bollard",5,-8.6,0,"",.15],["lamp",-10,-11.4,0,"",.15],["lamp",10,-11.4,0,"",.15],["planter",-3,-7.6,0,"black"],["planter",4,-7.6,0,"black"]]),i}]};var Rv=Uint32Array.from({length:256},(i,e)=>{for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0}),Cv=i=>{let e=4294967295;for(let t=0;t<i.length;t++)e=Rv[(e^i[t])&255]^e>>>8;return(e^4294967295)>>>0};function vp(i){let e=[],t=[],n=new TextEncoder,s=new Date,r=s.getFullYear()-1980<<9|s.getMonth()+1<<5|s.getDate(),a=s.getHours()<<11|s.getMinutes()<<5|s.getSeconds()>>1,o=0;for(let[h,u]of i){let d=n.encode(h),f=typeof u=="string"?n.encode(u):u instanceof Uint8Array?u:new Uint8Array(u),m=Cv(f),_=new DataView(new ArrayBuffer(30)),p=new DataView(new ArrayBuffer(46));_.setUint32(0,67324752,!0),_.setUint16(4,20,!0),_.setUint16(6,2048,!0),_.setUint16(10,a,!0),_.setUint16(12,r,!0),_.setUint32(14,m,!0),_.setUint32(18,f.length,!0),_.setUint32(22,f.length,!0),_.setUint16(26,d.length,!0),p.setUint32(0,33639248,!0),p.setUint16(4,20,!0),p.setUint16(6,20,!0),p.setUint16(8,2048,!0),p.setUint16(12,a,!0),p.setUint16(14,r,!0),p.setUint32(16,m,!0),p.setUint32(20,f.length,!0),p.setUint32(24,f.length,!0),p.setUint16(28,d.length,!0),p.setUint32(42,o,!0),e.push(_,d,f),t.push(p,d),o+=30+d.length+f.length}let l=t.reduce((h,u)=>h+u.byteLength,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,i.length,!0),c.setUint16(10,i.length,!0),c.setUint32(12,l,!0),c.setUint32(16,o,!0),new Blob([...e,...t,c],{type:"application/zip"})}var is=(i,e)=>e.p[0]==="@"?e.p.slice(1):"sd_"+e.p+(i.pieces[e.p].a?"_"+e.f:""),on=i=>{let e=(Math.round(i*1e3)/1e3).toString();return e.includes(".")?e:e+".0"},Iv=`local spawned, chunks, ready = {}, {}, {}
local doors, live, open = {}, {}, {}
local event = GetCurrentResourceName() .. ':door'
local origin, turn = Config.origin, math.rad(Config.heading)
local c, s = math.cos(turn), math.sin(turn)

local function world(x, y, z)
  return vector3(origin.x + x * c - y * s, origin.y + x * s + y * c, origin.z + z)
end

for _, d in ipairs(Build.doors) do
  doors[d[1]] = { x = d[2], y = d[3], z = d[4], turn = d[5] }
end

for i, o in ipairs(Build.objects) do
  local at = world(o[2], o[3], o[4])
  local key = math.floor(at.x / 40.0) .. ':' .. math.floor(at.y / 40.0)
  chunks[key] = chunks[key] or { objects = {}, x = 0.0, y = 0.0 }
  local chunk = chunks[key]
  chunk.objects[#chunk.objects + 1] = { id = i, model = joaat(Build.models[o[1]]), at = at, turn = (o[5] + Config.heading) % 360.0 }
  chunk.x, chunk.y = chunk.x + at.x, chunk.y + at.y
end
for _, chunk in pairs(chunks) do
  chunk.center = vector2(chunk.x / #chunk.objects, chunk.y / #chunk.objects)
end

local function load(model)
  if ready[model] ~= nil then return ready[model] end
  if not IsModelInCdimage(model) then
    print(('[%s] model %s is missing, check the stream folder'):format(GetCurrentResourceName(), model))
    ready[model] = false
    return false
  end
  RequestModel(model)
  local limit = GetGameTimer() + 10000
  while not HasModelLoaded(model) and GetGameTimer() < limit do Wait(0) end
  ready[model] = HasModelLoaded(model)
  return ready[model]
end

local function pose(o, amount)
  local d = doors[o.id]
  if not d or amount == 0.0 then return o.at, o.turn end
  local a = math.rad(o.turn)
  local swing = math.rad(d.turn * amount)
  local x, y = d.x * amount, d.y * amount
  if d.turn ~= 0.0 then
    x, y = -0.5 + 0.5 * math.cos(swing), 0.5 * math.sin(swing)
  end
  return vector3(o.at.x + x * math.cos(a) - y * math.sin(a), o.at.y + x * math.sin(a) + y * math.cos(a), o.at.z + d.z * amount), o.turn + d.turn * amount
end

local function place(o, amount)
  local entity = live[o.id] and live[o.id].entity
  if not entity or not DoesEntityExist(entity) then return end
  local at, turn = pose(o, amount)
  SetEntityCoordsNoOffset(entity, at.x, at.y, at.z, false, false, false)
  SetEntityRotation(entity, 0.0, 0.0, turn, 2, false)
end

local function show(chunk)
  chunk.entities = {}
  for i, o in ipairs(chunk.objects) do
    if load(o.model) then
      local at, turn = pose(o, open[o.id] and 1.0 or 0.0)
      local entity = CreateObjectNoOffset(o.model, at.x, at.y, at.z, false, false, false)
      SetEntityRotation(entity, 0.0, 0.0, turn, 2, false)
      FreezeEntityPosition(entity, true)
      SetEntityInvincible(entity, true)
      SetEntityLodDist(entity, math.floor(Config.distance) + 60)
      chunk.entities[#chunk.entities + 1] = entity
      spawned[entity] = true
      if doors[o.id] then live[o.id] = { entity = entity, object = o } end
    end
    if i % 40 == 0 then Wait(0) end
  end
end

local function hide(chunk)
  for _, entity in ipairs(chunk.entities) do
    if DoesEntityExist(entity) then DeleteObject(entity) end
    spawned[entity] = nil
  end
  for _, o in ipairs(chunk.objects) do live[o.id] = nil end
  chunk.entities = nil
end

CreateThread(function()
  while true do
    local me = GetEntityCoords(PlayerPedId())
    for _, chunk in pairs(chunks) do
      local far = #(vector2(me.x, me.y) - chunk.center)
      if not chunk.entities and far < Config.distance then
        show(chunk)
      elseif chunk.entities and far > Config.distance + 50.0 then
        hide(chunk)
      end
    end
    Wait(1000)
  end
end)

if Config.lights and #Build.lights > 0 then
  local lamps = {}
  for i, l in ipairs(Build.lights) do lamps[i] = world(l[1], l[2], l[3]) end
  CreateThread(function()
    while true do
      local wait, hour, me = 1000, GetClockHours(), GetEntityCoords(PlayerPedId())
      if hour >= 19 or hour < 7 then
        local count = 0
        for _, at in ipairs(lamps) do
          if #(me - at) < 60.0 then
            DrawLightWithRange(at.x, at.y, at.z, 255, 241, 221, 12.0, 2.0)
            wait, count = 0, count + 1
            if count >= 24 then break end
          end
        end
      end
      Wait(wait)
    end
  end)
end

RegisterNetEvent(event, function(id, state)
  open[id] = state or nil
  if not live[id] then return end
  CreateThread(function()
    local from = GetGameTimer()
    repeat
      Wait(0)
      if not live[id] or (open[id] or false) ~= state then return end
      local t = math.min((GetGameTimer() - from) / 450.0, 1.0)
      place(live[id].object, state and t or 1.0 - t)
    until t >= 1.0
  end)
end)

RegisterNetEvent(event .. ':all', function(list)
  for _, id in ipairs(list) do
    open[id] = true
    if live[id] then place(live[id].object, 1.0) end
  end
end)

if #Build.doors > 0 then
  TriggerServerEvent(event .. ':all')
  CreateThread(function()
    while true do
      local wait, me, near, best = 400, GetEntityCoords(PlayerPedId()), nil, 2.2
      for id, d in pairs(live) do
        local far = #(vector3(me.x, me.y, me.z - 1.0) - d.object.at)
        if far < best then near, best = id, far end
      end
      if near then
        wait = 0
        BeginTextCommandDisplayHelp('STRING')
        AddTextComponentSubstringPlayerName(open[near] and Config.text.close or Config.text.open)
        EndTextCommandDisplayHelp(0, false, false, -1)
        if IsControlJustReleased(0, 38) then
          TriggerServerEvent(event, near)
          Wait(500)
        end
      end
      Wait(wait)
    end
  end)
end

AddEventHandler('onResourceStop', function(name)
  if name ~= GetCurrentResourceName() then return end
  for entity in pairs(spawned) do
    if DoesEntityExist(entity) then DeleteObject(entity) end
  end
end)
`,Pv=`local event = GetCurrentResourceName() .. ':door'
local doors, open = {}, {}

for _, d in ipairs(Build.doors) do doors[d[1]] = true end

RegisterNetEvent(event, function(id)
  if not doors[id] then return end
  open[id] = not open[id] or nil
  TriggerClientEvent(event, -1, id, open[id] or false)
end)

RegisterNetEvent(event .. ':all', function()
  local list = {}
  for id in pairs(open) do list[#list + 1] = id end
  TriggerClientEvent(event .. ':all', source, list)
end)
`,Pr={door:[0,0,0,90],door_glass:[0,0,0,90],garage:[0,0,2.45,0],gate:[2.95,0,0,0]};async function Mp(i,e,t,n,s,r){let a=[...new Set(t.map(p=>is(i,p)))].sort(),o=new Map(a.map((p,g)=>[p,g+1])),l=n.name+"/",c=t.filter(p=>i.pieces[p.p].light).map(p=>{let[g,S,T]=i.pieces[p.p].light,b=p.r*Math.PI/180;return`    { ${on(p.x+g*Math.cos(b)-S*Math.sin(b))}, ${on(p.y+g*Math.sin(b)+S*Math.cos(b))}, ${on(p.z+T)} },`}),h=t.flatMap((p,g)=>Pr[p.p]?[`    { ${g+1}, ${Pr[p.p].map(on).join(", ")} },`]:[]),u=[[l+"fxmanifest.lua",`fx_version 'cerulean'
game 'gta5'

name '${n.name}'
description 'Built with SyncDeck, syncdeck.space'
version '1.0.0'
lua54 'yes'
this_is_a_map 'yes'

files {
  'stream/syncdeck_kit.ytyp'
}

data_file 'DLC_ITYP_REQUEST' 'stream/syncdeck_kit.ytyp'

shared_scripts {
  'config.lua',
  'build.lua'
}

client_script 'client.lua'
server_script 'server.lua'
`],[l+"config.lua",`Config = {
  origin = vector3(${on(n.x)}, ${on(n.y)}, ${on(n.z)}),
  heading = ${on(n.h)},
  distance = 350.0,
  lights = true,
  text = {
    open = 'Press ~INPUT_PICKUP~ to open',
    close = 'Press ~INPUT_PICKUP~ to close'
  }
}
`],[l+"build.lua",`Build = {
  models = {
${a.map(p=>`    '${p}',`).join(`
`)}
  },
  objects = {
${t.map(p=>`    { ${o.get(is(i,p))}, ${on(p.x)}, ${on(p.y)}, ${on(p.z)}, ${on((p.r%360+360)%360)} },`).join(`
`)}
  },
  lights = {
${c.join(`
`)}
  },
  doors = {
${h.join(`
`)}
  }
}
`],[l+"client.lua",Iv],[l+"server.lua",Pv],[l+"syncdeck.json",JSON.stringify(s)],[l+"README.md",`# ${n.name}

Built with SyncDeck (syncdeck.space).

## Install

1. Put the \`${n.name}\` folder in your server's \`resources\` folder.
2. Add \`ensure ${n.name}\` to \`server.cfg\`.
3. Restart the server.

## Move the build

Stand where you want the center, copy your coordinates and heading, and set \`origin\` and \`heading\` in \`config.lua\`. \`origin.z\` is the height of the floor.

## Edit again

Open syncdeck.space, choose Open file and pick \`syncdeck.json\`.

## \u05D4\u05EA\u05E7\u05E0\u05D4

1. \u05E9\u05DE\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D9\u05E7\u05D9\u05D9\u05D4 \`${n.name}\` \u05D1\u05EA\u05D5\u05DA \`resources\` \u05E9\u05DC \u05D4\u05E9\u05E8\u05EA.
2. \u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \`ensure ${n.name}\` \u05DC-\`server.cfg\`.
3. \u05DE\u05E4\u05E2\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05E9\u05E8\u05EA \u05DE\u05D7\u05D3\u05E9.

\u05DB\u05D3\u05D9 \u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05DE\u05D1\u05E0\u05D4 \u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \`origin\` \u05D5\u05D0\u05EA \`heading\` \u05D1\u05E7\u05D5\u05D1\u05E5 \`config.lua\`.
`]],d=["syncdeck_kit.ytyp","syncdeck_kit.ytd",...a.filter(p=>i.pieces["@"+p]===void 0).map(p=>p+".ydr")],f=d.length,m=0,_=async()=>{for(let p;p=d.shift();){let g=await fetch(e+"stream/"+p);if(!g.ok)throw new Error(p);u.push([l+"stream/"+p,await g.arrayBuffer()]),r(++m/f)}};return await Promise.all([_(),_(),_(),_(),_(),_()]),vp(u)}var fu=(i,e)=>{let t=i.h*Math.PI/180,n=Math.cos(t),s=Math.sin(t);return{x:i.x+e.x*n-e.y*s,y:i.y+e.x*s+e.y*n,z:i.z+e.z,r:((e.r+i.h)%360+360)%360}},ns=i=>+i.toFixed(4);function Sp(i,e,t,n){let s=e.map(c=>({...fu(t,c),m:is(i,c),size:Math.hypot(...i.pieces[c.p].max,...i.pieces[c.p].min)})),r=c=>Math.min(...s.map(h=>h[c]-h.size)),a=c=>Math.max(...s.map(h=>h[c]+h.size)),o=(c,h,u)=>`  <${c} x="${ns(h("x")+u)}" y="${ns(h("y")+u)}" z="${ns(h("z")+u)}" />
`,l=c=>{let h=c.r*Math.PI/360;return`    <Item type="CEntityDef">
      <archetypeName>${c.m}</archetypeName>
      <flags value="1572865" />
      <guid value="0" />
      <position x="${ns(c.x)}" y="${ns(c.y)}" z="${ns(c.z)}" />
      <rotation x="0" y="0" z="${ns(-Math.sin(h))}" w="${ns(Math.cos(h))}" />
      <scaleXY value="1" />
      <scaleZ value="1" />
      <parentIndex value="-1" />
      <lodDist value="300" />
      <childLodDist value="0" />
      <lodLevel>LODTYPES_DEPTH_ORPHANHD</lodLevel>
      <numChildren value="0" />
      <priorityLevel>PRI_REQUIRED</priorityLevel>
      <extensions />
      <ambientOcclusionMultiplier value="255" />
      <artificialAmbientOcclusion value="255" />
      <tintValue value="0" />
    </Item>
`};return`<?xml version="1.0" encoding="UTF-8"?>
<CMapData>
  <name>${n}</name>
  <parent />
  <flags value="0" />
  <contentFlags value="1" />
${o("streamingExtentsMin",r,-320)}${o("streamingExtentsMax",a,320)}${o("entitiesExtentsMin",r,0)}${o("entitiesExtentsMax",a,0)}  <entities>
${s.map(l).join("")}  </entities>
  <containerLods />
  <boxOccluders />
  <occludeModels />
  <physicsDictionaries />
  <instancedData>
    <ImapLink />
    <PropInstanceList />
    <GrassInstanceList />
  </instancedData>
  <timeCycleModifiers />
  <carGenerators />
  <LODLightsSOA>
    <direction />
    <falloff />
    <falloffExponent />
    <timeAndStateFlags />
    <hash />
    <coneInnerAngle />
    <coneOuterAngleOrCapExt />
    <coronaIntensity />
  </LODLightsSOA>
  <DistantLODLightsSOA>
    <position />
    <RGBI />
    <numStreetLights value="0" />
    <category value="0" />
  </DistantLODLightsSOA>
  <block>
    <version value="0" />
    <flags value="0" />
    <name>${n}</name>
    <exportedBy>SyncDeck</exportedBy>
    <owner />
    <time />
  </block>
</CMapData>
`}function bp(i,e,t,n){let s=new DOMParser().parseFromString(i,"application/xml"),r=[],a=[...s.querySelectorAll("entities > Item")],o=(u,d,f)=>+u.querySelector(d)?.getAttribute(f);if(s.querySelector("parsererror")||!a.length)throw new Error("ymap");let l=0;for(let u of a){let d=u.querySelector("archetypeName")?.textContent.trim().toLowerCase(),f=["x","y","z","w"].map(_=>o(u,"rotation",_)),m=["x","y","z"].map(_=>o(u,"position",_));!d||!/^[a-z0-9_]{1,60}$/.test(d)||![...m,...f].every(Number.isFinite)||(Math.hypot(f[0],f[1])>.02&&l++,r.push({name:d,x:m[0],y:m[1],z:m[2],r:-Math.atan2(2*(f[3]*f[2]+f[0]*f[1]),1-2*(f[1]**2+f[2]**2))*180/Math.PI}))}let c=n||{x:r.reduce((u,d)=>u+d.x,0)/r.length,y:r.reduce((u,d)=>u+d.y,0)/r.length,z:Math.min(...r.map(u=>u.z)),h:0},h=-c.h*Math.PI/180;return{site:c,tilted:l,objects:r.map(u=>{let d=u.x-c.x,f=u.y-c.y,m=u.name.match(/^sd_(.+)$/)?.[1],_="@"+u.name,p="";if(m)if(e[m])_=m;else for(let g of t)m.endsWith("_"+g)&&e[m.slice(0,-g.length-1)]&&(_=m.slice(0,-g.length-1),p=g);return[_,p,d*Math.cos(h)-f*Math.sin(h),d*Math.sin(h)+f*Math.cos(h),u.z-c.z,((u.r-c.h)%360+360)%360]})}}var wp=(i,e,t)=>`return {
${e.map(n=>{let s=fu(t,n);return`  { model = \`${is(i,n)}\`, coords = vector4(${on(s.x)}, ${on(s.y)}, ${on(s.z)}, ${on(s.r)}) },`}).join(`
`)}
}
`,Ep=(i,e,t)=>({origin:t,objects:e.map(n=>{let s=fu(t,n);return[is(i,n),+s.x.toFixed(3),+s.y.toFixed(3),+s.z.toFixed(3),+s.r.toFixed(2)]})}),Lv=`local build, marked, waiting = nil, nil, {}

local function reply(res, status, data)
  res.writeHead(status, {
    ['Content-Type'] = 'application/json',
    ['Access-Control-Allow-Origin'] = 'https://syncdeck.space',
    ['Access-Control-Allow-Headers'] = 'content-type, x-syncdeck-key',
    ['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS',
    ['Access-Control-Allow-Private-Network'] = 'true'
  })
  res.send(json.encode(data or {}))
end

local function allowed(req)
  for name, value in pairs(req.headers or {}) do
    if name:lower() == 'x-syncdeck-key' then return value == Config.key end
  end
  return false
end

local function number(v, limit)
  return type(v) == 'number' and v == v and math.abs(v) <= limit
end

local function check(data)
  if type(data) ~= 'table' or type(data.objects) ~= 'table' or type(data.origin) ~= 'table' or #data.objects > 3000 then return false end
  local o = data.origin
  if not (number(o.x, 16000) and number(o.y, 16000) and number(o.z, 4000) and number(o.h, 360)) then return false end
  for _, e in ipairs(data.objects) do
    if type(e[1]) ~= 'string' or #e[1] > 60 or not e[1]:match('^[%w_]+$') then return false end
    if not (number(e[2], 16000) and number(e[3], 16000) and number(e[4], 4000) and number(e[5], 360)) then return false end
  end
  return true
end

SetHttpHandler(function(req, res)
  if req.method == 'OPTIONS' then return reply(res, 204) end
  if not allowed(req) then return reply(res, 403, { error = 'key' }) end
  if req.path == '/here' then return reply(res, 200, { here = marked }) end
  if req.path ~= '/build' or req.method ~= 'POST' then return reply(res, 200, { name = 'syncdeck_live', version = 1 }) end
  req.setDataHandler(function(body)
    if #body > 400000 then return reply(res, 413, { error = 'size' }) end
    local ok, data = pcall(json.decode, body)
    if not ok or not check(data) then return reply(res, 400, { error = 'data' }) end
    build = { origin = data.origin, objects = data.objects }
    TriggerLatentClientEvent('syncdeck_live:build', -1, 500000, build)
    reply(res, 200, { objects = #build.objects })
  end)
end)

RegisterNetEvent('syncdeck_live:join', function()
  if build then TriggerLatentClientEvent('syncdeck_live:build', source, 500000, build) end
end)

RegisterNetEvent('syncdeck_live:here', function(x, y, z, h)
  if not waiting[source] then return end
  waiting[source] = nil
  if number(x, 16000) and number(y, 16000) and number(z, 4000) and number(h, 360) then
    marked = { x = x, y = y, z = z, h = h }
  end
end)

RegisterCommand('syncdeck_here', function(source)
  if source == 0 then return end
  waiting[source] = true
  TriggerClientEvent('syncdeck_live:where', source)
end, true)

RegisterCommand('syncdeck', function(source)
  if source > 0 and build then TriggerClientEvent('syncdeck_live:go', source, build.origin) end
end, true)

RegisterCommand('syncdeck_clear', function()
  build = nil
  TriggerClientEvent('syncdeck_live:build', -1, { objects = {} })
end, true)
`,Nv=`local wanted, live = {}, {}

RegisterNetEvent('syncdeck_live:build', function(build)
  local fresh = {}
  for _, e in ipairs(build.objects) do
    local key = ('%s|%.2f|%.2f|%.2f|%.1f'):format(e[1], e[2], e[3], e[4], e[5])
    fresh[key] = { model = joaat(e[1]), at = vector3(e[2] + 0.0, e[3] + 0.0, e[4] + 0.0), turn = e[5] + 0.0 }
  end
  wanted = fresh
end)

CreateThread(function()
  Wait(1000)
  TriggerServerEvent('syncdeck_live:join')
  while true do
    local me = GetEntityCoords(PlayerPedId())
    for key, entity in pairs(live) do
      local o = wanted[key]
      if not o or #(me - o.at) > 380.0 then
        if DoesEntityExist(entity) then DeleteObject(entity) end
        live[key] = nil
      end
    end
    local count = 0
    for key, o in pairs(wanted) do
      if not live[key] and not o.missing and #(me - o.at) < 340.0 then
        if not IsModelInCdimage(o.model) then
          o.missing = true
        elseif not HasModelLoaded(o.model) then
          RequestModel(o.model)
        else
          local entity = CreateObjectNoOffset(o.model, o.at.x, o.at.y, o.at.z, false, false, false)
          SetEntityRotation(entity, 0.0, 0.0, o.turn, 2, false)
          FreezeEntityPosition(entity, true)
          SetEntityLodDist(entity, 400)
          live[key] = entity
          count = count + 1
          if count >= 60 then break end
        end
      end
    end
    Wait(count > 0 and 0 or 150)
  end
end)

RegisterNetEvent('syncdeck_live:where', function()
  local ped = PlayerPedId()
  local at = GetEntityCoords(ped)
  TriggerServerEvent('syncdeck_live:here', at.x, at.y, at.z - GetEntityHeightAboveGround(ped), GetEntityHeading(ped))
end)

RegisterNetEvent('syncdeck_live:go', function(origin)
  SetEntityCoords(PlayerPedId(), origin.x + 0.0, origin.y + 0.0, origin.z + 1.0, false, false, false, false)
end)

AddEventHandler('onResourceStop', function(name)
  if name ~= GetCurrentResourceName() then return end
  for _, entity in pairs(live) do
    if DoesEntityExist(entity) then DeleteObject(entity) end
  end
end)
`;async function Tp(i,e,t){let n=await fetch(i+"stream.pack?v=3");if(!n.ok)throw new Error("pack");let s=119e5,r=n.body.getReader(),a=[],o=0;for(;;){let{done:f,value:m}=await r.read();if(f)break;a.push(m),o+=m.length,t(Math.min(.98,o/s))}let l=new Uint8Array(o),c=0;for(let f of a)l.set(f,c),c+=f.length;let h=new DataView(l.buffer).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(l.subarray(4,4+h))),d="syncdeck_live/";return vp([[d+"fxmanifest.lua",`fx_version 'cerulean'
game 'gta5'

name 'syncdeck_live'
description 'Shows a SyncDeck build in the game while you edit it'
version '1.0.0'
lua54 'yes'
this_is_a_map 'yes'

files {
  'stream/syncdeck_kit.ytyp'
}

data_file 'DLC_ITYP_REQUEST' 'stream/syncdeck_kit.ytyp'

server_scripts {
  'config.lua',
  'server.lua'
}

client_script 'client.lua'
`],[d+"config.lua",`Config = {
  key = '${e}'
}
`],[d+"server.lua",Lv],[d+"client.lua",Nv],[d+"README.md","# syncdeck_live\n\n1. Put this folder in `resources`.\n2. Add `ensure syncdeck_live` to `server.cfg`.\n3. In SyncDeck, open Live link and connect to `http://localhost:30120`.\n\nCommands, for admins with the `command` permission:\n\n- `/syncdeck` takes you to the build\n- `/syncdeck_here` sends your position to SyncDeck\n- `/syncdeck_clear` removes the build from the game\n\nThe key in `config.lua` is private. Do not run this resource on a public server, use a normal export there.\n"],...Object.entries(u).map(([f,[m,_]])=>[d+"stream/"+f,l.subarray(4+h+m,4+h+m+_)])])}var Cs={en:"English",he:"\u05E2\u05D1\u05E8\u05D9\u05EA",ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629"},Dv=Object.keys(Cs),Uv={studio:["Studio","\u05E1\u05D8\u05D5\u05D3\u05D9\u05D5","\u0421\u0442\u0443\u0434\u0438\u044F","\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648"],map:["Map","\u05DE\u05E4\u05D4","\u041A\u0430\u0440\u0442\u0430","\u0627\u0644\u062E\u0631\u064A\u0637\u0629"],plugins:["Plugins","\u05EA\u05D5\u05E1\u05E4\u05D9\u05DD","\u041F\u043B\u0430\u0433\u0438\u043D\u044B","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A"],toolbox:["Toolbox","\u05D0\u05E8\u05D2\u05D6 \u05DB\u05DC\u05D9\u05DD","\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B","\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0623\u062F\u0648\u0627\u062A"],settings:["Settings","\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA","\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A"],builds:["Your builds","\u05D4\u05D1\u05E0\u05D9\u05D5\u05EA \u05E9\u05DC\u05DA","\u0412\u0430\u0448\u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u0645\u0634\u0627\u0631\u064A\u0639\u0643"],language:["Language","\u05E9\u05E4\u05D4","\u042F\u0437\u044B\u043A","\u0627\u0644\u0644\u063A\u0629"],close:["Close","\u05E1\u05D2\u05D9\u05E8\u05D4","\u0417\u0430\u043A\u0440\u044B\u0442\u044C","\u0625\u063A\u0644\u0627\u0642"],home:["Back to start","\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E4\u05EA\u05D9\u05D7\u05D4","\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E","\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0628\u062F\u0627\u064A\u0629"],hero:["Los Santos is your building site","\u05DC\u05D5\u05E1 \u05E1\u05E0\u05D8\u05D5\u05E1 \u05D4\u05D9\u05D0 \u05D0\u05EA\u05E8 \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05E9\u05DC\u05DA","\u041B\u043E\u0441-\u0421\u0430\u043D\u0442\u043E\u0441 \u0442\u0435\u043F\u0435\u0440\u044C \u0432\u0430\u0448\u0430 \u0441\u0442\u0440\u043E\u0439\u043A\u0430","\u0644\u0648\u0633 \u0633\u0627\u0646\u062A\u0648\u0633 \u0647\u064A \u0645\u0648\u0642\u0639 \u0627\u0644\u0628\u0646\u0627\u0621 \u0627\u0644\u062E\u0627\u0635 \u0628\u0643"],heroText:["Pick a real street, build on it in 3D in your browser, and take it to your FiveM server. Free, no account.","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E8\u05D7\u05D5\u05D1 \u05D0\u05DE\u05D9\u05EA\u05D9, \u05D1\u05D5\u05E0\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5 \u05D1\u05EA\u05DC\u05EA \u05DE\u05D9\u05DE\u05D3 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF, \u05D5\u05DC\u05D5\u05E7\u05D7\u05D9\u05DD \u05DC\u05E9\u05E8\u05EA FiveM. \u05D1\u05D7\u05D9\u05E0\u05DD, \u05D1\u05DC\u05D9 \u05D4\u05E8\u05E9\u05DE\u05D4.","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0443\u044E \u0443\u043B\u0438\u0446\u0443, \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043D\u0430 \u043D\u0435\u0439 \u0432 3D \u043F\u0440\u044F\u043C\u043E \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0438 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0438\u0442\u0435 \u043D\u0430 \u0441\u0432\u043E\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 FiveM. \u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E \u0438 \u0431\u0435\u0437 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438.","\u0627\u062E\u062A\u0631 \u0634\u0627\u0631\u0639\u064B\u0627 \u062D\u0642\u064A\u0642\u064A\u064B\u0627 \u0648\u0627\u0628\u0646\u0650 \u0639\u0644\u064A\u0647 \u0628\u062A\u0642\u0646\u064A\u0629 3D \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062B\u0645 \u0627\u0646\u0642\u0644\u0647 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645 FiveM. \u0645\u062C\u0627\u0646\u064B\u0627 \u0648\u0645\u0646 \u062F\u0648\u0646 \u062D\u0633\u0627\u0628."],start:["Start building","\u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05DC\u05D1\u05E0\u05D5\u05EA","\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u0442\u0440\u043E\u0438\u0442\u044C","\u0627\u0628\u062F\u0623 \u0627\u0644\u0628\u0646\u0627\u0621"],pickPlace:["Choose a place","\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05E7\u05D5\u05DD","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043C\u0435\u0441\u0442\u043E","\u0627\u062E\u062A\u0631 \u0645\u0643\u0627\u0646\u064B\u0627"],resume:["Continue {n}","\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05D0\u05EA {n}","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C {n}","\u0645\u062A\u0627\u0628\u0639\u0629 {n}"],s1:["The real map, to scale","\u05D4\u05DE\u05E4\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9\u05EA, \u05D1\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4","\u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u0432 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0435","\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0628\u0645\u0642\u064A\u0627\u0633\u0647\u0627"],s1t:["{a} road points, {b} named streets and {c} street lights sit at their game coordinates. Click anywhere and build there.","{a} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DB\u05D1\u05D9\u05E9, {b} \u05E8\u05D7\u05D5\u05D1\u05D5\u05EA \u05E2\u05DD \u05E9\u05DD \u05D5-{c} \u05E4\u05E0\u05E1\u05D9 \u05E8\u05D7\u05D5\u05D1 \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05E9\u05D7\u05E7. \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05D1\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD \u05D5\u05D1\u05D5\u05E0\u05D9\u05DD \u05E9\u05DD.","{a} \u0442\u043E\u0447\u0435\u043A \u0434\u043E\u0440\u043E\u0433, {b} \u043D\u0430\u0437\u0432\u0430\u043D\u043D\u044B\u0445 \u0443\u043B\u0438\u0446 \u0438 {c} \u0444\u043E\u043D\u0430\u0440\u0435\u0439 \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u0441\u0432\u043E\u0438\u0445 \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u0430\u0445. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0432 \u043B\u044E\u0431\u043E\u043C \u043C\u0435\u0441\u0442\u0435 \u0438 \u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0442\u0430\u043C.","{a} \u0646\u0642\u0637\u0629 \u0637\u0631\u064A\u0642 \u0648{b} \u0634\u0627\u0631\u0639\u064B\u0627 \u0645\u0633\u0645\u0649 \u0648{c} \u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u0641\u064A \u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A\u0647\u0627 \u062F\u0627\u062E\u0644 \u0627\u0644\u0644\u0639\u0628\u0629. \u0627\u0636\u063A\u0637 \u0641\u064A \u0623\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u0628\u0646\u0650 \u0647\u0646\u0627\u0643."],openMap:["Open the map","\u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05DE\u05E4\u05D4","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443","\u0627\u0641\u062A\u062D \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],s2:["Start from something standing","\u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05DE\u05DE\u05E9\u05D4\u05D5 \u05E9\u05DB\u05D1\u05E8 \u05E2\u05D5\u05DE\u05D3","\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0441 \u0433\u043E\u0442\u043E\u0432\u043E\u0433\u043E","\u0627\u0628\u062F\u0623 \u0645\u0646 \u0645\u0628\u0646\u0649 \u062C\u0627\u0647\u0632"],s2t:["Open one, walk through it, then change everything.","\u05E4\u05D5\u05EA\u05D7\u05D9\u05DD, \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05E4\u05E0\u05D9\u05DD, \u05D5\u05D0\u05D6 \u05DE\u05E9\u05E0\u05D9\u05DD \u05D4\u05DB\u05D5\u05DC.","\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435, \u043F\u0440\u043E\u0439\u0434\u0438\u0442\u0435\u0441\u044C \u0432\u043D\u0443\u0442\u0440\u0438 \u0438 \u043C\u0435\u043D\u044F\u0439\u0442\u0435 \u0447\u0442\u043E \u0443\u0433\u043E\u0434\u043D\u043E.","\u0627\u0641\u062A\u062D \u0648\u0627\u062D\u062F\u064B\u0627 \u0648\u062A\u062C\u0648\u0651\u0644 \u062F\u0627\u062E\u0644\u0647 \u062B\u0645 \u063A\u064A\u0651\u0631 \u0643\u0644 \u0634\u064A\u0621."],s3:["Straight onto your server","\u05D9\u05E9\u05E8 \u05DC\u05E9\u05E8\u05EA \u05E9\u05DC\u05DA","\u0421\u0440\u0430\u0437\u0443 \u043D\u0430 \u0432\u0430\u0448 \u0441\u0435\u0440\u0432\u0435\u0440","\u0645\u0628\u0627\u0634\u0631\u0629 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645\u0643"],s3t:["Download a finished resource, or connect a local server and watch every wall appear in the game while you build.","\u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD resource \u05DE\u05D5\u05DB\u05DF, \u05D0\u05D5 \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05E9\u05E8\u05EA \u05DE\u05E7\u05D5\u05DE\u05D9 \u05D5\u05E8\u05D5\u05D0\u05D9\u05DD \u05DB\u05DC \u05E7\u05D9\u05E8 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05DE\u05E9\u05D7\u05E7 \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05D1\u05E0\u05D9\u05D9\u05D4.","\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0433\u043E\u0442\u043E\u0432\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \u0438\u043B\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440, \u0438 \u043A\u0430\u0436\u0434\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0432 \u0438\u0433\u0440\u0435, \u043F\u043E\u043A\u0430 \u0432\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435.","\u0646\u0632\u0651\u0644 \u0645\u0648\u0631\u062F\u064B\u0627 \u062C\u0627\u0647\u0632\u064B\u0627 \u0623\u0648 \u0648\u0635\u0651\u0644 \u062E\u0627\u062F\u0645\u064B\u0627 \u0645\u062D\u0644\u064A\u064B\u0627 \u0648\u0634\u0627\u0647\u062F \u0643\u0644 \u062C\u062F\u0627\u0631 \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0628\u0646\u0627\u0621."],openLive:["Set up live link","\u05DC\u05D4\u05D2\u05D3\u05D9\u05E8 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D7\u05D9","\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0436\u0438\u0432\u0443\u044E \u0441\u0432\u044F\u0437\u044C","\u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0631\u0628\u0637 \u0627\u0644\u0645\u0628\u0627\u0634\u0631"],s4:["Bend it with code","\u05DC\u05D4\u05E8\u05D7\u05D9\u05D1 \u05E2\u05DD \u05E7\u05D5\u05D3","\u0420\u0430\u0441\u0448\u0438\u0440\u044F\u0439\u0442\u0435 \u043A\u043E\u0434\u043E\u043C","\u0637\u0648\u0651\u0631\u0647 \u0628\u0627\u0644\u0643\u0648\u062F"],s4t:["Install a plugin from a link, or write one in a few lines of JavaScript. Every plugin runs in its own sealed frame.","\u05DE\u05EA\u05E7\u05D9\u05E0\u05D9\u05DD \u05EA\u05D5\u05E1\u05E3 \u05DE\u05E7\u05D9\u05E9\u05D5\u05E8, \u05D0\u05D5 \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05D7\u05D3 \u05D1\u05DB\u05DE\u05D4 \u05E9\u05D5\u05E8\u05D5\u05EA JavaScript. \u05DB\u05DC \u05EA\u05D5\u05E1\u05E3 \u05E8\u05E5 \u05D1\u05DE\u05E1\u05D2\u05E8\u05EA \u05E1\u05D2\u05D5\u05E8\u05D4 \u05DE\u05E9\u05DC\u05D5.","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043F\u043B\u0430\u0433\u0438\u043D \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435 \u0438\u043B\u0438 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u043E\u043A JavaScript. \u041A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u0438\u0437\u043E\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0440\u0430\u043C\u043A\u0435.","\u062B\u0628\u0651\u062A \u0625\u0636\u0627\u0641\u0629 \u0645\u0646 \u0631\u0627\u0628\u0637 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0648\u0627\u062D\u062F\u0629 \u0628\u0628\u0636\u0639\u0629 \u0623\u0633\u0637\u0631 JavaScript. \u0643\u0644 \u0625\u0636\u0627\u0641\u0629 \u062A\u0639\u0645\u0644 \u062F\u0627\u062E\u0644 \u0625\u0637\u0627\u0631 \u0645\u0639\u0632\u0648\u0644."],openPlugins:["See the plugins","\u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05EA\u05D5\u05E1\u05E4\u05D9\u05DD","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043B\u0430\u0433\u0438\u043D\u044B","\u0639\u0631\u0636 \u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A"],legal:["SyncDeck is an independent fan-made tool. It is not affiliated with Rockstar Games, Take-Two or Cfx.re, and it contains no game models.","SyncDeck \u05D4\u05D5\u05D0 \u05DB\u05DC\u05D9 \u05E2\u05E6\u05DE\u05D0\u05D9 \u05E9\u05DC \u05DE\u05E2\u05E8\u05D9\u05E6\u05D9\u05DD. \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E7\u05E9\u05D5\u05E8 \u05DC-Rockstar Games, \u05DC-Take-Two \u05D0\u05D5 \u05DC-Cfx.re, \u05D5\u05D0\u05D9\u05DF \u05D1\u05D5 \u05D3\u05D2\u05DE\u05D9\u05DD \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7.","SyncDeck \u0441\u043E\u0437\u0434\u0430\u043D \u0444\u0430\u043D\u0430\u0442\u0430\u043C\u0438 \u0438 \u043D\u0435 \u0441\u0432\u044F\u0437\u0430\u043D \u0441 Rockstar Games, Take-Two \u0438\u043B\u0438 Cfx.re. \u041C\u043E\u0434\u0435\u043B\u0435\u0439 \u0438\u0437 \u0438\u0433\u0440\u044B \u0432 \u043D\u0451\u043C \u043D\u0435\u0442.","SyncDeck \u0623\u062F\u0627\u0629 \u0645\u0633\u062A\u0642\u0644\u0629 \u0645\u0646 \u0635\u0646\u0639 \u0627\u0644\u0645\u0639\u062C\u0628\u064A\u0646 \u0648\u0644\u0627 \u0639\u0644\u0627\u0642\u0629 \u0644\u0647\u0627 \u0628\u0640 Rockstar Games \u0623\u0648 Take-Two \u0623\u0648 Cfx.re \u0648\u0644\u0627 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0646\u0645\u0627\u0630\u062C \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629."],credit:["Map data","\u05E0\u05EA\u05D5\u05E0\u05D9 \u05DE\u05E4\u05D4","\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u0430\u0440\u0442\u044B","\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],find:["Street, area, postal or x, y","\u05E8\u05D7\u05D5\u05D1, \u05D0\u05D6\u05D5\u05E8, postal \u05D0\u05D5 x, y","\u0423\u043B\u0438\u0446\u0430, \u0440\u0430\u0439\u043E\u043D, \u0438\u043D\u0434\u0435\u043A\u0441 \u0438\u043B\u0438 x, y","\u0634\u0627\u0631\u0639 \u0623\u0648 \u0645\u0646\u0637\u0642\u0629 \u0623\u0648 \u0631\u0645\u0632 \u0623\u0648 x, y"],tapMap:["Click the map to choose where to build","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E4\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D0\u05D9\u05E4\u05D4 \u05DC\u05D1\u05E0\u05D5\u05EA","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0430\u0440\u0442\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043C\u0435\u0441\u0442\u043E","\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0643\u0627\u0646 \u0627\u0644\u0628\u0646\u0627\u0621"],buildHere:["Build here","\u05DC\u05D1\u05E0\u05D5\u05EA \u05DB\u05D0\u05DF","\u0421\u0442\u0440\u043E\u0438\u0442\u044C \u0437\u0434\u0435\u0441\u044C","\u0627\u0628\u0646\u0650 \u0647\u0646\u0627"],moveHere:["Move the build here","\u05DC\u05D4\u05E2\u05D1\u05D9\u05E8 \u05DC\u05DB\u05D0\u05DF \u05D0\u05EA \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u0441\u044E\u0434\u0430","\u0627\u0646\u0642\u0644 \u0627\u0644\u0628\u0646\u0627\u0621 \u0625\u0644\u0649 \u0647\u0646\u0627"],onWater:["That is water. Pick a spot on land.","\u05D6\u05D4 \u05DE\u05D9\u05DD. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D7\u05D5\u05E8 \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D9\u05D1\u05E9\u05D4.","\u0417\u0434\u0435\u0441\u044C \u0432\u043E\u0434\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0435\u0441\u0442\u043E \u043D\u0430 \u0441\u0443\u0448\u0435.","\u0647\u0630\u0627 \u0645\u0627\u0621. \u0627\u062E\u062A\u0631 \u0645\u0643\u0627\u0646\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u064A\u0627\u0628\u0633\u0629."],copied:["Copied","\u05D4\u05D5\u05E2\u05EA\u05E7","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E","\u062A\u0645 \u0627\u0644\u0646\u0633\u062E"],street:["Near {s}","\u05DC\u05D9\u05D3 {s}","\u0420\u044F\u0434\u043E\u043C \u0441 {s}","\u0628\u0627\u0644\u0642\u0631\u0628 \u0645\u0646 {s}"],postal:["Postal {p}","Postal {p}","\u0418\u043D\u0434\u0435\u043A\u0441 {p}","\u0627\u0644\u0631\u0645\u0632 {p}"],none:["Nothing found","\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05DB\u05DC\u05D5\u05DD","\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E","\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C"],good:["Good open spots","\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD \u05D8\u05D5\u05D1\u05D9\u05DD","\u0425\u043E\u0440\u043E\u0448\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043C\u0435\u0441\u0442\u0430","\u0623\u0645\u0627\u0643\u0646 \u0645\u0641\u062A\u0648\u062D\u0629 \u0645\u0646\u0627\u0633\u0628\u0629"],mapFail:["The map did not load. You can still build on an empty plot.","\u05D4\u05DE\u05E4\u05D4 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05E0\u05D4. \u05E2\u05D3\u05D9\u05D9\u05DF \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05E0\u05D5\u05EA \u05E2\u05DC \u05DE\u05D2\u05E8\u05E9 \u05E8\u05D9\u05E7.","\u041A\u0430\u0440\u0442\u0430 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C. \u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043D\u0430 \u043F\u0443\u0441\u0442\u043E\u043C \u0443\u0447\u0430\u0441\u0442\u043A\u0435.","\u0644\u0645 \u062A\u064F\u062D\u0645\u0651\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0628\u0646\u0627\u0621 \u0639\u0644\u0649 \u0623\u0631\u0636 \u0641\u0627\u0631\u063A\u0629."],area:["area","\u05D0\u05D6\u05D5\u05E8","\u0440\u0430\u0439\u043E\u043D","\u0645\u0646\u0637\u0642\u0629"],road:["street","\u05E8\u05D7\u05D5\u05D1","\u0443\u043B\u0438\u0446\u0430","\u0634\u0627\u0631\u0639"],select:["Select and move","\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D5\u05D4\u05D6\u05D6\u05D4","\u0412\u044B\u0431\u043E\u0440 \u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435","\u062A\u062D\u062F\u064A\u062F \u0648\u0646\u0642\u0644"],paint:["Paint a material","\u05E6\u05D1\u05D9\u05E2\u05D4 \u05D1\u05D7\u05D5\u05DE\u05E8","\u041F\u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u043C","\u0637\u0644\u0627\u0621 \u0628\u062E\u0627\u0645\u0629"],erase:["Delete pieces","\u05DE\u05D7\u05D9\u05E7\u05EA \u05D7\u05DC\u05E7\u05D9\u05DD","\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435","\u062D\u0630\u0641 \u0627\u0644\u0642\u0637\u0639"],measure:["Measure","\u05DE\u05D3\u05D9\u05D3\u05D4","\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C","\u0642\u064A\u0627\u0633"],turn:["Rotate","\u05E1\u05D9\u05D1\u05D5\u05D1","\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C","\u062A\u062F\u0648\u064A\u0631"],snap:["Snapping","\u05D4\u05E6\u05DE\u05D3\u05D4","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629"],cut:["Hide floors above","\u05D4\u05E1\u05EA\u05E8\u05EA \u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05E2\u05DC","\u0421\u043A\u0440\u044B\u0442\u044C \u044D\u0442\u0430\u0436\u0438 \u0432\u044B\u0448\u0435","\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u0627\u0644\u0639\u0644\u064A\u0627"],top:["View from above","\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4","\u0412\u0438\u0434 \u0441\u0432\u0435\u0440\u0445\u0443","\u0645\u0646\u0638\u0631 \u0639\u0644\u0648\u064A"],focus:["See the whole build","\u05DB\u05DC \u05D4\u05DE\u05D1\u05E0\u05D4 \u05D1\u05DE\u05E1\u05DA","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0451","\u0639\u0631\u0636 \u0627\u0644\u0628\u0646\u0627\u0621 \u0643\u0627\u0645\u0644\u064B\u0627"],undo:["Undo","\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4","\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C","\u062A\u0631\u0627\u062C\u0639"],redo:["Redo","\u05D1\u05D9\u05E6\u05D5\u05E2 \u05DE\u05D7\u05D3\u05E9","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","\u0625\u0639\u0627\u062F\u0629"],time:["Time of day","\u05E9\u05E2\u05D4 \u05D1\u05D9\u05D5\u05DD","\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A","\u0648\u0642\u062A \u0627\u0644\u064A\u0648\u0645"],walk:["Walk inside","\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05DE\u05D1\u05E0\u05D4","\u0412\u043E\u0439\u0442\u0438 \u0432\u043D\u0443\u0442\u0440\u044C","\u062A\u062C\u0648\u0651\u0644 \u0628\u0627\u0644\u062F\u0627\u062E\u0644"],menu:["File","\u05E7\u05D5\u05D1\u05E5","\u0424\u0430\u0439\u043B","\u0645\u0644\u0641"],up:["Up","\u05DC\u05DE\u05E2\u05DC\u05D4","\u0412\u0432\u0435\u0440\u0445","\u0623\u0639\u0644\u0649"],down:["Down","\u05DC\u05DE\u05D8\u05D4","\u0412\u043D\u0438\u0437","\u0623\u0633\u0641\u0644"],copy:["Duplicate","\u05E9\u05DB\u05E4\u05D5\u05DC","\u0414\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C","\u062A\u0643\u0631\u0627\u0631"],copyText:["Copy","\u05D4\u05E2\u05EA\u05E7\u05D4","\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C","\u0646\u0633\u062E"],del:["Delete","\u05DE\u05D7\u05D9\u05E7\u05D4","\u0423\u0434\u0430\u043B\u0438\u0442\u044C","\u062D\u0630\u0641"],name:["Build name","\u05E9\u05DD \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435","\u0627\u0633\u0645 \u0627\u0644\u0628\u0646\u0627\u0621"],palette:["Search everything","\u05D7\u05D9\u05E4\u05D5\u05E9 \u05D1\u05D4\u05DB\u05D5\u05DC","\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0432\u0441\u0435\u043C\u0443","\u0627\u0644\u0628\u062D\u062B \u0641\u064A \u0643\u0644 \u0634\u064A\u0621"],move:["Change place","\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E7\u05D5\u05DD","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u0435\u0441\u0442\u043E","\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0643\u0627\u0646"],snap2:["Snap: automatic","\u05D4\u05E6\u05DE\u05D3\u05D4: \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430: \u0430\u0432\u0442\u043E","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629: \u062A\u0644\u0642\u0627\u0626\u064A\u0629"],snap1:["Snap: half a meter","\u05D4\u05E6\u05DE\u05D3\u05D4: \u05D7\u05E6\u05D9 \u05DE\u05D8\u05E8","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430: \u043F\u043E\u043B\u043C\u0435\u0442\u0440\u0430","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629: \u0646\u0635\u0641 \u0645\u062A\u0631"],snap0:["Snap: off","\u05D4\u05E6\u05DE\u05D3\u05D4: \u05DB\u05D1\u05D5\u05D9\u05D4","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430: \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629: \u0645\u062A\u0648\u0642\u0641\u0629"],cutOn:["Floors above are hidden","\u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05E2\u05DC \u05DE\u05D5\u05E1\u05EA\u05E8\u05D5\u05EA","\u042D\u0442\u0430\u0436\u0438 \u0432\u044B\u0448\u0435 \u0441\u043A\u0440\u044B\u0442\u044B","\u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u0627\u0644\u0639\u0644\u064A\u0627 \u0645\u062E\u0641\u064A\u0629"],cutOff:["All floors are visible","\u05DB\u05DC \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA","\u0412\u0438\u0434\u043D\u044B \u0432\u0441\u0435 \u044D\u0442\u0430\u0436\u0438","\u0643\u0644 \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u0638\u0627\u0647\u0631\u0629"],many:["{n} pieces selected","\u05E0\u05D1\u05D7\u05E8\u05D5 {n} \u05D7\u05DC\u05E7\u05D9\u05DD","\u0412\u044B\u0431\u0440\u0430\u043D\u043E: {n}","\u062A\u0645 \u062A\u062D\u062F\u064A\u062F {n} \u0642\u0637\u0639\u0629"],full:["A build can hold up to 3,000 pieces.","\u05D0\u05E4\u05E9\u05E8 \u05E2\u05D3 3,000 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05D1\u05E0\u05D9\u05D9\u05D4.","\u0412 \u043F\u0440\u043E\u0435\u043A\u0442\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0434\u043E 3 000 \u0434\u0435\u0442\u0430\u043B\u0435\u0439.","\u064A\u062A\u0633\u0639 \u0627\u0644\u0628\u0646\u0627\u0621 \u0644\u063A\u0627\u064A\u0629 3,000 \u0642\u0637\u0639\u0629."],empty:["Place at least one piece first.","\u05E7\u05D5\u05D3\u05DD \u05DE\u05E0\u05D9\u05D7\u05D9\u05DD \u05DC\u05E4\u05D7\u05D5\u05EA \u05D7\u05DC\u05E7 \u05D0\u05D7\u05D3.","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0434\u0435\u0442\u0430\u043B\u044C.","\u0636\u0639 \u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0623\u0648\u0644\u064B\u0627."],hintTap:["Tap the ground to place it","\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E7\u05E8\u05E7\u05E2 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E0\u05D9\u05D7","\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u0437\u0435\u043C\u043B\u0438, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C","\u0627\u0644\u0645\u0633 \u0627\u0644\u0623\u0631\u0636 \u0644\u0648\u0636\u0639\u0647\u0627"],hintClick:["Click to place, {r} to rotate, Esc to stop","\u05E7\u05DC\u05D9\u05E7 \u05DC\u05D4\u05E0\u05D7\u05D4, {r} \u05DC\u05E1\u05D9\u05D1\u05D5\u05D1, Esc \u05DC\u05E1\u05D9\u05D5\u05DD","\u041A\u043B\u0438\u043A, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C, {r} \u043F\u043E\u0432\u043E\u0440\u043E\u0442, Esc \u0432\u044B\u0445\u043E\u0434","\u0627\u0646\u0642\u0631 \u0644\u0644\u0648\u0636\u0639 \u0648{r} \u0644\u0644\u062A\u062F\u0648\u064A\u0631 \u0648Esc \u0644\u0644\u0625\u064A\u0642\u0627\u0641"],hintMeasure:["Click two points","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E9\u05EA\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0434\u0432\u0435 \u0442\u043E\u0447\u043A\u0438","\u0627\u0646\u0642\u0631 \u0646\u0642\u0637\u062A\u064A\u0646"],kept:["Saved on this device automatically.","\u05E0\u05E9\u05DE\u05E8 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4.","\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438.","\u064A\u064F\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."],fresh:["New build","\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D7\u05D3\u05E9\u05D4","\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442","\u0628\u0646\u0627\u0621 \u062C\u062F\u064A\u062F"],open:["Open a file","\u05E4\u05EA\u05D9\u05D7\u05EA \u05E7\u05D5\u05D1\u05E5","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u0430\u0439\u043B","\u0641\u062A\u062D \u0645\u0644\u0641"],save:["Save as file","\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05E7\u05D5\u05D1\u05E5","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432 \u0444\u0430\u0439\u043B","\u062D\u0641\u0638 \u0643\u0645\u0644\u0641"],photo:["Save a picture","\u05E9\u05DE\u05D9\u05E8\u05EA \u05EA\u05DE\u05D5\u05E0\u05D4","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A","\u062D\u0641\u0638 \u0635\u0648\u0631\u0629"],share:["Copy share link","\u05D4\u05E2\u05EA\u05E7\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05E9\u05D9\u05EA\u05D5\u05E3","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443","\u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629"],shared:["Link copied. Anyone who opens it gets a copy of this build.","\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7. \u05DE\u05D9 \u05E9\u05E4\u05D5\u05EA\u05D7 \u05D0\u05D5\u05EA\u05D5 \u05DE\u05E7\u05D1\u05DC \u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4.","\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430. \u041E\u0442\u043A\u0440\u044B\u0432\u0448\u0438\u0439 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u043A\u043E\u043F\u0438\u044E \u043F\u0440\u043E\u0435\u043A\u0442\u0430.","\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637. \u0645\u0646 \u064A\u0641\u062A\u062D\u0647 \u064A\u062D\u0635\u0644 \u0639\u0644\u0649 \u0646\u0633\u062E\u0629 \u0645\u0646 \u0627\u0644\u0628\u0646\u0627\u0621."],tooBig:["This build is too big for a link. Send the file instead.","\u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05D3\u05D9 \u05DC\u05E7\u05D9\u05E9\u05D5\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5.","\u041F\u0440\u043E\u0435\u043A\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0434\u043B\u044F \u0441\u0441\u044B\u043B\u043A\u0438. \u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0444\u0430\u0439\u043B.","\u0627\u0644\u0628\u0646\u0627\u0621 \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0631\u0627\u0628\u0637. \u0623\u0631\u0633\u0644 \u0627\u0644\u0645\u0644\u0641 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646\u0647."],bad:["That file could not be opened as a build.","\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05D6\u05D4 \u05DB\u05D1\u05E0\u05D9\u05D9\u05D4.","\u042D\u0442\u043E\u0442 \u0444\u0430\u0439\u043B \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442.","\u062A\u0639\u0630\u0651\u0631 \u0641\u062A\u062D \u0647\u0630\u0627 \u0627\u0644\u0645\u0644\u0641 \u0643\u0628\u0646\u0627\u0621."],imported:["{n} pieces opened","\u05E0\u05E4\u05EA\u05D7\u05D5 {n} \u05D7\u05DC\u05E7\u05D9\u05DD","\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0435\u0439: {n}","\u062A\u0645 \u0641\u062A\u062D {n} \u0642\u0637\u0639\u0629"],tilted:["{n} tilted objects were set upright.","{n} \u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8\u05D9\u05DD \u05DE\u05D5\u05D8\u05D9\u05DD \u05D9\u05D5\u05E9\u05E8\u05D5.","\u0412\u044B\u0440\u043E\u0432\u043D\u0435\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0451\u043D\u043D\u044B\u0445 \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432: {n}.","\u062A\u0645 \u062A\u0642\u0648\u064A\u0645 {n} \u0643\u0627\u0626\u0646\u0627\u062A \u0645\u0627\u0626\u0644\u0629."],noBuilds:["Nothing here yet. Your builds are saved on this device.","\u05E2\u05D3\u05D9\u05D9\u05DF \u05D0\u05D9\u05DF \u05DB\u05D0\u05DF \u05DB\u05DC\u05D5\u05DD. \u05D4\u05D1\u05E0\u05D9\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05D5\u05EA \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4.","\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u041F\u0440\u043E\u0435\u043A\u0442\u044B \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.","\u0644\u0627 \u0634\u064A\u0621 \u0647\u0646\u0627 \u0628\u0639\u062F. \u062A\u064F\u062D\u0641\u0638 \u0645\u0634\u0627\u0631\u064A\u0639\u0643 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."],pieces:["{n} pieces","{n} \u05D7\u05DC\u05E7\u05D9\u05DD","\u0414\u0435\u0442\u0430\u043B\u0435\u0439: {n}","{n} \u0642\u0637\u0639\u0629"],askDelete:["Delete {n}?","\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA {n}?","\u0423\u0434\u0430\u043B\u0438\u0442\u044C {n}?","\u062D\u0630\u0641 {n}\u061F"],askDeleteText:["It will be removed from this device and cannot be brought back.","\u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05EA\u05D9\u05DE\u05D7\u05E7 \u05DE\u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D5\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05D6\u05E8 \u05D0\u05D5\u05EA\u05D4.","\u041F\u0440\u043E\u0435\u043A\u0442 \u0438\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430, \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0435\u0433\u043E \u043D\u0435\u043B\u044C\u0437\u044F.","\u0633\u064A\u064F\u062D\u0630\u0641 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0633\u062A\u0631\u062C\u0627\u0639\u0647."],keep:["Keep it","\u05DC\u05D4\u05E9\u05D0\u05D9\u05E8","\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C","\u0627\u062D\u062A\u0641\u0638 \u0628\u0647"],help:["WASD to move, mouse to look, Space to jump, {e} for doors, Esc to leave","WASD \u05DC\u05EA\u05E0\u05D5\u05E2\u05D4, \u05E2\u05DB\u05D1\u05E8 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, Space \u05DC\u05E7\u05E4\u05D9\u05E6\u05D4, {e} \u05DC\u05D3\u05DC\u05EA\u05D5\u05EA, Esc \u05DC\u05D9\u05E6\u05D9\u05D0\u05D4","WASD \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435, \u043C\u044B\u0448\u044C \u043E\u0431\u0437\u043E\u0440, Space \u043F\u0440\u044B\u0436\u043E\u043A, {e} \u0434\u0432\u0435\u0440\u0438, Esc \u0432\u044B\u0445\u043E\u0434","WASD \u0644\u0644\u062D\u0631\u0643\u0629 \u0648\u0627\u0644\u0641\u0623\u0631\u0629 \u0644\u0644\u0646\u0638\u0631 \u0648Space \u0644\u0644\u0642\u0641\u0632 \u0648{e} \u0644\u0644\u0623\u0628\u0648\u0627\u0628 \u0648Esc \u0644\u0644\u062E\u0631\u0648\u062C"],leave:["Back to building","\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D1\u05E0\u05D9\u05D9\u05D4","\u041D\u0430\u0437\u0430\u0434 \u043A \u0441\u0442\u0440\u043E\u0439\u043A\u0435","\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0628\u0646\u0627\u0621"],jump:["Jump","\u05E7\u05E4\u05D9\u05E6\u05D4","\u041F\u0440\u044B\u0436\u043E\u043A","\u0642\u0641\u0632"],ship:["Export","\u05D4\u05D5\u05E8\u05D3\u05D4","\u042D\u043A\u0441\u043F\u043E\u0440\u0442","\u062A\u0635\u062F\u064A\u0631"],shipText:["{n} pieces, {m} different models.","{n} \u05D7\u05DC\u05E7\u05D9\u05DD, {m} \u05D3\u05D2\u05DE\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD.","\u0414\u0435\u0442\u0430\u043B\u0435\u0439: {n}, \u0440\u0430\u0437\u043D\u044B\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439: {m}.","{n} \u0642\u0637\u0639\u0629 \u0648{m} \u0646\u0645\u0648\u0630\u062C\u064B\u0627 \u0645\u062E\u062A\u0644\u0641\u064B\u0627."],fFive:["FiveM resource","FiveM resource","\u0420\u0435\u0441\u0443\u0440\u0441 FiveM","\u0645\u0648\u0631\u062F FiveM"],fFiveT:["Models, collision, textures and scripts in one zip.","\u05D3\u05D2\u05DE\u05D9\u05DD, \u05D4\u05EA\u05E0\u05D2\u05E9\u05D5\u05EA, \u05DE\u05E8\u05E7\u05DE\u05D9\u05DD \u05D5\u05E1\u05E7\u05E8\u05D9\u05E4\u05D8\u05D9\u05DD \u05D1-zip \u05D0\u05D7\u05D3.","\u041C\u043E\u0434\u0435\u043B\u0438, \u043A\u043E\u043B\u043B\u0438\u0437\u0438\u044F, \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B \u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u044B \u0432 \u043E\u0434\u043D\u043E\u043C zip.","\u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0648\u0627\u0644\u062A\u0635\u0627\u062F\u0645 \u0648\u0627\u0644\u062E\u0627\u0645\u0627\u062A \u0648\u0627\u0644\u0633\u0643\u0631\u0628\u062A\u0627\u062A \u0641\u064A \u0645\u0644\u0641 zip \u0648\u0627\u062D\u062F."],fYmap:["CodeWalker YMAP","CodeWalker YMAP","YMAP \u0434\u043B\u044F CodeWalker","YMAP \u0644\u0640 CodeWalker"],fYmapT:["An XML map file. Import it in CodeWalker to turn it into a ymap.","\u05E7\u05D5\u05D1\u05E5 \u05DE\u05E4\u05D4 \u05D1-XML. \u05DE\u05D9\u05D9\u05D1\u05D0\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D1-CodeWalker \u05D5\u05D4\u05D5\u05D0 \u05D4\u05D5\u05E4\u05DA \u05DC-ymap.","XML-\u0444\u0430\u0439\u043B \u043A\u0430\u0440\u0442\u044B. \u0418\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439\u0442\u0435 \u0435\u0433\u043E \u0432 CodeWalker, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C ymap.","\u0645\u0644\u0641 \u062E\u0631\u064A\u0637\u0629 XML. \u0627\u0633\u062A\u0648\u0631\u062F\u0647 \u0641\u064A CodeWalker \u0644\u064A\u0635\u0628\u062D ymap."],fGlb:["Blender GLB","Blender GLB","GLB \u0434\u043B\u044F Blender","GLB \u0644\u0640 Blender"],fGlbT:["The whole build with materials, for Blender or any 3D program.","\u05DB\u05DC \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05E2\u05DD \u05D4\u05D7\u05D5\u05DE\u05E8\u05D9\u05DD, \u05DC-Blender \u05D0\u05D5 \u05DC\u05DB\u05DC \u05EA\u05D5\u05DB\u05E0\u05EA 3D.","\u0412\u0441\u044F \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430\u043C\u0438 \u0434\u043B\u044F Blender \u0438 \u0434\u0440\u0443\u0433\u0438\u0445 3D-\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C.","\u0627\u0644\u0628\u0646\u0627\u0621 \u0643\u0627\u0645\u0644\u064B\u0627 \u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0627\u062A \u0644\u0628\u0631\u0646\u0627\u0645\u062C Blender \u0623\u0648 \u0623\u064A \u0628\u0631\u0646\u0627\u0645\u062C 3D."],fLua:["Lua table","Lua table","\u0422\u0430\u0431\u043B\u0438\u0446\u0430 Lua","\u062C\u062F\u0648\u0644 Lua"],fLuaT:["Model names and coordinates to paste into your own script.","\u05E9\u05DE\u05D5\u05EA \u05D3\u05D2\u05DE\u05D9\u05DD \u05D5\u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA \u05DC\u05D4\u05D3\u05D1\u05E7\u05D4 \u05D1\u05E1\u05E7\u05E8\u05D9\u05E4\u05D8 \u05E9\u05DC\u05DA.","\u0418\u043C\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u0438 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u0434\u043B\u044F \u0432\u0430\u0448\u0435\u0433\u043E \u0441\u043A\u0440\u0438\u043F\u0442\u0430.","\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0648\u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0644\u0644\u0635\u0642\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u0643\u0631\u0628\u062A \u0627\u0644\u062E\u0627\u0635 \u0628\u0643."],shipName:["Resource name","\u05E9\u05DD \u05D4-resource","\u0418\u043C\u044F \u0440\u0435\u0441\u0443\u0440\u0441\u0430","\u0627\u0633\u0645 \u0627\u0644\u0645\u0648\u0631\u062F"],shipWhere:["Where in the game","\u05D0\u05D9\u05E4\u05D4 \u05D1\u05DE\u05E9\u05D7\u05E7","\u0413\u0434\u0435 \u0432 \u0438\u0433\u0440\u0435","\u0627\u0644\u0645\u0643\u0627\u0646 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629"],heading:["Heading","\u05DB\u05D9\u05D5\u05D5\u05DF","\u041F\u043E\u0432\u043E\u0440\u043E\u0442","\u0627\u0644\u0627\u062A\u062C\u0627\u0647"],shipBig:["Over 1,500 pieces can be heavy for players. Splitting into two resources is safer.","\u05DE\u05E2\u05DC 1,500 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E2\u05DC\u05D5\u05DC \u05DC\u05D4\u05DB\u05D1\u05D9\u05D3 \u05E2\u05DC \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD. \u05E2\u05D3\u05D9\u05E3 \u05DC\u05E4\u05E6\u05DC \u05DC\u05E9\u05E0\u05D9 resources.","\u0411\u043E\u043B\u044C\u0448\u0435 1 500 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043C\u043E\u0433\u0443\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u041B\u0443\u0447\u0448\u0435 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u044C \u043D\u0430 \u0434\u0432\u0430 \u0440\u0435\u0441\u0443\u0440\u0441\u0430.","\u0623\u0643\u062B\u0631 \u0645\u0646 1,500 \u0642\u0637\u0639\u0629 \u0642\u062F \u062A\u062B\u0642\u0644 \u0639\u0644\u0649 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. \u0645\u0646 \u0627\u0644\u0623\u0641\u0636\u0644 \u062A\u0642\u0633\u064A\u0645\u0647\u0627 \u0625\u0644\u0649 \u0645\u0648\u0631\u062F\u064A\u0646."],download:["Download","\u05D4\u05D5\u05E8\u05D3\u05D4","\u0421\u043A\u0430\u0447\u0430\u0442\u044C","\u062A\u0646\u0632\u064A\u0644"],failed:["A file did not download. Check your connection and try again.","\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05D9\u05E8\u05D3. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.","\u0424\u0430\u0439\u043B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.","\u0644\u0645 \u064A\u064F\u0646\u0632\u0651\u0644 \u0623\u062D\u062F \u0627\u0644\u0645\u0644\u0641\u0627\u062A. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0648\u062D\u0627\u0648\u0644 \u0645\u062C\u062F\u062F\u064B\u0627."],done:["Your file is ready.","\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DE\u05D5\u05DB\u05DF.","\u0424\u0430\u0439\u043B \u0433\u043E\u0442\u043E\u0432.","\u0645\u0644\u0641\u0643 \u062C\u0627\u0647\u0632."],live:["Live link to FiveM","\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D7\u05D9 \u05DC-FiveM","\u0416\u0438\u0432\u0430\u044F \u0441\u0432\u044F\u0437\u044C \u0441 FiveM","\u0631\u0628\u0637 \u0645\u0628\u0627\u0634\u0631 \u0645\u0639 FiveM"],liveText:["Everything you build here appears in the game right away.","\u05DB\u05DC \u05DE\u05D4 \u05E9\u05D1\u05D5\u05E0\u05D9\u05DD \u05DB\u05D0\u05DF \u05DE\u05D5\u05E4\u05D9\u05E2 \u05DE\u05D9\u05D3 \u05D1\u05DE\u05E9\u05D7\u05E7.","\u0412\u0441\u0451, \u0447\u0442\u043E \u0432\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435 \u0437\u0434\u0435\u0441\u044C, \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0432 \u0438\u0433\u0440\u0435.","\u0643\u0644 \u0645\u0627 \u062A\u0628\u0646\u064A\u0647 \u0647\u0646\u0627 \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u0648\u0631\u064B\u0627."],live1:["Download the link resource and put it in your server's resources folder. It holds a private key made for this browser.","\u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05D0\u05EA resource \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E9\u05DE\u05D9\u05DD \u05D1\u05EA\u05D9\u05E7\u05D9\u05D9\u05EA resources \u05E9\u05DC \u05D4\u05E9\u05E8\u05EA. \u05D9\u05E9 \u05D1\u05D5 \u05DE\u05E4\u05EA\u05D7 \u05E4\u05E8\u05D8\u05D9 \u05E9\u05E0\u05D5\u05E6\u05E8 \u05DC\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4.","\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0440\u0435\u0441\u0443\u0440\u0441 \u0441\u0432\u044F\u0437\u0438 \u0438 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435 \u0432 \u043F\u0430\u043F\u043A\u0443 resources \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u0412 \u043D\u0451\u043C \u043B\u0438\u0447\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.","\u0646\u0632\u0651\u0644 \u0645\u0648\u0631\u062F \u0627\u0644\u0631\u0628\u0637 \u0648\u0636\u0639\u0647 \u0641\u064A \u0645\u062C\u0644\u062F resources \u0644\u062E\u0627\u062F\u0645\u0643. \u064A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0645\u0641\u062A\u0627\u062D \u062E\u0627\u0635 \u0623\u064F\u0646\u0634\u0626 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D."],live2:["Add this line to server.cfg and restart the server.","\u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05D0\u05EA \u05D4\u05E9\u05D5\u05E8\u05D4 \u05D4\u05D6\u05D0\u05EA \u05DC-server.cfg \u05D5\u05DE\u05E4\u05E2\u05D9\u05DC\u05D9\u05DD \u05DE\u05D7\u05D3\u05E9.","\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u044D\u0442\u0443 \u0441\u0442\u0440\u043E\u043A\u0443 \u0432 server.cfg \u0438 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.","\u0623\u0636\u0641 \u0647\u0630\u0627 \u0627\u0644\u0633\u0637\u0631 \u0625\u0644\u0649 server.cfg \u0648\u0623\u0639\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062E\u0627\u062F\u0645."],live3:["Enter the server address and connect.","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05E9\u05E8\u05EA \u05D5\u05DE\u05EA\u05D7\u05D1\u05E8\u05D9\u05DD.","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u0441\u044C.","\u0623\u062F\u062E\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062E\u0627\u062F\u0645 \u0648\u0627\u062A\u0635\u0644."],connect:["Connect","\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5\u05EA","\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C","\u0627\u062A\u0635\u0627\u0644"],disconnect:["Disconnect","\u05E0\u05D9\u05EA\u05D5\u05E7","\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C","\u0642\u0637\u0639 \u0627\u0644\u0627\u062A\u0635\u0627\u0644"],online:["Connected. Changes are sent as you build.","\u05DE\u05D7\u05D5\u05D1\u05E8. \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05DC\u05D7\u05D9\u05DD \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05D1\u05E0\u05D9\u05D9\u05D4.","\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u043F\u043E \u0445\u043E\u0434\u0443 \u0441\u0442\u0440\u043E\u0439\u043A\u0438.","\u0645\u062A\u0635\u0644. \u062A\u064F\u0631\u0633\u0644 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0628\u0646\u0627\u0621."],offline:["The server did not answer. Check that the resource is running and the address is right.","\u05D4\u05E9\u05E8\u05EA \u05DC\u05D0 \u05E2\u05E0\u05D4. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05E9\u05D4-resource \u05E4\u05D5\u05E2\u05DC \u05D5\u05E9\u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05E0\u05DB\u05D5\u05E0\u05D4.","\u0421\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043B\u0438 \u0440\u0435\u0441\u0443\u0440\u0441 \u0438 \u0432\u0435\u0440\u0435\u043D \u043B\u0438 \u0430\u0434\u0440\u0435\u0441.","\u0644\u0645 \u064A\u0631\u062F \u0627\u0644\u062E\u0627\u062F\u0645. \u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0648\u0631\u062F \u0648\u0635\u062D\u0629 \u0627\u0644\u0639\u0646\u0648\u0627\u0646."],here:["Use my place in the game","\u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05DC\u05D9 \u05D1\u05DE\u05E9\u05D7\u05E7","\u0412\u0437\u044F\u0442\u044C \u043C\u043E\u0451 \u043C\u0435\u0441\u0442\u043E \u0438\u0437 \u0438\u0433\u0440\u044B","\u0627\u0633\u062A\u062E\u062F\u0645 \u0645\u0648\u0642\u0639\u064A \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629"],hereText:["Type /syncdeck_here in the game first.","\u05E7\u05D5\u05D3\u05DD \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD /syncdeck_here \u05D1\u05DE\u05E9\u05D7\u05E7.","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0432 \u0438\u0433\u0440\u0435 /syncdeck_here.","\u0627\u0643\u062A\u0628 \u200E/syncdeck_here \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u0648\u0644\u064B\u0627."],liveNote:["Works with a server on this computer, or one with an https address.","\u05E2\u05D5\u05D1\u05D3 \u05E2\u05DD \u05E9\u05E8\u05EA \u05E2\u05DC \u05D4\u05DE\u05D7\u05E9\u05D1 \u05D4\u05D6\u05D4, \u05D0\u05D5 \u05E9\u05E8\u05EA \u05E2\u05DD \u05DB\u05EA\u05D5\u05D1\u05EA https.","\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C \u043D\u0430 \u044D\u0442\u043E\u043C \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435 \u0438\u043B\u0438 \u0441 \u0430\u0434\u0440\u0435\u0441\u043E\u043C https.","\u064A\u0639\u0645\u0644 \u0645\u0639 \u062E\u0627\u062F\u0645 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0623\u0648 \u062E\u0627\u062F\u0645 \u0628\u0639\u0646\u0648\u0627\u0646 https."],installed:["Ready to use","\u05DE\u05D5\u05DB\u05E0\u05D9\u05DD \u05DC\u05E9\u05D9\u05DE\u05D5\u05E9","\u0413\u043E\u0442\u043E\u0432\u044B \u043A \u0440\u0430\u0431\u043E\u0442\u0435","\u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645"],run:["Open","\u05E4\u05EA\u05D9\u05D7\u05D4","\u041E\u0442\u043A\u0440\u044B\u0442\u044C","\u0641\u062A\u062D"],remove:["Remove","\u05D4\u05E1\u05E8\u05D4","\u0423\u0434\u0430\u043B\u0438\u0442\u044C","\u0625\u0632\u0627\u0644\u0629"],addPlugin:["Install from a link","\u05D4\u05EA\u05E7\u05E0\u05D4 \u05DE\u05E7\u05D9\u05E9\u05D5\u05E8","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435","\u062A\u062B\u0628\u064A\u062A \u0645\u0646 \u0631\u0627\u0628\u0637"],fromFile:["Install a file","\u05D4\u05EA\u05E7\u05E0\u05EA \u05E7\u05D5\u05D1\u05E5","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0444\u0430\u0439\u043B","\u062A\u062B\u0628\u064A\u062A \u0645\u0644\u0641"],write:["Write your own","\u05DC\u05DB\u05EA\u05D5\u05D1 \u05D1\u05E2\u05E6\u05DE\u05DA","\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0441\u0432\u043E\u0439","\u0627\u0643\u062A\u0628 \u0625\u0636\u0627\u0641\u062A\u0643"],writeText:["Change the code and press Run.","\u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3 \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05E8\u05E6\u05D4.","\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u043A\u043E\u0434 \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C\xBB.","\u0639\u062F\u0651\u0644 \u0627\u0644\u0643\u0648\u062F \u0648\u0627\u0636\u063A\u0637 \u062A\u0634\u063A\u064A\u0644."],runCode:["Run","\u05D4\u05E8\u05E6\u05D4","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C","\u062A\u0634\u063A\u064A\u0644"],keepIt:["Save as plugin","\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05EA\u05D5\u05E1\u05E3","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u043A \u043F\u043B\u0430\u0433\u0438\u043D","\u062D\u0641\u0638 \u0643\u0625\u0636\u0627\u0641\u0629"],askInstall:["Install {n}?","\u05DC\u05D4\u05EA\u05E7\u05D9\u05DF \u05D0\u05EA {n}?","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C {n}?","\u062A\u062B\u0628\u064A\u062A {n}\u061F"],permBase:["It can read and change the build that is open.","\u05D4\u05D5\u05D0 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D5\u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D4\u05E4\u05EA\u05D5\u05D7\u05D4.","\u041E\u043D \u0441\u043C\u043E\u0436\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442.","\u064A\u0645\u0643\u0646\u0647\u0627 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0627\u0644\u0645\u0641\u062A\u0648\u062D \u0648\u062A\u0639\u062F\u064A\u0644\u0647."],permNet:["It can also send and receive data over the internet.","\u05D4\u05D5\u05D0 \u05D9\u05DB\u05D5\u05DC \u05D2\u05DD \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D5\u05DC\u05E7\u05D1\u05DC \u05DE\u05D9\u05D3\u05E2 \u05DE\u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8.","\u041E\u043D \u0442\u0430\u043A\u0436\u0435 \u0441\u043C\u043E\u0436\u0435\u0442 \u043E\u0431\u043C\u0435\u043D\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u0434\u0430\u043D\u043D\u044B\u043C\u0438 \u043F\u043E \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0443.","\u0648\u064A\u0645\u0643\u0646\u0647\u0627 \u0623\u064A\u0636\u064B\u0627 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0633\u062A\u0642\u0628\u0627\u0644\u0647\u0627 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A."],permWarn:["Install only from people you trust.","\u05DE\u05EA\u05E7\u05D9\u05E0\u05D9\u05DD \u05E8\u05E7 \u05DE\u05DE\u05D9 \u05E9\u05E1\u05D5\u05DE\u05DB\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5.","\u0423\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0439\u0442\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442 \u0442\u0435\u0445, \u043A\u043E\u043C\u0443 \u0434\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0435.","\u062B\u0628\u0651\u062A \u0641\u0642\u0637 \u0645\u0645\u0646 \u062A\u062B\u0642 \u0628\u0647\u0645."],install:["Install","\u05D4\u05EA\u05E7\u05E0\u05D4","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C","\u062A\u062B\u0628\u064A\u062A"],noPlugin:["No plugin was found there. It needs an @name line at the top.","\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05E9\u05DD \u05EA\u05D5\u05E1\u05E3. \u05E6\u05E8\u05D9\u05DA \u05E9\u05D5\u05E8\u05EA @name \u05D1\u05E8\u05D0\u05E9 \u05D4\u05E7\u05D5\u05D1\u05E5.","\u041F\u043B\u0430\u0433\u0438\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u0412\u0432\u0435\u0440\u0445\u0443 \u043D\u0443\u0436\u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0430 @name.","\u0644\u0645 \u064A\u064F\u0639\u062B\u0631 \u0639\u0644\u0649 \u0625\u0636\u0627\u0641\u0629. \u064A\u0644\u0632\u0645 \u0633\u0637\u0631 \u200E@name \u0641\u064A \u0627\u0644\u0623\u0639\u0644\u0649."],openFirst:["Open a build to use this plugin.","\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D1\u05E0\u05D9\u05D9\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05EA\u05D5\u05E1\u05E3.","\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u043E\u0435\u043A\u0442, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043F\u043B\u0430\u0433\u0438\u043D.","\u0627\u0641\u062A\u062D \u0628\u0646\u0627\u0621\u064B \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0647\u0630\u0647 \u0627\u0644\u0625\u0636\u0627\u0641\u0629."],by:["by {a}","\u05DE\u05D0\u05EA {a}","\u0430\u0432\u0442\u043E\u0440 {a}","\u0645\u0646 {a}"],usesNet:["Uses the internet","\u05DE\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442","\u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A"],docs:["What a plugin can do","\u05DE\u05D4 \u05EA\u05D5\u05E1\u05E3 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E2\u05E9\u05D5\u05EA","\u0427\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u043F\u043B\u0430\u0433\u0438\u043D","\u0645\u0627 \u0627\u0644\u0630\u064A \u062A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0641\u0639\u0644\u0647"],looks:["Picture","\u05EA\u05DE\u05D5\u05E0\u05D4","\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430","\u0627\u0644\u0635\u0648\u0631\u0629"],controls:["Controls","\u05E9\u05DC\u05D9\u05D8\u05D4","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435","\u0627\u0644\u062A\u062D\u0643\u0645"],keysTitle:["Keys","\u05DE\u05E7\u05E9\u05D9\u05DD","\u041A\u043B\u0430\u0432\u0438\u0448\u0438","\u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D"],data:["Your data","\u05D4\u05DE\u05D9\u05D3\u05E2 \u05E9\u05DC\u05DA","\u0412\u0430\u0448\u0438 \u0434\u0430\u043D\u043D\u044B\u0435","\u0628\u064A\u0627\u0646\u0627\u062A\u0643"],quality:["Quality","\u05D0\u05D9\u05DB\u05D5\u05EA","\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E","\u0627\u0644\u062C\u0648\u062F\u0629"],qAuto:["Automatic","\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA","\u0410\u0432\u0442\u043E","\u062A\u0644\u0642\u0627\u0626\u064A\u0629"],q0:["Fast","\u05DE\u05D4\u05D9\u05E8\u05D4","\u0411\u044B\u0441\u0442\u0440\u043E","\u0633\u0631\u064A\u0639\u0629"],q1:["Balanced","\u05DE\u05D0\u05D5\u05D6\u05E0\u05EA","\u0411\u0430\u043B\u0430\u043D\u0441","\u0645\u062A\u0648\u0627\u0632\u0646\u0629"],q2:["Best","\u05D4\u05DB\u05D9 \u05D2\u05D1\u05D5\u05D4\u05D4","\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C","\u0627\u0644\u0623\u0641\u0636\u0644"],reload:["Reload to apply map detail","\u05D8\u05E2\u05D9\u05E0\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05EA\u05D7\u05D9\u05DC \u05D0\u05EA \u05E4\u05D9\u05E8\u05D5\u05D8 \u05D4\u05DE\u05E4\u05D4","\u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u0430\u0440\u0442\u044B","\u0623\u0639\u062F \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0644\u062A\u0637\u0628\u064A\u0642 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],fov:["Field of view","\u05E9\u05D3\u05D4 \u05E8\u05D0\u05D9\u05D9\u05D4","\u0423\u0433\u043E\u043B \u043E\u0431\u0437\u043E\u0440\u0430","\u0645\u062C\u0627\u0644 \u0627\u0644\u0631\u0624\u064A\u0629"],showFps:["Show FPS","\u05D4\u05E6\u05D2\u05EA FPS","\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C FPS","\u0625\u0638\u0647\u0627\u0631 FPS"],around:["Show the city around the build","\u05D4\u05E6\u05D2\u05EA \u05D4\u05E2\u05D9\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0433\u043E\u0440\u043E\u0434 \u0432\u043E\u043A\u0440\u0443\u0433","\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u062D\u0648\u0644 \u0627\u0644\u0628\u0646\u0627\u0621"],cars:["Moving traffic","\u05EA\u05E0\u05D5\u05E2\u05EA \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043C\u0430\u0448\u0438\u043D","\u062D\u0631\u0643\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"],calm:["Less movement","\u05E4\u05D7\u05D5\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4","\u041C\u0435\u043D\u044C\u0448\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F","\u062D\u0631\u0643\u0629 \u0623\u0642\u0644"],accent:["Highlight color","\u05E6\u05D1\u05E2 \u05D4\u05D3\u05D2\u05E9\u05D4","\u0426\u0432\u0435\u0442 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u044F","\u0644\u0648\u0646 \u0627\u0644\u062A\u0645\u064A\u064A\u0632"],size:["Text and button size","\u05D2\u05D5\u05D3\u05DC \u05D8\u05E7\u05E1\u05D8 \u05D5\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD","\u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430 \u0438 \u043A\u043D\u043E\u043F\u043E\u043A","\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631"],sens:["Mouse sensitivity","\u05E8\u05D2\u05D9\u05E9\u05D5\u05EA \u05E2\u05DB\u05D1\u05E8","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438","\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0641\u0623\u0631\u0629"],invert:["Invert up and down","\u05D4\u05D9\u05E4\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05DC\u05DE\u05D8\u05D4","\u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438","\u0639\u0643\u0633 \u0627\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644"],speed:["Walking speed","\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05D4\u05DC\u05D9\u05DB\u05D4","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0445\u043E\u0434\u044C\u0431\u044B","\u0633\u0631\u0639\u0629 \u0627\u0644\u0645\u0634\u064A"],radius:["Clear space around the build","\u05E9\u05D8\u05D7 \u05E4\u05E0\u05D5\u05D9 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u0432\u043E\u043A\u0440\u0443\u0433","\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0627\u0644\u064A\u0629 \u062D\u0648\u0644 \u0627\u0644\u0628\u0646\u0627\u0621"],press:["Press a key","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05DE\u05E7\u05E9","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0443","\u0627\u0636\u063A\u0637 \u0645\u0641\u062A\u0627\u062D\u064B\u0627"],reset:["Reset settings","\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A"],backup:["Download all builds","\u05D4\u05D5\u05E8\u05D3\u05EA \u05DB\u05DC \u05D4\u05D1\u05E0\u05D9\u05D5\u05EA","\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0441\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u062A\u0646\u0632\u064A\u0644 \u0643\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"],restore:["Restore from a backup","\u05E9\u05D7\u05D6\u05D5\u05E8 \u05DE\u05D2\u05D9\u05D1\u05D5\u05D9","\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438\u0437 \u043A\u043E\u043F\u0438\u0438","\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0645\u0646 \u0646\u0633\u062E\u0629"],dataText:["Builds, settings and plugins stay in this browser. Clearing site data deletes them.","\u05D1\u05E0\u05D9\u05D5\u05EA, \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D5\u05EA\u05D5\u05E1\u05E4\u05D9\u05DD \u05E0\u05E9\u05D0\u05E8\u05D9\u05DD \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4. \u05DE\u05D7\u05D9\u05E7\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D0\u05EA\u05E8 \u05DE\u05D5\u05D7\u05E7\u05EA \u05D0\u05D5\u05EA\u05DD.","\u041F\u0440\u043E\u0435\u043A\u0442\u044B, \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438 \u043F\u043B\u0430\u0433\u0438\u043D\u044B \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041E\u0447\u0438\u0441\u0442\u043A\u0430 \u0434\u0430\u043D\u043D\u044B\u0445 \u0441\u0430\u0439\u0442\u0430 \u0443\u0434\u0430\u043B\u0438\u0442 \u0438\u0445.","\u062A\u0628\u0642\u0649 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0648\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0648\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0645\u0633\u062D \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639 \u064A\u062D\u0630\u0641\u0647\u0627."],meters:["{n} m","{n} \u05DE\u05F3","{n} \u043C","{n} \u0645"],tNames:["Names","\u05E9\u05DE\u05D5\u05EA","\u0418\u043C\u0435\u043D\u0430","\u0627\u0644\u0623\u0633\u0645\u0627\u0621"],tHash:["Hash","Hash","\u0425\u0435\u0448","Hash"],tCoords:["Coordinates","\u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA","\u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B","\u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A"],tText:["Text colors","\u05E6\u05D1\u05E2\u05D9 \u05D8\u05E7\u05E1\u05D8","\u0426\u0432\u0435\u0442\u0430 \u0442\u0435\u043A\u0441\u0442\u0430","\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0646\u0635"],tManifest:["fxmanifest","fxmanifest","fxmanifest","fxmanifest"],namesHint:["Search props, vehicles, weapons and peds","\u05D7\u05D9\u05E4\u05D5\u05E9 props, \u05E8\u05DB\u05D1\u05D9\u05DD, \u05E0\u05E9\u05E7\u05D9\u05DD \u05D5\u05D3\u05DE\u05D5\u05D9\u05D5\u05EA","\u041F\u043E\u0438\u0441\u043A \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432, \u043C\u0430\u0448\u0438\u043D, \u043E\u0440\u0443\u0436\u0438\u044F \u0438 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0435\u0439","\u0627\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0623\u063A\u0631\u0627\u0636 \u0648\u0627\u0644\u0645\u0631\u0643\u0628\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0644\u062D\u0629 \u0648\u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A"],hashHint:["Type a model or event name","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05E9\u05DD \u05E9\u05DC \u05D3\u05D2\u05DD \u05D0\u05D5 event","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043C\u044F \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u043B\u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u044F","\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0646\u0645\u0648\u0630\u062C \u0623\u0648 \u062D\u062F\u062B"],coordsHint:["Paste coordinates in any format","\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA \u05D1\u05DB\u05DC \u05E4\u05D5\u05E8\u05DE\u05D8","\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u0432 \u043B\u044E\u0431\u043E\u043C \u0432\u0438\u0434\u0435","\u0627\u0644\u0635\u0642 \u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0628\u0623\u064A \u0635\u064A\u063A\u0629"],coordsBad:["Needs at least x, y, z","\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA x, y, z","\u041D\u0443\u0436\u043D\u044B \u0445\u043E\u0442\u044F \u0431\u044B x, y, z","\u064A\u0644\u0632\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 x, y, z"],show:["Show on map","\u05D4\u05E6\u05D2\u05D4 \u05D1\u05DE\u05E4\u05D4","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435","\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],textHint:["Type a message with ~r~ codes","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D4\u05D5\u05D3\u05E2\u05D4 \u05E2\u05DD \u05E7\u05D5\u05D3\u05D9\u05DD \u05DB\u05DE\u05D5 ~r~","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0441 \u043A\u043E\u0434\u0430\u043C\u0438 ~r~","\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u0629 \u0645\u0639 \u0631\u0645\u0648\u0632 \u0645\u062B\u0644 ~r~"],manifestHint:["Resource name","\u05E9\u05DD \u05D4-resource","\u0418\u043C\u044F \u0440\u0435\u0441\u0443\u0440\u0441\u0430","\u0627\u0633\u0645 \u0627\u0644\u0645\u0648\u0631\u062F"],gtaProps:["GTA props","GTA props","\u041E\u0431\u044A\u0435\u043A\u0442\u044B GTA","\u0623\u063A\u0631\u0627\u0636 GTA"],propsHint:["Search 21,631 game props by name","\u05D7\u05D9\u05E4\u05D5\u05E9 \u05D1-21,631 props \u05E9\u05DC \u05D4\u05DE\u05E9\u05D7\u05E7","\u041F\u043E\u0438\u0441\u043A \u043F\u043E 21 631 \u043E\u0431\u044A\u0435\u043A\u0442\u0443 \u0438\u0433\u0440\u044B","\u0627\u0628\u062D\u062B \u0628\u064A\u0646 21,631 \u063A\u0631\u0636\u064B\u0627 \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629"],propsNote:["Shown here as a marker. The real model appears in the game.","\u05DB\u05D0\u05DF \u05DE\u05D5\u05E6\u05D2 \u05E1\u05D9\u05DE\u05D5\u05DF. \u05D4\u05D3\u05D2\u05DD \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05DE\u05E9\u05D7\u05E7.","\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D \u043C\u0430\u0440\u043A\u0435\u0440. \u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0432 \u0438\u0433\u0440\u0435.","\u064A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0643\u0639\u0644\u0627\u0645\u0629. \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629."],gl:["3D could not start. Turn on hardware acceleration in your browser, or open the site in Chrome.","\u05EA\u05DC\u05EA \u05DE\u05D9\u05DE\u05D3 \u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05D4\u05D0\u05E6\u05EA \u05D7\u05D5\u05DE\u05E8\u05D4 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF, \u05D0\u05D5 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D0\u05EA\u05E8 \u05D1-Chrome.","3D \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C. \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0430\u0439\u0442 \u0432 Chrome.","\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 3D. \u0641\u0639\u0651\u0644 \u062A\u0633\u0631\u064A\u0639 \u0627\u0644\u0639\u062A\u0627\u062F \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0623\u0648 \u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0648\u0642\u0639 \u0641\u064A Chrome."],net:["The models did not load. Check your connection and refresh.","\u05D4\u05D3\u05D2\u05DE\u05D9\u05DD \u05DC\u05D0 \u05E0\u05D8\u05E2\u05E0\u05D5. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05DC\u05E8\u05E2\u05E0\u05DF.","\u041C\u043E\u0434\u0435\u043B\u0438 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.","\u0644\u0645 \u062A\u064F\u062D\u0645\u0651\u0644 \u0627\u0644\u0646\u0645\u0627\u0630\u062C. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0648\u062D\u062F\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629."],walls:["Walls","\u05E7\u05D9\u05E8\u05D5\u05EA","\u0421\u0442\u0435\u043D\u044B","\u0627\u0644\u062C\u062F\u0631\u0627\u0646"],floors:["Floors","\u05E8\u05E6\u05E4\u05D5\u05EA","\u041F\u043E\u043B\u044B","\u0627\u0644\u0623\u0631\u0636\u064A\u0627\u062A"],roofs:["Roofs","\u05D2\u05D2\u05D5\u05EA","\u041A\u0440\u044B\u0448\u0438","\u0627\u0644\u0623\u0633\u0642\u0641"],stairs:["Stairs","\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B","\u0627\u0644\u0633\u0644\u0627\u0644\u0645"],doors:["Doors","\u05D3\u05DC\u05EA\u05D5\u05EA","\u0414\u0432\u0435\u0440\u0438","\u0627\u0644\u0623\u0628\u0648\u0627\u0628"],fades:["Fades","\u05E4\u05D9\u05D9\u05D3\u05D9\u05DD","\u0420\u0430\u043C\u043F\u044B","\u0627\u0644\u0645\u0646\u062D\u062F\u0631\u0627\u062A"],cover:["Cover","\u05DE\u05D7\u05E1\u05D5\u05EA","\u0423\u043A\u0440\u044B\u0442\u0438\u044F","\u0627\u0644\u0633\u0648\u0627\u062A\u0631"],streetCat:["Street","\u05E8\u05D7\u05D5\u05D1","\u0423\u043B\u0438\u0446\u0430","\u0627\u0644\u0634\u0627\u0631\u0639"],props:["Props","\u05E8\u05D9\u05D4\u05D5\u05D8","\u041F\u0440\u0435\u0434\u043C\u0435\u0442\u044B","\u0627\u0644\u0623\u062B\u0627\u062B"],lights:["Lights","\u05EA\u05D0\u05D5\u05E8\u05D4","\u0421\u0432\u0435\u0442","\u0627\u0644\u0625\u0636\u0627\u0621\u0629"],concrete:["Concrete","\u05D1\u05D8\u05D5\u05DF","\u0411\u0435\u0442\u043E\u043D","\u062E\u0631\u0633\u0627\u0646\u0629"],plaster:["Plaster","\u05D8\u05D9\u05D7","\u0428\u0442\u0443\u043A\u0430\u0442\u0443\u0440\u043A\u0430","\u062C\u0635"],brick:["Brick","\u05DC\u05D1\u05E0\u05D9\u05DD","\u041A\u0438\u0440\u043F\u0438\u0447","\u0637\u0648\u0628"],wood:["Wood","\u05E2\u05E5","\u0414\u0435\u0440\u0435\u0432\u043E","\u062E\u0634\u0628"],panel:["Metal panel","\u05E4\u05D0\u05E0\u05DC \u05DE\u05EA\u05DB\u05EA","\u041C\u0435\u0442\u0430\u043B\u043B","\u0644\u0648\u062D \u0645\u0639\u062F\u0646\u064A"],black:["Black","\u05E9\u05D7\u05D5\u05E8","\u0427\u0451\u0440\u043D\u044B\u0439","\u0623\u0633\u0648\u062F"],marble:["Marble","\u05E9\u05D9\u05E9","\u041C\u0440\u0430\u043C\u043E\u0440","\u0631\u062E\u0627\u0645"],tile:["Tile","\u05D0\u05E8\u05D9\u05D7\u05D9\u05DD","\u041F\u043B\u0438\u0442\u043A\u0430","\u0628\u0644\u0627\u0637"],corrugated:["Corrugated","\u05E4\u05D7 \u05D2\u05DC\u05D9","\u041F\u0440\u043E\u0444\u043B\u0438\u0441\u0442","\u0635\u0641\u064A\u062D \u0645\u0645\u0648\u062C"],steel:["Steel","\u05E4\u05DC\u05D3\u05D4","\u0421\u0442\u0430\u043B\u044C","\u0641\u0648\u0644\u0627\u0630"],house:["Modern house","\u05D1\u05D9\u05EA \u05DE\u05D5\u05D3\u05E8\u05E0\u05D9","\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u043E\u043C","\u0628\u064A\u062A \u062D\u062F\u064A\u062B"],arena:["PvP arena","\u05D6\u05D9\u05E8\u05EA PvP","PvP-\u0430\u0440\u0435\u043D\u0430","\u0633\u0627\u062D\u0629 PvP"],garage:["Garage and shop","\u05DE\u05D5\u05E1\u05DA \u05D5\u05D7\u05E0\u05D5\u05EA","\u0413\u0430\u0440\u0430\u0436 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D","\u0643\u0631\u0627\u062C \u0648\u0645\u062A\u062C\u0631"],tower:["Office tower","\u05DE\u05D2\u05D3\u05DC \u05DE\u05E9\u05E8\u05D3\u05D9\u05DD","\u041E\u0444\u0438\u0441\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F","\u0628\u0631\u062C \u0645\u0643\u0627\u062A\u0628"]},Lr={ru:"wall4=\u0421\u0442\u0435\u043D\u0430 4 \u043C|wall2=\u0421\u0442\u0435\u043D\u0430 2 \u043C|wall1=\u0421\u0442\u0435\u043D\u0430 1 \u043C|wall_low=\u041D\u0438\u0437\u043A\u0430\u044F \u0441\u0442\u0435\u043D\u0430|wall_window=\u0421\u0442\u0435\u043D\u0430 \u0441 \u043E\u043A\u043D\u043E\u043C|wall_band=\u041B\u0435\u043D\u0442\u043E\u0447\u043D\u043E\u0435 \u043E\u043A\u043D\u043E|wall_door=\u041F\u0440\u043E\u0451\u043C|wall_wide=\u0428\u0438\u0440\u043E\u043A\u0438\u0439 \u043F\u0440\u043E\u0451\u043C|wall_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430|wall_fins=\u0420\u0435\u0435\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430|pillar=\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u043A\u043E\u043B\u043E\u043D\u043D\u0430|column=\u041A\u0440\u0443\u0433\u043B\u0430\u044F \u043A\u043E\u043B\u043E\u043D\u043D\u0430|beam=\u0421\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0431\u0430\u043B\u043A\u0430|floor4=\u041F\u043E\u043B 4 \u043C|floor8=\u041F\u043E\u043B 8 \u043C|floor2=\u041F\u043E\u043B 2 \u043C|floor_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u044B\u0439 \u043F\u043E\u043B|floor_light=\u0421\u0432\u0435\u0442\u044F\u0449\u0438\u0439\u0441\u044F \u043F\u043E\u043B|floor_corner=\u0421\u043A\u0440\u0443\u0433\u043B\u0451\u043D\u043D\u044B\u0439 \u0443\u0433\u043E\u043B|platform=\u041F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430|roof_flat=\u041F\u043B\u043E\u0441\u043A\u0430\u044F \u043A\u0440\u044B\u0448\u0430|parapet=\u041F\u0430\u0440\u0430\u043F\u0435\u0442|roof_slope=\u0421\u043A\u0430\u0442\u043D\u0430\u044F \u043A\u0440\u044B\u0448\u0430|roof_end=\u0424\u0440\u043E\u043D\u0442\u043E\u043D|skylight=\u0421\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u043B\u044E\u043A|canopy=\u041D\u0430\u0432\u0435\u0441|stairs=\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430|stairs_open=\u041E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430|ladder=\u041F\u0440\u0438\u0441\u0442\u0430\u0432\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430|rail=\u041F\u0435\u0440\u0438\u043B\u0430|rail_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0438\u043B\u0430|balcony=\u0411\u0430\u043B\u043A\u043E\u043D|door=\u0414\u0432\u0435\u0440\u044C|door_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0434\u0432\u0435\u0440\u044C|garage=\u0413\u0430\u0440\u0430\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430|gate=\u0420\u0435\u0448\u0451\u0442\u043A\u0430|fade_s=\u0420\u0430\u043C\u043F\u0430 1,5 \u043C|fade_m=\u0420\u0430\u043C\u043F\u0430 2,4 \u043C|fade_l=\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0440\u0430\u043C\u043F\u0430 4 \u043C|fade_corner=\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u0440\u0430\u043C\u043F\u0430|spine=\u0421\u043F\u0430\u0439\u043D|ramp=\u041F\u0440\u044F\u043C\u0430\u044F \u0440\u0430\u043C\u043F\u0430|ramp_level=\u0420\u0430\u043C\u043F\u0430 \u043D\u0430 \u044D\u0442\u0430\u0436|kicker=\u041A\u0438\u043A\u0435\u0440|bank=\u0411\u044D\u043D\u043A|container=\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440|crate=\u042F\u0449\u0438\u043A|barrier=\u0414\u043E\u0440\u043E\u0436\u043D\u044B\u0439 \u0431\u0430\u0440\u044C\u0435\u0440|cover_low=\u041D\u0438\u0437\u043A\u043E\u0435 \u0443\u043A\u0440\u044B\u0442\u0438\u0435|cover_tall=\u0412\u044B\u0441\u043E\u043A\u043E\u0435 \u0443\u043A\u0440\u044B\u0442\u0438\u0435|barrel=\u0411\u043E\u0447\u043A\u0430|tires=\u0421\u0442\u043E\u043F\u043A\u0430 \u0448\u0438\u043D|sandbags=\u041C\u0435\u0448\u043A\u0438 \u0441 \u043F\u0435\u0441\u043A\u043E\u043C|road=\u0414\u043E\u0440\u043E\u0433\u0430 8 \u043C|road_plain=\u0410\u0441\u0444\u0430\u043B\u044C\u0442 8 \u043C|crosswalk=\u041F\u0435\u0440\u0435\u0445\u043E\u0434|parking=\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430|sidewalk=\u0422\u0440\u043E\u0442\u0443\u0430\u0440 4 \u043C|grass=\u0422\u0440\u0430\u0432\u0430 8 \u043C|lamp=\u0424\u043E\u043D\u0430\u0440\u044C|fence=\u0421\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u0437\u0430\u0431\u043E\u0440|bollard=\u0421\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u0441\u0442\u043E\u043B\u0431\u0438\u043A|bench=\u0421\u043A\u0430\u043C\u0435\u0439\u043A\u0430|planter=\u041A\u043B\u0443\u043C\u0431\u0430|tree=\u0414\u0435\u0440\u0435\u0432\u043E|table=\u0421\u0442\u043E\u043B|chair=\u0421\u0442\u0443\u043B|sofa=\u0414\u0438\u0432\u0430\u043D|screen=\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D|sign=\u041F\u0443\u0441\u0442\u0430\u044F \u0432\u044B\u0432\u0435\u0441\u043A\u0430|ac=\u041A\u043E\u043D\u0434\u0438\u0446\u0438\u043E\u043D\u0435\u0440|dumpster=\u041C\u0443\u0441\u043E\u0440\u043D\u044B\u0439 \u0431\u0430\u043A|pc=\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0441\u0442\u043E\u043B|strip=\u0421\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u043B\u0435\u043D\u0442\u0430|ceiling=\u041F\u043E\u0442\u043E\u043B\u043E\u0447\u043D\u044B\u0439 \u0441\u0432\u0435\u0442|ring=\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u043E\u0439 \u0441\u0432\u0435\u0442|spot=\u041F\u0440\u043E\u0436\u0435\u043A\u0442\u043E\u0440|neon=\u041D\u0435\u043E\u043D\u043E\u0432\u0430\u044F \u0442\u0440\u0443\u0431\u043A\u0430",ar:"wall4=\u062C\u062F\u0627\u0631 4 \u0645|wall2=\u062C\u062F\u0627\u0631 2 \u0645|wall1=\u062C\u062F\u0627\u0631 1 \u0645|wall_low=\u062C\u062F\u0627\u0631 \u0645\u0646\u062E\u0641\u0636|wall_window=\u062C\u062F\u0627\u0631 \u0628\u0646\u0627\u0641\u0630\u0629|wall_band=\u0646\u0627\u0641\u0630\u0629 \u0634\u0631\u064A\u0637\u064A\u0629|wall_door=\u0641\u062A\u062D\u0629 \u0628\u0627\u0628|wall_wide=\u0641\u062A\u062D\u0629 \u0648\u0627\u0633\u0639\u0629|wall_glass=\u062C\u062F\u0627\u0631 \u0632\u062C\u0627\u062C\u064A|wall_fins=\u062C\u062F\u0627\u0631 \u0634\u0631\u0627\u0626\u062D|pillar=\u0639\u0645\u0648\u062F \u0632\u0627\u0648\u064A\u0629|column=\u0639\u0645\u0648\u062F \u062F\u0627\u0626\u0631\u064A|beam=\u0639\u0627\u0631\u0636\u0629 \u0641\u0648\u0644\u0627\u0630|floor4=\u0623\u0631\u0636\u064A\u0629 4 \u0645|floor8=\u0623\u0631\u0636\u064A\u0629 8 \u0645|floor2=\u0623\u0631\u0636\u064A\u0629 2 \u0645|floor_glass=\u0623\u0631\u0636\u064A\u0629 \u0632\u062C\u0627\u062C\u064A\u0629|floor_light=\u0623\u0631\u0636\u064A\u0629 \u0645\u0636\u064A\u0626\u0629|floor_corner=\u0632\u0627\u0648\u064A\u0629 \u0645\u0633\u062A\u062F\u064A\u0631\u0629|platform=\u0645\u0646\u0635\u0629|roof_flat=\u0633\u0642\u0641 \u0645\u0633\u062A\u0648\u064D|parapet=\u062D\u0627\u062C\u0632 \u0633\u0637\u062D|roof_slope=\u0633\u0642\u0641 \u0645\u0627\u0626\u0644|roof_end=\u0645\u062B\u0644\u062B \u0633\u0642\u0641|skylight=\u0645\u0646\u0648\u0631|canopy=\u0645\u0638\u0644\u0629|stairs=\u0633\u0644\u0627\u0644\u0645|stairs_open=\u0633\u0644\u0627\u0644\u0645 \u0645\u0639\u0644\u0642\u0629|ladder=\u0633\u0644\u0645|rail=\u062F\u0631\u0627\u0628\u0632\u064A\u0646|rail_glass=\u062F\u0631\u0627\u0628\u0632\u064A\u0646 \u0632\u062C\u0627\u062C\u064A|balcony=\u0634\u0631\u0641\u0629|door=\u0628\u0627\u0628|door_glass=\u0628\u0627\u0628 \u0632\u062C\u0627\u062C\u064A|garage=\u0628\u0627\u0628 \u0643\u0631\u0627\u062C|gate=\u0628\u0648\u0627\u0628\u0629 \u0642\u0636\u0628\u0627\u0646|fade_s=\u0645\u0646\u062D\u062F\u0631 1.5 \u0645|fade_m=\u0645\u0646\u062D\u062F\u0631 2.4 \u0645|fade_l=\u0645\u0646\u062D\u062F\u0631 \u0639\u0631\u064A\u0636 4 \u0645|fade_corner=\u0645\u0646\u062D\u062F\u0631 \u0632\u0627\u0648\u064A\u0629|spine=\u0633\u0628\u0627\u064A\u0646|ramp=\u0645\u0646\u062D\u062F\u0631 \u0645\u0633\u062A\u0642\u064A\u0645|ramp_level=\u0645\u0646\u062D\u062F\u0631 \u0644\u0637\u0627\u0628\u0642|kicker=\u0643\u064A\u0643\u0631|bank=\u0628\u0627\u0646\u0643|container=\u062D\u0627\u0648\u064A\u0629|crate=\u0635\u0646\u062F\u0648\u0642|barrier=\u062D\u0627\u062C\u0632 \u0637\u0631\u064A\u0642|cover_low=\u0633\u0627\u062A\u0631 \u0645\u0646\u062E\u0641\u0636|cover_tall=\u0633\u0627\u062A\u0631 \u0639\u0627\u0644\u064D|barrel=\u0628\u0631\u0645\u064A\u0644|tires=\u0643\u0648\u0645\u0629 \u0625\u0637\u0627\u0631\u0627\u062A|sandbags=\u0623\u0643\u064A\u0627\u0633 \u0631\u0645\u0644|road=\u0637\u0631\u064A\u0642 8 \u0645|road_plain=\u0623\u0633\u0641\u0644\u062A 8 \u0645|crosswalk=\u0645\u0645\u0631 \u0645\u0634\u0627\u0629|parking=\u0645\u0648\u0642\u0641 \u0633\u064A\u0627\u0631\u0627\u062A|sidewalk=\u0631\u0635\u064A\u0641 4 \u0645|grass=\u0639\u0634\u0628 8 \u0645|lamp=\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629|fence=\u0633\u064A\u0627\u062C \u0634\u0628\u0643\u064A|bollard=\u0639\u0645\u0648\u062F \u0645\u0636\u064A\u0621|bench=\u0645\u0642\u0639\u062F|planter=\u062D\u0648\u0636 \u0646\u0628\u0627\u062A|tree=\u0634\u062C\u0631\u0629|table=\u0637\u0627\u0648\u0644\u0629|chair=\u0643\u0631\u0633\u064A|sofa=\u0623\u0631\u064A\u0643\u0629|screen=\u0634\u0627\u0634\u0629 \u0643\u0628\u064A\u0631\u0629|sign=\u0644\u0627\u0641\u062A\u0629 \u0641\u0627\u0631\u063A\u0629|ac=\u0645\u0643\u064A\u0641|dumpster=\u062D\u0627\u0648\u064A\u0629 \u0642\u0645\u0627\u0645\u0629|pc=\u0645\u0643\u062A\u0628 \u0623\u0644\u0639\u0627\u0628|strip=\u0634\u0631\u064A\u0637 \u0625\u0636\u0627\u0621\u0629|ceiling=\u0625\u0636\u0627\u0621\u0629 \u0633\u0642\u0641|ring=\u0625\u0636\u0627\u0621\u0629 \u062D\u0644\u0642\u064A\u0629|spot=\u0643\u0634\u0627\u0641|neon=\u0623\u0646\u0628\u0648\u0628 \u0646\u064A\u0648\u0646"};for(let i in Lr)Lr[i]=Object.fromEntries(Lr[i].split("|").map(e=>e.split("=")));var Xt={now:"en",get rtl(){return this.now==="he"||this.now==="ar"}},D=(i,e={})=>Uv[i][Dv.indexOf(Xt.now)].replace(/\{(\w)\}/g,(t,n)=>e[n]);var Nr=i=>i.id[0]==="@"?i.id.slice(1):Xt.now==="he"?i.he:Lr[Xt.now]?.[i.id]||i.en,Ap=i=>[i.id,i.en,i.he,Lr.ru[i.id],Lr.ar[i.id]].join(" ").toLowerCase(),ss=i=>i.toLocaleString("en-US");var ec=new Map,pn={get(i,e=null){try{let t=localStorage.getItem("sd:"+i);return t===null?e:JSON.parse(t)}catch{return ec.has(i)?ec.get(i):e}},set(i,e){ec.set(i,e);try{localStorage.setItem("sd:"+i,JSON.stringify(e))}catch{}},del(i){ec.delete(i);try{localStorage.removeItem("sd:"+i)}catch{}}},Fv,Ov=()=>Fv??=new Promise((i,e)=>{let t=indexedDB.open("syncdeck",1);t.onupgradeneeded=()=>t.result.createObjectStore("builds",{keyPath:"id"}),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)}),pu=async(i,e)=>{let t=(await Ov()).transaction("builds",i).objectStore("builds");return new Promise((n,s)=>{let r=e(t);r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)})},mu=new Map,Di={async all(){let i;try{i=await pu("readonly",e=>e.getAll())}catch{i=[...mu.values()]}return i.sort((e,t)=>t.at-e.at)},async put(i){mu.set(i.id,i);try{await pu("readwrite",e=>e.put(i))}catch{}},async del(i){mu.delete(i);try{await pu("readwrite",e=>e.delete(i))}catch{}}},gu={lang:null,quality:"auto",fov:48,fps:!1,around:!0,cars:!0,calm:!1,accent:"#ffffff",ui:1,sens:1,invert:!1,speed:1,radius:26,keys:{turn:"KeyR",door:"KeyE",walk:"KeyG",focus:"KeyF",top:"KeyT",measure:"KeyM",up:"PageUp",down:"PageDown"}},Rp=pn.get("settings",{})||{},Fe={...gu,...Rp,keys:{...gu.keys,...Rp.keys}},Fa=()=>pn.set("settings",Fe),Cp=()=>{let i=Fe.lang;Object.assign(Fe,structuredClone(gu),{lang:i}),Fa()};var Is=["building","repeat","mirror","scatter","letters","swap"];function nc(i){let e={};for(let t of i.slice(0,4e3).split(`
`)){let n=t.match(/^\/\/\s*@([a-z]+)(?::([a-z]{2}))?\s+(.{1,200}?)\s*$/);if(n)(e[n[1]]??={})[n[2]||"en"]=n[3];else if(t.trim()&&!t.trim().startsWith("//"))break}return e.name?.en?{name:e.name,about:e.about||{},author:e.author?.en||"",network:e.network?.en==="true",code:i}:null}var Ip=i=>{let e=new URL(i),t=e.hostname==="github.com"&&e.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);if(e.protocol!=="https:")throw 0;return t?`https://raw.githubusercontent.com/${t[1]}/${t[2]}/${t[3]}`:e.hostname==="gist.github.com"?`https://gist.githubusercontent.com${e.pathname.replace(/\/$/,"")}/raw`:e.href},tc=class{constructor(e,t){this.base=e,this.api=t,this.frame=null,addEventListener("message",async n=>{if(!this.frame||n.source!==this.frame.contentWindow)return;let s=n.data,r=a=>this.frame?.contentWindow?.postMessage(a,"*");if(s?.ready)return r({boot:{code:this.plugin.code,info:this.info,accent:this.accent}});if(!(typeof s?.name!="string"||!Object.hasOwn(this.api,s.name)||!Array.isArray(s.args)))try{r({id:s.id,value:await this.api[s.name](...s.args)})}catch(a){r({id:s.id,error:String(a?.message||a)})}})}open(e,t,n,s){this.close(),this.plugin=e,this.info=n,this.accent=s;let r=this.frame=document.createElement("iframe");r.setAttribute("sandbox","allow-scripts allow-forms"),r.title=e.name[n.lang]||e.name.en,r.src=this.base+(e.network?"sandbox-net.html":"sandbox.html"),t.replaceChildren(r)}tell(e,t){this.frame?.contentWindow?.postMessage({event:e,data:t},"*")}close(){this.frame?.remove(),this.frame=null}};var Pp=i=>{let e=0;for(let t of new TextEncoder().encode(i.toLowerCase()))e=e+t>>>0,e=e+(e<<10)>>>0,e^=e>>>6,e>>>=0;return e=e+(e<<3)>>>0,e^=e>>>11,e>>>=0,e+(e<<15)>>>0},Lp=i=>"0x"+i.toString(16).toUpperCase().padStart(8,"0"),Np,xu=i=>Np??=fetch(i+"names.json.gz?v=3").then(async e=>{if(!e.ok)throw 0;let t=await e.arrayBuffer();return JSON.parse(new Uint8Array(t)[0]===31?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).text():new TextDecoder().decode(t))}).catch(e=>{throw Np=null,e});function _u(i,e,t){let n=e.toLowerCase().split(/[\s_]+/).filter(Boolean),s=[];for(let r of i){let a=r.toLowerCase();n.every(o=>a.includes(o))&&s.push(r)}return[s.sort((r,a)=>a.toLowerCase().startsWith("prop_")-r.toLowerCase().startsWith("prop_")||r.length-a.length).slice(0,t),s.length]}var ic={r:"#e03232",b:"#5db6e5",g:"#72cc72",y:"#f0c850",p:"#8466e2",o:"#ff8555",c:"#8c8c8c",m:"#636363",u:"#000",s:"#fafafa",w:"#fafafa"},yu=["tNames","tHash","tCoords","tText","tManifest"];function Dp(i,e,{base:t,copy:n,goto:s}){let r=(l,c)=>{let h=document.createElement("button");return h.className="copyline",h.append(Object.assign(document.createElement("span"),{textContent:l}),Object.assign(document.createElement("code"),{textContent:c})),h.onclick=()=>n(c),h},a=(l,c="input")=>{let h=document.createElement(c);return h.placeholder=l,h.setAttribute("aria-label",l),h.spellcheck=!1,h.dir="auto",h},o=document.createElement("div");if(o.className="results",i==="tNames"){let l=a(D("namesHint")),c=async()=>{let h=l.value.trim();if(h.length<2)return o.replaceChildren();let u=await xu(t).catch(()=>null);if(!u)return o.textContent=D("failed");let d=[...u.vehicles,...u.weapons,...u.peds,...u.props],[f,m]=_u(d,h,60);o.replaceChildren(...m?f.map(_=>r(_,Lp(Pp(_)))):[Object.assign(document.createElement("p"),{textContent:D("none")})]),o.querySelectorAll(".copyline").forEach((_,p)=>_.onclick=()=>n(f[p])),m>60&&o.append(Object.assign(document.createElement("p"),{textContent:`60 / ${ss(m)}`}))};l.oninput=c,e.replaceChildren(l,o)}if(i==="tHash"){let l=a(D("hashHint"));l.oninput=()=>{let c=l.value.trim();if(!c)return o.replaceChildren();let h=Pp(c);o.replaceChildren(r("Hex",Lp(h)),r("Unsigned",String(h)),r("Signed",String(h|0)),r("Lua","`"+c+"`"),r("JavaScript",`GetHashKey('${c.replace(/['\\]/g,"\\$&")}')`))},e.replaceChildren(l,o)}if(i==="tCoords"){let l=a(D("coordsHint"),"textarea");l.oninput=()=>{let c=(l.value.replace(/vector[234]|vec[234]/gi," ").match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);if(!l.value.trim())return o.replaceChildren();if(c.length<3)return o.textContent=D("coordsBad");let[h,u,d,f=0]=c,m=p=>Number.isInteger(p)?p+".0":String(+p.toFixed(3)),_=document.createElement("button");_.textContent=D("show"),_.onclick=()=>s(h,u),o.replaceChildren(r("vector3",`vector3(${m(h)}, ${m(u)}, ${m(d)})`),r("vector4",`vector4(${m(h)}, ${m(u)}, ${m(d)}, ${m(f)})`),r("Lua table",`{ x = ${m(h)}, y = ${m(u)}, z = ${m(d)}, h = ${m(f)} }`),r("JSON",JSON.stringify({x:h,y:u,z:d,h:f})),r("JavaScript",`[${h}, ${u}, ${d}]`),_)},e.replaceChildren(l,o)}if(i==="tText"){let l=a(D("textHint"));l.value="~g~SyncDeck~s~ ~b~~h~online~h~~n~~y~128~s~ players",o.className="gametext",o.dir="auto",l.oninput=()=>{let h="s",u=!1;o.replaceChildren();for(let d of l.value.split(/(~[a-z]~)/i)){let f=d.match(/^~([a-z])~$/i);if(f){let m=f[1].toLowerCase();m==="n"?o.append(document.createElement("br")):m==="h"?u=!u:ic[m]&&(h=m,m==="s"&&(u=!1))}else if(d){let m=document.createElement("span");m.textContent=d,m.style.color=ic[h],m.style.fontWeight=u?800:500,o.append(m)}}};let c=document.createElement("div");c.className="chips";for(let h of"rgbypocmushn"){let u=document.createElement("button");u.textContent=`~${h}~`,ic[h]&&h!=="u"&&(u.style.color=ic[h]),u.onclick=()=>{l.setRangeText(u.textContent,l.selectionStart,l.selectionEnd,"end"),l.focus(),l.oninput()},c.append(u)}l.oninput(),e.replaceChildren(l,c,o)}if(i==="tManifest"){let l=a(D("manifestHint"));l.value="my_resource";let c=document.createElement("div");c.className="chips";let h={client:1,server:1,shared:1,ui:0,ox_lib:0,oxmysql:0,map:0},u=document.createElement("pre"),d=document.createElement("button");d.textContent=D("copyText");let f=()=>{let m=l.value.trim().replace(/[^\w-]/g,"_")||"my_resource",_=["fx_version 'cerulean'","game 'gta5'","lua54 'yes'","",`name '${m}'`,"version '1.0.0'"],p=[...h.ox_lib?["@ox_lib/init.lua"]:[],...h.shared?["config.lua"]:[]],g=[...h.oxmysql?["@oxmysql/lib/MySQL.lua"]:[],...h.server?["server.lua"]:[]],S=(b,E)=>E.length&&_.push("",E.length===1?`${b} '${E[0]}'`:`${b}s {
${E.map(w=>`  '${w}'`).join(`,
`)}
}`);S("shared_script",p),S("client_script",h.client?["client.lua"]:[]),S("server_script",g),h.ui&&_.push("","ui_page 'html/index.html'","",`files {
  'html/**/*'
}`),h.map&&_.push("","this_is_a_map 'yes'");let T=[...h.ox_lib?["ox_lib"]:[],...h.oxmysql?["oxmysql"]:[]];T.length&&_.push("",`dependencies {
${T.map(b=>`  '${b}'`).join(`,
`)}
}`),u.textContent=_.join(`
`)+`
`};for(let m in h){let _=document.createElement("button");_.textContent=m,_.setAttribute("aria-pressed",!!h[m]),_.onclick=()=>{h[m]=!h[m],_.setAttribute("aria-pressed",h[m]),f()},c.append(_)}d.onclick=()=>n(u.textContent),l.oninput=f,f(),e.replaceChildren(l,c,u,d)}}var yi="/kit/",hs=3.4,X=i=>document.querySelector(i),Dr=i=>document.querySelectorAll(i),Ur=matchMedia("(pointer:coarse)").matches,zr=Math.PI/180,Fr=i=>String(i).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Bv={select:"M5 3l14 8-6 2-2 6z",paint:"M4 4h13v5H4zM17 6h3v5h-9v3M9.500 14h3v7h-3z",erase:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",measure:"M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2",turn:"M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5",snap:"M4 4h16v16H4zM4 12h16M12 4v16",cut:"M4 20h16M4 15h16M7 10l5-6 5 6z",top:"M4 9l8-5 8 5-8 5zM4 14l8 5 8-5",focus:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",undo:"M9 6L4 11l5 5M4 11h10a6 6 0 0 1 0 9h-2",redo:"M15 6l5 5-5 5M20 11H10a6 6 0 0 0 0 9h2",time:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19",walk:"M13 5.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM12 8l-3 4 3 3-1 6M12 8l3 3h3M12 15l3 2 1 4M9 12l-3 1",menu:"M5 7h14M5 12h14M5 17h14",up:"M6 15l6-6 6 6",down:"M6 9l6 6 6-6",copy:"M9 9h11v11H9zM5 15H4V4h11v1",close:"M6 6l12 12M18 6L6 18",undock:"M6 6l12 12M18 6L6 18",palette:"M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500L21 21",settings:"M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM9 14.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z",plugins:"M9 4a2 2 0 0 1 4 0v2h4a1 1 0 0 1 1 1v4h1a2 2 0 0 1 0 4h-1v4a1 1 0 0 1-1 1h-4v-1a2 2 0 0 0-4 0v1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3z"},Ps=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Bv[i]}"/></svg>`,zv=["walls","floors","roofs","stairs","doors","fades","cover","street","props","lights","gta"],qp=i=>D(i==="street"?"streetCat":i==="gta"?"gtaProps":i),Va=["concrete","plaster","brick","wood","panel","black","marble","tile","corrugated","steel"],kv={tower:20.4,arena:21,garage:18.4,house:17.2},Eu=[["Los Santos International Airport",-1336,-3044],["Sandy Shores Airfield",1720,3270],["Vespucci Beach",-1500,-1180],["Legion Square",195,-935],["Mirror Park",1080,-690],["Grapeseed",2090,4790],["Fort Zancudo",-2300,3130],["Paleto Bay",110,6600],["Davis Quartz",2950,2790],["Mount Chiliad",501,5604]],Oi=[{at:[-60,-760,60],yaw:-2.15,pitch:.3,dist:1250},{at:[2500,900,0],yaw:-1.62,pitch:1.02,dist:11500},{at:[-1600,-1e3,0],yaw:-2.7,pitch:.24,dist:1300},{at:[250,-100,60],yaw:-1.2,pitch:.2,dist:900},{at:[500,5300,380],yaw:-1.35,pitch:.22,dist:2600}],Wn,_e,Pe=null,vt,Le=[],vi=[],os=[],lt=new Set,Hv=1,vn="select",gn=null,ls="concrete",rc=0,Xn=0,cs=2,_i=!1,Ba="walls",mn=null,Ln=null,tt=null,We="",nt=null,xi=null,Wa=!1,gi=null,Ge={at:new L,yaw:-.75,pitch:.5,dist:34},Re={at:new L,yaw:-.75,pitch:.5,dist:34},Lt=new Set,Nn=new xa,Up=new ke,yn=new L,ac=()=>Fe.calm||matchMedia("(prefers-reduced-motion:reduce)").matches,Ls=()=>Fe.quality==="auto"?Ur||innerWidth<760?0:2:+Fe.quality;var Gv=/^@[a-z0-9_]{1,60}$/;function Du(i){if(Object.hasOwn(vt,i))return!0;if(typeof i!="string"||!Gv.test(i))return!1;let e=new dn(.9,.9,.9);return e.translate(0,0,.45),e.setAttribute("color",new Ze(new Float32Array(e.attributes.position.count*3).fill(1),3)),vt[i]={id:i,cat:"gta",en:i.slice(1),he:i.slice(1),min:[-.45,-.45,0],max:[.45,.45,.9],geo:[["Q",e]]},!0}var fc=i=>({i:Hv++,p:i.p,f:vt[i.p].a?Va.includes(i.f)?i.f:vt[i.p].finish:"",x:+i.x,y:+i.y,z:+i.z,r:(+i.r%360+360)%360}),Yp=()=>_i?Le.filter(i=>i.z<(Xn+1)*hs-.3):Le,pc=()=>({app:"syncdeck",v:2,name:nt.name,hour:_e.hour,site:nt.site,objects:Le.map(({p:i,f:e,x:t,y:n,z:s,r})=>[i,e,+t.toFixed(3),+n.toFixed(3),+s.toFixed(3),+r.toFixed(2)])}),oc,Uu=0;function Vv(){let i=document.createElement("canvas"),e=X("#view");i.width=320,i.height=200;let t=Math.max(320/e.width,200/e.height);Yu(),i.getContext("2d").drawImage(e,(320-e.width*t)/2,(200-e.height*t)/2,e.width*t,e.height*t),nt.thumb=i.toDataURL("image/jpeg",.75),Uu=Date.now()}async function us(i){clearTimeout(oc),!(!nt||!Le.length&&!nt.kept)&&(We==="studio"&&(i||Date.now()-Uu>15e3)&&Vv(),nt.kept=!0,await Di.put({id:nt.id,name:nt.name,at:Date.now(),count:Le.length,thumb:nt.thumb,data:pc()}))}function si(i=!0){_e.sync(Yp()),zi(),ds(),X("[data-act=undo]").disabled=!vi.length,X("[data-act=redo]").disabled=!os.length,i&&We==="studio"&&(clearTimeout(oc),oc=setTimeout(us,600),om(),Os.tell("change"))}function Bi(i){return i.length>3e3?(ot(D("full")),!1):(vi.push(Le),vi.length>200&&vi.shift(),os=[],Le=i,si(),!0)}function za(i,e){if(!i.length)return;e.push(Le),Le=i.pop();let t=new Set(Le.map(n=>n.i));lt=new Set([...lt].filter(n=>t.has(n))),si()}function zi(){Ln&&(_e.scene.remove(Ln),Ln.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),Ln=new zt;let i=Le.filter(e=>lt.has(e.i));if(i.length>60){let e=new En;for(let t of i){let n=Math.hypot(...vt[t.p].max.slice(0,2))*.72;e.expandByPoint(yn.set(t.x-n,t.y-n,t.z)),e.expandByPoint(yn.set(t.x+n,t.y+n,t.z+vt[t.p].max[2]))}Ln.add(new _a(e,Fe.accent))}else for(let e of i){let t=_e.frame(e.p,!0);t.traverse(n=>n.material?.color.set(Fe.accent)),t.position.set(e.x,e.y,e.z),t.rotation.z=e.r*zr,Ln.add(t)}_e.scene.add(Ln),_e.dirty=!0}var lc=i=>Bi(Le.map(e=>lt.has(e.i)?i(e):e)),Tu=()=>{if(!lt.size)return;let i=lt;lt=new Set,Bi(Le.filter(e=>!i.has(e.i)))};function $p(i){let e=i.map(fc);return Le.length+e.length>3e3?(ot(D("full")),[]):(lt=new Set(e.map(t=>t.i)),Bi([...Le,...e]),e.map(t=>t.i))}function Zp(){let i=Le.filter(r=>lt.has(r.i));if(!i.length)return;let[e]=i,t=vt[e.p],n=i.length>1?4:Math.max(1,Math.round(t.max[0]-t.min[0])),s=e.r*zr;$p(i.map(r=>({...r,x:r.x+Math.cos(s)*n,y:r.y+Math.sin(s)*n})))}function Fu(i){if(vn==="place"){rc=(rc+i+360)%360,Xa();return}let e=Le.filter(a=>lt.has(a.i));if(!e.length)return;let t=a=>e.length===1?e[0][a]:Math.round(e.reduce((o,l)=>o+l[a],0)/e.length),n=t("x"),s=t("y"),r=i*zr;lc(a=>({...a,x:n+(a.x-n)*Math.cos(r)-(a.y-s)*Math.sin(r),y:s+(a.x-n)*Math.sin(r)+(a.y-s)*Math.cos(r),r:(a.r+i+360)%360}))}var Fp;function ot(i){let e=X("#toast");e.textContent=i,(document.querySelector("dialog[open]")||document.body).append(e),e.classList.add("on"),clearTimeout(Fp),Fp=setTimeout(()=>e.classList.remove("on"),2800)}var Or=async i=>{try{await navigator.clipboard.writeText(i),ot(D("copied"))}catch{let e=document.createElement("textarea");e.value=i,(document.querySelector("dialog[open]")||document.body).append(e),e.select(),document.execCommand("copy"),e.remove(),ot(D("copied"))}},Ou=i=>i.replace(/^(Key|Digit)/,"").replace("PageUp","PgUp").replace("PageDown","PgDn");function Vt(i,e){if(vn=i,gn=i==="place"?e:null,mn&&(_e.scene.remove(mn),mn=null),i!=="measure"&&(gi=null,X("#ruler").hidden=!0),gn){let t=vt[gn];t.a&&!Vt.kept&&(ls=t.finish),mn=_e.ghost(gn,t.a?ls:""),mn.visible=!1,_e.scene.add(mn),lt.clear(),Vt.told||(Vt.told=1,ot(D(Ur?"hintTap":"hintClick",{r:Ou(Fe.keys.turn)})))}i==="erase"&&lt.clear(),i==="measure"&&(lt.clear(),ot(D("hintMeasure"))),Dr("#tools [data-tool]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.tool===vn)),Dr("#cards [data-id]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.id===gn)),zi(),ds(),Xa()}var Wv=new Set(["walls","floors","roofs","stairs","fades","street"]),cc=(i,e)=>e?Math.round(i/e)*e:i,kr=i=>{Up.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Nn.setFromCamera(Up,_e.camera)};function Jp(i,e,t){kr(i);let n=vt[e],s=Xn*hs,r=Wv.has(n.cat)&&!["lamp","bollard","fence"].includes(e),a=r?null:_e.hit(Nn),o=new L,l=s;if(a&&a.normal.z>.7&&a.point.z>s-.3)o.copy(a.point),l=Math.round(a.point.z*200)/200;else if(!Nn.ray.intersectPlane(new hn(new L(0,0,1),-s),o)||o.distanceTo(_e.camera.position)>320)return null;let c=cs===2?r?n.max[0]-n.min[0]<3&&n.cat==="walls"?1:2:.5:cs===1?.5:0,h=cc(o.x,c),u=cc(o.y,c);if((e==="ceiling"||e==="ring"||e==="beam")&&(l=s+3.2),cs&&Pr[e]){let d=e==="garage"||e==="gate"?"wall_wide":"wall_door",f=null,m=2.4;for(let _ of Le)if(_.p===d&&Math.abs(_.z-s)<.1){let p=Math.hypot(_.x-o.x,_.y-o.y);p<m&&(m=p,f=_)}if(f)return{x:f.x,y:f.y,z:f.z,r:f.r}}return{x:h,y:u,z:l,r:t}}var hc=null;function Xa(){if(!mn)return;let i=hc&&Jp(hc,gn,rc);mn.visible=!!i,i&&(mn.position.set(i.x,i.y,i.z),mn.rotation.z=i.r*zr),_e.dirty=!0}function Xv(i){kr(i);let e=_e.hit(Nn);if(e)return e.point.clone();let t=new L;return Nn.ray.intersectPlane(new hn(new L(0,0,1),-Xn*hs),t)&&t.length()<500?t:null}function qv(i){if(vn==="place"){let t=Jp(i,gn,rc);return!t||Le.some(n=>n.p===gn&&Math.abs(n.x-t.x)+Math.abs(n.y-t.y)+Math.abs(n.z-t.z)<.02&&n.r===t.r)?void 0:Bi([...Le,fc({p:gn,f:ls,...t})])}if(vn==="measure"){let t=Xv(i);if(!t)return;if(!gi||gi.b)gi={a:t};else{gi.b=t,lt.clear(),zi();let n=new gt().setFromPoints([gi.a,t]);Ln.add(new mr(n,new ei({color:Fe.accent,depthTest:!1}))),X("#ruler").hidden=!1,X("#ruler").textContent=D("meters",{n:gi.a.distanceTo(t).toFixed(2)})}_e.dirty=!0;return}kr(i);let e=_e.hit(Nn)?.o;if(vn==="erase")return e&&Bi(Le.filter(t=>t.i!==e.i));if(vn==="paint")return e&&vt[e.p].a&&e.f!==ls&&Bi(Le.map(t=>t.i===e.i?{...t,f:ls}:t));if(i.shiftKey)e&&(lt.has(e.i)?lt.delete(e.i):lt.add(e.i));else{let t=e&&lt.size===1&&lt.has(e.i);lt.clear(),e&&!t&&lt.add(e.i)}zi(),ds(),Os.tell("select")}function ds(){let i=X("#info"),e=Le.filter(o=>lt.has(o.i)),t=vn==="paint"||vn==="place"&&vt[gn].a;if(i.hidden=We!=="studio"||!e.length&&!t||!X("#dock").hidden,i.hidden)return;let n=e.length===1&&e[0],s=t||e.some(o=>vt[o.p].a),r=t?ls:n?n.f:"",a=t?vn==="paint"?D("paint"):Nr(vt[gn]):n?Nr(vt[n.p]):D("many",{n:e.length});i.innerHTML=`<h2 dir="auto">${Fr(a)}${s&&r?` <small>${D(r)}</small>`:""}</h2>`+(n&&n.p[0]==="@"?`<small>${D("propsNote")}</small>`:"")+(s?`<div class="swatches">${Va.map(o=>`<button data-fin="${o}" aria-label="${D(o)}" title="${D(o)}" aria-pressed="${o===r}" style="background-image:url(${yi}tex/${o}.jpg?v=2)"></button>`).join("")}</div>`:"")+(e.length?`<div class="row">${["turn","copy","up","erase"].map(o=>`<button data-do="${o}" aria-label="${D(o==="erase"?"del":o)}" title="${D(o==="erase"?"del":o)}">${Ps(o)}</button>`).join("")}</div>`:"")+(n?`<div class="nums">${[["x","X"],["y","Y"],["z","Z"],["r","\xB0"]].map(([o,l])=>`<label>${l}<input data-num="${o}" type="number" step="${o==="r"?15:.1}" value="${+n[o].toFixed(2)}"></label>`).join("")}</div>`:"")}X("#info").addEventListener("click",i=>{let e=i.target.closest("[data-fin]")?.dataset.fin,t=i.target.closest("[data-do]")?.dataset.do;e&&(ls=e,vn==="place"?(Vt.kept=1,Vt("place",gn)):vn==="paint"?ds():lc(n=>vt[n.p].a?{...n,f:e}:n)),t==="turn"&&Fu(90),t==="copy"&&Zp(),t==="up"&&lc(n=>({...n,z:n.z+.2})),t==="erase"&&Tu()});X("#info").addEventListener("change",i=>{let e=i.target.dataset.num,t=+i.target.value;e&&Number.isFinite(t)&&lc(n=>({...n,[e]:e==="r"?(t%360+360)%360:Math.max(-2e3,Math.min(2e3,t))}))});var ka=[];function Kp(){X("#tabs").innerHTML=zv.map(e=>`<button role="tab" data-cat="${e}" aria-selected="${e===Ba}">${qp(e)}</button>`).join("");let i=X("#cards");if(Ba==="gta"){i.innerHTML=`<input class="field seek" dir="auto" autocomplete="off" spellcheck="false" aria-label="${D("propsHint")}" placeholder="${D("propsHint")}"><span class="note">${D("propsNote")}</span>`;let e=i.firstChild;e.oninput=async()=>{let t=e.value.trim();if(i.querySelectorAll(".prop").forEach(r=>r.remove()),i.querySelector(".note").hidden=t.length>1,t.length<2)return;let n=await xu(yi).catch(()=>null);if(!n)return ot(D("failed"));if(e.value.trim()!==t)return;i.querySelectorAll(".prop").forEach(r=>r.remove());let[s]=_u(n.props,t,40);for(let r of s){let a=document.createElement("button");a.className="prop",a.dataset.id="@"+r.toLowerCase(),a.textContent=r,a.setAttribute("aria-pressed",a.dataset.id===gn),i.append(a)}s.length||(i.querySelector(".note").hidden=!1,i.querySelector(".note").textContent=D("none"))};return}i.innerHTML=ka.filter(e=>vt[e].cat===Ba).map(e=>{let t=ka.indexOf(e);return`<button data-id="${e}" aria-pressed="${e===gn}"><i style="background-position:calc(var(--t)*-${t%10}) calc(var(--t)*-${Math.floor(t/10)})"></i>${Nr(vt[e])}</button>`}).join("")}function jp(i){Ba=i,Kp(),X("#cards").scrollLeft=0,X(`[data-cat=${Ba}]`).scrollIntoView({inline:"center",block:"nearest"})}X("#tabs").addEventListener("click",i=>{let e=i.target.closest("[data-cat]");e&&jp(e.dataset.cat)});X("#cards").addEventListener("click",i=>{let e=i.target.closest("[data-id]");e&&Du(e.dataset.id)&&(Vt.kept=0,gn===e.dataset.id?Vt("select"):Vt("place",e.dataset.id))});X("#cards").addEventListener("wheel",i=>{i.deltaX||(X("#cards").scrollLeft+=i.deltaY*(Xt.rtl?-1:1))},{passive:!0});function Au(i){Xn=Math.max(0,Math.min(40,i)),_e.lines.position.z=Xn*hs+.02,Re.at.z=Xn*hs+1.6,X("#floor").textContent=Xn,_i&&si(!1),Xa()}function uc(){document.documentElement.lang=Xt.now,document.documentElement.dir=Xt.rtl?"rtl":"ltr",Dr("[data-t]").forEach(i=>i.textContent=D(i.dataset.t)),Dr("[data-act]").forEach(i=>{let e=i.dataset.act==="undock"?"close":i.dataset.act;i.innerHTML=Ps(i.dataset.act),i.title=D(e),i.setAttribute("aria-label",i.title)}),X("#sheet-close").innerHTML=Ps("close"),X("#sheet-close").setAttribute("aria-label",D("close")),X("#lang").innerHTML=Object.entries(Cs).map(([i,e])=>`<option value="${i}" ${i===Xt.now?"selected":""}>${e}</option>`).join(""),X("#lang").setAttribute("aria-label",D("language")),X("#to-home").setAttribute("aria-label","SyncDeck, "+D("home")),X("#to-home").title=D("home"),X("#name").setAttribute("aria-label",D("name")),X("#s1t").textContent=D("s1t",{a:ss(Pe?Pe.d.nodes.length/3:64270),b:ss(Pe?Pe.d.streets.length:225),c:ss(Pe?Pe.d.lamps.length/4:5800)}),X("#tools").innerHTML=["select","paint","erase","measure"].map(i=>`<button data-tool="${i}" aria-pressed="${vn===i}" aria-label="${D(i)}" title="${D(i)}">${Ps(i)}</button>`).join("")+["turn","snap","cut","top","focus"].map(i=>`<button data-opt="${i}" ${i==="cut"?`aria-pressed="${_i}"`:""} aria-label="${D(i)}" title="${D(i)}">${Ps(i)}</button>`).join(""),X("#menu-pop").innerHTML=["fresh","builds","open","save","share","photo","live","toolbox","settings",...Ur?["redo","palette"]:[]].map(i=>`<button data-file="${i}">${D(i)}</button>`).join(""),X("#templates").innerHTML=Object.keys(Ql).map(i=>`<button data-template="${i}"><img src="${yi}t-${i}.jpg?v=3" alt="" width="640" height="480"><span>${D(i)}</span></button>`).join(""),X("#find").placeholder=D("find"),X("#find").setAttribute("aria-label",D("find")),X("#walk-help").textContent=D("help",{e:Ou(Fe.keys.door)}),X("#walk-out").textContent=D("leave"),X("#jump").innerHTML=Ps("up"),X("#jump").setAttribute("aria-label",D("jump")),Qp(),Kp(),ds(),Gu(),zu()}function Bu(i){Xt.now=Fe.lang=i,Fa(),uc(),X("#sheet").open&&At(At.now),X("#dock").hidden||dc(Os.plugin)}X("#lang").addEventListener("change",i=>Bu(i.target.value));function Qp(){let i=nt?.site,e=i&&Pe?.describe(i.x,i.y);X("#site").hidden=!Pe,X("#site").textContent=e?`${e.street}, ${e.zone}`:D("pickPlace"),X("#site").title=D("move")}async function zu(){let[i]=await Di.all();X("#resume").hidden=!i,i&&(X("#resume").textContent=D("resume",{n:i.name}),X("#resume").dataset.id=i.id)}var ku={turn:()=>Fu(90),snap:()=>{cs=(cs+2)%3,ot(D("snap"+cs))},cut:()=>{_i=!_i,X("[data-opt=cut]").setAttribute("aria-pressed",_i),ot(D(_i?"cutOn":"cutOff")),si(!1)},top:()=>{Re.pitch>1.4?Re.pitch=.55:(Re.pitch=1.55,Re.yaw=-Math.PI/2)},focus:()=>mc()};X("#tools").addEventListener("click",i=>{let e=i.target.closest("button");e&&(e.dataset.tool?Vt(e.dataset.tool):ku[e.dataset.opt]())});function mc(){let i=Le.filter(t=>!lt.size||lt.has(t.i));if(!i.length){Re.at.set(0,0,Xn*hs+1.6),Re.dist=34;return}let e=new En;i.forEach(t=>{e.expandByPoint(yn.set(t.x-2,t.y-2,t.z)),e.expandByPoint(yn.set(t.x+2,t.y+2,t.z+3))}),e.getCenter(Re.at),Re.dist=Math.min(190,Math.max(12,e.getSize(new L).length()*(innerWidth<innerHeight?1.45:.95)))}var Op=i=>{let e=X(i),t=e.hidden;Dr(".pop").forEach(n=>n.hidden=!0),e.hidden=!t},Us={undo:()=>za(vi,os),redo:()=>za(os,vi),up:()=>Au(Xn+1),down:()=>Au(Xn-1),time:()=>Op("#time-pop"),menu:()=>Op("#menu-pop"),walk:()=>pm(),palette:()=>_c(),settings:()=>At("settings"),plugins:()=>At("plugins"),undock:()=>Wu(),fresh:()=>Ha(),builds:()=>At("builds"),toolbox:()=>At("toolbox"),live:()=>At("live"),open:()=>Ru(".json,.xml,.ymap",$v),save:()=>Ui(new Blob([JSON.stringify(pc())],{type:"application/json"}),nt.name+".json"),share:()=>Zv(),photo:()=>Yv()};document.addEventListener("click",i=>{let e=i.target.closest("[data-act]")?.dataset.act,t=i.target.closest("[data-file]")?.dataset.file,n=i.target.closest("[data-go]")?.dataset.go,s=i.target.closest("[data-sheet]")?.dataset.sheet;if(t)return X("#menu-pop").hidden=!0,Us[t]();if(e)return Us[e]();i.target.closest(".pop")||Dr(".pop").forEach(r=>r.hidden=!0),n&&Dn(n),s&&At(s)});var em=()=>{X("#hour").value=_e.hour,X("#clock").textContent=String(Math.floor(_e.hour)%24).padStart(2,"0")+":"+String(Math.floor(_e.hour%1*60)).padStart(2,"0")};X("#hour").addEventListener("input",i=>{_e.time(+i.target.value),em()});X("#hour").addEventListener("change",()=>si());var Br=i=>String(i).toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^[-_]+|[-_]+$/g,"").slice(0,32)||"my-build";X("#name").addEventListener("change",i=>{nt.name=i.target.value=Br(i.target.value),si()});function Ui(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}function Yv(){let i=mn?.visible;i&&(mn.visible=!1),Ln.visible=_e.lines.visible=!1,Yu(),X("#view").toBlob(e=>Ui(e,nt.name+".png")),Ln.visible=_e.lines.visible=!0,i&&(mn.visible=!0),_e.dirty=!0}var tm=null;function Ru(i,e){tm=e,X("#file").accept=i,X("#file").click()}X("#file").addEventListener("change",async i=>{let e=i.target.files[0];i.target.value="",e&&tm?.(e)});async function $v(i){try{if(i.size>12e6)throw 0;let e=await i.text();if(/^\s*</.test(e)){let t=bp(e,vt,Va,null);if(t.objects.length>3e3)return ot(D("full"));await Fs({name:i.name.replace(/\.ymap\.xml$|\.xml$/i,""),hour:15,site:t.site,objects:t.objects}),ot(t.tilted?D("tilted",{n:t.tilted}):D("imported",{n:t.objects.length}))}else{let t=JSON.parse(e);gc(t),await Fs(t)}X("#sheet").close()}catch{ot(D("bad"))}}var nm=async(i,e)=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate-raw"))).arrayBuffer());async function Zv(){if(!Le.length)return ot(D("empty"));let i=await nm(JSON.stringify(pc()),CompressionStream);if(i.length>24e3)return ot(D("tooBig"));let e="";for(let t of i)e+=String.fromCharCode(t);await Or(location.origin+"/#b="+btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")),ot(D("shared"))}async function Jv(){let i=location.hash.match(/^#b=([\w-]{8,60000})$/)?.[1];if(!i)return null;history.replaceState(null,"","/");try{let e=Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),n=>n.charCodeAt(0)),t=JSON.parse(new TextDecoder().decode(await nm(e,DecompressionStream)));return gc(t),t}catch{return null}}function im(i,e,t,n){let s=X("#ask");return X("#ask-title").textContent=i,X("#ask-text").textContent=e,X("#ask-yes").textContent=t,X("#ask-no").textContent=n,s.returnValue="no",s.showModal(),new Promise(r=>s.addEventListener("close",()=>r(s.returnValue==="yes"),{once:!0}))}var sm=i=>i&&["x","y","z"].every(e=>Number.isFinite(i[e])&&Math.abs(i[e])<16e3)?{x:+i.x,y:+i.y,z:+i.z,h:Number.isFinite(i.h)?(i.h%360+360)%360:0}:null;function gc(i){if(i?.app!==void 0&&i.app!=="syncdeck"||!Array.isArray(i?.objects)||i.objects.length>3e3)throw 0;return i.objects.map(([e,t,n,s,r,a])=>{if(!Du(e)||![n,s,r,a].every(Number.isFinite))throw 0;return fc({p:e,f:t,x:n,y:s,z:r,r:a})})}async function Fs(i,e){let t=gc(i);await us(),lt.clear(),vi=[],os=[],Le=t,nt={id:e||crypto.randomUUID(),name:Br(i.name||""),site:sm(i.site)||(Pe?Cu(Eu[0][1],Eu[0][2]):null),hour:Number.isFinite(i.hour)?Math.min(24,Math.max(0,i.hour)):16.6,kept:!!e},Uu=0,Dn("studio",!0),Au(0),Vt("select"),si(!!t.length),mc(),Object.assign(Re,{yaw:-.75,pitch:.5}),Ge.at.copy(Re.at),Ge.dist=Re.dist*1.6,Ge.pitch=.8,Ge.yaw=Re.yaw-.5}var Ha=i=>Fs({name:"my-build",hour:16.6,site:i,objects:[]}).then(()=>Re.dist=32),Cu=(i,e)=>{let t=Pe.describe(i,e),n=t.turn%90;return n>45&&(n-=90),n<-45&&(n+=90),{x:+i.toFixed(2),y:+e.toFixed(2),z:+t.z.toFixed(2),h:(Math.round(n)+360)%360}},rm=i=>({name:"syncdeck-"+i,hour:kv[i],objects:Ql[i][2]().map(e=>[e.p,e.f,e.x,e.y,e.z,e.r])});X("#start").addEventListener("click",()=>Ha());X("#resume").addEventListener("click",i=>am(i.currentTarget.dataset.id));X("#templates").addEventListener("click",i=>{let e=i.target.closest("[data-template]")?.dataset.template;e&&Fs(rm(e))});async function am(i){let e=(await Di.all()).find(t=>t.id===i);e&&(X("#sheet").close(),await Fs(e.data,e.id))}X("#to-home").addEventListener("click",async()=>{await us(!0),Dn("home")});X("#site").addEventListener("click",async()=>{await us(!0),Wa=!0,Dn("map",!0),nt.site&&(qa(nt.site.x,nt.site.y),xc(nt.site.x,nt.site.y,420))});function Dn(i,e){if(i==="map"&&!Pe)return ot(D("mapFail"));We==="studio"&&i!=="studio"&&(Vt("select"),lt.clear(),Wu(),clearTimeout(oc)),(!e||i!=="map")&&(Wa=!1);let t=We;We=i,X("#home").hidden=We!=="home",X("#mapview").hidden=We!=="map",X("#studio").hidden=We!=="studio",X("#nav").hidden=We==="studio";let n=We==="studio";_e.holder.visible=_e.lines.visible=_e.halos.visible=n,Ln&&(Ln.visible=n),_e.studio=n,Pe&&(Pe.place(n?nt.site:null,Fe.radius),Pe.root.visible=!n||Fe.around&&!!nt.site,Pe.look(n?0:1,1),Pe.moving.visible=Fe.cars,Pe.glow.material.size=n?6:22,Pe.moving.material.size=n?5:26),_e.floor.visible=n&&!(Pe&&Pe.root.visible),n?(X("#name").value=nt.name,_e.time(nt.hour??16.6),em(),Qp()):(_e.sync([]),_e.time(22),t!=="home"&&We==="home"&&(X("#home").scrollTop=0,Object.assign(Ge,{yaw:Oi[0].yaw,pitch:.5,dist:3e3}),Ge.at.set(...Oi[0].at))),We==="map"&&(t!=="map"&&(Re.at.set(100,500,0),Re.dist=7200,Re.yaw=-Math.PI/2,Re.pitch=1.1),xi=null,Gu(),Vu()),We==="home"&&zu(),_e.dirty=!0}var Iu=[];function Hu(){let i=X("#labels");i.replaceChildren(),Iu.length=0;for(let[t,n,s,r,a]of Pe.d.zones){let o=document.createElement("b");o.textContent=t,a>5e3&&(o.className="big"),i.append(o),Iu.push({el:o,v:new L(n,s,r+20),size:a,w:t.length*(a>5e3?12:9)+14})}let e=document.createElement("b");e.className="pin",e.hidden=!0,i.append(e),Hu.pin=e}function Kv(){let i=[],e=innerWidth,t=innerHeight;for(let s of Iu){yn.copy(s.v).project(_e.camera);let r=(yn.x+1)/2*e,a=(1-yn.y)/2*t,o=yn.z<1&&r>-50&&r<e+50&&a>(e<900?180:70)&&a<t&&(s.size>900||Ge.dist<5200)&&(s.size>200||Ge.dist<2600)&&!i.some(l=>Math.abs(l[0]-r)<(l[2]+s.w)/2&&Math.abs(l[1]-a)<26);o&&i.push([r,a,s.w]),s.el.style.opacity=o?1:0,o&&(s.el.style.transform=`translate(${r}px,${a}px)`)}let n=Hu.pin;n.hidden=!xi,xi&&(yn.set(xi.x,xi.y,xi.z).project(_e.camera),n.style.left=(yn.x+1)/2*e+"px",n.style.top=(1-yn.y)/2*t+"px")}function xc(i,e,t){Re.at.set(i,e,Math.max(0,Pe.height(i,e))),Re.dist=t,Re.pitch=Math.min(Re.pitch,.85)}function qa(i,e){xi=Pe.describe(i,e),Gu(),_e.dirty=!0}function Gu(){let i=X("#spot");if(!Pe)return;if(!xi){i.innerHTML=`<p style="margin:0">${D("tapMap")}</p>`;return}let e=xi,t=[e.x,e.y,e.z].map(n=>n.toFixed(2)).join(", ");i.innerHTML=`<h2>${Fr(e.zone)}</h2><p>${e.water?D("onWater"):`${Fr(D("street",{s:e.street}))}. ${D("postal",{p:e.postal})}.`}</p><code>${t}</code><div class="go">${e.water?"":`<button class="main" data-spot="build">${D(Wa?"moveHere":"buildHere")}</button>`}<button data-spot="v3" dir="ltr">vector3</button><button data-spot="v4" dir="ltr">vector4</button></div>`}X("#spot").addEventListener("click",i=>{let e=i.target.dataset.spot,t=xi;if(!e||!t)return;let n=s=>s.toFixed(2);if(e==="v3"&&Or(`vector3(${n(t.x)}, ${n(t.y)}, ${n(t.z)})`),e==="v4"&&Or(`vector4(${n(t.x)}, ${n(t.y)}, ${n(t.z)}, ${n(Cu(t.x,t.y).h)})`),e==="build"){let s=Cu(t.x,t.y);Wa?(nt.site=s,nt.hour=16.6,Dn("studio",!0),si(),mc()):Ha(s)}});function Vu(){let i=X("#find").value.trim().toLowerCase(),e=X("#found");if(!Pe)return;let t=(a,o,l,c,h)=>`<button data-x="${l}" data-y="${c}" data-d="${h}"><span dir="ltr">${Fr(a)}</span><small>${o}</small></button>`;if(!i){e.hidden=innerWidth<760,e.innerHTML=`<h3>${D("good")}</h3>`+Eu.map(([a,o,l])=>t(a,"",o,l,700)).join("");return}e.hidden=!1;let n=i.match(/^\D*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/);if(n){e.innerHTML=t(`${n[1]}, ${n[2]}`,"",n[1],n[2],400);return}let s=a=>a.toLowerCase().includes(i),r=[...Pe.d.zones.filter(a=>s(a[0])).map(a=>t(a[0],D("area"),a[1],a[2],1400)),...Pe.d.streets.filter(a=>a[1]&&s(a[0])).map(a=>t(a[0],D("road"),a[1],a[2],500)),...Pe.d.postal.filter(a=>a[0].startsWith(i)).slice(0,12).map(a=>t(a[0],D("postal",{p:""}),a[1],a[2],350))].slice(0,40);e.innerHTML=r.join("")||`<h3 style="padding-bottom:12px">${D("none")}</h3>`}X("#find").addEventListener("input",Vu);X("#find").addEventListener("focus",()=>{Vu(),X("#found").hidden=!1});X("#find").addEventListener("keydown",i=>{i.key==="Enter"&&X("#found button")?.click()});X("#found").addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=+e.dataset.x,n=+e.dataset.y;qa(t,n),xc(t,n,+e.dataset.d),innerWidth<760&&(X("#found").hidden=!0)});var ln={on:!1,url:pn.get("live-url","http://localhost:30120"),key:pn.get("live-key")||(()=>{let i=[...crypto.getRandomValues(new Uint8Array(24))].map(e=>e.toString(16).padStart(2,"0")).join("");return pn.set("live-key",i),i})()},Pu=(i,e)=>fetch(ln.url.replace(/\/+$/,"")+"/syncdeck_live"+i,{method:e?"POST":"GET",headers:{"x-syncdeck-key":ln.key,...e&&{"content-type":"application/json"}},body:e&&JSON.stringify(e),signal:AbortSignal.timeout(8e3)}).then(t=>{if(!t.ok)throw new Error(t.status);return t.json()}),Bp;function om(){!ln.on||!nt?.site||(clearTimeout(Bp),Bp=setTimeout(async()=>{try{await Pu("/build",Ep(Wn,Le,nt.site))}catch{ln.on=!1,ot(D("offline"))}},250))}var Ns=()=>pn.get("plugins",[]),sc=new Map,lm=async i=>{if(!Is.includes(i))return Ns().find(e=>e.id===i);if(!sc.has(i)){let e=await fetch(`${yi}plugins/${i}.js?v=3`);if(!e.ok)throw 0;sc.set(i,{id:i,...nc(await e.text())})}return sc.get(i)},vu=i=>({id:i.i,piece:i.p,finish:i.f,x:i.x,y:i.y,z:i.z,turn:i.r}),zp=i=>{if(!Array.isArray(i)||i.length>3e3)throw new Error("Expected a list of up to 3000 objects");return i.map(e=>{if(!Du(e?.piece))throw new Error(`Unknown piece: ${e?.piece}`);let t={p:e.piece,f:e.finish,x:+e.x,y:+e.y,z:+(e.z??0),r:+(e.turn??0)};if(![t.x,t.y,t.z,t.r].every(n=>Number.isFinite(n)&&Math.abs(n)<1e5))throw new Error("x, y, z and turn must be numbers");return t})},Os=new tc(yi,{pieces:()=>ka.map(i=>{let e=vt[i];return{id:i,name:Nr(e),category:e.cat,size:e.max.map((t,n)=>+(t-e.min[n]).toFixed(3)),finishes:!!e.a}}),finishes:()=>Va.map(i=>({id:i,name:D(i)})),objects:()=>Le.map(vu),selection:()=>Le.filter(i=>lt.has(i.i)).map(vu),project:()=>({name:nt.name,hour:_e.hour,pieces:Le.length}),site:()=>nt.site,add:i=>$p(zp(i)),update:i=>{let e=new Map((Array.isArray(i)?i:[]).map(n=>[n.id,n])),t=Le.map(n=>{let s=e.get(n.i);return s?{...fc(zp([{...vu(n),...s}])[0]),i:n.i}:n});return Bi(t),e.size},remove:i=>{let e=new Set(i),t=Le.length;return Bi(Le.filter(n=>!e.has(n.i))),t-Le.length},select:i=>{let e=new Set(i);lt=new Set(Le.filter(t=>e.has(t.i)).map(t=>t.i)),zi()},toast:i=>ot(String(i).slice(0,200)),focus:()=>({x:Math.round(Re.at.x/2)*2,y:Math.round(Re.at.y/2)*2,z:Xn*hs}),ground:(i,e)=>Pe&&nt.site?+Pe.ground(+i,+e).toFixed(3):0,store:i=>{if(JSON.stringify(i??null).length>1e5)throw new Error("Too much data");pn.set("p:"+Os.plugin.id,i)},load:()=>pn.get("p:"+Os.plugin.id),copy:i=>Or(String(i).slice(0,5e5)),download:(i,e)=>Ui(new Blob([String(e)],{type:"text/plain"}),Br(String(i).replace(/\.\w+$/,""))+(String(i).match(/\.(txt|json|lua|csv|xml|md)$/)?.[0]||".txt"))}),Ga=i=>i?.[Xt.now]||i?.en||"";function dc(i){if(We!=="studio")return ot(D("openFirst"));X("#sheet").close(),X("#dock").hidden=!1,X("#dock-name").textContent=Ga(i.name),Os.open(i,X("#dock-body"),{lang:Xt.now,rtl:Xt.rtl},Fe.accent),ds()}function Wu(){Os.close(),X("#dock").hidden=!0,_e&&ds()}async function Mu(i){let e=i.length<4e5&&nc(i);if(!e)return ot(D("noPlugin"));if(!await im(D("askInstall",{n:Ga(e.name)}),[D("permBase"),e.network&&D("permNet"),D("permWarn")].filter(Boolean).join(`
`),D("install"),D("close")))return;let t=Ns().filter(n=>n.name.en!==e.name.en);t.push({id:"u"+Date.now().toString(36),...e}),pn.set("plugins",t),At("plugins")}var ae=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t.filter(s=>s!=null&&s!==!1)),n},Pt=(i,e,t)=>ae("button",{type:"button",textContent:i,className:t?"main":"",onclick:e}),Oa={settings(i){let e=(c,...h)=>ae("label",{className:"set"},ae("span",{textContent:c}),ae("span",{},...h)),t=c=>{Fa(),c?.(),_e.dirty=!0},n=(c,h,u)=>e(h,ae("input",{type:"checkbox",className:"switch",checked:Fe[c],onchange:d=>{Fe[c]=d.target.checked,t(u)}})),s=(c,h,u,d,f,m,_=p=>p)=>{let p=ae("output",{textContent:_(Fe[c])});return e(h,ae("input",{type:"range",min:u,max:d,step:f,value:Fe[c],oninput:g=>{Fe[c]=+g.target.value,p.textContent=_(Fe[c]),t(m)}}),p)},r=(c,h,u,d)=>e(h,ae("select",{onchange:f=>{Fe[c]=f.target.value,t(d)}},...u.map(([f,m])=>ae("option",{value:f,textContent:m,selected:String(Fe[c])===f})))),a=c=>ae("h3",{textContent:c}),o=ae("div",{className:"dots"},...["#ffffff","#8b7bff","#35d4e6","#4f8dff","#3ee08a","#ff5d5d"].map(c=>{let h=Pt("",()=>{Fe.accent=c,t(as),At("settings")});return h.style.background=c,h.setAttribute("aria-pressed",Fe.accent===c),h.setAttribute("aria-label",c),h})),l=ae("div",{className:"keys"},...Object.keys(Fe.keys).map(c=>{let h=Pt(Ou(Fe.keys[c]),()=>{h.textContent=D("press"),addEventListener("keydown",u=>{if(u.preventDefault(),u.stopImmediatePropagation(),u.code!=="Escape"){for(let d in Fe.keys)Fe.keys[d]===u.code&&(Fe.keys[d]=Fe.keys[c]);Fe.keys[c]=u.code,Fa(),uc()}At("settings")},{once:!0,capture:!0})});return ae("div",{className:"set"},ae("span",{textContent:c==="door"?D("doors"):D(c)}),h)}));i.append(e(D("language"),ae("select",{onchange:c=>Bu(c.target.value)},...Object.entries(Cs).map(([c,h])=>ae("option",{value:c,textContent:h,selected:c===Xt.now})))),a(D("looks")),r("quality",D("quality"),[["auto",D("qAuto")],["0",D("q0")],["1",D("q1")],["2",D("q2")]],()=>{as(),ot(D("reload"))}),s("fov",D("fov"),35,90,1,as,c=>c+"\xB0"),n("around",D("around"),()=>We==="studio"&&Dn("studio",!0)),n("cars",D("cars"),()=>Pe&&(Pe.moving.visible=Fe.cars)),n("calm",D("calm")),n("fps",D("showFps"),as),ae("div",{className:"set"},ae("span",{textContent:D("accent")}),o),s("ui",D("size"),.85,1.3,.05,as,c=>Math.round(c*100)+"%"),a(D("controls")),s("sens",D("sens"),.3,2.5,.1,null,c=>c.toFixed(1)),s("speed",D("speed"),.5,3,.1,null,c=>c.toFixed(1)),s("radius",D("radius"),10,80,2,()=>{clearTimeout(Fe.timer);let c=setTimeout(()=>We==="studio"&&Pe?.place(nt.site,Fe.radius),200);Object.defineProperty(Fe,"timer",{value:c,configurable:!0,enumerable:!1})},c=>D("meters",{n:c})),n("invert",D("invert")),a(D("keysTitle")),l,a(D("data")),ae("p",{textContent:D("dataText")}),ae("div",{className:"go"},Pt(D("backup"),async()=>Ui(new Blob([JSON.stringify({app:"syncdeck-backup",builds:await Di.all(),plugins:Ns()})],{type:"application/json"}),"syncdeck-backup.json")),Pt(D("restore"),()=>Ru(".json",async c=>{try{let h=JSON.parse(await c.text());if(h.app!=="syncdeck-backup"||!Array.isArray(h.builds))throw 0;let u=0;for(let d of h.builds)gc(d.data),await Di.put({id:String(d.id),name:Br(d.name),at:+d.at||Date.now(),count:d.data.objects.length,thumb:/^data:image\/jpeg;base64,[\w+/=]+$/.test(d.thumb)?d.thumb:"",data:d.data}),u++;ot(`${u}`),At("builds")}catch{ot(D("bad"))}})),Pt(D("reset"),()=>{Cp(),as(),uc(),At("settings")})))},async builds(i){let e=await Di.all();if(i.append(ae("div",{className:"go",style:"margin-bottom:16px"},Pt(D("fresh"),()=>{X("#sheet").close(),Ha()},!0),Pt(D("open"),Us.open))),!e.length)return i.append(ae("p",{textContent:D("noBuilds")}));i.append(ae("div",{className:"lists"},...e.map(t=>ae("div",{className:"item"},t.thumb?ae("img",{src:t.thumb,alt:""}):ae("i"),ae("div",{},ae("b",{textContent:t.name,dir:"ltr",style:`text-align:${Xt.rtl?"right":"left"}`}),ae("small",{textContent:`${D("pieces",{n:ss(t.count)})}, ${new Date(t.at).toLocaleDateString(Xt.now,{day:"numeric",month:"long"})}`})),Pt(D("run"),()=>am(t.id),!0),(()=>{let n=Pt("",async()=>{await im(D("askDelete",{n:t.name}),D("askDeleteText"),D("del"),D("keep"))&&(nt?.id===t.id&&(nt=null,We==="studio"&&Dn("home")),await Di.del(t.id),zu(),At("builds"))});return n.className="round",n.innerHTML=Ps("erase"),n.setAttribute("aria-label",D("del")),n})()))))},async plugins(i){let e=[...(await Promise.all(Is.map(s=>lm(s).catch(()=>null)))).filter(Boolean),...Ns()],t=ae("input",{className:"field",type:"url",placeholder:"https://github.com/\u2026/plugin.js"});t.setAttribute("aria-label",D("addPlugin"));let n=async()=>{try{let s=await fetch(Ip(t.value.trim()));if(!s.ok)throw 0;await Mu(await s.text())}catch{ot(D("noPlugin"))}};i.append(ae("h3",{textContent:D("installed")}),ae("div",{className:"lists"},...e.map(s=>ae("div",{className:"item"},ae("div",{},ae("b",{textContent:Ga(s.name)}),ae("small",{textContent:[Ga(s.about),!Is.includes(s.id)&&s.author&&D("by",{a:s.author}),s.network&&D("usesNet")].filter(Boolean).join(". ")})),!Is.includes(s.id)&&Pt(D("remove"),()=>{pn.set("plugins",Ns().filter(r=>r.id!==s.id)),pn.del("p:"+s.id),At("plugins")}),Pt(D("run"),()=>dc(s),!0)))),ae("h3",{textContent:D("addPlugin")}),ae("div",{className:"join"},t,Pt(D("install"),n)),ae("div",{className:"go",style:"margin-top:10px"},Pt(D("fromFile"),()=>Ru(".js",async s=>Mu(await s.text()))),Pt(D("write"),()=>At("write"))))},write(i){let e=ae("textarea",{className:"code",spellcheck:!1,value:pn.get("draft")||`// @name My plugin
// @about What it does
// @author You

syncdeck.form({
  n: { label: "Trees", min: 1, max: 40, value: 12 },
  r: { label: "Radius", min: 2, max: 60, value: 12 }
}, "Plant", async (v) => {
  const c = await syncdeck.focus();
  await syncdeck.add(Array.from({ length: v.n }, (_, i) => {
    const a = i / v.n * Math.PI * 2;
    return { piece: "tree", x: c.x + Math.cos(a) * v.r, y: c.y + Math.sin(a) * v.r, z: c.z, turn: i * 40 };
  }));
});
`});e.setAttribute("aria-label",D("write")),e.oninput=()=>pn.set("draft",e.value),e.onkeydown=n=>{n.key==="Tab"&&!n.shiftKey&&(n.preventDefault(),e.setRangeText("  ",e.selectionStart,e.selectionEnd,"end"))};let t=[["pieces()","id, name, category, size"],["finishes()","id, name"],["objects() \xB7 selection()","id, piece, finish, x, y, z, turn"],["add(list) \xB7 update(list)","ids"],["remove(ids) \xB7 select(ids)",""],["focus()","x, y, z"],["ground(x, y)","z"],["site() \xB7 project()","x, y, z, h \xB7 name, hour"],["on('change' | 'select', fn)",""],["form(fields, button, fn)",""],["store(value) \xB7 load()",""],["toast(text) \xB7 copy(text)",""],["download(name, text)",""],["text({ en, he, ru, ar }) \xB7 lang",""],["// @network true","fetch()"]].map(([n,s])=>`${n.padEnd(32)}${s}`.trimEnd()).join(`
`);i.append(ae("p",{textContent:D("writeText")}),e,ae("div",{className:"go",style:"margin-top:12px"},Pt(D("runCode"),()=>{let n=nc(e.value);n?dc({id:"draft",...n,network:!1}):ot(D("noPlugin"))},!0),Pt(D("keepIt"),()=>Mu(e.value))),ae("h3",{textContent:D("docs")}),ae("pre",{textContent:t}))},toolbox(i){let e=Oa.toolbox.tab||yu[0],t=ae("div",{className:"tool"});i.append(ae("div",{className:"chips"},...yu.map(n=>{let s=Pt(D(n),()=>{Oa.toolbox.tab=n,At("toolbox")});return s.setAttribute("aria-pressed",n===e),s})),t),Dp(e,t,{base:yi,copy:Or,goto:async(n,s)=>{if(!Pe)return ot(D("mapFail"));X("#sheet").close(),We==="studio"&&await us(!0),Dn("map"),qa(n,s),xc(n,s,500)}})},live(i){let e=ae("div",{className:"meter"},ae("b")),t=ae("input",{className:"field",value:ln.url,type:"url",placeholder:"http://localhost:30120"}),n=ae("p",{className:"state"+(ln.on?" on":""),textContent:ln.on?D("online"):D("liveNote")});t.setAttribute("aria-label",D("live3"));let s=Pt(D(ln.on?"disconnect":"connect"),async()=>{if(ln.on)return ln.on=!1,At("live");ln.url=t.value.trim(),pn.set("live-url",ln.url),s.disabled=!0;try{await Pu("/"),ln.on=!0,om(),At("live")}catch{n.textContent=D("offline")}s.disabled=!1},!ln.on),r=Pt(D("download"),async()=>{r.disabled=!0;try{Ui(await Tp(yi,ln.key,a=>e.firstChild.style.scale=a+" 1"),"syncdeck_live.zip"),ot(D("done"))}catch{ot(D("failed"))}e.firstChild.style.scale="0 1",r.disabled=!1});i.append(ae("p",{textContent:D("liveText")}),ae("ol",{className:"steps"},ae("li",{},ae("p",{textContent:D("live1")}),r,ae("div",{style:"height:10px"}),e),ae("li",{},ae("p",{textContent:D("live2")}),ae("div",{className:"join"},ae("code",{className:"field",textContent:"ensure syncdeck_live",style:"display:flex;align-items:center"}),Pt(D("copyText"),()=>Or("ensure syncdeck_live")))),ae("li",{},ae("p",{textContent:D("live3")}),ae("div",{className:"join"},t,s))),ae("div",{style:"height:18px"}),n,ln.on&&ae("div",{className:"stack"},ae("p",{textContent:D("hereText")}),Pt(D("here"),async()=>{try{let{here:a}=await Pu("/here");if(!a)return ot(D("hereText"));let o=sm(a);if(!o)return;We==="studio"?(nt.site=o,Dn("studio",!0),si()):Ha(o),X("#sheet").close()}catch{ot(D("offline"))}})))},ship(i){let e=Oa.ship.fmt||"five",t=new Set(Le.map(u=>is(Wn,u))).size,n=nt.site||{x:-1336,y:-3044,z:13.94,h:0},s=ae("div",{className:"meter"},ae("b")),r=u=>s.firstChild.style.scale=u+" 1",a=ae("input",{className:"field",value:nt.name,maxLength:32,spellcheck:!1}),o=["x","y","z","h"].map(u=>{let d=ae("input",{className:"field",type:"number",step:"any",value:n[u]});return d.setAttribute("aria-label",u==="h"?D("heading"):u.toUpperCase()),d}),l=()=>{let[u,d,f,m]=o.map(_=>+_.value||0);return{x:u,y:d,z:f,h:m}},c=[["five","fFive"],["ymap","fYmap"],["glb","fGlb"],["lua","fLua"]].map(([u,d])=>{let f=ae("button",{type:"button",onclick:()=>{Oa.ship.fmt=u,At("ship")}},ae("b",{textContent:D(d)}),ae("small",{textContent:D(d+"T")}));return f.setAttribute("aria-pressed",u===e),f}),h=Pt(D("download"),async()=>{h.disabled=!0;let u=Br(a.value),d=l();try{if(e==="five"&&Ui(await Mp(Wn,yi,Le,{name:u,...d},pc(),r),u+".zip"),e==="ymap"&&Ui(new Blob([Sp(Wn,Le,d,u)],{type:"application/xml"}),u+".ymap.xml"),e==="lua"&&Ui(new Blob([wp(Wn,Le,d)],{type:"text/plain"}),u+".lua"),e==="glb"){let f=new zt;f.rotation.x=-Math.PI/2;for(let m of Le){let _=new zt;_.name=is(Wn,m);for(let[p,g]of vt[m.p].geo)_.add(new _t(g,Wn.material(p,m.f)));_.position.set(m.x,m.y,m.z),_.rotation.z=m.r*zr,f.add(_)}Ui(new Blob([await new ts().parseAsync(f,{binary:!0,maxTextureSize:512})],{type:"model/gltf-binary"}),u+".glb")}ot(D("done")),X("#sheet").close()}catch(f){console.error(f),ot(D("failed"))}h.disabled=!1},!0);i.append(ae("p",{textContent:D("shipText",{n:ss(Le.length),m:t})}),ae("div",{className:"formats"},...c),ae("div",{className:"stack"},ae("label",{},D("shipName"),a),e!=="glb"&&ae("label",{},D("shipWhere")+" (x, y, z, h)",ae("span",{className:"four"},...o)),Le.length>1500&&ae("p",{textContent:D("shipBig")}),e==="five"&&s,ae("div",{className:"ends"},h)))}},jv={ship:"ship",write:"write"};async function At(i){let e=X("#sheet"),t=document.createElement("div"),n=X("#sheet-body"),s=At.now===i?n.scrollTop:0;At.now=i,await Oa[i](t),At.now===i&&(X("#sheet-title").textContent=D(jv[i]||i),n.replaceChildren(...t.childNodes),e.open||e.showModal(),n.scrollTop=s)}X("#sheet-close").addEventListener("click",()=>X("#sheet").close());X("#sheet").addEventListener("click",i=>{i.target===X("#sheet")&&X("#sheet").close()});X("#palette").addEventListener("click",i=>{i.target===X("#palette")&&X("#palette").close()});X("#export").addEventListener("click",()=>Le.length?At("ship"):ot(D("empty")));var Ds=[],rs=0;function Qv(){let i=We==="studio",e=[],t=(n,s,r,a="")=>e.push({name:n,kind:s,run:r,words:(n+" "+a).toLowerCase()});if(i){for(let n of["select","paint","erase","measure"])t(D(n),"",()=>Vt(n),n);for(let n of["snap","cut","top","focus"])t(D(n),"",ku[n],n);for(let n of["undo","redo","walk","save","share","photo"])t(D(n),"",Us[n],n);t(D("ship"),"",()=>X("#export").click(),"export fivem ymap glb"),t(D("move"),"",()=>X("#site").click(),"map site")}for(let n of["fresh","builds","open","plugins","toolbox","live","settings"])t(D(n),"",Us[n],n);t(D("openMap"),"",()=>Dn("map"),"map");for(let n of Object.keys(Cs))t(Cs[n],D("language"),()=>Bu(n),n);for(let n of Object.keys(Ql))t(D(n),D("s2"),()=>Fs(rm(n)),n);if(i){for(let n of ka)t(Nr(vt[n]),qp(vt[n].cat),()=>{jp(vt[n].cat),Vt.kept=0,Vt("place",n)},Ap(vt[n]));for(let n of Va)t(D(n),D("paint"),()=>{ls=n,Vt("paint")},n)}for(let n of[...Is,...Ns().map(s=>s.id)]){let s=sc.get(n)||Ns().find(r=>r.id===n);s&&t(Ga(s.name),D("plugins"),()=>dc(s),s.name.en)}if(Pe)for(let n of Pe.d.zones)t(n[0],D("map"),async()=>{We==="studio"&&await us(!0),Dn("map"),qa(n[1],n[2]),xc(n[1],n[2],1400)});return e}function _c(){let i=X("#palette-in");i.value="",i.placeholder=D("palette"),i.setAttribute("aria-label",D("palette")),_c.list=Qv(),cm(),X("#palette").showModal(),i.focus()}function cm(){let i=X("#palette-in").value.trim().toLowerCase().split(/\s+/).filter(Boolean);Ds=_c.list.filter(e=>i.every(t=>e.words.includes(t))).slice(0,40),rs=0,X("#palette-out").replaceChildren(...Ds.map((e,t)=>{let n=ae("button",{type:"button",onclick:()=>hm(t)},ae("span",{textContent:e.name}),ae("small",{textContent:e.kind}));return n.setAttribute("role","option"),n.setAttribute("aria-selected",t===rs),n}),...Ds.length?[]:[ae("p",{textContent:D("none"),style:"padding:14px"})])}function hm(i){let e=Ds[i];X("#palette").close(),e?.run()}X("#palette-in").addEventListener("input",cm);X("#palette-in").addEventListener("keydown",i=>{if(i.key==="Enter")return i.preventDefault(),hm(rs);let e=(i.key==="ArrowDown")-(i.key==="ArrowUp");if(!e||!Ds.length)return;i.preventDefault();let t=X("#palette-out").children;t[rs].setAttribute("aria-selected",!1),rs=(rs+e+Ds.length)%Ds.length,t[rs].setAttribute("aria-selected",!0),t[rs].scrollIntoView({block:"nearest"})});var qn=X("#view"),Bs=new Map,Gt=null,Fi=null;qn.addEventListener("contextmenu",i=>i.preventDefault());qn.addEventListener("pointerdown",i=>{if(We!=="home"){if(qn.focus({preventScroll:!0}),innerWidth<760&&(X("#found").hidden=!0),tt)return rM(i);if(qn.setPointerCapture(i.pointerId),Bs.set(i.pointerId,i),Bs.size===2){eM(),Fi=um(),Gt=null;return}if(Gt={e:i,moved:0,x:i.clientX,y:i.clientY,pan:We==="map"?i.button===0:i.button>0,tap:i.button===0},We==="studio"&&vn==="select"&&lt.size&&!i.button&&!i.shiftKey){kr(i);let e=_e.hit(Nn);e&&lt.has(e.o.i)&&(Gt.drag={plane:new hn(new L(0,0,1),-e.point.z),from:e.point.clone(),before:Le})}}});var um=()=>{let[i,e]=[...Bs.values()];return{x:(i.clientX+e.clientX)/2,y:(i.clientY+e.clientY)/2,d:Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY),a:Math.atan2(e.clientY-i.clientY,e.clientX-i.clientX)}};function eM(){Gt?.drag&&Gt.moved>6&&(Le=Gt.drag.before,si(!1))}var Lu={studio:[3,260,700],map:[60,12500,9e3]};function Nu(i,e){let t=Re.dist*1.1/innerHeight,n=Math.sin(Re.yaw),s=Math.cos(Re.yaw),r=Lu[We]?.[2]||300,a=e/Math.max(.35,Math.sin(Re.pitch));Re.at.x=Math.max(-r,Math.min(r,Re.at.x+(i*n-a*s)*t)),Re.at.y=Math.max(-r,Math.min(r,Re.at.y+(-i*s-a*n)*t))}var dm=i=>{let[e,t]=Lu[We]||Lu.studio;Re.dist=Math.max(e,Math.min(t,Re.dist*i))};qn.addEventListener("pointermove",i=>{if(We==="home")return;if(tt)return aM(i);if(i.pointerType!=="touch"&&(hc=i,Gt||Xa()),!Bs.has(i.pointerId))return;if(Bs.set(i.pointerId,i),Fi){let n=um();if(Nu(n.x-Fi.x,n.y-Fi.y),dm(Fi.d/Math.max(1,n.d)),We==="map"){let s=n.a-Fi.a;Math.abs(s)<1&&(Re.yaw+=s)}Fi=n;return}if(!Gt)return;let e=i.clientX-Gt.x,t=i.clientY-Gt.y;if(Gt.moved+=Math.abs(e)+Math.abs(t),Gt.x=i.clientX,Gt.y=i.clientY,!(Gt.moved<7))if(Gt.drag){let n=new L,s=Gt.drag;if(kr(i),!Nn.ray.intersectPlane(s.plane,n))return;let r=cs===2?1:cs===1?.5:0,a=cc(n.x-s.from.x,r),o=cc(n.y-s.from.y,r);if(a===s.mx&&o===s.my)return;s.mx=a,s.my=o,Le=s.before.map(l=>lt.has(l.i)?{...l,x:l.x+a,y:l.y+o}:l),_e.sync(Yp()),zi()}else Gt.pan?Nu(e,t):(Re.yaw-=e*.0052,Re.pitch=Math.max(We==="map"?.16:.03,Math.min(1.55,Re.pitch+t*.0052)))});function fm(i){if(tt)return oM(i);if(!Bs.delete(i.pointerId))return;if(Fi){Bs.size||(Fi=null);return}let e=Gt;if(Gt=null,!(!e||i.type==="pointercancel")){if(e.moved<7){if(e.tap)if(We==="map"){kr(i);let t=Pe.pick(Nn.ray);t&&qa(t.x,t.y)}else qv(i)}else if(e.drag){let t=Le;Le=e.drag.before,Bi(t)}Xa()}}qn.addEventListener("pointerup",fm);qn.addEventListener("pointercancel",fm);qn.addEventListener("pointerleave",()=>{hc=null,mn&&(mn.visible=!1,_e.dirty=!0)});qn.addEventListener("wheel",i=>{i.preventDefault(),We!=="home"&&!tt&&dm(Math.exp(Math.sign(i.deltaY)*.14))},{passive:!1});addEventListener("keydown",i=>{let e=i.ctrlKey||i.metaKey;if(e&&i.code==="KeyK"&&!tt&&_e)return i.preventDefault(),document.querySelector("dialog[open]")?null:_c();if(We==="home"||!We||document.querySelector("dialog[open]")||i.target.closest?.("input,textarea,select"))return;Lt.add(i.code);let t=Fe.keys;if(tt){i.code==="Space"&&(i.preventDefault(),tt.jump=!0),i.code===t.door&&mm(),i.code==="Escape"&&Xu();return}if(We==="map"){i.code==="Escape"&&Dn(Wa?"studio":"home",!0);return}let n={[t.walk]:pm,[t.focus]:mc,[t.top]:ku.top,[t.measure]:()=>Vt("measure"),[t.up]:Us.up,[t.down]:Us.down,[t.turn]:()=>Fu(i.shiftKey?-15:90),Escape:()=>{lt.clear(),Vt("select")},Delete:Tu,Backspace:Tu},r=(e?{KeyZ:()=>i.shiftKey?za(os,vi):za(vi,os),KeyY:()=>za(os,vi),KeyD:Zp,KeyA:()=>{Vt("select"),lt=new Set(Le.map(a=>a.i)),zi(),ds()},KeyS:()=>{us(!0),ot(D("kept"))}}:n)[i.code];r&&(i.preventDefault(),r()),e&&Lt.clear()});addEventListener("keyup",i=>Lt.delete(i.code));addEventListener("blur",()=>Lt.clear());addEventListener("pagehide",()=>{We==="studio"&&us()});var Un={x:0,y:0,id:null},tM=new L(0,0,-1),kp=new L,nM=new L,iM=new L(0,0,1),yc=(i,e)=>Pe&&Pe.root.visible&&nt.site?Pe.ground(i,e):0;function pm(){Vt("select"),lt.clear(),zi(),Wu();let i=_i;_i=!1,_e.sync(Le);let e=Math.min(Re.dist,16),t=new L(Re.at.x+Math.cos(Re.yaw)*e,Re.at.y+Math.sin(Re.yaw)*e,Xn*hs+.1);tt={p:t,vz:0,yaw:Re.yaw+Math.PI,pitch:-.02,cut:i,open:new Set,fingers:new Map},t.z=xm(t.x,t.y,t.z+30,90)??yc(t.x,t.y),document.body.classList.toggle("touch",Ur),X("#studio").hidden=!0,X("#walk-ui").hidden=!1,_e.lines.visible=!1,Ur||qn.requestPointerLock?.()?.catch?.(()=>{})}function Xu(){let i=tt;tt=null,_i=i.cut,Un.x=Un.y=0,Lt.clear(),document.pointerLockElement&&document.exitPointerLock(),X("#studio").hidden=!1,X("#walk-ui").hidden=!0,_e.lines.visible=!0,Re.at.x=i.p.x,Re.at.y=i.p.y,Ge.at.copy(Re.at),si(!1)}document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&tt&&!Ur&&Xu()});X("#walk-out").addEventListener("click",Xu);X("#jump").addEventListener("pointerdown",()=>{tt&&(tt.jump=!0)});function sM(i){if(!tt.open.has(i.i))return i;let[e,,t,n]=Pr[i.p],s=i.r*zr,r=n?-.5:e,a=n?.5:0;return{...i,x:i.x+r*Math.cos(s)-a*Math.sin(s),y:i.y+r*Math.sin(s)+a*Math.cos(s),z:i.z+t,r:i.r+n}}function mm(){let i=null,e=2.6;for(let t of Le)if(Pr[t.p]){let n=Math.hypot(t.x-tt.p.x,t.y-tt.p.y,t.z-tt.p.z);n<e&&(e=n,i=t)}return i?(tt.open.has(i.i)?tt.open.delete(i.i):tt.open.add(i.i),_e.sync(Le.map(sM)),!0):!1}var Hp=(i,e,t)=>{t*=Fe.sens,tt.yaw-=i*t,tt.pitch=Math.max(-1.5,Math.min(1.5,tt.pitch-e*t*(Fe.invert?-1:1)))};function rM(i){if(i.pointerType!=="touch"){document.pointerLockElement||qn.requestPointerLock?.()?.catch?.(()=>{});return}tt.fingers.set(i.pointerId,{x:i.clientX,y:i.clientY,m:0})}function aM(i){if(document.pointerLockElement)return Hp(i.movementX,i.movementY,.0022);let e=tt.fingers.get(i.pointerId);if(e){let t=i.clientX-e.x,n=i.clientY-e.y;e.m+=Math.abs(t)+Math.abs(n),Hp(t,n,.006),e.x=i.clientX,e.y=i.clientY}}function oM(i){let e=tt.fingers.get(i.pointerId);tt.fingers.delete(i.pointerId),e&&e.m<7&&mm()}var zs=X("#stick");zs.addEventListener("pointerdown",i=>{zs.setPointerCapture(i.pointerId),Un.id=i.pointerId,gm(i)});zs.addEventListener("pointermove",i=>{i.pointerId===Un.id&&gm(i)});for(let i of["pointerup","pointercancel"])zs.addEventListener(i,()=>{Un.id=null,Un.x=Un.y=0,zs.firstElementChild.style.translate=""});function gm(i){let e=zs.getBoundingClientRect(),t=(i.clientX-e.left-e.width/2)/44,n=(i.clientY-e.top-e.height/2)/44,s=Math.max(1,Math.hypot(t,n));Un.x=t/s,Un.y=n/s,zs.firstElementChild.style.translate=`${Un.x*36}px ${Un.y*36}px`}function qu(i,e,t,n,s){Nn.set(nM.set(i,e,t),n),Nn.far=s;let r=_e.hit(Nn);return Nn.far=1/0,r}function xm(i,e,t,n){let s=yc(i,e),r=qu(i,e,t,tM,n);return r&&r.point.z>s?r.point.z:t-n<=s?s:null}function Gp(i,e){let t=Math.hypot(i,e);if(t<1e-5)return!1;kp.set(i/t,e/t,0);let n=kp.clone(),s=-n.y*.22,r=n.x*.22,a=tt.p;for(let o of[.62,1.5])for(let l of[-1,1]){let c=qu(a.x+s*l,a.y+r*l,a.z+o,n,t+.32);if(c&&Math.abs(c.normal.z)<.62)return!0}return!1}function lM(i){let e=tt,t=(Lt.has("KeyW")||Lt.has("ArrowUp"))-(Lt.has("KeyS")||Lt.has("ArrowDown"))-Un.y,n=(Lt.has("KeyD")||Lt.has("ArrowRight"))-(Lt.has("KeyA")||Lt.has("ArrowLeft"))+Un.x,s=Math.max(1,Math.hypot(t,n)),r=(Lt.has("ShiftLeft")?7.5:4.4)*Fe.speed*i/s,a=Math.cos(e.yaw),o=Math.sin(e.yaw),l=(t*a+n*o)*r,c=(t*o-n*a)*r;l&&!Gp(l,0)&&(e.p.x+=l),c&&!Gp(0,c)&&(e.p.y+=c);let h=xm(e.p.x,e.p.y,e.p.z+.55,.55+Math.max(.4,-e.vz*i+.05));if(h!==null&&e.vz<=0&&e.p.z-h<(e.air?.05-e.vz*i:.4))e.p.z=h,e.vz=0,e.air=!1,e.jump&&(e.vz=5.2,e.air=!0);else{e.air=!0,e.vz-=15*i,e.vz>0&&qu(e.p.x,e.p.y,e.p.z+1.6,iM,e.vz*i+.25)&&(e.vz=0),e.p.z+=e.vz*i;let u=yc(e.p.x,e.p.y);e.p.z<u&&(e.p.z=u,e.vz=0,e.air=!1)}e.jump=!1,e.eye=e.eye===void 0||Math.abs(e.eye-e.p.z)>1.2?e.p.z:e.eye+(e.p.z-e.eye)*Math.min(1,i*16),_e.camera.position.set(e.p.x,e.p.y,e.eye+1.68),_e.camera.lookAt(e.p.x+Math.cos(e.yaw)*Math.cos(e.pitch),e.p.y+Math.sin(e.yaw)*Math.cos(e.pitch),e.eye+1.68+Math.sin(e.pitch))}var Vp=0,Wp=0;function cM(i,e){let t=X("#home"),n=Math.max(0,Math.min(Oi.length-1,t.scrollTop/Math.max(1,innerHeight))),s=Math.min(Oi.length-2,Math.floor(n)),r=n-s,a=r*r*(3-2*r),o=Oi[s],l=Oi[s+1],c=(d,f)=>d+(f-d)*a,h=innerWidth<innerHeight?1.5:1;ac()||(Vp+=i*.022);let u=d=>d.at[0]+(d===Oi[1]?h>1?-2300:Xt.rtl?-4400:0:0);if(Re.at.set(c(u(o),u(l)),c(o.at[1],l.at[1]),c(o.at[2],l.at[2])),Re.yaw=c(o.yaw,l.yaw)+Math.sin(Vp)*.9,Re.pitch=c(o.pitch,l.pitch)+(h>1?.16:0),Re.dist=Math.exp(c(Math.log(o.dist),Math.log(l.dist)))*h,Pe&&e-Wp>500&&t.scrollTop<innerHeight*.6){Wp=e;let d=_e.camera.position,f=Pe.describe(d.x,d.y);X("#where").innerHTML=`<b>${Fr(f.water?f.zone:f.street)}</b>${f.water?"":Fr(f.zone)+"<br>"}${d.x.toFixed(1)}, ${d.y.toFixed(1)}, ${d.z.toFixed(1)}`}}function hM(i,e){let t=(Lt.has("KeyD")||Lt.has("ArrowRight"))-(Lt.has("KeyA")||Lt.has("ArrowLeft")),n=(Lt.has("KeyW")||Lt.has("ArrowUp"))-(Lt.has("KeyS")||Lt.has("ArrowDown"));(t||n)&&Nu(-t*i*620,n*i*620),We==="home"&&cM(i,e),We==="map"&&(Re.at.z=Math.max(0,Pe.height(Re.at.x,Re.at.y)));let s=ac()?1:1-Math.exp(-i*(We==="home"?2.6:We==="map"?7:16)),r=Ge.yaw+Ge.pitch+Ge.at.x+Ge.at.y+Ge.at.z,a=Ge.dist;Ge.at.lerp(Re.at,s),Ge.yaw+=(Re.yaw-Ge.yaw)*s,Ge.pitch+=(Re.pitch-Ge.pitch)*s,Ge.dist*=Math.pow(Re.dist/Ge.dist,s),Math.abs(r-(Ge.yaw+Ge.pitch+Ge.at.x+Ge.at.y+Ge.at.z))+Math.abs(a/Ge.dist-1)>1e-5&&(_e.dirty=!0);let o=Math.cos(Ge.pitch),l=Ge.at.x+Math.cos(Ge.yaw)*o*Ge.dist,c=Ge.at.y+Math.sin(Ge.yaw)*o*Ge.dist,h=Pe?We==="studio"?yc(l,c)+.6:Math.max(0,Pe.height(l,c))+40:.4;_e.camera.position.set(l,c,Math.max(h,Ge.at.z+Math.sin(Ge.pitch)*Ge.dist)),_e.camera.lookAt(Ge.at)}var Su=0,bu=0,wu=0,Xp=0;function Yu(){let i=We==="studio",e=tt?6:Ge.dist;_e.lines.material.uniforms.c.value.set(Ge.at.x,Ge.at.y),_e.scale(i?Pe?.root.visible?42e-5:.0042:Math.min(22e-5,.12/e),tt?.08:i?Math.min(1.2,Math.max(.12,e*.02)):Math.max(4,e*.03)),_e.render(tt?tt.p:Ge.at,tt?40:i?Ge.dist:60)}function _m(i){if(requestAnimationFrame(_m),document.hidden||Ls()===0&&We==="home"&&i-Su<30)return;let t=Math.min(.05,(i-Su)/1e3);Su=i,tt?lM(t):hM(t,i);let n=Pe?.root.visible&&Fe.cars&&!ac()&&(We!=="studio"||_e.dark>.15);if(Pe&&(_e.dirty||n||tt)&&(_e.camera.updateMatrixWorld(),Pe.update(ac()?0:t,_e.camera,We==="studio"?[900,2200,5200][Ls()]:Math.max([2600,6e3,12e3][Ls()],Ge.dist*(Ls()?1.5:1.1)))),(_e.dirty||tt||n)&&(_e.dirty=!1,Yu(),We==="map"&&Pe&&Kv(),gi?.b&&(yn.copy(gi.a).add(gi.b).multiplyScalar(.5).project(_e.camera),X("#ruler").style.transform=`translate(${(yn.x+1)/2*innerWidth}px,${(1-yn.y)/2*innerHeight}px) translate(-50%,-50%)`)),bu++,i-wu>500){let s=Math.round(bu*1e3/(i-wu));X("#fps").textContent=s+" FPS",Fe.quality==="auto"&&n&&s<24&&++Xp===8&&(_e.renderer.setPixelRatio(Math.max(.75,_e.renderer.getPixelRatio()*.7)),_e.size(innerWidth,innerHeight),Xp=3),bu=0,wu=i}}function as(){document.documentElement.style.setProperty("--accent",Fe.accent),document.documentElement.style.setProperty("--ui",Fe.ui),X("#fps").hidden=!Fe.fps,_e&&(_e.fov=Fe.fov,_e.quality(Ls()),_e.size(innerWidth,innerHeight),Ln&&zi())}async function uM(){let i=X("#bar"),e=a=>{X("#load-text").textContent=D(a),X("#load i").hidden=!0};Xt.now=Cs[Fe.lang]?Fe.lang:"en",document.documentElement.dir=Xt.rtl?"rtl":"ltr",as();try{if(!document.createElement("canvas").getContext("webgl2"))return e("gl")}catch{return e("gl")}let t=yp(yi).catch(()=>null);try{Wn=await _p(yi,a=>i.style.scale=a*.8+" 1")}catch{return e("net")}vt=Wn.pieces,ka=Object.keys(vt),Wn.slots.Q="marker",Wn.mats.marker=new Jt({color:15922422,transparent:!0,opacity:.55,roughness:.4,depthWrite:!1});try{_e=new Kl(qn,Wn,Ls()===0)}catch{return e("gl")}let n=await t;n&&(Pe=new jl(n,_e,Ls()),_e.attach(Pe),Hu()),i.style.scale="1 1",addEventListener("resize",()=>_e.size(innerWidth,innerHeight)),as(),uc();let s=localStorage.getItem("build");if(s){try{let a=JSON.parse(s);a.objects.length&&await Di.put({id:crypto.randomUUID(),name:Br(a.name),at:Date.now(),count:a.objects.length,thumb:"",data:a})}catch{}localStorage.removeItem("build")}X("#nav").hidden=!1,Dn("home"),Object.assign(Ge,{yaw:Oi[0].yaw-.4,pitch:.9,dist:5200}),Ge.at.set(...Oi[0].at);let r=await Jv();r&&await Fs(r),Is.forEach(a=>lm(a).catch(()=>{})),requestAnimationFrame(_m),setTimeout(()=>{X("#load").style.opacity=0,setTimeout(()=>X("#load").remove(),500)},200),n||ot(D("mapFail"))}uM();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
