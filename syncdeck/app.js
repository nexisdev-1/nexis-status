var _f=0,Ah=1,vf=2;var Va=1,Mf=2,zr=3,ps=0,sn=1,rn=2,Gs=0,kr=1,Vs=2,Rh=3,Ch=4,Sf=5;var Ws=100,bf=101,wf=102,Ef=103,Tf=104,Af=200,Rf=201,Cf=202,If=203,Ih=204,Ph=205,Pf=206,Lf=207,Nf=208,Df=209,Uf=210,Ff=211,Of=212,Bf=213,zf=214,Qo=0,el=1,tl=2,br=3,nl=4,il=5,sl=6,rl=7,Lh=0,kf=1,Hf=2,wi=0,Nh=1,Dh=2,Uh=3,Wa=4,Fh=5,Oh=6,Bh=7;var zh=300,Vi=301,ms=302,Xa=303,qa=304,An=1e3,Vn=1001,wr=1002,Tt=1003,Hr=1004;var $a=1005;var Bt=1006,Tl=1007;var In=1008;var vn=1009,kh=1010,Hh=1011,Gr=1012,Al=1013,oi=1014,Pn=1015,Ln=1016,Rl=1017,Cl=1018,Xs=1020,Gh=35902,Vh=35899,Wh=1021,Xh=1022,Nn=1023,_i=1026,Ei=1027,Vr=1028,Il=1029,gs=1030,Pl=1031;var Ll=1033,Ya=33776,Za=33777,Ja=33778,Ka=33779,Nl=35840,Dl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,kl=37488,Hl=37489,ja=37490,Gl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,$l=37812,Yl=37813,Zl=37814,Jl=37815,Kl=37816,jl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,Qa=36285,lc=36286;var Os=2300,Er=2301,Jo=2302,xh=2303,yh=2400,_h=2401,vh=2402;var Gf=3200;var cc=0,Vf=1,li="",tn="srgb",_a="srgb-linear",va="linear",gt="srgb";var Ko=7680;var Wf=519,Xf=512,qf=513,$f=514,qh=515,Yf=516,Zf=517,$h=518,Yh=519,Jf=35044;var Zh="300 es",Wn=2e3,Tr=2001;function ng(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ig={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ig.Float16Array=Float16Array);function sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=Ar("canvas");return i.style.display="block",i}var Dd={},Rr=null;function Jh(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function jf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=jf(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=jf(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xn(...i){let e=i.join(" ");e in Dd||(Dd[e]=!0,Be(...i))}function Qf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ep={[Qo]:Qo,[tl]:sl,[nl]:nl,[br]:il,[el]:el,[sl]:tl,[rl]:rl,[il]:br},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Mr=Math.PI/180,Cr=180/Math.PI;function Wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function rg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ag(i,e,t){return i!==e?(t-i)/(e-i):0}function ya(i,e,t){return(1-t)*i+t*e}function og(i,e,t,n){return ya(i,e,1-Math.exp(-t*n))}function lg(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function cg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ug(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dg(i,e){return i+Math.random()*(e-i)}function fg(i){return i*(.5-Math.random())}function pg(i){i!==void 0&&(Ud=i);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mg(i){return i*Mr}function gg(i){return i*Cr}function xg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _g(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function np(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fn={DEG2RAD:Mr,RAD2DEG:Cr,generateUUID:Wr,clamp:tt,euclideanModulo:Kh,mapLinear:rg,inverseLerp:ag,lerp:ya,damp:og,pingpong:lg,smoothstep:cg,smootherstep:hg,randInt:ug,randFloat:dg,randFloatSpread:fg,seededRandom:pg,degToRad:mg,radToDeg:gg,isPowerOfTwo:xg,ceilPowerOfTwo:yg,floorPowerOfTwo:eo,setQuaternionFromProperEuler:_g,normalize:np,denormalize:tp},ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*y;p<0&&(d=-d,f=-f,m=-m,y=-y,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),T=Math.sin(_);g=Math.sin(g*_)/T,o=Math.sin(o*_)/T,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+y*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new L,Fd=new _n,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=s[0],p=s[3],g=s[6],_=s[1],T=s[4],M=s[7],E=s[2],S=s[5],x=s[8];return r[0]=a*y+o*_+l*E,r[3]=a*p+o*T+l*S,r[6]=a*g+o*M+l*x,r[1]=c*y+h*_+u*E,r[4]=c*p+h*T+u*S,r[7]=c*g+h*M+u*x,r[2]=d*y+f*_+m*E,r[5]=d*p+f*T+m*S,r[8]=d*g+f*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new qe,Od=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:e,whitePoint:n,transfer:va,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var ot=vg();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,Ir=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=Ar("canvas")),ar.width=e.width,ar.height=e.height;let s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mg=0,Bi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zc(s[a].image)):r.push(Zc(s[a]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ir.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Sg=0,Jc=new L,nn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Bt,a=In,o=Nn,l=vn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Wr(),this.name="",this.source=new Bi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=zh;nn.DEFAULT_ANISOTROPY=1;var xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,E=(g+1)/2,S=(h+d)/4,x=(u+y)/4,v=(m+p)/4;return T>M&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,y,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d+y*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,wg)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ns.crossVectors(n,En),ns.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ns.crossVectors(n,En)),ns.normalize(),xo.crossVectors(En,ns),s[0]=ns.x,s[4]=xo.x,s[8]=En.x,s[1]=ns.y,s[5]=xo.y,s[9]=En.y,s[2]=ns.z,s[6]=xo.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],p=n[10],g=n[14],_=n[3],T=n[7],M=n[11],E=n[15],S=s[0],x=s[4],v=s[8],C=s[12],A=s[1],U=s[5],O=s[9],P=s[13],B=s[2],G=s[6],Y=s[10],z=s[14],Q=s[3],q=s[7],ee=s[11],pe=s[15];return r[0]=a*S+o*A+l*B+c*Q,r[4]=a*x+o*U+l*G+c*q,r[8]=a*v+o*O+l*Y+c*ee,r[12]=a*C+o*P+l*z+c*pe,r[1]=h*S+u*A+d*B+f*Q,r[5]=h*x+u*U+d*G+f*q,r[9]=h*v+u*O+d*Y+f*ee,r[13]=h*C+u*P+d*z+f*pe,r[2]=m*S+y*A+p*B+g*Q,r[6]=m*x+y*U+p*G+g*q,r[10]=m*v+y*O+p*Y+g*ee,r[14]=m*C+y*P+p*z+g*pe,r[3]=_*S+T*A+M*B+E*Q,r[7]=_*x+T*U+M*G+E*q,r[11]=_*v+T*O+M*Y+E*ee,r[15]=_*C+T*P+M*z+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],p=e[11],g=e[15],_=l*f-c*d,T=o*f-c*u,M=o*d-l*u,E=a*f-c*h,S=a*d-l*h,x=a*u-o*h;return t*(y*_-p*T+g*M)-n*(m*_-p*E+g*S)+s*(m*T-y*E+g*x)-r*(m*M-y*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],p=e[14],g=e[15],_=t*o-n*a,T=t*l-s*a,M=t*c-r*a,E=n*l-s*o,S=n*c-r*o,x=s*c-r*l,v=h*y-u*m,C=h*p-d*m,A=h*g-f*m,U=u*p-d*y,O=u*g-f*y,P=d*g-f*p,B=_*P-T*O+M*U+E*A-S*C+x*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=(o*P-l*O+c*U)*G,e[1]=(s*O-n*P-r*U)*G,e[2]=(y*x-p*S+g*E)*G,e[3]=(d*S-u*x-f*E)*G,e[4]=(l*A-a*P-c*C)*G,e[5]=(t*P-s*A+r*C)*G,e[6]=(p*M-m*x-g*T)*G,e[7]=(h*x-d*M+f*T)*G,e[8]=(a*O-o*A+c*v)*G,e[9]=(n*A-t*O-r*v)*G,e[10]=(m*S-y*M+g*_)*G,e[11]=(u*M-h*S-f*_)*G,e[12]=(o*C-a*U-l*v)*G,e[13]=(t*U-n*C+s*v)*G,e[14]=(y*T-m*E-p*_)*G,e[15]=(h*E-u*T+d*_)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,y=a*h,p=a*u,g=o*u,_=l*c,T=l*h,M=l*u,E=n.x,S=n.y,x=n.z;return s[0]=(1-(y+g))*E,s[1]=(f+M)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+g))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(m+T)*x,s[9]=(p-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,h=1/o,u=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Wn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Tr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Wn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Tr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new L,ti=new lt,bg=new L(0,0,0),wg=new L(1,1,1),ns=new L,xo=new L,En=new L,zd=new lt,kd=new _n,zi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eg=0,Hd=new L,lr=new _n,Li=new lt,yo=new L,ua=new L,Tg=new L,Ag=new _n,Gd=new L(1,0,0),Vd=new L(0,1,0),Wd=new L(0,0,1),Xd={type:"added"},Rg={type:"removed"},cr={type:"childadded",child:null},Kc={type:"childremoved",child:null},jc=!0,Qc=!0,Nt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new zi,n=new _n,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new qe}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(ua,yo,this.up):Li.lookAt(yo,ua,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Li),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),cr.child=e,this.dispatchEvent(cr),cr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rg),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=e}};Nt.DEFAULT_UP=new L(0,1,0);var Ot=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function eh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Kh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=eh(a,r,e+1/3),this.g=eh(a,r,e),this.b=eh(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ot.workingToColorSpace(un.copy(this),e),Math.round(tt(un.r*255,0,255))*65536+Math.round(tt(un.g*255,0,255))*256+Math.round(tt(un.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=tn){ot.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Ls),ni.s===0&&(ni.h=Ls.h),Ls.s===0&&(Ls.h=ni.h);let n=ya(ni.h,Ls.h,t),s=ya(ni.s,Ls.s,t),r=ya(ni.l,Ls.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ne;Ne.NAMES=ip;var Sa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ki=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new L,Ni=new L,th=new L,Di=new L,hr=new L,ur=new L,qd=new L,nh=new L,ih=new L,sh=new L,rh=new xt,ah=new xt,oh=new xt,Nr=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ni.subVectors(n,t),th.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ni),l=ii.dot(th),c=Ni.dot(Ni),h=Ni.dot(th),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return rh.setScalar(0),ah.setScalar(0),oh.setScalar(0),rh.fromBufferAttribute(e,t),ah.fromBufferAttribute(e,n),oh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rh,r.x),a.addScaledVector(ah,r.y),a.addScaledVector(oh,r.z),a}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ni.subVectors(e,t),ii.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,n),ur.subVectors(r,n),nh.subVectors(e,n);let l=hr.dot(nh),c=ur.dot(nh);if(l<=0&&c<=0)return t.copy(n);ih.subVectors(e,s);let h=hr.dot(ih),u=ur.dot(ih);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(hr,a);sh.subVectors(e,r);let f=hr.dot(sh),m=ur.dot(sh);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ur,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return qd.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(qd,o);let g=1/(p+y+d);return a=y*g,o=d*g,t.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(da),vo.subVectors(this.max,da),dr.subVectors(e.a,da),fr.subVectors(e.b,da),pr.subVectors(e.c,da),!lh(Ig,dr,fr,pr,vo)))return!1;is.subVectors(fr,dr),ss.subVectors(pr,fr),Ns.subVectors(dr,pr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ns.z,Ns.y,is.z,0,-is.x,ss.z,0,-ss.x,Ns.z,0,-Ns.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ns.y,Ns.x,0];return lh(t,dr,fr,pr,vo)?(Mo.crossVectors(is,ss),t=[Mo.x,Mo.y,Mo.z],lh(t,dr,fr,pr,vo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new L,new L,new L,new L,new L,new L,new L,new L],si=new L,_o=new Rn,dr=new L,fr=new L,pr=new L,is=new L,ss=new L,Ns=new L,da=new L,vo=new L,Mo=new L,Ds=new L,Ig=[1,0,0,0,1,0,0,0,1];function lh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vt=new L,So=new ke,Pg=0,Ke=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jf,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.array)}};var ba=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lg=new Rn,fa=new L,ch=new L,Mi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(ch)),this.expandByPoint(fa.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,Gn=new lt,hh=new Nt,mr=new L,Tn=new Rn,pa=new Rn,xi=new L,bo=new L,wo=new L,yt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ng(e)?wa:ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return hh.lookAt(e),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,Tn.min),wo.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(bo.addVectors(Tn.min,pa.min),wo.addVectors(Tn.max,pa.max),Tn.expandByPoint(bo),Tn.expandByPoint(wo)):(Tn.expandByPoint(pa.min),Tn.expandByPoint(pa.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xi.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(e,c),xi.add(mr)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let h=new L,u=new L,d=new L,f=new ke,m=new ke,y=new ke,p=new L,g=new L;function _(C,A,U){c[C]=c[A]=c[U]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,U),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(O),o[C].add(p),o[A].add(p),o[U].add(p),l[C].add(g),l[A].add(g),l[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,A=T.length;C<A;++C){let U=T[C],O=U.start,P=U.count;for(let B=O,G=Math.min(e.count,O+P);B<G;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new L,E=new L,S=new L,x=new L;function v(C){S.fromBufferAttribute(s,C),x.copy(S);let A=o[C];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,A);let O=E.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,O)}for(let C=0,A=n.count;C<A;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Ke(d,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uh=new L,Dg=new L,Ug=new qe,gn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uh.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fg=0,Si=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=kr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Ph,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new L,dh=new L,Eo=new L,To=new L,Bs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dh.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=To.dot(this.direction),l=-To.dot(Eo),c=To.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dh).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,y=t.y-a.y,p=t.z-a.z,g=n.x-a.x,_=n.y-a.y,T=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,v,C,A,U,O,P,B,G,Y,z,Q;if(M>=E&&M>=S?(C=l,O=u,G=m,Q=g,l>=0?(x=c,v=h,A=d,U=f,P=y,B=p,Y=_,z=T):(x=h,v=c,A=f,U=d,P=p,B=y,Y=T,z=_)):E>=S?(C=c,O=d,G=y,Q=_,c>=0?(x=h,v=l,A=f,U=u,P=p,B=m,Y=T,z=g):(x=l,v=h,A=u,U=f,P=m,B=p,Y=g,z=T)):(C=h,O=f,G=p,Q=T,h>=0?(x=l,v=c,A=u,U=d,P=m,B=y,Y=g,z=_):(x=c,v=l,A=d,U=u,P=y,B=m,Y=_,z=g)),C===0)return null;let q=x/C,ee=v/C,pe=1/C,Se=A-q*O,Qe=U-ee*O,J=P-q*G,me=B-ee*G,be=Y-q*Q,Oe=z-ee*Q,ve=be*me-Oe*J,Ye=Se*Oe-Qe*be,Ht=J*Qe-me*Se;if(s){if(ve<0||Ye<0||Ht<0)return null}else if((ve<0||Ye<0||Ht<0)&&(ve>0||Ye>0||Ht>0))return null;let He=ve+Ye+Ht;if(He===0)return null;let _t=pe*(ve*O+Ye*G+Ht*Q);return(He>0?_t<0:_t>0)?null:this.at(_t/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$d=new lt,Us=new Bs,Ao=new Mi,Yd=new L,Ro=new L,Co=new L,Io=new L,Zd=new L,Jd=new L,Kd=new L,Po=new ke,Lo=new ke,No=new ke,fh=new xt,Do=new xt,jd=new L,Uo=new L,vt=class extends Nt{constructor(e=new yt,t=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Do.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(fh.fromBufferAttribute(a[c],t),o?Do.addScaledVector(fh,u):Do.addScaledVector(fh.sub(n),u))}n.add(Do)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Ao.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Ao,Yd)===null||Us.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&($d.copy(r).invert(),Us.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,E=T;M<E;M+=3){let S=o.getX(M),x=o.getX(M+1),v=o.getX(M+2);s=Fo(this,g,e,n,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let _=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);s=Fo(this,a,e,n,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,E=T;M<E;M+=3){let S=M,x=M+1,v=M+2;s=Fo(this,g,e,n,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let _=p,T=p+1,M=p+2;s=Fo(this,a,e,n,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Og(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ps,o),l===null)return null;Uo.copy(o),Uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uo);return c<t.near||c>t.far?null:{distance:c,point:Uo.clone(),object:i}}function Fo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ro),i.getVertexAttribute("position",l,Co),i.getVertexAttribute("position",c,Io);let h=Og(i,e,t,n,Ro,Co,Io,jd);if(h){let u=new L;Nr.getBarycoord(jd,Ro,Co,Io,u),s&&(i.getVertexAttribute("uv",o,Po),i.getVertexAttribute("uv",l,Lo),i.getVertexAttribute("uv",c,No),h.uv=new ke().addScaledVector(Po,u.x).addScaledVector(Lo,u.y).addScaledVector(No,u.z)),r&&(i.getVertexAttribute("uv1",o,Po),i.getVertexAttribute("uv1",l,Lo),i.getVertexAttribute("uv1",c,No),h.uv1=new ke().addScaledVector(Po,u.x).addScaledVector(Lo,u.y).addScaledVector(No,u.z)),a&&(i.getVertexAttribute("normal",o,Zd),i.getVertexAttribute("normal",l,Jd),i.getVertexAttribute("normal",c,Kd),h.normal=new L().addScaledVector(Zd,u.x).addScaledVector(Jd,u.y).addScaledVector(Kd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Nr.getNormal(Ro,Co,Io,d.normal),h.face=d,h.barycoord=u}return h}var zs=class extends nn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Tt,h=Tt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ea=class extends Ke{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new lt,Qd=new lt,Oo=[],ef=new Rn,Bg=new lt,ma=new vt,ga=new Mi,bi=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ef.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ga.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Qd.multiplyMatrices(n,gr),ma.matrixWorld=Qd,ma.raycast(e,Oo);for(let a=0,o=Oo.length;a<o;a++){let l=Oo[a];l.instanceId=r,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,Vr,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new Mi,zg=new ke(.5,.5),Bo=new L,os=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],p=r[10],g=r[11],_=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-m,E-_).normalize(),s[1].setComponents(c+a,f+h,g+m,E+_).normalize(),s[2].setComponents(c+o,f+u,g+y,E+T).normalize(),s[3].setComponents(c-o,f-u,g-y,E-T).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,g-p,E-M).normalize();else if(s[4].setComponents(c-l,f-d,g-p,E-M).normalize(),t===Wn)s[5].setComponents(c+l,f+d,g+p,E+M).normalize();else if(t===Tr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=zg.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Bo.x=s.normal.x>0?e.max.x:e.min.x,Bo.y=s.normal.y>0?e.max.y:e.min.y,Bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new lt,ll=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new os),n[s].setFromProjectionMatrix(tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new os),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ri=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new L,hl=new L,nf=new lt,xa=new Bs,zo=new Mi,ph=new L,sf=new L,Dr=class extends Nt{constructor(e=new yt,t=new ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cl.fromBufferAttribute(t,s-1),hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cl.distanceTo(hl);e.setAttribute("lineDistance",new ut(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;nf.copy(s).invert(),xa.copy(e.ray).applyMatrix4(nf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=f,p=m-1;y<p;y+=c){let g=h.getX(y),_=h.getX(y+1),T=ko(this,e,xa,l,g,_,y);T&&t.push(T)}if(this.isLineLoop){let y=h.getX(m-1),p=h.getX(f),g=ko(this,e,xa,l,y,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=f,p=m-1;y<p;y+=c){let g=ko(this,e,xa,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=ko(this,e,xa,l,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ko(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(cl.fromBufferAttribute(o,s),hl.fromBufferAttribute(o,r),t.distanceSqToSegment(cl,hl,ph,sf)>n)return;ph.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ph);if(!(c<e.near||c>e.far))return{distance:c,point:sf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var rf=new L,af=new L,ls=class extends Dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rf.fromBufferAttribute(t,s),af.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rf.distanceTo(af);e.setAttribute("lineDistance",new ut(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ur=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new lt,Mh=new Bs,Ho=new Mi,Go=new L,cs=class extends Nt{constructor(e=new yt,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;of.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(of);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,y=f;m<y;m++){let p=c.getX(m);Go.fromBufferAttribute(u,p),lf(Go,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,y=f;m<y;m++)Go.fromBufferAttribute(u,m),lf(Go,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lf(i,e,t,n,s,r,a){let o=Mh.distanceSqToPoint(i);if(o<t){let l=new L;Mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var hs=class extends nn{constructor(e=[],t,n,s,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ta=class extends nn{constructor(e=[],t=Vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Aa=class extends nn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends nn{constructor(e,t,n=oi,s,r,a,o=Tt,l=Tt,c,h=_i,u=1){if(h!==_i&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ra=class extends Hi{constructor(e,t=oi,n=Vi,s,r,a=Tt,o=Tt,l,c=_i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function m(y,p,g,_,T,M,E,S,x,v,C){let A=M/x,U=E/v,O=M/2,P=E/2,B=S/2,G=x+1,Y=v+1,z=0,Q=0,q=new L;for(let ee=0;ee<Y;ee++){let pe=ee*U-P;for(let Se=0;Se<G;Se++){let Qe=Se*A-O;q[y]=Qe*_,q[p]=pe*T,q[g]=B,c.push(q.x,q.y,q.z),q[y]=0,q[p]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(Se/x),u.push(1-ee/v),z+=1}}for(let ee=0;ee<v;ee++)for(let pe=0;pe<x;pe++){let Se=d+pe+G*ee,Qe=d+pe+G*(ee+1),J=d+(pe+1)+G*(ee+1),me=d+(pe+1)+G*ee;l.push(Se,Qe,me),l.push(Qe,J,me),Q+=6}o.addGroup(f,Q,C),f+=Q,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ia=class i extends yt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,y=s+1,p=new L,g=new L;for(let _=0;_<=m;_++){let T=0,M=0,E=0,S=0;if(_<=n){let C=_/n,A=C*Math.PI/2;M=-h-e*Math.cos(A),E=e*Math.sin(A),S=-e*Math.cos(A),T=C*u}else if(_<=n+r){let C=(_-n)/r;M=-h+C*t,E=e,S=0,T=u+C*d}else{let C=(_-n-r)/n,A=C*Math.PI/2;M=h+e*Math.sin(A),E=e*Math.cos(A),S=e*Math.sin(A),T=u+d+C*u}let x=Math.max(0,Math.min(1,T/f)),v=0;_===0?v=-.5/s:_===m&&(v=.5/s);for(let C=0;C<=s;C++){let A=C/s,U=A*Math.PI*2,O=Math.sin(U),P=Math.cos(U);g.x=-E*P,g.y=M,g.z=E*O,o.push(g.x,g.y,g.z),p.set(-E*P,S,E*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+v,x)}if(_>0){let C=(_-1)*y;for(let A=0;A<s;A++){let U=C+A,O=C+A+1,P=_*y+A,B=_*y+A+1;a.push(U,O,P),a.push(O,B,P)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Gi=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],p=n/2,g=0;_(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function _(){let M=new L,E=new L,S=0,x=(t-e)/n;for(let v=0;v<=r;v++){let C=[],A=v/r,U=A*(t-e)+e;for(let O=0;O<=s;O++){let P=O/s,B=P*l+o,G=Math.sin(B),Y=Math.cos(B);E.x=U*G,E.y=-A*n+p,E.z=U*Y,u.push(E.x,E.y,E.z),M.set(G,x,Y).normalize(),d.push(M.x,M.y,M.z),f.push(P,1-A),C.push(m++)}y.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let A=y[C][v],U=y[C+1][v],O=y[C+1][v+1],P=y[C][v+1];(e>0||C!==0)&&(h.push(A,U,P),S+=3),(t>0||C!==r-1)&&(h.push(U,O,P),S+=3)}c.addGroup(g,S,0),g+=S}function T(M){let E=m,S=new ke,x=new L,v=0,C=M===!0?e:t,A=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let U=m;for(let O=0;O<=s;O++){let B=O/s*l+o,G=Math.cos(B),Y=Math.sin(B);x.x=C*Y,x.y=p*A,x.z=C*G,u.push(x.x,x.y,x.z),d.push(0,A,0),S.x=G*.5+.5,S.y=Y*.5*A+.5,f.push(S.x,S.y),m++}for(let O=0;O<s;O++){let P=E+O,B=U+O;M===!0?h.push(B,B+1,P):h.push(B+1,B,P),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class i extends Gi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ul=class i extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new L,M=new L,E=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],T),f(t[S+1],M),f(t[S+2],E),l(T,M,E,_)}function l(_,T,M,E){let S=E+1,x=[];for(let v=0;v<=S;v++){x[v]=[];let C=_.clone().lerp(M,v/S),A=T.clone().lerp(M,v/S),U=S-v;for(let O=0;O<=U;O++)O===0&&v===S?x[v][O]=C:x[v][O]=C.clone().lerp(A,O/U)}for(let v=0;v<S;v++)for(let C=0;C<2*(S-v)-1;C++){let A=Math.floor(C/2);C%2===0?(d(x[v][A+1]),d(x[v+1][A]),d(x[v][A])):(d(x[v][A+1]),d(x[v+1][A+1]),d(x[v+1][A]))}}function c(_){let T=new L;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(_),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let _=new L;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let M=p(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(M,1-E)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],M=a[_+2],E=a[_+4],S=Math.max(T,M,E),x=Math.min(T,M,E);S>.9&&x<.1&&(T<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let M=_*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function m(){let _=new L,T=new L,M=new L,E=new L,S=new ke,x=new ke,v=new ke;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),E.copy(_).add(T).add(M).divideScalar(3);let U=p(E);y(S,A+0,_,U),y(x,A+2,T,U),y(v,A+4,M,U)}}function y(_,T,M,E){E<0&&_.x===1&&(a[T]=_.x-1),M.x===0&&M.z===0&&(a[T]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Vo=new L,Wo=new L,mh=new L,Xo=new Nr,La=class extends yt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Mr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:p,c:g}=Xo;if(y.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Xo.getNormal(mh),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let T=(_+1)%3,M=u[_],E=u[T],S=Xo[h[_]],x=Xo[h[T]],v=`${M}_${E}`,C=`${E}_${M}`,A=d.get(C);A?(mh.dot(A.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(x.x,x.y,x.z)),d.set(C,null)):d.has(v)||d.set(v,{index0:c[_],index1:c[T],normal:mh.clone()})}}for(let m of d.values())if(m){let{index0:y,index1:p}=m;Vo.fromBufferAttribute(o,y),Wo.fromBufferAttribute(o,p),f.push(Vo.x,Vo.y,Vo.z),f.push(Wo.x,Wo.y,Wo.z)}this.setAttribute("position",new ut(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Na=class i extends ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ai=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let _=g*d-a;for(let T=0;T<c;T++){let M=T*u-r;m.push(M,-_,0),y.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let T=_+c*g,M=_+c*(g+1),E=_+1+c*(g+1),S=_+1+c*g;f.push(T,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ks=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let _=[],T=g/n,M=a+T*o,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let C=v/t,A=s+C*r;u.x=-S*Math.cos(A),u.y=E,u.z=S*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(C+x,1-T),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let T=h[g][_+1],M=h[g][_],E=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&f.push(T,M,S),(g!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cf(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=qs(i[t]);for(let s in n)e[s]=n[s]}return e}function cf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var hc={clone:qs,merge:pn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fl=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _h:r=e,o=2*t-n;break;case vh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:a=e,l=2*n-t;break;case vh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,p=y*m,g=-d*p+2*d*y-d*m,_=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,T=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+T*a[l+E]+M*a[u+E];return r}},gl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},xl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends us{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),y=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let y=a[c+m],p=a[l+m],g=f*d+m*2,_=u[g],T=u[g+1],M=e*d+m*2,E=h[M],S=h[M+1],x=Wg(n,t,_,E,s);r[m]=sp(x,y,T,S,p)}return r}};function sp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=sp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qo(e.settings)&&(n.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case Er:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qo(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qo(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Er;var ds=class extends Cn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Os;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var vl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="number";var Ml=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Da=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Cn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Os;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Sl.prototype.ValueTypeName="vector";var jo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(df(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!df(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function df(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new bl,Fr=class{constructor(e){this.manager=e!==void 0?e:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=new WeakMap,wl=class extends Fr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=yr.get(a);u===void 0&&(u=[],yr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ar("img");function l(){h(),t&&t(this);let u=yr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}yr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),jo.remove(`image:${e}`);let d=yr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ua=class extends Fr{constructor(e){super(e)}load(e,t,n,s){let r=new nn,a=new wl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Or=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gh=new lt,ff=new L,pf=new L,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$o=new L,Yo=new _n,yi=new L,Ba=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($o,Yo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Yo,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($o,Yo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Yo,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new L,mf=new ke,gf=new ke,dn=class extends Ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Sh=class extends Oa{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},za=class extends Or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends Ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends Oa{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _r=-90,vr=1,Br=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(_r,vr,e,t);s.layers=this.layers,this.add(s);let r=new dn(_r,vr,e,t);r.layers=this.layers,this.add(r);let a=new dn(_r,vr,e,t);a.layers=this.layers,this.add(a);let o=new dn(_r,vr,e,t);o.layers=this.layers,this.add(o);let l=new dn(_r,vr,e,t);l.layers=this.layers,this.add(l);let c=new dn(_r,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},El=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",Xg=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",qg="[^"+eu.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",tu),Yg=/(WCOD+)?/.source.replace("WCOD",qg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),Kg=new RegExp("^"+$g+Yg+Zg+Jg+"$"),jg=["material","materials","bones","map"],Zo=["__proto__","constructor","prototype"],wh=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zo.includes(n)||Zo.includes(t.objectIndex)||Zo.includes(s)||Zo.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=wh;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qM=new Float32Array(1);var xf=new lt,Ha=class{constructor(e,t,n=0,s=1/0){this.ray=new Bs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xf),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(yf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eh(e[s],this,n,t);return n.sort(yf),n}};function yf(i,e){return i.distance-e.distance}function Eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Eh(r[a],e,t,!0)}}var Th=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Ga=class extends ls{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new yt;r.setIndex(new Ke(n,1)),r.setAttribute("position",new ut(s,3)),super(r,new ri({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function nu(i,e,t,n){let s=Qg(n);switch(t){case Wh:return i*e;case Vr:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case gs:return i*e*2/s.components*s.byteLength;case Pl:return i*e*2/s.components*s.byteLength;case Xh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Ll:return i*e*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Nl:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:case kl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:case ja:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ac:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qg(i){switch(i){case vn:case kh:return{byteLength:1,components:1};case Gr:case Hh:case Ln:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case oi:case Al:case Pn:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ap(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let y=d[f],p=d[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q0=`#ifdef USE_ANISOTROPY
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,j0=`uniform sampler2D dfgLUT;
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
}`,Q0=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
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
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ty=`uniform sampler2D t2D;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform float backgroundBlurriness;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define LAMBERT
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
}`,yy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,vy=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,Sy=`#define PHONG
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
}`,by=`#define PHONG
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
}`,wy=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Ry=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,Ly=`uniform float rotation;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:_0,color_fragment:v0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:b0,common:w0,defaultnormal_vertex:E0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:I0,colorspace_pars_fragment:P0,envmap_fragment:L0,envmap_common_pars_fragment:N0,envmap_pars_fragment:D0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:k0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:$0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:J0,lights_physical_fragment:K0,lights_physical_pars_fragment:j0,lights_fragment_begin:Q0,lights_fragment_maps:ex,lights_fragment_end:tx,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:hx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:dx,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:yx,normal_fragment_maps:_x,normal_pars_fragment:vx,normal_pars_vertex:Mx,normal_vertex:Sx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Rx,packing:Cx,premultiplied_alpha_fragment:Ix,project_vertex:Px,dithering_fragment:Lx,dithering_pars_fragment:Nx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:zx,skinbase_vertex:kx,skinning_pars_vertex:Hx,skinning_vertex:Gx,skinnormal_vertex:Vx,specularmap_fragment:Wx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:$x,transmission_fragment:Yx,transmission_pars_fragment:Zx,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:jx,worldpos_vertex:Qx,background_vert:ey,background_frag:ty,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:ay,depth_frag:oy,distance_vert:ly,distance_frag:cy,equirect_vert:hy,equirect_frag:uy,linedashed_vert:dy,linedashed_frag:fy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:yy,meshmatcap_frag:_y,meshnormal_vert:vy,meshnormal_frag:My,meshphong_vert:Sy,meshphong_frag:by,meshphysical_vert:wy,meshphysical_frag:Ey,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Ry,points_frag:Cy,shadow_vert:Iy,shadow_frag:Py,sprite_vert:Ly,sprite_frag:Ny},io=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Gs});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===In&&(t.minFilter=Bt),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Br(1,10,null),this._boxMesh=new vt(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Vi||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(i,e,t){return new io(i,{minFilter:In,generateMipmaps:e,type:Ln,colorSpace:_a,depthBuffer:t})}function $r(i,e,t){return new yn({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:sn,blending:Gs,depthTest:!1,depthWrite:!1})}function ap(i){return $r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function op(i){return $r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dy=256,lp=256,Uy=512,ru=class{constructor(e){this._cubeMapGenerator=new fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(eo(6/r),16),Dy),o=Math.min(2*a,lp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pc(a,!1,!1),n.texture.minFilter=Bt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Vi||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eo(s),lp),Uy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fy(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ai={basic:{uniforms:pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:pn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:pn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:pn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:pn([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:pn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:pn([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:pn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:pn([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:pn([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:pn([ye.lights,ye.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ai.physical={uniforms:pn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var uc={r:0,b:0,g:0},Oy=new lt,Rp=new qe;Rp.set(-1,0,0,0,1,0,0,0,1);function By(i,e,t,n,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Vi||x===ms||x===Xa||x===qa)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=e.get(S)}return S}function p(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let v=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==v){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new ru(i)),x.renderTarget=m.fromTexture(S,v,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function g(E){let S=!1,x=y(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new vt(new zt(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:qs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=ot.getTransfer(x.colorSpace)!==gt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new vt(new ai(2,2),new yn({name:"BackgroundMaterial",uniforms:qs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,S){E.getRGB(uc,Qh(i)),t.buffers.color.setClear(uc.r,uc.g,uc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:g,addToRenderList:_,dispose:M}}function zy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,O,P,B,G){let Y=!1,z=u(U,B,P,O);r!==z&&(r=z,c(r.object)),Y=f(U,B,P,G),Y&&m(U,B,P,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(U,O,P,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,O,P,B){let G=B.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let z=U.isInstancedMesh===!0?U.id:0,Q=Y[z];Q===void 0&&(Q={},Y[z]=Q);let q=Q[P.id];q===void 0&&(q={},Q[P.id]=q);let ee=q[G];return ee===void 0&&(ee=d(l()),q[G]=ee),ee}function d(U){let O=[],P=[],B=[];for(let G=0;G<t;G++)O[G]=0,P[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:U,attributes:{},index:null}}function f(U,O,P,B){let G=r.attributes,Y=O.attributes,z=0,Q=P.getAttributes();for(let q in Q)if(Q[q].location>=0){let pe=G[q],Se=Y[q];if(Se===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor)),pe===void 0||pe.attribute!==Se||Se&&pe.data!==Se.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function m(U,O,P,B){let G={},Y=O.attributes,z=0,Q=P.getAttributes();for(let q in Q)if(Q[q].location>=0){let pe=Y[q];pe===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(pe=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(pe=U.instanceColor));let Se={};Se.attribute=pe,pe&&pe.data&&(Se.data=pe.data),G[q]=Se,z++}r.attributes=G,r.attributesNum=z,r.index=B}function y(){let U=r.newAttributes;for(let O=0,P=U.length;O<P;O++)U[O]=0}function p(U){g(U,0)}function g(U,O){let P=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;P[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),G[U]!==O&&(i.vertexAttribDivisor(U,O),G[U]=O)}function _(){let U=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==U[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function T(U,O,P,B,G,Y,z){z===!0?i.vertexAttribIPointer(U,O,P,G,Y):i.vertexAttribPointer(U,O,P,B,G,Y)}function M(U,O,P,B){y();let G=B.attributes,Y=P.getAttributes(),z=O.defaultAttributeValues;for(let Q in Y){let q=Y[Q];if(q.location>=0){let ee=G[Q];if(ee===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let pe=ee.normalized,Se=ee.itemSize,Qe=e.get(ee);if(Qe===void 0)continue;let J=Qe.buffer,me=Qe.type,be=Qe.bytesPerElement,Oe=me===i.INT||me===i.UNSIGNED_INT||ee.gpuType===Al;if(ee.isInterleavedBufferAttribute){let ve=ee.data,Ye=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Ht=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let He=0;He<q.locationSize;He++)g(q.location+He,ve.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let He=0;He<q.locationSize;He++)p(q.location+He);i.bindBuffer(i.ARRAY_BUFFER,J);for(let He=0;He<q.locationSize;He++)T(q.location+He,Se/q.locationSize,me,pe,Ye*be,(Ht+Se/q.locationSize*He)*be,Oe)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve,ee.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<q.locationSize;ve++)p(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ve=0;ve<q.locationSize;ve++)T(q.location+ve,Se/q.locationSize,me,pe,Se*be,Se/q.locationSize*ve*be,Oe)}}else if(z!==void 0){let pe=z[Q];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(q.location,pe);break;case 3:i.vertexAttrib3fv(q.location,pe);break;case 4:i.vertexAttrib4fv(q.location,pe);break;default:i.vertexAttrib1fv(q.location,pe)}}}}_()}function E(){C();for(let U in n){let O=n[U];for(let P in O){let B=O[P];for(let G in B){let Y=B[G];for(let z in Y)h(Y[z].object),delete Y[z];delete B[G]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let P in O){let B=O[P];for(let G in B){let Y=B[G];for(let z in Y)h(Y[z].object),delete Y[z];delete B[G]}}delete n[U.id]}function x(U){for(let O in n){let P=n[O];for(let B in P){let G=P[B];if(G[U.id]===void 0)continue;let Y=G[U.id];for(let z in Y)h(Y[z].object),delete Y[z];delete G[U.id]}}}function v(U){for(let O in n){let P=n[O],B=U.isInstancedMesh===!0?U.id:0,G=P[B];if(G!==void 0){for(let Y in G){let z=G[Y];for(let Q in z)h(z[Q].object),delete z[Q];delete G[Y]}delete P[B],Object.keys(P).length===0&&delete n[O]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function ky(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Nn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==vn&&x!==Pn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:S}}function Gy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,T=_*4,M=g.clippingState||null;l.value=M,M=h(m,d,T,f);for(let E=0;E!==T;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,M=f;T!==y;++T,M+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var cp=256,Vy=3,Wy=20,Cp=256,Ip=16,Xy=3,qy=new L,$y=new Ne,qr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=qy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor($y));let p=new Br(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,eo(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===ms?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),n=Math.log2(e)-Vy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yy(),this._integrationMaterial=Zy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ip);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Xy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Yy(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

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
	`)}function Zy(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function Jy(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wy}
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
	`)}function Ky(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xa||f===qa)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new io(m.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Xa||f===qa,y=f===Vi||f===ms;if(m||y){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new qr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return m&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new qr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Xa?d.mapping=Vi:f===qa&&(d.mapping=ms),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function jy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function Qy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function u(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=y!==null?y.count:p.count-1,T=p.count>=65535?wa:ba,M=new T(Math.ceil(_/3)*6,1),E=M.array;if(y!==null){let x=y.array;g=y.version;for(let v=0,C=0;v<_;v+=3){let A=x[v+0],U=x[v+1],O=x[v+2];E[C++]=A,E[C++]=U,E[C++]=U,E[C++]=O,E[C++]=O,E[C++]=A}}else{g=p.version;for(let x=0,v=0;x<_;x+=3){let C=x+0,A=x+1,U=x+2;E[v++]=C,E[v++]=A,E[v++]=A,E[v++]=U,E[v++]=U,E[v++]=C}}M.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,M)}function d(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function e_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n_(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),y===!0&&(T=3);let M=o.attributes.position.count*T,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*E*4*u),x=new Ma(S,M,E,u);x.type=Pn,x.needsUpdate=!0;let v=T*4;for(let A=0;A<u;A++){let U=p[A],O=g[A],P=_[A],B=M*E*4*A;for(let G=0;G<U.count;G++){let Y=G*v;f===!0&&(s.fromBufferAttribute(U,G),S[B+Y+0]=s.x,S[B+Y+1]=s.y,S[B+Y+2]=s.z,S[B+Y+3]=0),m===!0&&(s.fromBufferAttribute(O,G),S[B+Y+4]=s.x,S[B+Y+5]=s.y,S[B+Y+6]=s.z,S[B+Y+7]=0),y===!0&&(s.fromBufferAttribute(P,G),S[B+Y+8]=s.x,S[B+Y+9]=s.y,S[B+Y+10]=s.z,S[B+Y+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ke(M,E)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function i_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var s_={[Nh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Bh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function r_(i,e,t,n,s,r){let a=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new yt;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new vt(h,u),f=new Hs(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,_=null,T=[],M=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let v=0;v<T.length;v++){let C=T[v];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;let x=a.width,v=a.height;T.length>0&&o===null&&(o=new xn(x,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new xn(x,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Hi(x,v),r===!0&&(c.format=Ei,c.type=Xs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<T.length;A++){let U=T[A];U.setSize&&U.setSize(x,v),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===wi&&T.length===0)return!1;if(_=x,x!==null){let v=x.width,C=x.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=wi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,p=!0;let x=performance.now(),v=(x-E)/1e3;E=x;let C=a,A=o;for(let U=0;U<T.length;U++){let O=T[U];O.enabled!==!1&&(O.render(S,A,C,v),O.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,u.defines={},ot.getTransfer(m)===gt&&(u.defines.SRGB_TRANSFER="");let U=s_[y];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Pp=new nn,Lp=new Hi(1,1),Np=new Ra(1),Dp=new Ma,Up=new ol,Fp=new Ta,hp=[],up=[],dp=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=up[e];t===void 0&&(t=new Int32Array(e),up[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function a_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function h_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;pp.set(n),i.uniformMatrix2fv(this.addr,!1,pp),Zt(t,n)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;fp.set(n),i.uniformMatrix3fv(this.addr,!1,fp),Zt(t,n)}}function d_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;dp.set(n),i.uniformMatrix4fv(this.addr,!1,dp),Zt(t,n)}}function f_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function x_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function xc(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function M_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc(Lp):r=Pp,t.setTexture2D(e||r,s)}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Up,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(Np):r=Fp,t.setTextureCube(e||r,s)}function w_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dp,s)}function E_(i){switch(i){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return y_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return w_}}function T_(i,e){i.uniform1fv(this.addr,e)}function A_(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function R_(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function C_(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function I_(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function P_(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L_(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N_(i,e){i.uniform1iv(this.addr,e)}function D_(i,e){i.uniform2iv(this.addr,e)}function U_(i,e){i.uniform3iv(this.addr,e)}function F_(i,e){i.uniform4iv(this.addr,e)}function O_(i,e){i.uniform1uiv(this.addr,e)}function B_(i,e){i.uniform2uiv(this.addr,e)}function z_(i,e){i.uniform3uiv(this.addr,e)}function k_(i,e){i.uniform4uiv(this.addr,e)}function H_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xc(Lp):a=Pp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function G_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Up,r[a])}function V_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xc(Np):a=Fp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function W_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dp,r[a])}function X_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return I_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return N_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X_(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function mp(i,e){i.seq.push(e),i.map[e.id]=e}function q_(i,e,t){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),a=iu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mp(t,c===void 0?new au(o,i,e):new ou(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new lu(o),mp(t,u)),t=u}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $_=37297,Y_=0;function Z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var xp=new qe;function J_(i){ot._getMatrix(xp,ot.workingColorSpace,i);let e=`mat3( ${xp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Z_(i.getShaderSource(e),o)}else return r}function K_(i,e){let t=J_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j_={[Nh]:"Linear",[Dh]:"Reinhard",[Uh]:"Cineon",[Wa]:"ACESFilmic",[Oh]:"AgX",[Bh]:"Neutral",[Fh]:"Custom"};function Q_(i,e){let t=j_[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new L;function ev(){ot.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function no(i){return i!==""}function _p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(sv,rv)}function rv(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(i){return i.replace(av,ov)}function ov(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var lv={[Va]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function cv(i){return lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[ms]:"ENVMAP_MODE_REFRACTION"};function uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dv={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dv[i.combine]||"ENVMAP_BLENDING_NONE"}function pv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(t),u=fv(t),d=tv(t),f=nv(r),m=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),p.length>0&&(p+=`
`)):(y=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?je.tonemapping_pars_fragment:"",t.toneMapping!==wi?Q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),a=cu(a),a=_p(a,t),a=vp(a,t),o=cu(o),o=_p(o,t),o=vp(o,t),a=Mp(a),o=Mp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+y+a,T=g+p+o,M=gp(s,s.VERTEX_SHADER,_),E=gp(s,s.FRAGMENT_SHADER,T);s.attachShader(m,M),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",B=U.trim(),G=O.trim(),Y=P.trim(),z=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let q=yp(s,M,"vertex"),ee=yp(s,E,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+q+`
`+ee)}else B!==""?Be("WebGLProgram: Program Info Log:",B):(G===""||Y==="")&&(Q=!1);Q&&(A.diagnostics={runnable:z,programLog:B,vertexShader:{log:G,prefix:y},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(M),s.deleteShader(E),x=new Xr(s,m),v=iv(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,$_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var mv=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(i){return i===gs||i===ja||i===Qa}function xv(i,e,t,n,s,r){let a=new Pr,o=new hu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,C,A,U,O){let P=A.fog,B=U.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||G,Y),Q=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=ee!==void 0?ee.length:0,Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let Qe,J,me,be;if(Q){let xe=Ai[Q];Qe=xe.vertexShader,J=xe.fragmentShader}else{Qe=x.vertexShader,J=x.fragmentShader;let xe=o.getVertexShaderStage(x),Je=o.getFragmentShaderStage(x);o.update(x,xe,Je),me=xe.id,be=Je.id}let Oe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ye=U.isInstancedMesh===!0,Ht=U.isBatchedMesh===!0,He=!!x.map,_t=!!x.matcap,Rt=!!z,rt=Rt&&z.isPMREMTexture===!0,Qt=!!x.aoMap,Ut=!!x.lightMap,Bn=!!x.bumpMap&&x.wireframe===!1,Ct=!!x.normalMap,jn=!!x.displacementMap,en=!!x.emissiveMap,wn=!!x.metalnessMap,zn=!!x.roughnessMap,kn=x.anisotropy>0,F=x.clearcoat>0,Hn=x.diffuseRoughness>0,It=x.dispersion>0,Pt=x.retroreflectivity>0,ce=x.iridescence>0,Xt=x.sheen>0,Ge=x.transmission>0,$e=kn&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,te=Hn&&!!x.diffuseRoughnessMap,j=ce&&!!x.iridescenceMap,ae=ce&&!!x.iridescenceThicknessMap,he=Xt&&!!x.sheenColorMap,Z=Xt&&!!x.sheenRoughnessMap,K=!!x.specularMap,oe=!!x.specularColorMap,we=!!x.specularIntensityMap,I=Ge&&!!x.transmissionMap,$=Ge&&!!x.thicknessMap,ne=!!x.gradientMap,se=!!x.alphaMap,fe=x.alphaTest>0,ge=!!x.alphaHash,Ve=!!x.extensions,ie=wi;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ze=rt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pe={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:J,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ht,batchingColor:Ht&&U._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&U.instanceColor!==null,instancingMorph:Ye&&U.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:_t,envMap:Rt,envMapMode:Rt&&z.mapping,envMapPMREM:rt,envMapMaxLod:rt?Ze.length-1:null,envMapSize:rt?Ze[0].width:null,aoMap:Qt,lightMap:Ut,bumpMap:Bn,normalMap:Ct,displacementMap:jn,emissiveMap:en,normalMapObjectSpace:Ct&&x.normalMapType===Vf,normalMapTangentSpace:Ct&&x.normalMapType===cc,packedNormalMap:Ct&&x.normalMapType===cc&&gv(x.normalMap.format),metalnessMap:wn,roughnessMap:zn,anisotropy:kn,anisotropyMap:$e,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Hn,diffuseRoughnessMap:te,dispersion:It,retroreflection:Pt,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:ae,sheen:Xt,sheenColorMap:he,sheenRoughnessMap:Z,specularMap:K,specularColorMap:oe,specularIntensityMap:we,transmission:Ge,transmissionMap:I,thicknessMap:$,gradientMap:ne,opaque:x.transparent===!1&&x.blending===kr&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:fe,alphaHash:ge,combine:x.combine,mapUv:He&&f(x.map.channel),aoMapUv:Qt&&f(x.aoMap.channel),lightMapUv:Ut&&f(x.lightMap.channel),bumpMapUv:Bn&&f(x.bumpMap.channel),normalMapUv:Ct&&f(x.normalMap.channel),displacementMapUv:jn&&f(x.displacementMap.channel),emissiveMapUv:en&&f(x.emissiveMap.channel),metalnessMapUv:wn&&f(x.metalnessMap.channel),roughnessMapUv:zn&&f(x.roughnessMap.channel),anisotropyMapUv:$e&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:we&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:se&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ct||kn),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(He||se),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Se,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:en&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||Ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(v,x),g(v,x)),v.push(x.customProgramCacheKey),v.join()}function p(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let v=d[x.type],C;if(v){let A=Ai[v];C=hc.clone(A.uniforms)}else C=x.uniforms;return C}function T(x,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new pv(i,v,x,s),c.push(C),h.set(v,C)),C}function M(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function yv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _v(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,y,p,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=p,_.group=g),e++,_}function l(d,f,m,y,p,g,_){_.reversedDepth===!0&&(p=-p);let T=o(d,f,m,y,p,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(d,f,m,y,p,g){let _=o(d,f,m,y,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||_v),n.length>1&&n.sort(f||bp),s.length>1&&s.sort(f||bp)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function vv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wp,i.set(n,[a])):s>=r.length?(a=new wp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ne};break;case"SpotLight":t={position:new L,direction:new L,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bv=0;function wv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ev(i){let e=new Mv,t=Sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new lt,a=new lt;function o(c){let h=0,u=0,d=0,f=0,m=0,y=0,p=0,g=0,_=0,T=0,M=0,E=0,S=0,x=0,v=0,C=0;c.sort(wv);for(let U=0,O=c.length;U<O;U++){let P=c[U],B=P.color,G=P.intensity,Y=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gs?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*G,u+=B.g*G,d+=B.b*G;else if(P.isSunLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,ee=t.get(P);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=z;let pe=q.getViewportCount();for(let Se=0;Se<pe;Se++)n.sunShadowMatrix[y+Se]=q.getMatrix(Se),n.sunShadowCascade[y+Se]=q._cascadeData[Se];y+=pe,m++}n.sun[f]=Q,f++}else if(P.isDirectionalLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,ee=t.get(P);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=Q,p++}else if(P.isSpotLight){let Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(B).multiplyScalar(G),Q.distance=Y,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[_]=Q;let q=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,q.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=q.matrix,P.castShadow){let ee=t.get(P);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=z,x++}_++}else if(P.isRectAreaLight){let Q=e.get(P);Q.color.copy(B).multiplyScalar(G),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=Q,T++}else if(P.isPointLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let q=P.shadow,ee=t.get(P);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=Q,g++}else if(P.isHemisphereLight){let Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(G),Q.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[M]=Q,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==E||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=E,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=v,n.version=bv++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let M=c[_];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Ep(i){let e=new Ev(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ep(i),e.set(s,[o])):r>=a.length?(o=new Ep(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Iv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Tp=new lt,to=new L,su=new L;function Pv(i,e,t){let n=new os,s=new ke,r=new ke,a=new xt,o=new fl,l=new pl,c={},h=t.maxTextureSize,u={[ps]:sn,[sn]:ps,[rn]:rn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let g=this.type;this.render=function(S,x,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Mf&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Va);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Gs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=S.length;B<G;B++){let Y=S[B],z=Y.shadow;if(z===void 0){Be("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===zr){if(Y.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new xn(s.x,s.y,{format:gs,type:Ln,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new Hi(s.x,s.y,Pn),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=_i,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt}else Y.isPointLight?(z.map=new io(s.x),z.map.depthTexture=new Ra(s.x,oi)):(z.map=new xn(s.x,s.y),z.map.depthTexture=new Hi(s.x,s.y,oi)),z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=_i,this.type===Va?(z.map.depthTexture.compareFunction=q?$h:qh,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ee=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Y.isPointLight!==!0&&z.updateMatrices(Y,v);let pe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let Se=0;Se<ee;Se++){let Qe=z.getCamera(Se);if(Y.isPointLight){let J=z.camera,me=z.matrix,be=Y.distance||J.far;be!==J.far&&(J.far=be,J.updateProjectionMatrix()),to.setFromMatrixPosition(Y.matrixWorld),J.position.copy(to),su.copy(J.position),su.add(Cv[Se]),J.up.copy(Iv[Se]),J.lookAt(su),J.updateMatrixWorld(),me.makeTranslation(-to.x,-to.y,-to.z),Tp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Tp,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(Se);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=z.getFrustum(Se),M(x,v,Qe,Y,pe,this.type)}z.isPointLightShadow!==!0&&this.type===zr&&_(z,v),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,U)};function _(S,x){let v=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(s.x,s.y,{format:gs,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,v,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,v,f,y,null)}function T(S,x,v,C){let A=null,U=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)A=U;else if(A=v.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,P=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let G=B[P];G===void 0&&(G=A.clone(),B[P]=G,x.addEventListener("dispose",E)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,C===zr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=v}return A}function M(S,x,v,C,A,U){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===zr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let B=e.update(S),G=S.material;if(Array.isArray(G)){let Y=B.groups;for(let z=0,Q=Y.length;z<Q;z++){let q=Y[z],ee=G[q.materialIndex];if(ee&&ee.visible){let pe=T(S,ee,C,U);S.onBeforeShadow(i,S,x,v,B,pe,q),i.renderBufferDirect(v,null,B,pe,S,q),S.onAfterShadow(i,S,x,v,B,pe,q)}}}else if(G.visible){let Y=T(S,G,C,U);S.onBeforeShadow(i,S,x,v,B,Y,null),i.renderBufferDirect(v,null,B,Y,S,null),S.onAfterShadow(i,S,x,v,B,Y,null)}}let P=S.children;for(let B=0,G=P.length;B<G;B++)M(P[B],x,v,C,A,U)}function E(S){S.target.removeEventListener("dispose",E);for(let v in c){let C=c[v],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Lv(i,e){function t(){let I=!1,$=new xt,ne=null,se=new xt(0,0,0,0);return{setMask:function(fe){ne!==fe&&!I&&(i.colorMask(fe,fe,fe,fe),ne=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ge,Ve,ie,Ze){Ze===!0&&(fe*=ie,ge*=ie,Ve*=ie),$.set(fe,ge,Ve,ie),se.equals($)===!1&&(i.clearColor(fe,ge,Ve,ie),se.copy($))},reset:function(){I=!1,ne=null,se.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,ne=null,se=null,fe=null;return{setReversed:function(ge){if($!==ge){let Ve=e.get("EXT_clip_control");ge?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),$=ge;let ie=fe;fe=null,this.setClear(ie)}},getReversed:function(){return $},setTest:function(ge){ge?ve(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!I&&(i.depthMask(ge),ne=ge)},setFunc:function(ge){if($&&(ge=ep[ge]),se!==ge){switch(ge){case Qo:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ge}},setLocked:function(ge){I=ge},setClear:function(ge){fe!==ge&&(fe=ge,$&&(ge=1-ge),i.clearDepth(ge))},reset:function(){I=!1,ne=null,se=null,fe=null,$=!1}}}function s(){let I=!1,$=null,ne=null,se=null,fe=null,ge=null,Ve=null,ie=null,Ze=null;return{setTest:function(Pe){I||(Pe?ve(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(Pe){$!==Pe&&!I&&(i.stencilMask(Pe),$=Pe)},setFunc:function(Pe,xe,Je){(ne!==Pe||se!==xe||fe!==Je)&&(i.stencilFunc(Pe,xe,Je),ne=Pe,se=xe,fe=Je)},setOp:function(Pe,xe,Je){(ge!==Pe||Ve!==xe||ie!==Je)&&(i.stencilOp(Pe,xe,Je),ge=Pe,Ve=xe,ie=Je)},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ze!==Pe&&(i.clearStencil(Pe),Ze=Pe)},reset:function(){I=!1,$=null,ne=null,se=null,fe=null,ge=null,Ve=null,ie=null,Ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,p=!1,g=null,_=null,T=null,M=null,E=null,S=null,x=null,v=new Ne(0,0,0),C=0,A=!1,U=null,O=null,P=null,B=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=Q>=2);let ee=null,pe={},Se=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),J=new xt().fromArray(Se),me=new xt().fromArray(Qe);function be(I,$,ne,se){let fe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(I,ge),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ne;Ve++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D($+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ge}let Oe={};Oe[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(br),Ct(!1),jn(Ah),ve(i.CULL_FACE),Ut(Gs);function ve(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ye(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ht(I,$){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(i.bindFramebuffer(I,$),d[I]=$,!0)}function He(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function _t(I,$){let ne=m,se=!1;if(I){ne=f.get($),ne===void 0&&(ne=[],f.set($,ne));let fe=I.textures;if(ne.length!==fe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ve=fe.length;ge<Ve;ge++)ne[ge]=i.COLOR_ATTACHMENT0+ge;ne.length=fe.length,se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,se=!0);se&&i.drawBuffers(ne)}function Rt(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let rt={[Ws]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};rt[Ef]=i.MIN,rt[Tf]=i.MAX;let Qt={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Ph]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(I,$,ne,se,fe,ge,Ve,ie,Ze,Pe){if(I===Gs){p===!0&&(Ye(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),I!==Sf){if(I!==g||Pe!==A){if((_!==Ws||E!==Ws)&&(i.blendEquation(i.FUNC_ADD),_=Ws,E=Ws),Pe)switch(I){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",I);break}else switch(I){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I);break}T=null,M=null,S=null,x=null,v.set(0,0,0),C=0,g=I,A=Pe}return}fe=fe||$,ge=ge||ne,Ve=Ve||se,($!==_||fe!==E)&&(i.blendEquationSeparate(rt[$],rt[fe]),_=$,E=fe),(ne!==T||se!==M||ge!==S||Ve!==x)&&(i.blendFuncSeparate(Qt[ne],Qt[se],Qt[ge],Qt[Ve]),T=ne,M=se,S=ge,x=Ve),(ie.equals(v)===!1||Ze!==C)&&(i.blendColor(ie.r,ie.g,ie.b,Ze),v.copy(ie),C=Ze),g=I,A=!1}function Bn(I,$){I.side===rn?Ye(i.CULL_FACE):ve(i.CULL_FACE);let ne=I.side===sn;$&&(ne=!ne),Ct(ne),I.blending===kr&&I.transparent===!1?Ut(Gs):Ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let se=I.stencilWrite;o.setTest(se),se&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),wn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function jn(I){I!==_f?(ve(i.CULL_FACE),I!==O&&(I===Ah?i.cullFace(i.BACK):I===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),O=I}function en(I){I!==P&&(z&&i.lineWidth(I),P=I)}function wn(I,$,ne){I?(ve(i.POLYGON_OFFSET_FILL),(B!==$||G!==ne)&&(B=$,G=ne,a.getReversed()&&($=-$,ne=-ne),i.polygonOffset($,ne))):Ye(i.POLYGON_OFFSET_FILL)}function zn(I){I?ve(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function kn(I){I===void 0&&(I=i.TEXTURE0+Y-1),ee!==I&&(i.activeTexture(I),ee=I)}function F(I,$,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+Y-1:ne=ee);let se=pe[ne];se===void 0&&(se={type:void 0,texture:void 0},pe[ne]=se),(se.type!==I||se.texture!==$)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(I,$||Oe[I]),se.type=I,se.texture=$)}function Hn(){let I=pe[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function ce(){try{i.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ae(I,$){u[I]!==$&&(i.pixelStorei(I,$),u[I]=$)}function he(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){me.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),me.copy(I))}function K(I,$){let ne=c.get($);ne===void 0&&(ne=new WeakMap,c.set($,ne));let se=ne.get(I);se===void 0&&(se=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,se,se),ne.set(I,se))}function oe(I,$,ne){let fe=c.get($).get(I);l[fe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ne),l[fe]=ne)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,pe={},d={},l={},f=new WeakMap,m=[],y=null,p=!1,g=null,_=null,T=null,M=null,E=null,S=null,x=null,v=new Ne(0,0,0),C=0,A=!1,U=null,O=null,P=null,B=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ye,bindFramebuffer:Ht,getBoundFramebuffer:He,drawBuffers:_t,useProgram:Rt,setBlending:Ut,setMaterial:Bn,setFlipSided:Ct,setCullFace:jn,setLineWidth:en,setPolygonOffset:wn,setScissorTest:zn,activeTexture:kn,bindTexture:F,unbindTexture:Hn,compressedTexImage2D:It,compressedTexImage3D:Pt,texImage2D:k,texImage3D:te,pixelStorei:ae,getParameter:j,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:R,texStorage3D:b,texSubImage2D:ce,texSubImage3D:Xt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:$e,scissor:he,viewport:Z,reset:we}}function Nv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):Ar("canvas")}function _(R,b,k){let te=1,j=$e(R);if((j.width>k||j.height>k)&&(te=k/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(te*j.width),he=Math.floor(te*j.height);d===void 0&&(d=g(ae,he));let Z=b?g(ae,he):d;return Z.width=ae,Z.height=he,Z.getContext("2d").drawImage(R,0,0,ae,he),Be("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ae+"x"+he+")."),Z}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function T(R){return R.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,b,k,te,j,ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let he;te&&(he=e.get("EXT_texture_norm16"),he||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&he&&(Z=he.R16_EXT),k===i.SHORT&&he&&(Z=he.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),b===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&he&&(Z=he.RG16_EXT),k===i.SHORT&&he&&(Z=he.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&he&&(Z=he.RGB16_EXT),k===i.SHORT&&he&&(Z=he.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let K=ae?va:ot.getTransfer(j);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=K===gt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&he&&(Z=he.RGBA16_EXT),k===i.SHORT&&he&&(Z=he.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,b){let k;return R?b===null||b===oi||b===Xs?k=i.DEPTH24_STENCIL8:b===Pn?k=i.DEPTH32F_STENCIL8:b===Gr&&(k=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===oi||b===Xs?k=i.DEPTH_COMPONENT24:b===Pn?k=i.DEPTH_COMPONENT32F:b===Gr&&(k=i.DEPTH_COMPONENT16),k}function v(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==Bt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=new WeakRef(R);n.get(R).__ref=b,m.add(b),y.register(R,b,b)}function A(R){let b=n.get(R).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function U(R){P(R.target)}function O(R){B(R.target)}function P(R){R.removeEventListener("dispose",U),A(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",O),A(R),Q(R)}function G(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):P(b))}m.clear(),u.clear()}function Y(R){let b=n.get(R);if(b.__webglInit===void 0)return;let k=R.source,te=f.get(k);if(te){let j=te[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(R),Object.keys(te).length===0&&f.delete(k)}n.remove(R)}function z(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let k=R.source,te=f.get(k);delete te[b.__cacheKey],a.memory.textures--}function Q(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&P(k),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ae=0;ae<b.__webglFramebuffer[j].length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[j][ae]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let te=R.textures;for(let j=0,ae=te.length;j<ae;j++){let he=n.get(te[j]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(R)}let q=0;function ee(){q=0}function pe(){return q}function Se(R){q=R}function Qe(){let R=q;return R>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function J(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function me(R,b){let k=n.get(R);if(R.isVideoTexture&&Xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let te=R.image;if(te===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function be(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ut(k,R,b);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Oe(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ut(k,R,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function ve(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Bn(k,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Ye={[An]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},Ht={[Tt]:i.NEAREST,[Hr]:i.NEAREST_MIPMAP_NEAREST,[$a]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},He={[Xf]:i.NEVER,[Yh]:i.ALWAYS,[qf]:i.LESS,[qh]:i.LEQUAL,[$f]:i.EQUAL,[$h]:i.GEQUAL,[Yf]:i.GREATER,[Zf]:i.NOTEQUAL};function _t(R,b){let k=b.magFilter,te=b.minFilter;if(b.type===Pn&&b.format!==_i&&b.format!==Ei&&e.has("OES_texture_float_linear")===!1&&((k!==Tt||te!==Tt&&te!==Hr)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Tt,te=te!==Tt&&te!==Bt&&b.mipmaps.length>0?Hr:Tt),i.texParameteri(R,i.TEXTURE_WRAP_S,Ye[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ye[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ye[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ht[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ht[te]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,He[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tt||b.minFilter!==$a&&b.minFilter!==In||b.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Rt(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",U),C(b));let te=b.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let ae=J(b);if(ae!==R.__cacheKey){j[ae]===void 0&&(j[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[ae].usedTimes++;let he=j[R.__cacheKey];he!==void 0&&(j[R.__cacheKey].usedTimes--,he.usedTimes===0&&z(b)),R.__cacheKey=ae,R.__webglTexture=j[ae].texture}return k}function rt(R,b,k){return Math.floor(Math.floor(R/k)/b)}function Qt(R,b,k,te){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,te,b.data);else{ae.sort((we,I)=>we.start-I.start);let he=0;for(let we=1;we<ae.length;we++){let I=ae[he],$=ae[we],ne=I.start+I.count,se=rt($.start,b.width,4),fe=rt(I.start,b.width,4);$.start<=ne+1&&se===fe&&rt($.start+$.count-1,b.width,4)===se?I.count=Math.max(I.count,$.start+$.count-I.start):(++he,ae[he]=$)}ae.length=he+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let we=0,I=ae.length;we<I;we++){let $=ae[we],ne=Math.floor($.start/4),se=Math.ceil($.count/4),fe=ne%b.width,ge=Math.floor(ne/b.width),Ve=se,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,fe,ge,Ve,ie,k,te,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Ut(R,b,k){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);let j=Rt(R,b),ae=b.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+k);let he=n.get(ae);if(ae.version!==he.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ie=ot.getPrimaries(ot.workingColorSpace),Ze=b.colorSpace===li?null:ot.getPrimaries(b.colorSpace),Pe=b.colorSpace===li||ie===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=_(b.image,!1,s.maxTextureSize);K=Ge(b,K);let oe=r.convert(b.format,b.colorSpace),we=r.convert(b.type),I=S(b.internalFormat,oe,we,b.normalized,b.colorSpace,b.isVideoTexture);_t(te,b);let $,ne=b.mipmaps,se=b.isVideoTexture!==!0,fe=he.__version===void 0||j===!0,ge=ae.dataReady,Ve=v(b,K);if(b.isDepthTexture)I=x(b.format===Ei,b.type),fe&&(se?t.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,oe,we,null));else if(b.isDataTexture)if(ne.length>0){se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ve,I,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)$=ne[ie],se?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,oe,we,$.data):t.texImage2D(i.TEXTURE_2D,ie,I,$.width,$.height,0,oe,we,$.data);b.generateMipmaps=!1}else se?(fe&&t.texStorage2D(i.TEXTURE_2D,Ve,I,K.width,K.height),ge&&Qt(b,K,oe,we)):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,oe,we,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,I,ne[0].width,ne[0].height,K.depth);for(let ie=0,Ze=ne.length;ie<Ze;ie++)if($=ne[ie],b.format!==Nn)if(oe!==null)if(se){if(ge)if(b.layerUpdates.size>0){let Pe=nu($.width,$.height,b.format,b.type);for(let xe of b.layerUpdates){let Je=$.data.subarray(xe*Pe/$.data.BYTES_PER_ELEMENT,(xe+1)*Pe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,xe,$.width,$.height,1,oe,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,K.depth,oe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,I,$.width,$.height,K.depth,0,$.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,K.depth,oe,we,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,I,$.width,$.height,K.depth,0,oe,we,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ve,I,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)$=ne[ie],b.format!==Nn?oe!==null?se?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,oe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,I,$.width,$.height,0,$.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,oe,we,$.data):t.texImage2D(i.TEXTURE_2D,ie,I,$.width,$.height,0,oe,we,$.data)}else if(b.isDataArrayTexture)if(se){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,I,K.width,K.height,K.depth),ge)if(b.layerUpdates.size>0){let ie=nu(K.width,K.height,b.format,b.type);for(let Ze of b.layerUpdates){let Pe=K.data.subarray(Ze*ie/K.data.BYTES_PER_ELEMENT,(Ze+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,K.width,K.height,1,oe,we,Pe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,we,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,oe,we,K.data);else if(b.isData3DTexture)se?(fe&&t.texStorage3D(i.TEXTURE_3D,Ve,I,K.width,K.height,K.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,we,K.data)):t.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,oe,we,K.data);else if(b.isFramebufferTexture){if(fe)if(se)t.texStorage2D(i.TEXTURE_2D,Ve,I,K.width,K.height);else{let ie=K.width,Ze=K.height;for(let Pe=0;Pe<Ve;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,I,ie,Ze,0,oe,we,null),ie>>=1,Ze>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),u.add(b),ie.onpaint=Je=>{let Gt=Je.changedElements;for(let Qn of u)Gt.includes(Qn.image)&&(Qn.needsUpdate=!0)},ie.requestPaint();return}let Ze;try{Ze=ie.getElementImageDefaultSize(K)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ie.requestPaint();return}let Pe=Math.ceil(Ze.width),xe=Math.ceil(Ze.height);if(Pe===0||xe===0)return;(fe||R.__width!==Pe||R.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pe,R.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Pe,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&fe){let ie=$e(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ve,I,ie.width,ie.height)}for(let ie=0,Ze=ne.length;ie<Ze;ie++)$=ne[ie],se?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,oe,we,$):t.texImage2D(i.TEXTURE_2D,ie,I,oe,we,$);b.generateMipmaps=!1}else if(se){if(fe){let ie=$e(K);t.texStorage2D(i.TEXTURE_2D,Ve,I,ie.width,ie.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,we,K)}else t.texImage2D(i.TEXTURE_2D,0,I,oe,we,K);T(b)&&b.mipmapsAutoUpdate===!0&&M(te),he.__version=ae.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Bn(R,b,k){if(b.image.length!==6)return;let te=Rt(R,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let ae=n.get(j);if(j.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let he=ot.getPrimaries(ot.workingColorSpace),Z=b.colorSpace===li?null:ot.getPrimaries(b.colorSpace),K=b.colorSpace===li||he===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=b.isCompressedTexture||b.image[0].isCompressedTexture,we=b.image[0]&&b.image[0].isDataTexture,I=[];for(let xe=0;xe<6;xe++)!oe&&!we?I[xe]=_(b.image[xe],!0,s.maxCubemapSize):I[xe]=we?b.image[xe].image:b.image[xe],I[xe]=Ge(b,I[xe]);let $=I[0],ne=r.convert(b.format,b.colorSpace),se=r.convert(b.type),fe=S(b.internalFormat,ne,se,b.normalized,b.colorSpace),ge=b.isVideoTexture!==!0,Ve=ae.__version===void 0||te===!0,ie=j.dataReady,Ze=v(b,$);_t(i.TEXTURE_CUBE_MAP,b);let Pe;if(b.isDepthTexture){if(fe=x(b.format===Ei,b.type),Ve)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,$.width,$.height,0,ne,se,null)}else if(oe){ge&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,fe,$.width,$.height);for(let xe=0;xe<6;xe++){Pe=I[xe].mipmaps;for(let Je=0;Je<Pe.length;Je++){let Gt=Pe[Je];b.format!==Nn?ne!==null?ge?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Gt.width,Gt.height,ne,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,fe,Gt.width,Gt.height,0,Gt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Gt.width,Gt.height,ne,se,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,fe,Gt.width,Gt.height,0,ne,se,Gt.data)}}}else{if(Pe=b.mipmaps,ge&&Ve){Pe.length>0&&Ze++;let xe=$e(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,fe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,I[xe].width,I[xe].height,ne,se,I[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,I[xe].width,I[xe].height,0,ne,se,I[xe].data);for(let Je=0;Je<Pe.length;Je++){let Qn=Pe[Je].image[xe].image;ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,Qn.width,Qn.height,ne,se,Qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,fe,Qn.width,Qn.height,0,ne,se,Qn.data)}}else{ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne,se,I[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,ne,se,I[xe]);for(let Je=0;Je<Pe.length;Je++){let Gt=Pe[Je];ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,ne,se,Gt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,fe,ne,se,Gt.image[xe])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ae.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ct(R,b,k,te,j,ae){let he=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),K=S(k.internalFormat,he,Z,k.normalized,k.colorSpace),oe=n.get(b),we=n.get(k);if(we.__renderTarget=b,!oe.__hasExternalTextures){let I=Math.max(1,b.width>>ae),$=Math.max(1,b.height>>ae);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ae,K,I,$,b.depth,0,he,Z,null):t.texImage2D(j,ae,K,I,$,0,he,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,we.__webglTexture,0,Pt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,we.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(R,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let te=b.depthTexture,j=te&&te.isDepthTexture?te.type:null,ae=x(b.stencilBuffer,j),he=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(b),ae,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(b),ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ae,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,R)}else{let te=b.textures;for(let j=0;j<te.length;j++){let ae=te[j],he=r.convert(ae.format,ae.colorSpace),Z=r.convert(ae.type),K=S(ae.internalFormat,he,Z,ae.normalized,ae.colorSpace);ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(b),K,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(R,b,k){let te=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let ae=te?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ae.width!==b.width||ae.height!==b.height)&&(ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0),te?ve(b.depthTexture,0):me(b.depthTexture,0);let he=j.__webglTexture,Z=Pt(b),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,oe=b.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===_i)ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,he,0);else if(b.depthTexture.format===Ei)ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wn(R){let b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=te}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)en(b.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?en(b.__webglFramebuffer[0],R,0):en(b.__webglFramebuffer,R,0);else if(k){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),jn(b.__webglDepthbuffer[te],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),jn(b.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(R,b,k){let te=n.get(R);b!==void 0&&Ct(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&wn(R)}function kn(R){let b=R.texture,k=n.get(R),te=n.get(b);R.addEventListener("dispose",O),C(R);let j=R.textures,ae=R.isWebGLCubeRenderTarget===!0,he=j.length>1;if(he||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,a.memory.textures++),ae){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[Z][K]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(he)for(let Z=0,K=j.length;Z<K;Z++){let oe=n.get(j[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let K=j[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let oe=r.convert(K.format,K.colorSpace),we=r.convert(K.type),I=S(K.internalFormat,oe,we,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),$=Pt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),jn(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),_t(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Ct(k.__webglFramebuffer[Z][K],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Ct(k.__webglFramebuffer[Z],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Z=0,K=j.length;Z<K;Z++){let oe=j[Z],we=n.get(oe),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,we.__webglTexture),_t(I,oe),Ct(k.__webglFramebuffer,R,oe,i.COLOR_ATTACHMENT0+Z,I,0),T(oe)&&M(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),_t(Z,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Ct(k.__webglFramebuffer[K],R,b,i.COLOR_ATTACHMENT0,Z,K);else Ct(k.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,Z,0);T(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&wn(R)}function F(R){let b=R.textures;for(let k=0,te=b.length;k<te;k++){let j=b[k];if(T(j)&&j.mipmapsAutoUpdate===!0){let ae=E(R),he=n.get(j).__webglTexture;t.bindTexture(ae,he),M(ae),t.unbindTexture()}}}let Hn=[];function It(R){if(R.samples>0){if(ce(R)===!1){let b=R.textures,k=R.width,te=R.height,j=i.COLOR_BUFFER_BIT,ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(R),Z=b.length>1;if(Z)for(let oe=0;oe<b.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let oe=0;oe<b.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[oe]);let we=n.get(b[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,j,i.NEAREST),l===!0&&(Hn.length=0,Hn.push(i.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Hn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Hn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<b.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,he.__webglColorRenderbuffer[oe]);let we=n.get(b[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pt(R){return Math.min(s.maxSamples,R.samples)}function ce(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ge(R,b){let k=R.colorSpace,te=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==_a&&k!==li&&(ot.getTransfer(k)===gt?(te!==Nn||j!==vn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",k)),b}function $e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=ee,this.getTextureUnits=pe,this.setTextureUnits=Se,this.setTexture2D=me,this.setTexture2DArray=be,this.setTexture3D=Oe,this.setTextureCube=ve,this.rebindTextures=zn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=wn,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=ce,this.dispose=G}function Dv(i,e){function t(n,s=li){let r,a=ot.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===Nn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===Ja||n===Ka)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Dl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===ja||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===$l||n===Yl||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===oc||n===Qa||n===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new du,g={},_=t.getContextAttributes(),T=null,M=null,E=[],S=[],x=new ke,v=null,C=null,A=new dn;A.viewport=new xt;let U=new dn;U.viewport=new xt;let O=[A,U],P=new El,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let me=E[J];return me===void 0&&(me=new Lr,E[J]=me),me.getTargetRaySpace()},this.getControllerGrip=function(J){let me=E[J];return me===void 0&&(me=new Lr,E[J]=me),me.getGripSpace()},this.getHand=function(J){let me=E[J];return me===void 0&&(me=new Lr,E[J]=me),me.getHandSpace()};function Y(J){let me=S.indexOf(J.inputSource);if(me===-1)return;let be=E[me];be!==void 0&&(be.update(J.inputSource,J.frame,c||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<E.length;J++){let me=S[J];me!==null&&(S[J]=null,E[J].disconnect(me))}B=null,G=null,p.reset();for(let J in g)delete g[J];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?Ei:_i,Oe=_.stencil?Xs:oi);let Ye={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new xn(d.textureWidth,d.textureHeight,{format:Nn,type:vn,depthTexture:new Hi(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let me=0;me<J.removed.length;me++){let be=J.removed[me],Oe=S.indexOf(be);Oe>=0&&(S[Oe]=null,E[Oe].disconnect(be))}for(let me=0;me<J.added.length;me++){let be=J.added[me],Oe=S.indexOf(be);if(Oe===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=S.length){S.push(be),Oe=Ye;break}else if(S[Ye]===null){S[Ye]=be,Oe=Ye;break}if(Oe===-1)break}let ve=E[Oe];ve&&ve.connect(be)}}function q(J,me){me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let me=J.near,be=J.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(be=p.depthFar)),P.near=U.near=A.near=me,P.far=U.far=A.far=be,(B!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,G=P.far),P.layers.mask=J.layers.mask|6,A.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;let Oe=J.parent,ve=P.cameras;q(P,Oe);for(let Ye=0;Ye<ve.length;Ye++)q(ve[Ye],Oe);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),ee(J,P,Oe)};function ee(J,me,be){be===null?J.matrix.copy(me.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Cr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(J){return g[J]};let pe=null;function Se(J,me){if(h=me.getViewerPose(c||a),m=me,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Oe=!1;be.length!==P.cameras.length&&(P.cameras.length=0,Oe=!0);for(let He=0;He<be.length;He++){let _t=be[He],Rt=null;if(f!==null)Rt=f.getViewport(_t);else{let Qt=u.getViewSubImage(d,_t);Rt=Qt.viewport,He===0&&(e.setRenderTargetTextures(M,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(M))}let rt=O[He];rt===void 0&&(rt=new dn,rt.layers.enable(He),rt.viewport=new xt,O[He]=rt),rt.matrix.fromArray(_t.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(_t.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),He===0&&(P.matrix.copy(rt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Oe===!0&&P.cameras.push(rt)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let He=u.getDepthInformation(be[0]);He&&He.isValid&&He.texture&&p.init(He,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let He=0;He<be.length;He++){let _t=be[He].camera;if(_t){let Rt=g[_t];Rt||(Rt=new Ca,g[_t]=Rt);let rt=u.getCameraImage(_t);Rt.sourceTexture=rt}}}}for(let be=0;be<E.length;be++){let Oe=S[be],ve=E[be];Oe!==null&&ve!==void 0&&ve.update(Oe,me,c||a)}pe&&pe(J,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}let Qe=new Ap;Qe.setAnimationLoop(Se),this.setAnimationLoop=function(J){pe=J},this.dispose=function(){}}},Ov=new lt,Op=new qe;Op.set(-1,0,0,0,1,0,0,0,1);function Bv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Qh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),T=_.envMap,M=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Op),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zv(i,e,t,n){let s={},r={};function a(_,T){let M=T.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,T){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let E=T.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let T=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,x=M.length;S<x;S++){let v=M[S];if(Array.isArray(v))for(let C=0,A=v.length;C<A;C++)h(v[C],S,C,E);else h(v,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,M,E){if(d(_,T,M,E)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let v=0;for(let C=0;C<x.length;C++){let A=x[C],U=y(A,!0);u(A,_.__data,v),v+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,T,M){typeof _=="number"||typeof _=="boolean"?T[M]=_:_.isMatrix3?(T[M]=_.elements[0],T[M+1]=_.elements[1],T[M+2]=_.elements[2],T[M+3]=0,T[M+4]=_.elements[3],T[M+5]=_.elements[4],T[M+6]=_.elements[5],T[M+7]=0,T[M+8]=_.elements[6],T[M+9]=_.elements[7],T[M+10]=_.elements[8],T[M+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-M),M):_.toArray(T,M)}function d(_,T,M,E){let S=_.value,x=T+"_"+M;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let v=E[x],C=!1;for(let A=0;A<S.length;A++)f(S[A],v,A)===!0&&(C=!0);return C}return f(S,E,x)}function f(_,T,M){if(T[M]===void 0)return typeof _=="number"||typeof _=="boolean"?T[M]=_:ArrayBuffer.isView(_)?T[M]=_.slice():T[M]=_.clone(),!0;{let E=T[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let T=_.uniforms,M=0,E=16;for(let x=0,v=T.length;x<v;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,U=C.length;A<U;A++){let O=C[A],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[x])||Array.isArray(O.value),G=M;for(let z=0,Q=P.length;z<Q;z++){let q=P[z],ee=y(q,B),pe=M%E,Se=pe%ee.boundary,Qe=pe+Se;M+=Se,Qe!==0&&E-Qe<ee.storage&&(M+=E-Qe),z===0&&(G=M),M+=ee.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((M-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let S=M%E;return S>0&&(M+=E-S),_.__size=M,_.__cache={},this}function y(_,T){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let T=_.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Hv(){return Ti===null&&(Ti=new zs(kv,16,16,gs,Ln),Ti.name="DFG_LUT",Ti.minFilter=Bt,Ti.magFilter=Bt,Ti.wrapS=Vn,Ti.wrapT=Vn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var mc=class{constructor(e={}){let{canvas:t=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=f,p=new Set([Ll,Pl,Il]),g=new Set([vn,oi,Gr,Xs,Rl,Cl]),_=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],v=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,O=null,P=null,B=null,G=null;this._outputColorSpace=tn;let Y=0,z=0,Q=null,q=-1,ee=null,pe=new xt,Se=new xt,Qe=null,J=new Ne(0),me=0,be=t.width,Oe=t.height,ve=1,Ye=null,Ht=null,He=new xt(0,0,be,Oe),_t=new xt(0,0,be,Oe),Rt=!1,rt=new os,Qt=new ll,Ut=!1,Bn=!1,Ct=new lt,jn=new L,en=new xt,wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zn=!1;function kn(){return Q===null?ve:1}let F=n;function Hn(w,D){return t.getContext(w,D)}let It,Pt,ce,Xt,Ge,$e,R,b,k,te,j,ae,he,Z,K,oe,we,I,$,ne,se,fe,ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){let D="webgl2";if(F=Hn(D,w),F===null)throw Hn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(w){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+w.message),w}function Ve(){It=new jy(F),It.init(),se=new Dv(F,It),Pt=new Hy(F,It,e,se),ce=new Lv(F,It),Pt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),P=F.createFramebuffer(),B=F.createFramebuffer(),G=F.createFramebuffer(),Xt=new t_(F),Ge=new yv,$e=new Nv(F,It,ce,Ge,Pt,se,Xt),R=new Ky(A),b=new e0(F),fe=new zy(F,b),k=new Qy(F,b,Xt,fe),te=new i_(F,k,b,fe,Xt),I=new n_(F,Pt,$e),K=new Gy(Ge),j=new xv(A,R,It,Pt,fe,K),ae=new Bv(A,Ge),he=new vv,Z=new Tv(It),we=new By(A,R,ce,te,m,l),oe=new Pv(A,te,Pt),ge=new zv(F,Xt,Pt,ce),$=new ky(F,It,Xt),ne=new e_(F,It,Xt),Xt.programs=j.programs,A.capabilities=Pt,A.extensions=It,A.properties=Ge,A.renderLists=he,A.shadowMap=oe,A.state=ce,A.info=Xt}y!==vn&&(C=new r_(y,t.width,t.height,o,s,r));let ie=new fu(A,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=It.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=It.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w===void 0||w===ve||(ve=w,this.setSize(be,Oe,!1))},this.getSize=function(w){return w.set(be,Oe)},this.setSize=function(w,D,X=!0){if(ie.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}be=w,Oe=D,t.width=Math.floor(w*ve),t.height=Math.floor(D*ve),X===!0&&(t.style.width=w+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(be*ve,Oe*ve).floor()},this.setDrawingBufferSize=function(w,D,X){be=w,Oe=D,ve=X,t.width=Math.floor(w*X),t.height=Math.floor(D*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(y===vn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pe)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,D,X,H){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,D,X,H),ce.viewport(pe.copy(He).multiplyScalar(kn()).round())},this.getScissor=function(w){return w.copy(_t)},this.setScissor=function(w,D,X,H){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,D,X,H),ce.scissor(Se.copy(_t).multiplyScalar(kn()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(w){ce.setScissorTest(Rt=w)},this.setOpaqueSort=function(w){Ye=w},this.setTransparentSort=function(w){Ht=w},this.getClearColor=function(w){return w.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,X=!0){let H=0;if(w){let V=!1;if(Q!==null){let ue=Q.texture.format;V=p.has(ue)}if(V){let ue=Q.texture.type,Ee=g.has(ue),de=we.getClearColor(),Me=we.getClearAlpha(),Ue=de.r,We=de.g,at=de.b;Ee?(_[0]=Ue,_[1]=We,_[2]=at,_[3]=Me,F.clearBufferuiv(F.COLOR,0,_)):(T[0]=Ue,T[1]=We,T[2]=at,T[3]=Me,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),C!==null&&C.dispose(),we.dispose(),he.dispose(),Z.dispose(),$e.dispose(),Ge.dispose(),R.dispose(),te.dispose(),k.dispose(),fe.dispose(),ge.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",wd),ie.removeEventListener("sessionend",Ed),Cs.stop()};function Ze(w){w.preventDefault(),Jh("WebGLRenderer: Context Lost."),U=!0}function Pe(){Jh("WebGLRenderer: Context Restored."),U=!1;let w=Xt.autoReset,D=oe.enabled,X=oe.autoUpdate,H=oe.needsUpdate,V=oe.type;Ve(),Xt.autoReset=w,oe.enabled=D,oe.autoUpdate=X,oe.needsUpdate=H,oe.type=V}function xe(w){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let D=w.target;D.removeEventListener("dispose",Je),Gt(D)}function Gt(w){Qn(w),Ge.remove(w)}function Qn(w){let D=Ge.get(w).programs;D!==void 0&&(D.forEach(function(X){j.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,X,H,V,ue){D===null&&(D=wn);let Ee=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=Qm(w,D,X,H,V);ce.setMaterial(H,Ee);let Me=X.index,Ue=1;if(H.wireframe===!0){if(Me=k.getWireframeAttribute(X),Me===void 0)return;Ue=2}let We=X.drawRange,at=X.attributes.position,Ie=We.start*Ue,et=(We.start+We.count)*Ue;ue!==null&&(Ie=Math.max(Ie,ue.start*Ue),et=Math.min(et,(ue.start+ue.count)*Ue)),Me!==null?(Ie=Math.max(Ie,0),et=Math.min(et,Me.count)):at!=null&&(Ie=Math.max(Ie,0),et=Math.min(et,at.count));let Ft=et-Ie;if(Ft<0||Ft===1/0)return;fe.setup(V,H,de,X,Me);let bt,St=$;if(Me!==null&&(bt=b.get(Me),St=ne,St.setIndex(bt)),V.isMesh)H.wireframe===!0?(ce.setLineWidth(H.wireframeLinewidth*kn()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(V.isLine){let ln=H.linewidth;ln===void 0&&(ln=1),ce.setLineWidth(ln*kn()),V.isLineSegments?St.setMode(F.LINES):V.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else V.isPoints?St.setMode(F.POINTS):V.isSprite&&St.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(It.get("WEBGL_multi_draw"))St.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ln=V._multiDrawStarts,Te=V._multiDrawCounts,mn=V._multiDrawCount,pt=Me?b.get(Me).bytesPerElement:1,Is=Ge.get(H).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)Is.setValue(F,"_gl_DrawID",cn),St.render(ln[cn]/pt,Te[cn])}else if(V.isInstancedMesh)St.renderInstances(Ie,Ft,V.count);else if(X.isInstancedBufferGeometry){let ln=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,ln);St.renderInstances(Ie,Ft,Te)}else St.render(Ie,Ft)};function bd(w,D,X,H){O!==null&&w.isNodeMaterial&&O.setObject(H,w),Ut===!0&&K.setState(w,X,!1),w.transparent===!0&&w.side===rn&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,ha(w,D,H),w.side=ps,w.needsUpdate=!0,ha(w,D,H),w.side=rn):ha(w,D,H)}this.compile=function(w,D,X=null){X===null&&(X=w),O!==null&&O.renderStart(w,D,X),S=Z.get(X),S.init(D),v.push(S),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Bn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Bn),Ut===!0&&K.setGlobalState(this.clippingPlanes,D),O!==null&&oe.render(S.state.shadowsArray,X,D);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ue=V.material;if(ue)if(Array.isArray(ue))for(let Ee=0;Ee<ue.length;Ee++){let de=ue[Ee];bd(de,X,D,V),H.add(de)}else bd(ue,X,D,V),H.add(ue)}),S=v.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(w,D,X=null){let H=this.compile(w,D,X);return new Promise(V=>{function ue(){if(H.forEach(function(Ee){let Me=Ge.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&H.delete(Ee)}),H.size===0){V(w);return}setTimeout(ue,10)}It.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Xc=null;function Km(w){Xc&&Xc(w)}function wd(){Cs.stop()}function Ed(){Cs.start()}let Cs=new Ap;Cs.setAnimationLoop(Km),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(w){Xc=w,ie.setAnimationLoop(w),w===null?Cs.stop():Cs.start()},ie.addEventListener("sessionstart",wd),ie.addEventListener("sessionend",Ed),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(w,D);let X=ie.enabled===!0&&ie.isPresenting===!0,H=C!==null&&(Q===null||X)&&C.begin(A,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(D),D=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,D,Q),S=Z.get(w,v.length),S.init(D),S.state.textureUnits=$e.getTextureUnits(),v.push(S),Ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Qt.setFromArrayCamera(D):rt.setFromProjectionMatrix(Ct,Wn,D.reversedDepth),Bn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Bn),E=he.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ee=A.xr.getDepthSensingMesh();Ee!==null&&qc(Ee,D,-1/0,A.sortObjects)}qc(w,D,0,A.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Ye,Ht),zn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,zn&&we.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&K.beginShadows();let V=S.state.shadowsArray;if(oe.render(V,w,D),Ut===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let Ee=E.opaque,de=E.transmissive;if(S.setupLights(),D.isArrayCamera){let Me=D.cameras;if(de.length>0)for(let Ue=0,We=Me.length;Ue<We;Ue++){let at=Me[Ue];Ad(Ee,de,w,at)}zn&&we.render(w);for(let Ue=0,We=Me.length;Ue<We;Ue++){let at=Me[Ue];Td(E,w,at,at.viewport)}}else de.length>0&&Ad(Ee,de,w,D),zn&&we.render(w),Td(E,w,D)}Q!==null&&z===0&&($e.updateMultisampleRenderTarget(Q),$e.updateRenderTargetMipmap(Q)),H&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,D),fe.resetDefaultState(),q=-1,ee=null,v.pop(),v.length>0?(S=v[v.length-1],$e.setTextureUnits(S.state.textureUnits),Ut===!0&&K.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,O!==null&&O.renderEnd()};function qc(w,D,X,H){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Ee=D.isArrayCamera?Qt:rt;if(!w.frustumCulled||w.intersectsFrustum(Ee)){H&&en.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);let de=te.update(w),Me=w.material;Me.visible&&E.push(w,de,Me,X,en.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Ee=D.isArrayCamera?Qt:rt;if(!w.frustumCulled||w.intersectsFrustum(Ee)){let de=te.update(w),Me=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),en.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),en.copy(de.boundingSphere.center)),en.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(Me)){let Ue=de.groups;for(let We=0,at=Ue.length;We<at;We++){let Ie=Ue[We],et=Me[Ie.materialIndex];et&&et.visible&&E.push(w,de,et,X,en.z,Ie,D)}}else Me.visible&&E.push(w,de,Me,X,en.z,null,D)}}}let ue=w.children;for(let Ee=0,de=ue.length;Ee<de;Ee++)qc(ue[Ee],D,X,H)}function Td(w,D,X,H){let{opaque:V,transmissive:ue,transparent:Ee}=w;S.setupLightsView(X),Ut===!0&&K.setGlobalState(A.clippingPlanes,X),H&&ce.viewport(pe.copy(H)),V.length>0&&mo(V,D,X),ue.length>0&&mo(ue,D,X),Ee.length>0&&mo(Ee,D,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ad(w,D,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ie=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new xn(1,1,{generateMipmaps:!0,type:Ie?Ln:vn,minFilter:In,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ue=S.state.transmissionRenderTarget[H.id],Ee=H.viewport||pe;ue.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);let de=A.getRenderTarget(),Me=A.getActiveCubeFace(),Ue=A.getActiveMipmapLevel();A.setRenderTarget(ue),A.getClearColor(J),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),zn&&we.render(X);let We=A.toneMapping;A.toneMapping=wi;let at=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Ut===!0&&K.setGlobalState(A.clippingPlanes,H),mo(w,X,H),$e.updateMultisampleRenderTarget(ue),$e.updateRenderTargetMipmap(ue),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let et=0,Ft=D.length;et<Ft;et++){let bt=D[et],{object:St,geometry:ln,material:Te,group:mn}=bt;if(Te.side===rn&&St.layers.test(H.layers)){let pt=Te.side;Te.side=sn,Te.needsUpdate=!0,Rd(St,X,H,ln,Te,mn),Te.side=pt,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&($e.updateMultisampleRenderTarget(ue),$e.updateRenderTargetMipmap(ue))}A.setRenderTarget(de,Me,Ue),A.setClearColor(J,me),at!==void 0&&(H.viewport=at),A.toneMapping=We}function mo(w,D,X){let H=D.isScene===!0?D.overrideMaterial:null;for(let V=0,ue=w.length;V<ue;V++){let Ee=w[V],{object:de,geometry:Me,group:Ue}=Ee,We=Ee.material;We.allowOverride===!0&&H!==null&&(We=H),de.layers.test(X.layers)&&Rd(de,D,X,Me,We,Ue)}}function Rd(w,D,X,H,V,ue){O!==null&&V.isNodeMaterial&&O.setObject(w,V),w.onBeforeRender(A,D,X,H,V,ue),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(A,D,X,H,w,ue),V.transparent===!0&&V.side===rn&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,A.renderBufferDirect(X,D,H,V,w,ue),V.side=ps,V.needsUpdate=!0,A.renderBufferDirect(X,D,H,V,w,ue),V.side=rn):A.renderBufferDirect(X,D,H,V,w,ue),w.onAfterRender(A,D,X,H,V,ue)}function Cd(w){let D=0;for(let X of w)X.texture!==null&&D++;return D}function ha(w,D,X){D.isScene!==!0&&(D=wn);let H=Ge.get(w),V=S.state.lights,ue=S.state.shadowsArray,Ee=V.state.version,de=j.getParameters(w,V.state,ue,D,X,S.state.lightProbeGridArray),Me=j.getProgramCacheKey(de),Ue=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let We=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=R.get(w.envMap||H.environment,We),H.envMapRotation=H.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ue===void 0&&(w.addEventListener("dispose",Je),Ue=new Map,H.programs=Ue,H.programVariants=new Map);let at=Ue.get(Me);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Ee)return Pd(w,de),at}else de.uniforms=j.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,X,de),w.onBeforeCompile(de,A),at=j.acquireProgram(de,Me),Ue.set(Me,at),H.uniforms=de.uniforms;let Ie=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=K.uniform),Pd(w,de),H.needsLights=tg(w),H.lightsStateVersion=Ee,H.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Cd(S.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function jm(w,D,X,H,V){let ue=Ge.get(w),Ee=ue.currentProgram.id+","+H+","+V,de=ue.programVariants.get(Ee);return de===void 0?(de=ha(w,D,X),ue.programVariants.set(Ee,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=H,ue.toneMapping=V),de}function Id(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Xr.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Pd(w,D){let X=Ge.get(w);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Qm(w,D,X,H,V){D.isScene!==!0&&(D=wn),$e.resetTextureUnits();let ue=D.fog,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,de=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ot.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ue=R.get(H.envMap||Ee,Me),We=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,Ft=!!X.morphAttributes.color,bt=wi;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(bt=A.toneMapping);let St=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ln=St!==void 0?St.length:0,Te=Ge.get(H),mn=S.state.lights;if(Ut===!0&&(Bn===!0||w!==ee)){let Et=w===ee&&H.id===q;K.setState(H,w,Et)}let pt=!1,Is=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==mn.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Ue||H.fog===!0&&Te.fog!==ue||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==We||Te.vertexTangents!==at||Te.morphTargets!==Ie||Te.morphNormals!==et||Te.morphColors!==Ft||Te.morphTargetsCount!==ln||Te.numLightProbeGrids!==Cd(S.state.lightProbeGridArray)?pt=!0:(Te.outputColorSpace!==de||Te.toneMapping!==bt)&&(Is=!0):(pt=!0,Te.__version=H.version);let cn=Te.currentProgram;(pt===!0||Is===!0)&&(cn=Is===!0?jm(H,D,V,de,bt):ha(H,D,V),O&&H.isNodeMaterial&&O.onUpdateProgram(H,cn,Te));let go=!1,ts=!1,Ps=!1,dt=cn.getUniforms(),jt=Te.uniforms;if(ce.useProgram(cn.program)&&(go=!0,ts=!0,Ps=!0),H.id!==q&&(q=H.id,ts=!0),go||ee!==w){ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",w.projectionMatrix),dt.setValue(F,"viewMatrix",w.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue(F,jn.setFromMatrixPosition(w.matrixWorld)),Pt.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&dt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),ee!==w&&(ee=w,ts=!0,Ps=!0)}if(Te.needsLights&&(mn.state.sunShadowMap.length>0&&dt.setValue(F,"sunShadowMap",mn.state.sunShadowMap,$e),mn.state.directionalShadowMap.length>0&&dt.setValue(F,"directionalShadowMap",mn.state.directionalShadowMap,$e),mn.state.spotShadowMap.length>0&&dt.setValue(F,"spotShadowMap",mn.state.spotShadowMap,$e),mn.state.pointShadowMap.length>0&&dt.setValue(F,"pointShadowMap",mn.state.pointShadowMap,$e)),V.isSkinnedMesh){dt.setOptional(F,V,"bindMatrix"),dt.setOptional(F,V,"bindMatrixInverse");let Et=V.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),dt.setValue(F,"boneTexture",Et.boneTexture,$e))}V.isBatchedMesh&&(dt.setOptional(F,V,"batchingTexture"),dt.setValue(F,"batchingTexture",V._matricesTexture,$e),dt.setOptional(F,V,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",V._indirectTexture,$e),dt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",V._colorsTexture,$e));let ei=X.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&I.update(V,X,cn),(ts||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,dt.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(jt.envMapIntensity.value=D.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Hv()),ts){if(dt.setValue(F,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&eg(jt,Ps),ue&&H.fog===!0&&ae.refreshFogUniforms(jt,ue),ae.refreshMaterialUniforms(jt,H,ve,Oe,S.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Et=M,qt=0;for(let gi of S.state.lightProbeGridArray)gi.texture!==null&&(Et.textures[qt]=gi.texture,Et.min[qt]=gi.boundingBox.min,Et.max[qt]=gi.boundingBox.max,Et.resolution[qt]=gi.resolution,Et.intensity[qt]=gi.intensity,qt++);for(let gi in Et)Et[gi].length=qt;jt.probesSH.value=Et.textures,jt.probesMin.value=Et.min,jt.probesMax.value=Et.max,jt.probesResolution.value=Et.resolution,jt.probesIntensity.value=Et.intensity}Xr.upload(F,Id(Te),jt,$e)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Xr.upload(F,Id(Te),jt,$e),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&dt.setValue(F,"center",V.center),dt.setValue(F,"modelViewMatrix",V.modelViewMatrix),dt.setValue(F,"normalMatrix",V.normalMatrix),dt.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Et=H.uniformsGroups;for(let qt=0,gi=Et.length;qt<gi;qt++){let Nd=Et[qt];ge.update(Nd,cn),ge.bind(Nd,cn)}}return cn}function eg(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function tg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,D,X){let H=Ge.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=D,Ge.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let X=Ge.get(w);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,X=0){Q=w,Y=D,z=X;let H=null,V=!1,ue=!1;if(w){let de=Ge.get(w);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),pe.copy(w.viewport),Se.copy(w.scissor),Qe=w.scissorTest,ce.viewport(pe),ce.scissor(Se),ce.setScissorTest(Qe),q=-1;return}else if(de.__webglFramebuffer===void 0)$e.setupRenderTarget(w);else if(de.__hasExternalTextures)$e.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let We=w.depthTexture;if(de.__boundDepthTexture!==We){if(We!==null&&Ge.has(We)&&(w.width!==We.image.width||w.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(w)}}let Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ue=!0);let Ue=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[D])?H=Ue[D][X]:H=Ue[D],V=!0):w.samples>0&&$e.useMultisampledRTT(w)===!1?H=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?H=Ue[X]:H=Ue,pe.copy(w.viewport),Se.copy(w.scissor),Qe=w.scissorTest}else pe.copy(He).multiplyScalar(ve).round(),Se.copy(_t).multiplyScalar(ve).round(),Qe=Rt;if(X!==0&&(H=P),ce.bindFramebuffer(F.FRAMEBUFFER,H)&&ce.drawBuffers(w,H),ce.viewport(pe),ce.scissor(Se),ce.setScissorTest(Qe),V){let de=Ge.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,X)}else if(ue){let de=D;for(let Me=0;Me<w.textures.length;Me++){let Ue=Ge.get(w.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,Ue.__webglTexture,X,de)}}else if(w!==null&&X!==0){let de=Ge.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,X)}q=-1};function Ld(w){let D=Ge.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=Pt.textureFormatReadable(w.format),D.__typeReadable=Pt.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,X,H,V,ue,Ee,de=0){if(!(w&&w.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ue=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,Me);try{let We=w.textures[de],at=We.format,Ie=We.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let et=Ld(We);if(et.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-H&&X>=0&&X<=w.height-V&&F.readPixels(D,X,H,V,se.convert(at),se.convert(Ie),ue)}finally{ce.bindFramebuffer(F.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(w,D,X,H,V,ue,Ee,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me)if(D>=0&&D<=w.width-H&&X>=0&&X<=w.height-V){let Ue=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,Me);let We=w.textures[de],at=We.format,Ie=We.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let et=Ld(We);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ft),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(D,X,H,V,se.convert(at),se.convert(Ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(F.READ_FRAMEBUFFER,Ue);let bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qf(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ft),F.deleteSync(bt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,X=0){let H=Math.pow(2,-X),V=Math.floor(w.image.width*H),ue=Math.floor(w.image.height*H),Ee=D!==null?D.x:0,de=D!==null?D.y:0;$e.setTexture2D(w,0),ce.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Ee,de,V,ue),ce.unbindTexture()},this.copyTextureToTexture=function(w,D,X=null,H=null,V=0,ue=0){let Ee,de,Me,Ue,We,at,Ie,et,Ft,bt=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(X!==null)Ee=X.max.x-X.min.x,de=X.max.y-X.min.y,Me=X.isBox3?X.max.z-X.min.z:1,Ue=X.min.x,We=X.min.y,at=X.isBox3?X.min.z:0;else{let dt=Math.pow(2,-V);Ee=Math.floor(w.width*dt),de=Math.floor(w.height*dt),w.isDataArrayTexture?Me=bt.depth:w.isData3DTexture?Me=Math.floor(bt.depth*dt):Me=1,Ue=0,We=0,at=0}H!==null?(Ie=H.x,et=H.y,Ft=H.z):(Ie=0,et=0,Ft=0);let St=se.convert(D.format),ln=se.convert(D.type),Te;D.isData3DTexture?($e.setTexture3D(D,0),Te=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($e.setTexture2DArray(D,0),Te=F.TEXTURE_2D_ARRAY):($e.setTexture2D(D,0),Te=F.TEXTURE_2D),ce.activeTexture(F.TEXTURE0),ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ce.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let mn=ce.getParameter(F.UNPACK_ROW_LENGTH),pt=ce.getParameter(F.UNPACK_IMAGE_HEIGHT),Is=ce.getParameter(F.UNPACK_SKIP_PIXELS),cn=ce.getParameter(F.UNPACK_SKIP_ROWS),go=ce.getParameter(F.UNPACK_SKIP_IMAGES);ce.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),ce.pixelStorei(F.UNPACK_SKIP_ROWS,We),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let ts=w.isDataArrayTexture||w.isData3DTexture,Ps=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let dt=Ge.get(w),jt=Ge.get(D),ei=Ge.get(dt.__renderTarget),Et=Ge.get(jt.__renderTarget);ce.bindFramebuffer(F.READ_FRAMEBUFFER,ei.__webglFramebuffer),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let qt=0;qt<Me;qt++)ts&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,V,at+qt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(D).__webglTexture,ue,Ft+qt)),F.blitFramebuffer(Ue,We,Ue+Ee,We+de,Ie,et,Ie+Ee,et+de,F.DEPTH_BUFFER_BIT,F.NEAREST);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ge.has(w)){let dt=Ge.get(w),jt=Ge.get(D);ce.bindFramebuffer(F.READ_FRAMEBUFFER,B),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let ei=0;ei<Me;ei++)ts?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,V,at+ei):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,V),Ps?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.__webglTexture,ue,Ft+ei):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jt.__webglTexture,ue),V!==0?F.blitFramebuffer(Ue,We,Ue+Ee,We+de,Ie,et,Ie+Ee,et+de,F.COLOR_BUFFER_BIT,F.NEAREST):Ps?F.copyTexSubImage3D(Te,ue,Ie,et,Ft+ei,Ue,We,Ee,de):F.copyTexSubImage2D(Te,ue,Ie,et,Ue,We,Ee,de);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ps?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Te,ue,Ie,et,Ft,Ee,de,Me,St,ln,bt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,ue,Ie,et,Ft,bt.width,bt.height,Me,St,bt.data):F.texSubImage3D(Te,ue,Ie,et,Ft,Ee,de,Me,St,ln,bt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,Ie,et,Ee,de,St,ln,bt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,Ie,et,bt.width,bt.height,St,bt.data):F.texSubImage2D(F.TEXTURE_2D,ue,Ie,et,Ee,de,St,ln,bt);ce.pixelStorei(F.UNPACK_ROW_LENGTH,mn),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,Is),ce.pixelStorei(F.UNPACK_SKIP_ROWS,cn),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,go),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),ce.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&$e.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$e.setTextureCube(w,0):w.isData3DTexture?$e.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$e.setTexture2DArray(w,0):$e.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){Y=0,z=0,Q=null,ce.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Bp={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},xs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new _u(e)}),this.register(function(e){return new vu(e)}),this.register(function(e){return new wu(e)}),this.register(function(e){return new Eu(e)}),this.register(function(e){return new Tu(e)}),this.register(function(e){return new Au(e)}),this.register(function(e){return new Mu(e)}),this.register(function(e){return new Su(e)}),this.register(function(e){return new bu(e)}),this.register(function(e){return new Ru(e)}),this.register(function(e){return new Cu(e)}),this.register(function(e){return new Iu(e)}),this.register(function(e){return new Pu(e)}),this.register(function(e){return new Lu(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new yu,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},nt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},mu="KHR_mesh_quantization",Dn={};Dn[Tt]=nt.NEAREST;Dn[Hr]=nt.NEAREST_MIPMAP_NEAREST;Dn[$a]=nt.NEAREST_MIPMAP_LINEAR;Dn[Bt]=nt.LINEAR;Dn[Tl]=nt.LINEAR_MIPMAP_NEAREST;Dn[In]=nt.LINEAR_MIPMAP_LINEAR;Dn[Vn]=nt.CLAMP_TO_EDGE;Dn[An]=nt.REPEAT;Dn[wr]=nt.MIRRORED_REPEAT;var zp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Gv=new Ne,kp=12,Vv=1179937895,Wv=2,Hp=8,Xv=1313821514,qv=5130562;function Wi(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function $v(i){return new TextEncoder().encode(i).buffer}function Yv(i){return Wi(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Zv(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let a;i.itemSize>4?a=i.array[s*i.itemSize+r]:(r===0?a=i.getX(s):r===1?a=i.getY(s):r===2?a=i.getZ(s):r===3&&(a=i.getW(s)),i.normalized===!0&&(a=fn.normalize(a,i.array))),n.min[r]=Math.min(n.min[r],a),n.max[r]=Math.max(n.max[r],a)}return n}function Gp(i){return Math.ceil(i/4)*4}function gu(i,e=0){let t=Gp(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function xu(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Jv(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var yu=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,a=s.json;n=s.options;let o=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(o),u=Object.keys(l);if(h.length>0&&(a.extensionsUsed=h),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),n.copyright&&(a.asset.copyright=n.copyright),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let f=gu(d.result),m=new DataView(new ArrayBuffer(Hp));m.setUint32(0,f.byteLength,!0),m.setUint32(4,qv,!0);let y=gu($v(JSON.stringify(a)),32),p=new DataView(new ArrayBuffer(Hp));p.setUint32(0,y.byteLength,!0),p.setUint32(4,Xv,!0);let g=new ArrayBuffer(kp),_=new DataView(g);_.setUint32(0,Vv,!0),_.setUint32(4,Wv,!0);let T=kp+p.byteLength+y.byteLength+m.byteLength+f.byteLength;_.setUint32(8,T,!0);let M=new Blob([g,p,y,m,f],{type:"application/octet-stream"}),E=new FileReader;E.readAsArrayBuffer(M),E.onloadend=function(){t(E.result)}}}else if(a.buffers&&a.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let f=d.result;a.buffers[0].uri=f,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in r.gltfExtensions)t.extensions[a]=r.gltfExtensions[a],s[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new L;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new L;for(let r=0,a=n.count;r<a;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(f){return f.colorSpace===tn?function(y){return y<.04045?y*.0773993808:Math.pow(y*.9478672986+.0521327014,2.4)}:function(y){return y}}e instanceof hs&&(e=await this.decompressTextureAsync(e)),t instanceof hs&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,a=Math.max(s?s.width:0,r?r.width:0),o=Math.max(s?s.height:0,r?r.height:0),l=xu();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let h=c.getImageData(0,0,a,o);if(s){c.drawImage(s,0,0,a,o);let f=n(e),m=c.getImageData(0,0,a,o).data;for(let y=2;y<m.length;y+=4)h.data[y]=f(m[y]/256)*256}if(r){c.drawImage(r,0,0,a,o);let f=n(t),m=c.getImageData(0,0,a,o).data;for(let y=1;y<m.length;y+=4)h.data[y]=f(m[y]/256)*256}c.putImageData(h,0,0);let d=(e||t).clone();return d.source=new Bi(l),d.colorSpace=li,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async buildNormalMapTextureAsync(e,t,n){e instanceof hs&&(e=await this.decompressTextureAsync(e));let s=e.image,r=xu();r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0,r.width,r.height);let o=a.getImageData(0,0,r.width,r.height),l=o.data;for(let h=0;h<l.length;h+=4)t&&(l[h+0]=255-l[h+0]),n&&(l[h+1]=255-l[h+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new Bi(r),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case nt.BYTE:case nt.UNSIGNED_BYTE:o=1;break;case nt.SHORT:case nt.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;r===nt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=Gp(s*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let m=n;m<n+s;m++){for(let y=0;y<e.itemSize;y++){let p;e.itemSize>4?p=e.array[m*e.itemSize+y]:(y===0?p=e.getX(m):y===1?p=e.getY(m):y===2?p=e.getZ(m):y===3&&(p=e.getW(m)),e.normalized===!0&&(p=fn.normalize(p,e.array))),t===nt.FLOAT?h.setFloat32(u,p,!0):t===nt.INT?h.setInt32(u,p,!0):t===nt.UNSIGNED_INT?h.setUint32(u,p,!0):t===nt.SHORT?h.setInt16(u,p,!0):t===nt.UNSIGNED_SHORT?h.setUint16(u,p,!0):t===nt.BYTE?h.setInt8(u,p):t===nt.UNSIGNED_BYTE&&h.setUint8(u,p),u+=o}u%l!==0&&(u+=l-u%l)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(d.target=r),r===nt.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,a.bufferViews.push(d),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let a=gu(r.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,s(n.bufferViews.push(o)-1)}})}processAccessor(e,t,n,s){let r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=nt.FLOAT;else if(e.array.constructor===Int32Array)o=nt.INT;else if(e.array.constructor===Uint32Array)o=nt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=nt.SHORT;else if(e.array.constructor===Uint16Array)o=nt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=nt.BYTE;else if(e.array.constructor===Uint8Array)o=nt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let l=Zv(e,n,s),c;t!==void 0&&(c=e===t.index?nt.ELEMENT_ARRAY_BUFFER:nt.ARRAY_BUFFER);let h=this.processBufferView(e,o,n,s,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:o,count:s,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,a=r.cache,o=r.json,l=r.options,c=r.pending;a.images.has(e)||a.images.set(e,{});let h=a.images.get(e),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];o.images||(o.images=[]);let d={mimeType:s},f=xu();f.width=Math.min(e.width,l.maxTextureSize),f.height=Math.min(e.height,l.maxTextureSize);let m=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(m.translate(0,f.height),m.scale(1,-1)),e.data!==void 0){t!==Nn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let p=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<p.length;g+=4)p[g+0]=e.data[g+0],p[g+1]=e.data[g+1],p[g+2]=e.data[g+2],p[g+3]=e.data[g+3];m.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(Jv(f,s).then(p=>r.processBufferViewImage(p)).then(p=>{d.bufferView=p})):d.uri=Ir.getDataURL(f,s);let y=o.images.push(d)-1;return h[u]=y,y}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Dn[e.magFilter],minFilter:Dn[e.minFilter],wrapS:Dn[e.wrapS],wrapT:Dn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof hs&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),l={sampler:this.processSampler(e)};a==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(e,l)});let c=r.textures.push(l)-1;return s.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,s=this.json,r=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+r:e.uuid;if(n.materials.has(a))return n.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;s.materials||(s.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(Wi(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let h=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),u={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(u,h),o.pbrMetallicRoughness.metallicRoughnessTexture=u}if(e.map){let h={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(h,e.map),o.pbrMetallicRoughness.baseColorTexture=h}if(e.emissive){let h=e.emissive;if(Math.max(h.r,h.g,h.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let d={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(d,e.emissiveMap),o.emissiveTexture=d}}if(e.normalMap){let h=e.normalScale,u=h.x<0,d=r?h.y<0:h.y>0,f=e.normalMap;if(u||d){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let y=n.normalMaps.get(e.normalMap),p=`${u}:${d}`;y[p]===void 0&&(y[p]=await this.buildNormalMapTextureAsync(e.normalMap,u,d)),f=y[p]}let m={index:await this.processTextureAsync(f),texCoord:e.normalMap.channel};Math.abs(h.x)!==1&&(m.scale=Math.abs(h.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let h={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(h.strength=e.aoMapIntensity),this.applyTextureTransform(h,e.aoMap),o.occlusionTexture=h}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===rn&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(e,o)});let c=s.materials.push(o)-1;return n.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let M=0,E=e.material.length;M<E;M++)s.push(e.material[M].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let a=e.geometry,o;e.isLineSegments?o=nt.LINES:e.isLineLoop?o=nt.LINE_LOOP:e.isLine?o=nt.LINE_STRIP:e.isPoints?o=nt.POINTS:o=e.material.wireframe?nt.LINES:nt.TRIANGLES;let l={},c={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=a.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let m=null;for(let M in a.attributes){if(M.slice(0,5)==="morph")continue;let E=a.attributes[M];if(M=d[M]||M.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(M)&&!M.startsWith("_")&&(M="_"+M),t.attributes.has(this.getUID(E))){c[M]=t.attributes.get(this.getUID(E));continue}m=null;let x=E.array;M==="JOINTS_0"&&!(x instanceof Uint16Array)&&!(x instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=xs.Utils.toTypedBufferAttribute(E,Uint16Array)):(x instanceof Uint32Array||x instanceof Int32Array)&&!M.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${M}" converted to type FLOAT.`),m=xs.Utils.toTypedBufferAttribute(E,Float32Array));let v=this.processAccessor(m||E,a);v!==null&&(M.startsWith("_")||this.detectMeshQuantization(M,E),c[M]=v,t.attributes.set(this.getUID(E),v))}if(f!==void 0&&a.setAttribute("normal",f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let M=[],E=[],S={};if(e.morphTargetDictionary!==void 0)for(let x in e.morphTargetDictionary)S[e.morphTargetDictionary[x]]=x;for(let x=0;x<e.morphTargetInfluences.length;++x){let v={},C=!1;for(let A in a.morphAttributes){if(A!=="position"&&A!=="normal"){C||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),C=!0);continue}let U=a.morphAttributes[A][x],O=A.toUpperCase(),P=a.attributes[A];if(t.attributes.has(this.getUID(U,!0))){v[O]=t.attributes.get(this.getUID(U,!0));continue}let B=U.clone();if(!a.morphTargetsRelative)for(let G=0,Y=U.count;G<Y;G++)for(let z=0;z<U.itemSize;z++)z===0&&B.setX(G,U.getX(G)-P.getX(G)),z===1&&B.setY(G,U.getY(G)-P.getY(G)),z===2&&B.setZ(G,U.getZ(G)-P.getZ(G)),z===3&&B.setW(G,U.getW(G)-P.getW(G));v[O]=this.processAccessor(B,a),t.attributes.set(this.getUID(P,!0),v[O])}u.push(v),M.push(e.morphTargetInfluences[x]),e.morphTargetDictionary!==void 0&&E.push(S[x])}l.weights=M,E.length>0&&(l.extras={},l.extras.targetNames=E)}let y=Array.isArray(e.material);if(y&&a.groups.length===0)return null;let p=!1;if(y&&a.index===null){let M=[];for(let E=0,S=a.attributes.position.count;E<S;E++)M[E]=E;a.setIndex(M),p=!0}let g=y?e.material:[e.material],_=y?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let M=0,E=_.length;M<E;M++){let S={mode:o,attributes:c};if(this.serializeUserData(a,S),u.length>0&&(S.targets=u),a.index!==null){let v=this.getUID(a.index);(_[M].start!==void 0||_[M].count!==void 0)&&(v+=":"+_[M].start+":"+_[M].count),t.attributes.has(v)?S.indices=t.attributes.get(v):(S.indices=this.processAccessor(a.index,a,_[M].start,_[M].count),t.attributes.set(v,S.indices)),S.indices===null&&delete S.indices}let x=await this.processMaterialAsync(g[_[M].materialIndex],a);x!==null&&(S.material=x),h.push(S)}p===!0&&a.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(M){M.writeMesh&&M.writeMesh(e,l)});let T=n.meshes.push(l)-1;return t.meshes.set(r,T),T}detectMeshQuantization(e,t){if(this.extensionsUsed[mu])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];Bp[s]&&Bp[s].includes(n)&&(this.extensionsUsed[mu]=!0,this.extensionsRequired[mu]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:fn.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.name),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=xs.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,a=[],o=[];for(let c=0;c<r.length;++c){let h=r[c],u=mt.parseTrackName(h.name),d=mt.findNode(t,u.nodeName),f=zp[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let m=1,y=h.values.length/h.times.length;f===zp.morphTargetInfluences&&(y/=d.morphTargetInfluences.length);let p;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(p="CUBICSPLINE",y/=3):h.getInterpolation()===Os?p="STEP":p="LINEAR",o.push({input:this.processAccessor(new Ke(h.times,m)),output:this.processAccessor(new Ke(h.values,y)),interpolation:p}),a.push({sampler:o.length-1,target:{node:s.get(d),path:f}})}let l={name:e.name||"clip_"+n.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(r.bones.length*16),c=new lt;for(let u=0;u<r.bones.length;++u)o.push(n.get(r.bones[u])),c.copy(r.boneInverses[u]),c.multiply(e.bindMatrix).toArray(l,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Ke(l,16)),joints:o,skeleton:n.get(a)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(n.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Wi(o,[0,0,0,1])||(r.rotation=o),Wi(l,[0,0,0])||(r.translation=l),Wi(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),Yv(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(r)-1;if(s.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&o.push(u)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),a}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,s=this.nodeMap,r=e.pivot,a={},o=e.quaternion.toArray(),l=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],c=e.scale.toArray();Wi(o,[0,0,0,1])||(a.rotation=o),Wi(l,[0,0,0])||(a.translation=l),Wi(c,[1,1,1])||(a.scale=c),a.extras={pivot:r.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let h=t.nodes.push(a)-1;s.set(e,h);let u={},d=[-r.x,-r.y,-r.z];if(Wi(d,[0,0,0])||(u.translation=d),e.isMesh||e.isLine||e.isPoints){let y=await this.processMeshAsync(e);y!==null&&(u.mesh=y)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let m=[t.nodes.push(u)-1];if(e.children.length>0){let y=[];for(let p=0,g=e.children.length;p<g;p++){let _=e.children[p];if(_.visible||n.onlyVisible===!1){let T=await this.processNodeAsync(_);T!==null&&y.push(T)}}y.length>0&&(u.children=y)}return a.children=m,await this._invokeAllAsync(function(y){y.writeNode&&y.writeNode(e,a)}),h}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new ki;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof ki?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);if(e.length===1)for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);else for(let s=0;s<e.length;s++){let r=t.animations[s]||[];for(let a=0;a<r.length;++a)this.processAnimation(r[a],e[s])}await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},_u=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let o=s.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},vu=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Mu=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(a,e.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(a,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(a,e.clearcoatNormalMap),r.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Su=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},bu=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(a,e.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(a,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},wu=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(a,e.transmissionMap),r.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Eu=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(a,e.thicknessMap),r.thicknessTexture=a}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Tu=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Au=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Gv)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let a={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(a,e.specularIntensityMap),r.specularTexture=a}if(e.specularColorMap){let a={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(a,e.specularColorMap),r.specularColorTexture=a}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ru=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let a={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(a,e.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(a,e.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Cu=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let a={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(a,e.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Iu=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Pu=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let a={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(a,e.bumpMap),r.bumpTexture=a}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Lu=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),a=new Float32Array(s.count*4),o=new Float32Array(s.count*3),l=s.instanceColor?new Float32Array(s.count*3):null,c=new lt,h=new L,u=new _n,d=new L,f=new Ne;for(let y=0;y<s.count;y++)s.getMatrixAt(y,c),c.decompose(h,u,d),h.toArray(r,y*3),u.toArray(a,y*4),d.toArray(o,y*3),l!==null&&(s.getColorAt(y,f),f.toArray(l,y*3));let m={TRANSLATION:n.processAccessor(new Ke(r,3)),ROTATION:n.processAccessor(new Ke(a,4)),SCALE:n.processAccessor(new Ke(o,3))};l!==null&&(m._COLOR_0=n.processAccessor(new Ke(l,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:m},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};xs.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),a=i.createInterpolant(new i.ValueBufferType(n)),o;if(i.times.length===0){s[0]=e;for(let l=0;l<n;l++)r[l]=0;o=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(a.evaluate(e),0),r.set(i.values,n),o=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(a.evaluate(e),i.values.length),o=s.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){s.set(i.times.slice(0,l+1),0),s[l+1]=e,s.set(i.times.slice(l+1),l+2),r.set(i.values.slice(0,(l+1)*n),0),r.set(a.evaluate(e),(l+1)*n),r.set(i.values.slice((l+1)*n),(l+2)*n),o=l+1;break}}return i.times=s,i.values=r,o},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let a=s[r],o=mt.parseTrackName(a.name),l=mt.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(Er)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[o.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let u;if(n[l.uuid]===void 0){u=a.clone();let f=new u.ValueBufferType(c*u.times.length);for(let m=0;m<u.times.length;m++)f[m*c+h]=u.values[m];u.name=(o.nodeName||"")+".morphTargetInfluences",u.values=f,n[l.uuid]=u,t.push(u);continue}let d=a.createInterpolant(new a.ValueBufferType(1));u=n[l.uuid];for(let f=0;f<u.times.length;f++)u.values[f*c+h]=d.evaluate(u.times[f]);for(let f=0;f<a.times.length;f++){let m=this.insertKeyframe(u,a.times[f]);u.values[m*c+h]=a.values[f]}}return i.tracks=t,i},toTypedBufferAttribute:function(i,e){let t=new Ke(new e(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let n=0,s=i.count;n<s;n++)for(let r=0;r<i.itemSize;r++)t.setComponent(n,r,i.getComponent(n,r));return t}};var Du=512,Wp=32,Vp=new xt;function Kv(i,e){let t=i.value;Object.defineProperty(i,"value",{get:()=>t,set:n=>{Xn(e),t=n}})}var so=class i extends vt{constructor(){let e=i.SkyShader,t=new yn({name:e.name,uniforms:hc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:sn,depthWrite:!1});super(new zt(1,1,1),t),Kv(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new xn(Du,Du,{type:Ln,format:Vr,depthBuffer:!1,generateMipmaps:!0,minFilter:In,magFilter:Bt,wrapS:An,wrapT:An});let n=new yt;n.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new ut([0,2,0,0,2,0],2)),this._noiseMesh=new vt(n,new yn({name:Nu.name,vertexShader:Nu.vertexShader,fragmentShader:Nu.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let s=new Hs(-1,1,1,-1,0,1),r=this._noiseTarget,a=this._noiseMesh,o=!0;t.uniforms.noiseMap.value=r.texture,t.onBeforeRender=function(c,h,u){o===!0&&(o=!1,l(c,u)),c.getCurrentViewport(Vp),t.uniforms.pixelAngle.value=2/(u.projectionMatrix.elements[5]*Vp.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(u.matrixWorld,2).negate()};function l(c,h){let u=c.getRenderTarget(),d=c.getActiveCubeFace(),f=c.getActiveMipmapLevel(),m=c.xr.enabled,y=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(a,s),c.xr.enabled=m,c.shadowMap.autoUpdate=y,c.setRenderTarget(u,d,f);let p=h.viewport;p!==void 0&&c.state.viewport(p)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},Nu={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${Wp}.0;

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

		}`};so.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new Ne(.451084,.681483,1)},mieAlbedo:{value:new Ne(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new Ne(.3125,1,.04375)},sunPosition:{value:new L},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new L(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${Du}.0;
		const float NOISE_CELLS = ${Wp}.0;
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

		}`};Nt.DEFAULT_UP.set(0,0,1);var qp=async i=>{for(let e=0;;e++)try{return await i()}catch(t){if(e===3)throw t;await new Promise(n=>setTimeout(n,600*(e+1)))}},Xp=(i,e)=>qp(async()=>{let t=await fetch(i);if(!t.ok)throw new Error(i);return t[e]()});async function $p(i,e){let[t,n]=await Promise.all([Xp(i+"kit.json?v=2","json"),Xp(i+"kit.bin?v=2","arrayBuffer")]);e(.4);let s=new Ua,r=["concrete","plaster","brick","wood","panel","black","marble","tile","corrugated","steel","asphalt","grass"],a=0,o=async(u,d)=>{let f=await qp(()=>s.loadAsync(i+"tex/"+u+".jpg?v=2"));return f.wrapS=f.wrapT=An,f.flipY=!1,f.anisotropy=8,d&&(f.colorSpace=tn),e(.4+.6*(++a/(r.length*2))),f},l={steel:[.32,.85],marble:[.18,0],tile:[.22,0],black:[.42,.1],panel:[.45,.35],corrugated:[.45,.55]},c={};await Promise.all(r.map(async u=>{let[d,f]=await Promise.all([o(u,!0),o(u+"_n")]),[m,y]=l[u]||[.85,0];c[u]=new $t({map:d,normalMap:f,roughness:m,metalness:y,vertexColors:!0})})),c.glass=new $t({color:10465981,roughness:.04,metalness:.3,transparent:!0,opacity:.3,side:rn,depthWrite:!1,envMapIntensity:1.6}),c.light=new $t({color:16777215,emissive:16777215,emissiveIntensity:1.2});let h={};for(let u of t.pieces)u.geo=u.parts.map(([d,f,m,y])=>{let p=new yt,g=new Int16Array(n,f,m*4),_=new Int8Array(n,f+m*8,m*4),T=new Float32Array(n,f+m*12,m*2),M=new Uint16Array(n,f+m*20,y),E=new Float32Array(m*3),S=new Float32Array(m*3),x=new Float32Array(m*3);for(let v=0;v<m;v++)for(let C=0;C<3;C++)E[v*3+C]=g[v*4+C]/2e3,S[v*3+C]=_[v*4+C]/127,x[v*3+C]=g[v*4+3]/32767;return p.setAttribute("position",new Ke(E,3)),p.setAttribute("normal",new Ke(S,3)),p.setAttribute("color",new Ke(x,3)),p.setAttribute("uv",new Ke(T,2)),p.setIndex(new Ke(M,1)),p.normalizeNormals(),[d,p]}),h[u.id]=u;return{pieces:h,slots:t.slots,mats:c,material:(u,d)=>c[u==="A"?d:t.slots[u]]}}var _c=class{constructor(e,t,n){this.kit=t,this.phone=n;let s=this.renderer=new mc({canvas:e,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.5:2)),s.toneMapping=Wa,s.shadowMap.enabled=!0,this.scene=new ki,this.camera=new dn(50,1,.1,3e4),this.scene.fog=new Sa(16777215,.0042),this.sky=new so,this.sky.scale.setScalar(28e3);let r=this.sky.material;r.vertexShader=r.vertexShader.replace("vWorldPosition = worldPosition.xyz","vWorldPosition = worldPosition.xzy").replace("normalize( sunPosition )","normalize( sunPosition.xzy )"),r.fragmentShader=r.fragmentShader.replace("vWorldPosition - cameraPosition","vWorldPosition - cameraPosition.xzy").replace("dot( direction, cameraDirection )","dot( direction, cameraDirection.xzy )").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb += mix(vec3(.034,.045,.075),vec3(.006,.01,.024),smoothstep(0.,.6,direction.y));
#include <tonemapping_fragment>`),this.scene.add(this.sky),this.sun=new ka(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(n?1536:3072),this.sun.shadow.normalBias=.04,this.sun.shadow.bias=-3e-4;let a=this.sun.shadow.camera;a.near=1,a.far=260,this.scene.add(this.sun,this.sun.target),this.fill=new Fa(16777215,5592405,.5),this.fill.position.set(0,0,1),this.scene.add(this.fill),this.pmrem=new qr(s),this.envScene=new ki,this.lamps=Array.from({length:n?5:10},()=>{let o=new za(16773597,0,24,1.7);return this.scene.add(o),o}),this.batches=new Map,this.holder=new Ot,this.scene.add(this.holder),this.ground(),this.grid(),this.glow(),this.time(17.6)}ground(){let e=this.kit.mats.asphalt.map.clone(),t=this.kit.mats.asphalt.normalMap.clone();e.repeat.setScalar(400),t.repeat.setScalar(400);let n=this.floor=new vt(new ai(1600,1600),new $t({map:e,normalMap:t,normalScale:new ke(.45,.45),roughness:.92,color:14211292}));n.position.z=-.02,n.receiveShadow=!0,this.scene.add(n)}glow(){let e=document.createElement("canvas"),t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);e.width=e.height=64,n.addColorStop(0,"rgba(255,255,255,.75)"),n.addColorStop(.2,"rgba(255,255,255,.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new Aa(e),r=(o,l,c)=>{let h=new cs(new yt,new Ur({map:s,size:o,color:l,sizeAttenuation:c,transparent:!0,depthWrite:!1,blending:Vs,fog:!1}));return h.frustumCulled=!1,this.scene.add(h),h};this.halos=r(4.5,16771532,!0),this.stars=r(3,16777215,!1);let a=[];for(let o=0;o<700;o++){let l=Math.random()*6.283,c=Math.random()**1.2*.96+.04,h=Math.sqrt(1-c*c);a.push(Math.cos(l)*h*13e3,Math.sin(l)*h*13e3,c*13e3)}this.stars.geometry.setAttribute("position",new ut(a,3))}grid(){let e=new yn({transparent:!0,depthWrite:!1,uniforms:{c:{value:new ke},k:{value:1}},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"varying vec3 w;uniform vec2 c;uniform float k;float g(float s,float t){vec2 q=w.xy/s,f=abs(fract(q-.5)-.5)/fwidth(q);return 1.-min(min(f.x,f.y)/t,1.);}void main(){float d=1.-smoothstep(12.,46.,distance(w.xy,c));float a=max(g(1.,1.)*.12,g(4.,1.3)*.36)*d*k;if(a<.004)discard;gl_FragColor=vec4(vec3(1.),a);}"});this.lines=new vt(new ai(120,120),e),this.lines.renderOrder=3,this.scene.add(this.lines)}time(e){this.hour=e;let t=Math.sin((e-5.5)/13.5*Math.PI)*(e<5.5||e>19?40:62),n=fn.degToRad((e-6)*14-60),s=fn.degToRad(Math.max(t,-6)),r=fn.smoothstep(t,-5,14),a=1-fn.smoothstep(t,4,32),o=this.dir=new L(Math.cos(s)*Math.cos(n),Math.cos(s)*Math.sin(n),Math.sin(s)),l=this.sky.material.uniforms;l.sunPosition.value.copy(o),l.rayleigh.value=1+a*1.4,l.mieCoefficient.value=.006+a*.008,l.mieDirectionalG.value=.8,l.cloudCoverage.value=.4,l.cloudDensity.value=.4;let c=new L(-.4,-.5,.75).normalize();this.light=t>1?o:c,this.sun.color.setHSL(.085,.75*a*r,.5+.5*(1-a*.42)),this.sun.intensity=t>1?6*fn.smoothstep(t,0,18)+.5:1.1,t<=1&&this.sun.color.set(11452384),this.fill.intensity=1.1-r*.85,this.fill.color.set(r>.5?14674431:9413320),this.fill.groundColor.set(5920595),this.renderer.toneMappingExposure=.46+(1-r)*.5;let h=new Ne(1317414).lerp(new Ne(12174546),r).lerp(new Ne(13082496),a*r*.55);this.scene.fog.color.copy(h),this.dark=1-fn.smoothstep(t,-2,16),this.map?.look(this.map.clay.value,this.dark),this.halos.material.opacity=this.dark,this.stars.material.opacity=fn.smoothstep(this.dark,.8,1),this.halos.visible=this.dark>.05&&this.studio!==!1,this.stars.visible=this.dark>.8&&this.studio!==!1,this.kit.mats.light.emissiveIntensity=1.4+this.dark*3.4,clearTimeout(this.envTimer),this.envTimer=setTimeout(()=>this.env(),this.envRT?90:0),this.studio===!1?(this.sun.color.set(16777215),this.sun.intensity=2.1,this.light=new L(-.62,-.38,.5).normalize(),this.fill.color.set(16777215),this.fill.groundColor.set(3158586),this.fill.intensity=.75,this.scene.fog.color.set(526602),this.scene.background=new Ne(526602),this.renderer.toneMappingExposure=1.3,this.sky.visible=!1):(this.sky.visible=!0,this.scene.background=null),this.lampsDirty=!0,this.dirty=!0}env(){let e=this.sky.visible;this.sky.visible=!0,this.envScene.add(this.sky);let t=this.pmrem.fromScene(this.envScene,0,.1,4e4);this.scene.add(this.sky),this.sky.visible=e,this.scene.environment=t.texture,this.scene.environmentIntensity=this.studio===!1?.12:1.1-(1-this.dark)*.55,this.envRT?.dispose(),this.envRT=t,this.dirty=!0}sync(e){let t=new Map;for(let s of e){let r=s.p+"|"+s.f,a=t.get(r);a||t.set(r,a=[]),a.push(s)}for(let[s,r]of this.batches)t.has(s)||(r.meshes.forEach(a=>{this.holder.remove(a),a.dispose()}),this.batches.delete(s));let n=new lt;for(let[s,r]of t){let a=this.batches.get(s),[o,l]=s.split("|");if(!a||a.cap<r.length){a?.meshes.forEach(h=>{this.holder.remove(h),h.dispose()});let c=Math.max(8,Math.ceil(r.length*1.6));a={cap:c,meshes:this.kit.pieces[o].geo.map(([h,u])=>{let d=new bi(u,this.kit.material(h,l),c);return d.castShadow=h!=="G",d.receiveShadow=h!=="E",d.userData.key=s,d.frustumCulled=!1,this.holder.add(d),d})},this.batches.set(s,a)}a.list=r,r.forEach((c,h)=>{nM(n,c),a.meshes.forEach(u=>u.setMatrixAt(h,n))}),a.meshes.forEach(c=>{c.count=r.length,c.instanceMatrix.needsUpdate=!0,c.boundingSphere=null})}this.lit=e.filter(s=>this.kit.pieces[s.p].light).map(s=>{let[r,a,o]=this.kit.pieces[s.p].light,l=s.r*Math.PI/180;return new L(s.x+r*Math.cos(l)-a*Math.sin(l),s.y+r*Math.sin(l)+a*Math.cos(l),s.z+o)}),this.halos.geometry.dispose(),this.halos.geometry=new yt().setFromPoints(this.lit.length?this.lit:[new L(0,0,-50)]),this.lampsDirty=!0,this.dirty=!0}hit(e){let t=e.intersectObject(this.holder,!0)[0];if(!t)return null;let n=this.batches.get(t.object.userData.key).list[t.instanceId],s=new lt;return t.object.getMatrixAt(t.instanceId,s),{o:n,point:t.point,distance:t.distance,normal:t.face.normal.clone().transformDirection(s)}}ghost(e,t){let n=new Ot;for(let[s,r]of this.kit.pieces[e].geo){let a=new vt(r,this.kit.material(s,t));a.castShadow=s!=="G",n.add(a)}return n.add(this.frame(e)),n}frame(e,t){let{min:n,max:s}=this.kit.pieces[e],r=new zt(s[0]-n[0]+.06,s[1]-n[1]+.06,s[2]-n[2]+.06);r.translate((s[0]+n[0])/2,(s[1]+n[1])/2,(s[2]+n[2])/2);let a=new Ot;return a.add(new ls(new La(r),new ri({color:16777215,toneMapped:!1,depthTest:!t,transparent:!0}))),t&&a.add(new vt(r,new as({color:16777215,transparent:!0,opacity:.13,depthWrite:!1}))),a.renderOrder=5,a}scale(e,t){this.scene.fog.density=e,Math.abs(this.camera.near-t)>t*.1&&(this.camera.near=t,this.camera.updateProjectionMatrix())}attach(e){this.map=e,this.floor.visible=!1,e.look(e.clay.value,this.dark),this.dirty=!0}quality(e){this.renderer.setPixelRatio(Math.min(devicePixelRatio,[1,1.5,2][e]));let t=[1024,2048,4096][e];this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.setScalar(t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.lampsDirty=this.dirty=!0}render(e,t){let n=fn.clamp(t*1.1,22,75),s=this.sun.shadow.camera;if(Math.abs((this.span||0)-n)>2&&(this.span=n,s.left=s.bottom=-n,s.right=s.top=n,s.updateProjectionMatrix()),this.sun.target.position.set(Math.round(e.x),Math.round(e.y),Math.round(e.z/4)*4),this.sun.position.copy(this.sun.target.position).addScaledVector(this.light,130),this.lampsDirty||!this.last||this.last.distanceTo(e)>3){this.last=e.clone(),this.lampsDirty=!1;let r=(this.lit||[]).map(a=>[a,a.distanceToSquared(e)]).sort((a,o)=>a[1]-o[1]);this.lamps.forEach((a,o)=>{let l=r[o];a.intensity=l?this.dark*85:0,l&&a.position.copy(l[0])})}this.sky.position.copy(this.camera.position),this.stars.position.copy(this.camera.position),this.renderer.render(this.scene,this.camera)}size(e,t){this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=Math.min(100,(this.fov||48)*(e<t?1.28:1)),this.camera.updateProjectionMatrix(),this.dirty=!0}},jv=new _n,Qv=new L(1,1,1),eM=new L(0,0,1),tM=new L,nM=(i,e)=>i.compose(tM.set(e.x,e.y,e.z),jv.setFromAxisAngle(eM,e.r*Math.PI/180),Qv);var iM=[[.03,.04,.05],[.085,.115,.05],[.27,.2,.125],[.045,.08,.035],[.42,.34,.23],[.115,.115,.115]],sM=[[.012,.013,.015],[.075,.077,.08],[.1,.102,.105],[.06,.062,.065],[.15,.152,.156],[.05,.051,.053]],rM=(i,e,t)=>fn.smoothstep(t,i,e);async function Yp(i){let[e,t]=await Promise.all([fetch(i+"world.json?v=4").then(a=>{if(!a.ok)throw 0;return a.json()}),fetch(i+"world.bin.gz?v=4").then(a=>{if(!a.ok)throw 0;return a.arrayBuffer()})]),n=new Uint8Array(t),s=n[0]===31?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():t,r=(a,o)=>new o(s,...e.secs[a]);return{...e,h:r("h",Int16Array),kind:r("kind",Uint8Array),zone:r("zone",Uint8Array),nodes:r("nodes",Int16Array),ab:r("ab",Uint16Array),ea:r("ea",Uint8Array),build:r("build",Int16Array),lamps:r("lamps",Int16Array),signals:r("signals",Int16Array),track:r("rail",Int16Array)}}var vc=class{constructor(e,t,n){this.d=e,this.world=t,this.root=new Ot,this.group=new Ot,this.root.add(this.group),this.site=null,this.night={value:1},this.clay={value:1},this.clock={value:0},this.spot={value:new xt(0,0,0,-1)},[this.x0,this.y0,this.s,this.w,this.hh]=e.grid,this.level=n,this.terrain(),this.sea(),this.roads(),this.houses(),this.trees(),this.points(),this.traffic(),this.nearby=new Ot,this.group.add(this.nearby),t.scene.add(this.root)}at(e,t){return this.d.h[Math.max(0,Math.min(this.hh-1,t))*this.w+Math.max(0,Math.min(this.w-1,e))]/32}height(e,t){let n=(e-this.x0)/this.s,s=(t-this.y0)/this.s,r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a;return o+l<1?this.at(r,a)*(1-o-l)+this.at(r+1,a)*o+this.at(r,a+1)*l:this.at(r+1,a+1)*(o+l-1)+this.at(r,a+1)*(1-o)+this.at(r+1,a)*(1-l)}node(e,t,n=60){let{nodes:s,ab:r,ea:a}=this.d,o=null,l=n*n;for(let c=0;c<r.length/2;c++){let h=r[c*2]*3,u=r[c*2+1]*3,d=s[h]/4,f=s[h+1]/4,m=s[u]/4-d,y=s[u+1]/4-f;if(Math.abs(d-e)>200||Math.abs(f-t)>200)continue;let p=Math.max(0,Math.min(1,((e-d)*m+(t-f)*y)/(m*m+y*y||1))),g=(d+m*p-e)**2+(f+y*p-t)**2;g<l&&(l=g,o={d:Math.sqrt(g),z:(s[h+2]+(s[u+2]-s[h+2])*p)/32,street:a[c*4+2]+a[c*4+3]*256,turn:Math.atan2(y,m)*180/Math.PI})}return o}describe(e,t){let n=this.node(e,t,18),s=this.node(e,t,260),r=Math.round((e-this.x0)/this.s),a=Math.round((t-this.y0)/this.s),o=r>=0&&a>=0&&r<this.w&&a<this.hh,l=o&&this.d.zone[a*this.w+r],c="",h=1e9;for(let[m,y,p]of this.d.streets){let g=(y-e)**2+(p-t)**2;g<h&&(h=g,c=m)}s?.street&&(c=this.d.streets[s.street-1]?.[0]||c);let u="",d=1e9;for(let[m,y,p]of this.d.postal){let g=(y-e)**2+(p-t)**2;g<d&&(d=g,u=m)}let f=!o||this.d.kind[a*this.w+r]===0;return{x:e,y:t,z:Math.max(f?0:-50,n&&Math.abs(n.z-this.height(e,t))<14?n.z:this.height(e,t)+.3),zone:l?this.d.zones[l-1][0]:f?"Pacific Ocean":"San Andreas",street:c,postal:u,water:f,turn:s?s.turn:0}}terrain(){let e=this.level>0?1:2,t=Math.floor((this.w-1)/e)+1,n=Math.floor((this.hh-1)/e)+1,s=new Float32Array(t*n*3),r=new Float32Array(t*n*3),a=new Float32Array(t*n*3),o=new Uint32Array((t-1)*(n-1)*6);this.tw=t,this.th=n,this.step=e;for(let u=0,d=0;u<n;u++)for(let f=0;f<t;f++,d+=3){let m=f*e,y=u*e,p=this.d.kind[y*this.w+m],g=((m*73^y*179)&31)/31*.16+.92,_=Math.min(1,(Math.abs(this.at(m+1,y)-this.at(m-1,y))+Math.abs(this.at(m,y+1)-this.at(m,y-1)))/34);s[d]=this.x0+m*this.s,s[d+1]=this.y0+y*this.s,s[d+2]=this.at(m,y);for(let T=0;T<3;T++)r[d+T]=(iM[p][T]*(1-_*.6)+[.15,.125,.1][T]*_*.6)*g,a[d+T]=sM[p][T]*g}for(let u=0,d=0;u<n-1;u++)for(let f=0;f<t-1;f++){let m=u*t+f;o.set([m,m+1,m+t,m+1,m+t+1,m+t],d),d+=6}let l=this.geo=new yt;l.setAttribute("position",new Ke(s,3)),l.setAttribute("color",new Ke(r,3)),l.setAttribute("tint",new Ke(a,3)),l.setIndex(new Ke(o,1)),l.computeVertexNormals(),this.original=s.slice();let c=new $t({vertexColors:!0,roughness:1,envMapIntensity:.65});c.onBeforeCompile=u=>{Object.assign(u.uniforms,{clay:this.clay}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 tint;uniform float clay;varying vec3 gp;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb=mix(vColor.rgb,tint,clay);gp=position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gp;uniform float clay;float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.8+.28*n2(gp.xy*.11)+.16*n2(gp.xy*.9);float hz=gp.z/20.,fw=fwidth(hz);diffuseColor.rgb+=clay*.055*(1.-smoothstep(0.,1.3,abs(fract(hz-.5)-.5)/max(fw,1e-4)))*step(fw,.45)*step(3.,gp.z);`)};let h=this.land=new vt(l,c);h.receiveShadow=!0,h.frustumCulled=!1,this.group.add(h)}sea(){let t=new Uint8Array(65536);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=0,c=0;for(let[h,u,d,f]of[[1,2,1,0],[3,-1,.7,2],[-2,5,.5,4],[7,3,.3,1],[5,-9,.22,3],[-11,6,.16,5]]){let m=Math.cos((h*o+u*a)/128*6.2832+f)*d;l+=m*h/6,c+=m*u/6}t.set([128+l*34,128+c*34,255,255],(a*128+o)*4)}let n=this.ripple=new zs(t,128,128);n.wrapS=n.wrapT=An,n.magFilter=Bt,n.minFilter=In,n.generateMipmaps=!0,n.repeat.setScalar(700),n.needsUpdate=!0,this.waterMat=new $t({color:1780792,roughness:.22,metalness:.1,normalMap:n,normalScale:new ke(.35,.35)});let s=new vt(new ai(42e3,42e3),this.waterMat);s.position.set(250,1950,0);let r=new vt(new ai(3100,1500),this.waterMat.clone());r.material.normalMap=n.clone(),r.material.normalMap.repeat.setScalar(38),r.position.set(1e3,4150,30),this.water=[s,r],this.group.add(s,r)}roads(){let{nodes:e,ab:t,ea:n}=this.d,s=t.length/2,r=new Float32Array(s*12),a=new Float32Array(s*12),o=new Uint32Array(s*6);for(let p=0;p<s;p++){let g=t[p*2]*3,_=t[p*2+1]*3,T=n[p*4],M=n[p*4+1],E=Math.max(1,(T>>4)+(T&15)),S=(M&4)>0,x=E*(S?3.4:5)/2+(S?0:.8),v=e[g]/4,C=e[g+1]/4,A=e[g+2]/32,U=e[_]/4,O=e[_+1]/4,P=e[_+2]/32,B=Math.hypot(U-v,O-C)||1,G=(U-v)/B,Y=(O-C)/B,z=x*.42,Q=.04+p%6*.012+(S?0:M&1?.16:.09),q=T>>4&&T&15?1:0,ee=(M&1?2:S?0:1)+q*.5;[[v-G*z,C-Y*z,A,-1,-z],[v-G*z,C-Y*z,A,1,-z],[U+G*z,O+Y*z,P,-1,B+z],[U+G*z,O+Y*z,P,1,B+z]].forEach(([pe,Se,Qe,J,me],be)=>{r.set([pe-Y*x*J,Se+G*x*J,Qe+Q],(p*4+be)*3),a.set([J*x,me,ee],(p*4+be)*3)}),o.set([0,2,1,1,2,3].map(pe=>pe+p*4),p*6)}let l=new yt;l.setAttribute("position",new Ke(r,3)),l.setAttribute("lane",new Ke(a,3)),l.setIndex(new Ke(o,1));let c=new Int8Array(s*16);for(let p=2;p<c.length;p+=4)c[p]=127;l.setAttribute("normal",new Ke(c,4,!0));let h=new $t({color:16777215,roughness:1,envMapIntensity:.4,side:rn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});h.onBeforeCompile=p=>{Object.assign(p.uniforms,{clay:this.clay,night:this.night,spot:this.spot}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 spot;attribute vec3 lane;varying vec3 ln;varying vec2 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
ln=lane;wp=position.xy;if(distance(wp,spot.xy)<spot.w&&abs(transformed.z-spot.z)<4.)transformed.z=spot.z-.07+fract(transformed.z*31.)*.02;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 ln;varying vec2 wp;uniform float clay,night;`).replace("#include <color_fragment>",`#include <color_fragment>
float w=fwidth(ln.x)+.0001,tp=floor(ln.z+.1),bo=step(.3,ln.z-tp);float fade=smoothstep(1.2,.25,w);vec3 rc=mix(vec3(.075,.074,.07),vec3(.036,.037,.039),step(.5,tp));float mid=bo*(1.-smoothstep(.09,.09+w,abs(abs(ln.x)-.16)));float q=abs(fract(ln.x/5.+(bo>.5?0.:.5)+.5)-.5)*5.;float dash=(1.-smoothstep(.07,.07+w,q))*step(.55,fract(ln.y/9.))*step(.4,abs(ln.x));rc=mix(rc,vec3(.5),max(mid,dash*.8)*step(.5,tp)*fade);diffuseColor.rgb=mix(rc,vec3(.2+.14*tp),clay);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=clay*vec3(.86,.93,1.)*(.05+.2*tp+.16*step(1.5,tp))*(.35+night);`)};let u=this.road=new vt(l,h);u.receiveShadow=!0,u.frustumCulled=!1,this.group.add(u);let d=[],f=this.d.track,m=0;for(let p of this.d.rail){for(let g=m;g<m+p-1;g++){let _=[f[g*3]/4,f[g*3+1]/4,f[g*3+2]/32+.3],T=[f[g*3+3]/4,f[g*3+4]/4,f[g*3+5]/32+.3];Math.hypot(_[0]-T[0],_[1]-T[1])<200&&d.push(..._,...T)}m+=p}let y=new yt;y.setAttribute("position",new ut(d,3)),this.rails=new ls(y,new ri({color:9278105,transparent:!0,opacity:.5})),this.rails.frustumCulled=!1,this.group.add(this.rails)}houses(){let e=this.d.build,t=e.length/7,n=new Map;for(let o=0;o<t;o++){let[l,c,h,u,d,f,m]=[e[o*7]/4,e[o*7+1]/4,e[o*7+2]/32,e[o*7+3]/16,e[o*7+4]/16,e[o*7+5]/16,e[o*7+6]/64],y=Math.floor(l/700)+":"+Math.floor(c/700);n.has(y)||n.set(y,[]);let p=n.get(y),g=o*7919%97/97;if(f>34){let _=.62+g*.22;p.push([l,c,h-2,u,d,f*_+2,m],[l,c,h+f*_,u*.74,d*.74,f*(1-_),m],[l,c,h+f,u*.2,d*.2,3.5,m])}else p.push([l,c,h-2,u,d,f+2,m]),f>7&&this.level>0&&p.push([l+(g-.5)*u*.4,c+(g-.5)*d*.3,h+f,3+g*3,2.6,1.7,m])}let s=new zt(1,1,1);s.translate(0,0,.5);let r=this.houseMat=new $t({roughness:.78});r.onBeforeCompile=o=>{Object.assign(o.uniforms,{clay:this.clay,night:this.night}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lp,ln;flat varying vec3 sz;flat varying float id;float hv(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <begin_vertex>",`#include <begin_vertex>
sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));lp=position*sz;ln=normal;id=hv(floor(instanceMatrix[3].xy));`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lp,ln;flat varying vec3 sz;flat varying float id;uniform float clay,night;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 bc=mix(vec3(.3,.27,.23),mix(vec3(.36,.29,.22),vec3(.13,.14,.155),step(.55,id)),step(.3,id));if(sz.z>45.)bc=mix(vec3(.05,.065,.085),vec3(.19,.195,.2),id);diffuseColor.rgb=mix(bc,vec3(.15+.2*id),clay);diffuseColor.rgb*=.5+.5*smoothstep(0.,9.,lp.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(abs(ln.z)<.5&&sz.z>4.){vec2 g=vec2(abs(ln.x)>.5?lp.y:lp.x,lp.z-2.)/vec2(2.9,3.3);vec2 c=floor(g),f=fract(g);float fw=max(fwidth(g.x),fwidth(g.y));float near=1.-smoothstep(.35,.9,fw);float wi=step(.24,f.x)*step(f.x,.8)*step(.3,f.y)*step(f.y,.78);diffuseColor.rgb*=1.-.5*wi*near;float on=step(.68,hh(c+floor(id*91.)+floor(ln.xy*7.+.5)));totalEmissiveRadiance+=mix(vec3(1.,.8,.55),vec3(.85,.93,1.),max(clay,step(.7,hh(c.yy+id))))*mix(.13,wi*on,near)*night*(sz.z>40.?.95:.6);}else if(ln.z>.5&&clay>.5)diffuseColor.rgb*=1.25;`)},this.cells=[];let a=new Nt;for(let o of n.values()){let l=new bi(s,r,o.length);o.forEach(([c,h,u,d,f,m,y],p)=>{a.position.set(c,h,u),a.rotation.z=y*Math.PI/180,a.scale.set(d,f,m),a.updateMatrix(),l.setMatrixAt(p,a.matrix)}),l.computeBoundingSphere(),l.userData={list:o,saved:l.instanceMatrix.array.slice(),c:l.boundingSphere.center.clone(),r:l.boundingSphere.radius},l.receiveShadow=!0,this.cells.push(l),this.group.add(l)}}trees(){let e=[2500,9e3,16e3][this.level],t=new Pa(1,1,this.level?7:5,1),n=new Na(1,this.level?1:0),s=new Map,r=new Nt,a=new Ne;t.rotateX(Math.PI/2),t.translate(0,0,.5),n.scale(1.1,1.1,.42),n.translate(0,0,.66);let o=77,l=0,c=0,h=()=>(o=o*48271%2147483647)/2147483647;for(;c<e&&l++<e*12;){let u=Math.floor(h()*this.w),d=Math.floor(h()*this.hh),f=this.d.kind[d*this.w+u];if(!(f===3&&h()<.9)&&!(f===1&&h()<.3))continue;let m=this.x0+(u+h()-.5)*this.s,y=this.y0+(d+h()-.5)*this.s,p=this.height(m,y);if(p<3)continue;let g=f+":"+Math.floor(m/1400)+":"+Math.floor(y/1400);s.has(g)||s.set(g,[]),s.get(g).push([m,y,p-.5,f===3?1.7+h()*1.3:2+h()*1.8,f===3?10+h()*12:5+h()*5,h()]),c++}this.woods=[],this.leafMat=new $t({roughness:1,flatShading:!0});for(let[u,d]of s){let f=new bi(u[0]==="3"?t:n,this.leafMat,d.length);d.forEach(([m,y,p,g,_,T],M)=>{r.position.set(m,y,p),r.rotation.z=T*6,r.scale.set(g,g,_),r.updateMatrix(),f.setMatrixAt(M,r.matrix),f.setColorAt(M,a.setRGB(.045+T*.03,.08+T*.04,.03+T*.015))}),f.computeBoundingSphere(),f.userData={list:d,saved:f.instanceMatrix.array.slice(),c:f.boundingSphere.center.clone(),r:f.boundingSphere.radius},this.woods.push(f),this.group.add(f)}}points(){let e=this.d.lamps,t=e.length/4,n=new Float32Array(t*3);for(let r=0;r<t;r++)n.set([e[r*4]/4,e[r*4+1]/4,e[r*4+2]/32+7],r*3);let s=new yt;s.setAttribute("position",new Ke(n,3)),this.glow=new cs(s,this.world.halos.material.clone()),this.glow.material.size=15,this.glow.frustumCulled=!1,this.group.add(this.glow)}marks(e){if(!this.pins){let t=new Nt,n=new Gi(5,5,60,6,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,30),this.pins=new bi(n,new as({color:16777215,transparent:!0,opacity:.28,depthWrite:!1,side:rn,blending:Vs,fog:!1}),this.d.mlo.length),this.d.mlo.forEach(([,,s,r,a],o)=>{t.position.set(s,r,Math.max(a,this.height(s,r))),t.updateMatrix(),this.pins.setMatrixAt(o,t.matrix)}),this.pins.frustumCulled=!1,this.group.add(this.pins)}this.pins.visible=e}traffic(){let{nodes:e,ab:t,ea:n}=this.d,s=new Map,r=[250,700,1400][this.level];this.lanes=[];for(let o=0;o<t.length/2;o++){let l=n[o*4];if(n[o*4+1]&4)continue;let h=t[o*2],u=t[o*2+1],d=(f,m)=>{s.has(f)||s.set(f,[]),s.get(f).push(m)};l>>4&&(d(h,u),this.lanes.push([h,u])),l&15&&(d(u,h),this.lanes.push([u,h]))}this.next=s,this.cars=Array.from({length:r},(o,l)=>{let[c,h]=this.lanes[Math.floor(Math.random()*this.lanes.length)];return{a:c,b:h,t:Math.random(),v:13+Math.random()*17,i:l}});let a=new yt;a.setAttribute("position",new Ke(new Float32Array(r*3),3)),this.moving=new cs(a,this.world.halos.material.clone()),this.moving.material.size=13,this.moving.material.color.set(16777215),this.moving.frustumCulled=!1,this.group.add(this.moving),this.nodes=e}drive(e){let t=this.moving.geometry.attributes.position,n=this.nodes;for(let s of this.cars){let r=n[s.a*3]/4,a=n[s.a*3+1]/4,o=n[s.b*3]/4,l=n[s.b*3+1]/4,c=Math.hypot(o-r,l-a)||1;if(s.t+=s.v*e/c,s.t>=1){let h=(this.next.get(s.b)||[]).filter(u=>u!==s.a);if(h.length){let u=h[Math.floor(Math.random()*h.length)];s.a=s.b,s.b=u,s.t=0}else{let[u,d]=this.lanes[Math.floor(Math.random()*this.lanes.length)];s.a=u,s.b=d,s.t=0}r=n[s.a*3]/4,a=n[s.a*3+1]/4,o=n[s.b*3]/4,l=n[s.b*3+1]/4,c=Math.hypot(o-r,l-a)||1}t.setXYZ(s.i,r+(o-r)*s.t+(l-a)/c*2.4,a+(l-a)*s.t-(o-r)/c*2.4,(n[s.a*3+2]+(n[s.b*3+2]-n[s.a*3+2])*s.t)/32+1)}t.needsUpdate=!0}look(e,t){this.clay.value=e,this.night.value=Math.max(t,.02),this.glow.material.opacity=Math.max(0,t)*(e?.55:.85),this.glow.visible=t>.05,this.moving.material.opacity=.25+t*.75,this.moving.visible=t>.15||e>0;for(let n of this.water)n.material.color.set(e?460810:1454143).lerp(new Ne(329740),t*.8),n.material.roughness=e?.34:.2;this.leafMat.color.set(e?9080211:16777215)}place(e,t=26){this.site=e,this.radius=t,e?this.spot.value.set(e.x,e.y,e.z,t+14):this.spot.value.setW(-1);let n=this.geo.attributes.position;if(!!(e||this.dug)){if(n.array.set(this.original),e){let r=t+14+this.s*this.step,a=r+60,o=this.s*this.step,l=Math.max(0,Math.floor((e.x-a-this.x0)/o)),c=Math.min(this.tw-1,Math.ceil((e.x+a-this.x0)/o)),h=Math.max(0,Math.floor((e.y-a-this.y0)/o)),u=Math.min(this.th-1,Math.ceil((e.y+a-this.y0)/o));for(let d=h;d<=u;d++)for(let f=l;f<=c;f++){let m=(d*this.tw+f)*3+2,y=Math.hypot(n.array[m-2]-e.x,n.array[m-1]-e.y),p=1-rM(r,a,y);n.array[m]+=(e.z-.15-n.array[m])*p}}n.needsUpdate=!0,this.geo.computeVertexNormals()}this.dug=!!e;for(let r of[...this.cells,...this.woods])!r.userData.cut&&!(e&&r.userData.c.distanceTo(new L(e.x,e.y,e.z))<r.userData.r+t+30)||(r.instanceMatrix.array.set(r.userData.saved),r.userData.cut=!1,e&&r.userData.list.forEach(([a,o,,l],c)=>{Math.hypot(a-e.x,o-e.y)<t+l*.6&&(r.instanceMatrix.array.fill(0,c*16,c*16+15),r.userData.cut=!0)}),r.instanceMatrix.needsUpdate=!0);this.nearby.clear(),e?(this.root.rotation.z=-e.h*Math.PI/180,this.group.position.set(-e.x,-e.y,-e.z),this.lampsNear(e.x,e.y)):(this.root.rotation.z=0,this.group.position.set(0,0,0)),this.root.updateMatrixWorld(!0)}local(e,t){let n=this.site,s=n.h*Math.PI/180;return this.height(n.x+e*Math.cos(s)-t*Math.sin(s),n.y+e*Math.sin(s)+t*Math.cos(s))-n.z}index(){this.near={road:new Map,box:new Map};let e=(r,a,o,l,c,h)=>{for(let u=Math.floor(a/40);u<=Math.floor(l/40);u++)for(let d=Math.floor(o/40);d<=Math.floor(c/40);d++){let f=u*1e3+d,m=r.get(f);m||r.set(f,m=[]),m.push(h)}},{nodes:t,ab:n,ea:s}=this.d;for(let r=0;r<n.length/2;r++){let a=n[r*2]*3,o=n[r*2+1]*3,l=s[r*4],c=s[r*4+1]&4,h=Math.max(1,(l>>4)+(l&15))*(c?3.4:5)/2+(c?0:.8),u=[t[a]/4,t[a+1]/4,t[a+2]/32,t[o]/4,t[o+1]/4,t[o+2]/32,h];e(this.near.road,Math.min(u[0],u[3])-h,Math.min(u[1],u[4])-h,Math.max(u[0],u[3])+h,Math.max(u[1],u[4])+h,u)}for(let r of this.cells)for(let[a,o,l,c,h,u,d]of r.userData.list){let f=Math.hypot(c,h)/2+1,m=d*Math.PI/180;e(this.near.box,a-f,o-f,a+f,o+f,{x:a,y:o,z:l,w:c/2,d:h/2,top:l+u,c:Math.cos(m),s:Math.sin(m),size:c})}}lampsNear(e,t){this.nearby.clear();let n=new Gi(.08,.13,7.2,6),s=new zt(.1,2.6,.1),r=new $t({color:3816769,roughness:.5,metalness:.6}),a=new Nt,o=h=>{let u=[];for(let d=0;d<h.length;d+=4){let f=[h[d]/4,h[d+1]/4,h[d+2]/32,h[d+3]/64*Math.PI/180],m=Math.hypot(f[0]-e,f[1]-t);Math.hypot(f[0]-this.site.x,f[1]-this.site.y)>this.radius&&m<420&&u.push(f)}return u};n.rotateX(Math.PI/2),n.translate(0,0,3.6),s.translate(0,-1.2,7.1);let l=o(this.d.lamps),c=o(this.d.signals);for(let[h,u,d]of[[n,l,1],[s,l,1],[n,c,.8]]){if(!u.length)continue;let f=new bi(h,r,u.length);u.forEach(([m,y,p,g],_)=>{a.position.set(m,y,p),a.rotation.z=g,a.scale.setScalar(d),a.updateMatrix(),f.setMatrixAt(_,a.matrix)}),f.castShadow=this.level>0,this.nearby.add(f)}}toWorld(e,t){let n=this.site,s=n.h*Math.PI/180;return[n.x+e*Math.cos(s)-t*Math.sin(s),n.y+e*Math.sin(s)+t*Math.cos(s)]}boxes(e,t,n=0){if(!this.site)return[];this.near||this.index();let[s,r]=this.toWorld(e,t),a=[];for(let o of this.near.box.get(Math.floor(s/40)*1e3+Math.floor(r/40))||[]){let l=s-o.x,c=r-o.y;Math.abs(l*o.c+c*o.s)<o.w+n&&Math.abs(c*o.c-l*o.s)<o.d+n&&Math.hypot(o.x-this.site.x,o.y-this.site.y)>=this.radius+o.size*.6&&a.push([o.z-this.site.z,o.top-this.site.z])}return a}ground(e,t,n=1e9){let s=this.site;if(!s)return 0;this.near||this.index();let[r,a]=this.toWorld(e,t),o=this.s*this.step,l=(r-this.x0)/o,c=(a-this.y0)/o,h=Math.floor(l),u=Math.floor(c),d=this.geo.attributes.position.array,f=(_,T)=>d[(Math.max(0,Math.min(this.th-1,T))*this.tw+Math.max(0,Math.min(this.tw-1,_)))*3+2],m=l-h,y=c-u,p=Math.hypot(e,t)<this.radius+14,g=Math.max(m+y<1?f(h,u)*(1-m-y)+f(h+1,u)*m+f(h,u+1)*y:f(h+1,u+1)*(m+y-1)+f(h,u+1)*(1-m)+f(h+1,u)*(1-y),0)-s.z;for(let[_,T,M,E,S,x,v]of this.near.road.get(Math.floor(r/40)*1e3+Math.floor(a/40))||[]){let C=E-_,A=S-T,U=C*C+A*A||1,O=Math.max(0,Math.min(1,((r-_)*C+(a-T)*A)/U));if(Math.hypot(_+C*O-r,T+A*O-a)>v)continue;let P=M+(x-M)*O-s.z+.1;p&&Math.abs(P)<4&&(P=-.06),P>g&&P<=n+.6&&(g=P)}return p&&Math.abs(g)<.3?0:g}pick(e){let t=e.origin,n=e.direction,s=new L,r=0;for(let a=1;a<26e3;a+=Math.max(4,(t.z+n.z*a-0)*.02)){if(s.copy(t).addScaledVector(n,a),s.z<=Math.max(0,this.height(s.x,s.y))){let o=r,l=a;for(let c=0;c<14;c++){let h=(o+l)/2;s.copy(t).addScaledVector(n,h),s.z<=Math.max(0,this.height(s.x,s.y))?l=h:o=h}return s}r=a}return null}update(e,t,n){this.clock.value+=e,this.ripple.offset.set(this.clock.value*.012,this.clock.value*.017);let s=t.position.clone().applyMatrix4(this.group.matrixWorld.clone().invert());for(let r of this.cells)r.visible=s.distanceTo(r.userData.c)-r.userData.r<n;for(let r of this.woods)r.visible=s.distanceTo(r.userData.c)-r.userData.r<n*.8;this.moving.visible&&this.drive(e)}};function Uu({w:i=2,d:e=2,floors:t=1,wall:n="plaster",floor:s="concrete",win:r="wall_window",roof:a="flat",x:o=0,y:l=0,balcony:c=!1,front:h=null,inside:u=!0}){let d=[],f=(E,S,x,v=0,C=0,A="")=>d.push({p:E,f:A,x:o+S,y:l+x,z:v,r:C}),m=i*4,y=e*4,p=E=>-m/2+2+E*4,g=E=>-y/2+2+E*4,_=t>1,T=E=>E%2?0:i-1;for(let E=0;E<t;E++){let S=E*3.4;for(let v=0;v<i;v++)for(let C=0;C<e;C++)E&&v===T(E-1)&&C===e-1||f("floor4",p(v),g(C),S,0,s);let x=Math.floor((i-1)/2);for(let v=0;v<i;v++){let C=!E&&v===x,A=C?"wall_door":h&&!E?h:r;f(A,p(v),-y/2,S,0,A==="wall_glass"?"":n),C&&f("door",p(v),-y/2,S,0,"wood"),f(v%2||i<3?r:"wall4",p(v),y/2,S,180,r==="wall_glass"&&(v%2||i<3)?"":n),c&&E&&v===x&&f("balcony",p(v),-y/2-.1,S,0,s)}for(let v=0;v<e;v++)for(let C of[-1,1]){let A=(v+(C>0?1:0))%2?"wall4":r;f(A,C*m/2,g(v),S,C*90,A==="wall_glass"?"":n)}for(let v of[-1,1])for(let C of[-1,1])f("pillar",v*m/2,C*y/2,S,0,n);if(_&&E<t-1&&f("stairs",p(T(E)),g(e-1),S,180,"concrete"),u)for(let v=0;v<i;v++)f("ceiling",p(v),g(0),S+3.2)}let M=t*3.4;if(a==="gable"&&e===2){for(let E=0;E<i;E++)f("floor4",p(E),g(0),M,0,s),f("floor4",p(E),g(1),M,0,s),f("roof_slope",p(E),g(0),M,0,"panel"),f("roof_slope",p(E),g(1),M,180,"panel");for(let E of[-1,1])f("roof_end",E*(m/2-.1),g(0),M,0,n),f("roof_end",E*(m/2-.1),g(1),M,180,n)}else{for(let E=0;E<i;E++){for(let S=0;S<e;S++)f("floor4",p(E),g(S),M,0,s);f("parapet",p(E),-y/2,M,0,n),f("parapet",p(E),y/2,M,0,n)}for(let E=0;E<e;E++)for(let S of[-1,1])f("parapet",S*m/2,g(E),M,90,n);f("ac",p(0),g(e-1),M,0,"plaster")}return d}var Fu=(i,e)=>e.forEach(([t,n,s,r=0,a="",o=0])=>i.push({p:t,f:a,x:n,y:s,z:o,r})),Mc={house:["Modern house","\u05D1\u05D9\u05EA \u05DE\u05D5\u05D3\u05E8\u05E0\u05D9",()=>{let i=Uu({w:3,d:2,floors:2,wall:"plaster",floor:"wood",win:"wall_window",roof:"gable",balcony:!0});Fu(i,[["grass",-4,-8],["grass",4,-8],["grass",-10,0],["grass",10,0],["grass",-12,-8],["grass",12,-8],["road",-8,-16,90],["road",0,-16,90],["road",8,-16,90],["tree",-8.5,-7],["tree",9,-6,40],["tree",-10,2,80],["planter",-3,-5,0,"concrete"],["planter",5,-5,0,"concrete"],["bench",5,-8,0,"wood"],["lamp",-6,-11.6,0],["lamp",6,-11.6,0],["sofa",-3.5,1.5,0,"panel"],["table",-3.5,0,0,"wood"],["screen",-3.5,-3.7,180]]);for(let e=-2;e<=2;e++)i.push({p:"fence",f:"black",x:e*4+(e<0?-2:2),y:-11.8,z:0,r:0});return i}],arena:["PvP arena","\u05D6\u05D9\u05E8\u05EA PvP",()=>{let i=[];for(let e=-2;e<2;e++)for(let t=-2;t<2;t++)i.push({p:"floor8",f:"concrete",x:e*8+4,y:t*8+4,z:0,r:0});for(let e=-3;e<=3;e++)i.push({p:"fade_m",f:"concrete",x:e*4,y:14,z:0,r:0},{p:"fade_m",f:"concrete",x:e*4,y:-14,z:0,r:180}),Math.abs(e)<3&&i.push({p:"fade_m",f:"concrete",x:14,y:e*4,z:0,r:-90},{p:"fade_m",f:"concrete",x:-14,y:e*4,z:0,r:90});return Fu(i,[["spine",0,0,0,"black"],["spine",4,0,0,"black"],["spine",-4,0,0,"black"],["container",-8,6,35,"corrugated"],["container",8,-6,35,"panel"],["cover_low",0,6,0,"panel"],["cover_low",0,-6,0,"panel"],["cover_tall",7,5,90,"panel"],["cover_tall",-7,-5,90,"panel"],["crate",3,8,12,"wood"],["crate",4.3,8.2,-8,"wood"],["crate",3.6,8.1,30,"wood",1.2],["crate",-3.4,-8,20,"wood"],["barrel",-9,-1,0,"steel"],["barrel",-9.6,-.5,0,"steel"],["tires",9,1],["tires",9.8,.6],["sandbags",-5,3,60,"plaster"],["sandbags",5,-3,60,"plaster"],["spot",-16,-16,-45],["spot",16,-16,45],["spot",16,16,135],["spot",-16,16,-135],["neon",-15.5,0,90],["neon",15.5,0,-90]]),i}],garage:["Garage and shop","\u05DE\u05D5\u05E1\u05DA \u05D5\u05D7\u05E0\u05D5\u05EA",()=>{let i=Uu({w:2,d:2,floors:1,wall:"panel",floor:"tile",win:"wall_band",front:"wall_glass",x:6}),e=(t,n,s,r=0,a="",o=0)=>i.push({p:t,f:a,x:n,y:s,z:o,r});for(let t of[0,1])for(let n of[0,1])e("floor4",-8+t*4,-2+n*4,0,"concrete"),e("floor4",-8+t*4,-2+n*4,0,"concrete",3.4);for(let t of[-8,-4])e("wall_wide",t,-4,0,"corrugated"),e("wall_band",t,4,180,"corrugated"),e("parapet",t,-4,0,"corrugated",3.4),e("parapet",t,4,0,"corrugated",3.4);e("garage",-8,-4,0,"black");for(let t of[-2,2])for(let n of[-10,-2])e("wall4",n,t,90,"corrugated"),e("parapet",n,t,90,"corrugated",3.4);e("sign",-6,-4.2,0,"black",3.3),e("sign",8,-4.2,0,"black",3.3),e("canopy",8,-4,0,"black"),e("tires",-9,2.6),e("tires",-8,2.9),e("barrel",-3,2.8,0,"steel"),e("ceiling",-6,0,0,"",3.2),e("table",6,1.5,0,"marble"),e("pc",9,2.6,180,"black");for(let t of[-8,0,8])e("parking",t,-8.2),e("road",t,-16.2,90);return e("lamp",-11,-11.6),e("lamp",11,-11.6),e("dumpster",12,3,90,"panel"),e("barrier",-13,-8,90,"concrete"),i}],tower:["Office tower","\u05DE\u05D2\u05D3\u05DC \u05DE\u05E9\u05E8\u05D3\u05D9\u05DD",()=>{let i=Uu({w:3,d:3,floors:6,wall:"black",floor:"marble",win:"wall_glass",roof:"flat"});for(let e of[-8,0,8])i.push({p:"road",f:"",x:e,y:-16,z:0,r:90});for(let e=-3;e<=3;e++)i.push({p:"sidewalk",f:"tile",x:e*4,y:-10,z:0,r:0});return Fu(i,[["tree",-9,-4],["tree",9,-4,50],["tree",9,3,90],["bollard",-5,-8.6,0,"",.15],["bollard",0,-8.6,0,"",.15],["bollard",5,-8.6,0,"",.15],["lamp",-10,-11.4,0,"",.15],["lamp",10,-11.4,0,"",.15],["planter",-3,-7.6,0,"black"],["planter",4,-7.6,0,"black"]]),i}]};var aM=Uint32Array.from({length:256},(i,e)=>{for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0}),oM=i=>{let e=4294967295;for(let t=0;t<i.length;t++)e=aM[(e^i[t])&255]^e>>>8;return(e^4294967295)>>>0};function Zp(i){let e=[],t=[],n=new TextEncoder,s=new Date,r=s.getFullYear()-1980<<9|s.getMonth()+1<<5|s.getDate(),a=s.getHours()<<11|s.getMinutes()<<5|s.getSeconds()>>1,o=0;for(let[h,u]of i){let d=n.encode(h),f=typeof u=="string"?n.encode(u):u instanceof Uint8Array?u:new Uint8Array(u),m=oM(f),y=new DataView(new ArrayBuffer(30)),p=new DataView(new ArrayBuffer(46));y.setUint32(0,67324752,!0),y.setUint16(4,20,!0),y.setUint16(6,2048,!0),y.setUint16(10,a,!0),y.setUint16(12,r,!0),y.setUint32(14,m,!0),y.setUint32(18,f.length,!0),y.setUint32(22,f.length,!0),y.setUint16(26,d.length,!0),p.setUint32(0,33639248,!0),p.setUint16(4,20,!0),p.setUint16(6,20,!0),p.setUint16(8,2048,!0),p.setUint16(12,a,!0),p.setUint16(14,r,!0),p.setUint32(16,m,!0),p.setUint32(20,f.length,!0),p.setUint32(24,f.length,!0),p.setUint16(28,d.length,!0),p.setUint32(42,o,!0),e.push(y,d,f),t.push(p,d),o+=30+d.length+f.length}let l=t.reduce((h,u)=>h+u.byteLength,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,i.length,!0),c.setUint16(10,i.length,!0),c.setUint32(12,l,!0),c.setUint32(16,o,!0),new Blob([...e,...t,c],{type:"application/zip"})}var _s=(i,e)=>e.p[0]==="@"?e.p.slice(1):"sd_"+e.p+(i.pieces[e.p].a?"_"+e.f:""),an=i=>{let e=(Math.round(i*1e3)/1e3).toString();return e.includes(".")?e:e+".0"},lM=`local spawned, chunks, ready, rooms = {}, {}, {}, {}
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

local function enterRoom(entity, at)
  local interior = GetInteriorAtCoords(at.x, at.y, at.z + 0.6)
  if interior == 0 then return true end
  if not IsInteriorReady(interior) then return false end
  local px, py, pz = GetInteriorPosition(interior)
  local _, _, qz, qw = GetInteriorRotation(interior)
  local a = 2.0 * math.atan(qz, qw)
  for _, angle in ipairs({ -a, a }) do
    local dx, dy, dz = at.x - px, at.y - py, at.z + 0.6 - pz
    local x, y = dx * math.cos(angle) - dy * math.sin(angle), dx * math.sin(angle) + dy * math.cos(angle)
    for i = 1, GetInteriorRoomCount(interior) - 1 do
      local ax, ay, az, bx, by, bz = GetInteriorRoomExtents(interior, i)
      if x >= ax and x <= bx and y >= ay and y <= by and dz >= az and dz <= bz then
        ForceRoomForEntity(entity, interior, joaat(GetInteriorRoomName(interior, i)))
        return true
      end
    end
  end
  return true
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
      if not enterRoom(entity, at) then rooms[entity] = at end
      if doors[o.id] then live[o.id] = { entity = entity, object = o } end
    end
    if i % 40 == 0 then Wait(0) end
  end
end

local function hide(chunk)
  for _, entity in ipairs(chunk.entities) do
    if DoesEntityExist(entity) then DeleteObject(entity) end
    spawned[entity], rooms[entity] = nil, nil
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
    for entity, at in pairs(rooms) do
      if enterRoom(entity, at) then rooms[entity] = nil end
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
`,cM=`local event = GetCurrentResourceName() .. ':door'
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
`,vs={door:[0,0,0,90],door_glass:[0,0,0,90],garage:[0,0,2.45,0],gate:[2.95,0,0,0]};async function Jp(i,e,t,n,s,r){let a=[...new Set(t.map(p=>_s(i,p)))].sort(),o=new Map(a.map((p,g)=>[p,g+1])),l=n.name+"/",c=t.filter(p=>i.pieces[p.p].light).map(p=>{let[g,_,T]=i.pieces[p.p].light,M=p.r*Math.PI/180;return`    { ${an(p.x+g*Math.cos(M)-_*Math.sin(M))}, ${an(p.y+g*Math.sin(M)+_*Math.cos(M))}, ${an(p.z+T)} },`}),h=t.flatMap((p,g)=>vs[p.p]?[`    { ${g+1}, ${vs[p.p].map(an).join(", ")} },`]:[]),u=[[l+"fxmanifest.lua",`fx_version 'cerulean'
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
  origin = vector3(${an(n.x)}, ${an(n.y)}, ${an(n.z)}),
  heading = ${an(n.h)},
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
${t.map(p=>`    { ${o.get(_s(i,p))}, ${an(p.x)}, ${an(p.y)}, ${an(p.z)}, ${an((p.r%360+360)%360)} },`).join(`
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
`],[l+"client.lua",lM],[l+"server.lua",cM],[l+"syncdeck.json",JSON.stringify(s)],[l+"README.md",`# ${n.name}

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
`]],d=["syncdeck_kit.ytyp","syncdeck_kit.ytd",...a.filter(p=>i.pieces["@"+p]===void 0).map(p=>p+".ydr")],f=d.length,m=0,y=async()=>{for(let p;p=d.shift();){let g=await fetch(e+"stream/"+p);if(!g.ok)throw new Error(p);u.push([l+"stream/"+p,await g.arrayBuffer()]),r(++m/f)}};return await Promise.all([y(),y(),y(),y(),y(),y()]),Zp(u)}var Ou=(i,e)=>{let t=i.h*Math.PI/180,n=Math.cos(t),s=Math.sin(t);return{x:i.x+e.x*n-e.y*s,y:i.y+e.x*s+e.y*n,z:i.z+e.z,r:((e.r+i.h)%360+360)%360}},ys=i=>+i.toFixed(4);function Kp(i,e,t,n){let s=e.map(c=>({...Ou(t,c),m:_s(i,c),size:Math.hypot(...i.pieces[c.p].max,...i.pieces[c.p].min)})),r=c=>Math.min(...s.map(h=>h[c]-h.size)),a=c=>Math.max(...s.map(h=>h[c]+h.size)),o=(c,h,u)=>`  <${c} x="${ys(h("x")+u)}" y="${ys(h("y")+u)}" z="${ys(h("z")+u)}" />
`,l=c=>{let h=c.r*Math.PI/360;return`    <Item type="CEntityDef">
      <archetypeName>${c.m}</archetypeName>
      <flags value="1572865" />
      <guid value="0" />
      <position x="${ys(c.x)}" y="${ys(c.y)}" z="${ys(c.z)}" />
      <rotation x="0" y="0" z="${ys(-Math.sin(h))}" w="${ys(Math.cos(h))}" />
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
`}function jp(i,e,t,n){let s=new DOMParser().parseFromString(i,"application/xml"),r=[],a=[...s.querySelectorAll("entities > Item")],o=(u,d,f)=>+u.querySelector(d)?.getAttribute(f);if(s.querySelector("parsererror")||!a.length)throw new Error("ymap");let l=0;for(let u of a){let d=u.querySelector("archetypeName")?.textContent.trim().toLowerCase(),f=["x","y","z","w"].map(y=>o(u,"rotation",y)),m=["x","y","z"].map(y=>o(u,"position",y));!d||!/^[a-z0-9_]{1,60}$/.test(d)||![...m,...f].every(Number.isFinite)||(Math.hypot(f[0],f[1])>.02&&l++,r.push({name:d,x:m[0],y:m[1],z:m[2],r:-Math.atan2(2*(f[3]*f[2]+f[0]*f[1]),1-2*(f[1]**2+f[2]**2))*180/Math.PI}))}let c=n||{x:r.reduce((u,d)=>u+d.x,0)/r.length,y:r.reduce((u,d)=>u+d.y,0)/r.length,z:Math.min(...r.map(u=>u.z)),h:0},h=-c.h*Math.PI/180;return{site:c,tilted:l,objects:r.map(u=>{let d=u.x-c.x,f=u.y-c.y,m=u.name.match(/^sd_(.+)$/)?.[1],y="@"+u.name,p="";if(m)if(e[m])y=m;else for(let g of t)m.endsWith("_"+g)&&e[m.slice(0,-g.length-1)]&&(y=m.slice(0,-g.length-1),p=g);return[y,p,d*Math.cos(h)-f*Math.sin(h),d*Math.sin(h)+f*Math.cos(h),u.z-c.z,((u.r-c.h)%360+360)%360]})}}var Qp=(i,e,t)=>`return {
${e.map(n=>{let s=Ou(t,n);return`  { model = \`${_s(i,n)}\`, coords = vector4(${an(s.x)}, ${an(s.y)}, ${an(s.z)}, ${an(s.r)}) },`}).join(`
`)}
}
`,Sc=(i,e,t)=>{let n=Ou(t,e);return[_s(i,e),+n.x.toFixed(3),+n.y.toFixed(3),+n.z.toFixed(3),+n.r.toFixed(2)]};function em([i,e,t,n,s],r,a,o){let l=e-o.x,c=t-o.y,h=-o.h*Math.PI/180,u=i.match(/^sd_(.+)$/)?.[1],d="@"+i.toLowerCase(),f="";if(u)if(Object.hasOwn(r,u))d=u;else for(let m of a)u.endsWith("_"+m)&&Object.hasOwn(r,u.slice(0,-m.length-1))&&(d=u.slice(0,-m.length-1),f=m);return{p:d,f,x:+(l*Math.cos(h)-c*Math.sin(h)).toFixed(3),y:+(l*Math.sin(h)+c*Math.cos(h)).toFixed(3),z:+(n-o.z).toFixed(3),r:+(((s-o.h)%360+360)%360).toFixed(2)}}var hM=i=>typeof i=="string"?`'${i.replace(/['\\]/g,"\\$&")}'`:String(i);async function tm(i,e,t,n){let s=async(g,_="text")=>{let T=await fetch(i+g);if(!T.ok)throw new Error(g);return T[_]()},r=await Promise.all(["server.lua","client.lua","ui.html","ui.css","ui.js"].map(g=>s("game/"+g+"?v=5"))),a=await Promise.all(["thumbs.webp",...t.finishes.map(g=>`tex/${g}.jpg`)].map(async g=>[g,await s(g+"?v=2","arrayBuffer")])),o=await fetch(i+"stream.pack?v=3");if(!o.ok)throw new Error("pack");let l=119e5,c=o.body.getReader(),h=[],u=0;for(;;){let{done:g,value:_}=await c.read();if(g)break;h.push(_),u+=_.length,n(Math.min(.98,u/l))}let d=new Uint8Array(u),f=0;for(let g of h)d.set(g,f),f+=g.length;let m=new DataView(d.buffer).getUint32(0,!0),y=JSON.parse(new TextDecoder().decode(d.subarray(4,4+m))),p="syncdeck_live/";return Zp([[p+"fxmanifest.lua",`fx_version 'cerulean'
game 'gta5'

name 'syncdeck_live'
description 'Build inside the game and on syncdeck.space at the same time'
version '2.0.0'
lua54 'yes'
this_is_a_map 'yes'

ui_page 'html/index.html'

files {
  'html/**/*',
  'stream/syncdeck_kit.ytyp'
}

data_file 'DLC_ITYP_REQUEST' 'stream/syncdeck_kit.ytyp'

server_scripts {
  'key.lua',
  'server.lua'
}

shared_script 'config.lua'
client_script 'client.lua'
`],[p+"config.lua",`Config = Config or {}

Config.lang = '${t.lang}'
Config.everyone = false
Config.private = true

Config.finishes = { ${t.finishes.map(hM).join(", ")} }
Config.pieces = {
${t.pieces.map(g=>`  ${g.id} = { cat = '${g.cat}', w = ${an(g.w)}, a = ${g.a} },`).join(`
`)}
}
`],[p+"key.lua",`Config = Config or {}
Config.key = '${e}'
`],[p+"server.lua",r[0]],[p+"client.lua",r[1]],[p+"html/index.html",r[2]],[p+"html/ui.css",r[3]],[p+"html/ui.js",r[4]],[p+"html/data.js","const DATA = "+JSON.stringify(t.ui)+`;
`],...a.map(([g,_])=>[p+"html/"+g,_]),[p+"README.md",`# syncdeck_live

Build on the real map, inside the game, and on syncdeck.space at the same time.

## Install

1. Put this folder in \`resources\`.
2. Add to \`server.cfg\`:

\`\`\`
ensure syncdeck_live
add_ace group.admin command.syncdeck_build allow
add_ace group.admin command.syncdeck_here allow
add_ace group.admin command.syncdeck allow
\`\`\`

On a private test server you can set \`Config.everyone = true\` in \`config.lua\` instead.

## In the game

- \`/syncdeck_build\` starts and stops build mode. Traffic and people are removed while you build.
- Q pieces, left click place, mouse wheel rotate (Shift for 15 degrees), right click empty hands
- X delete, G pick up, Z undo, F fly, B snapping
- \`/syncdeck\` takes you to the build, \`/syncdeck_here\` sends your position to the site
- \`/syncdeck_clear\` in the server console removes everything

The build is saved in \`build.json\`. Private build world needs OneSync.

The key in \`key.lua\` is private. Do not share this folder after downloading it.
`],...Object.entries(y).map(([g,[_,T]])=>[p+"stream/"+g,d.subarray(4+m+_,4+m+_+T)])])}var $s={en:"English",he:"\u05E2\u05D1\u05E8\u05D9\u05EA",ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629"},uM=Object.keys($s),dM={studio:["Studio","\u05E1\u05D8\u05D5\u05D3\u05D9\u05D5","\u0421\u0442\u0443\u0434\u0438\u044F","\u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648"],map:["Map","\u05DE\u05E4\u05D4","\u041A\u0430\u0440\u0442\u0430","\u0627\u0644\u062E\u0631\u064A\u0637\u0629"],plugins:["Plugins","\u05EA\u05D5\u05E1\u05E4\u05D9\u05DD","\u041F\u043B\u0430\u0433\u0438\u043D\u044B","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A"],toolbox:["Toolbox","\u05D0\u05E8\u05D2\u05D6 \u05DB\u05DC\u05D9\u05DD","\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B","\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0623\u062F\u0648\u0627\u062A"],settings:["Settings","\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA","\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A"],builds:["Your builds","\u05D4\u05D1\u05E0\u05D9\u05D5\u05EA \u05E9\u05DC\u05DA","\u0412\u0430\u0448\u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u0645\u0634\u0627\u0631\u064A\u0639\u0643"],language:["Language","\u05E9\u05E4\u05D4","\u042F\u0437\u044B\u043A","\u0627\u0644\u0644\u063A\u0629"],close:["Close","\u05E1\u05D2\u05D9\u05E8\u05D4","\u0417\u0430\u043A\u0440\u044B\u0442\u044C","\u0625\u063A\u0644\u0627\u0642"],home:["Back to start","\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E4\u05EA\u05D9\u05D7\u05D4","\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E","\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0628\u062F\u0627\u064A\u0629"],hero:["Los Santos is your building site","\u05DC\u05D5\u05E1 \u05E1\u05E0\u05D8\u05D5\u05E1 \u05D4\u05D9\u05D0 \u05D0\u05EA\u05E8 \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05E9\u05DC\u05DA","\u041B\u043E\u0441-\u0421\u0430\u043D\u0442\u043E\u0441 \u0442\u0435\u043F\u0435\u0440\u044C \u0432\u0430\u0448\u0430 \u0441\u0442\u0440\u043E\u0439\u043A\u0430","\u0644\u0648\u0633 \u0633\u0627\u0646\u062A\u0648\u0633 \u0647\u064A \u0645\u0648\u0642\u0639 \u0627\u0644\u0628\u0646\u0627\u0621 \u0627\u0644\u062E\u0627\u0635 \u0628\u0643"],heroText:["Pick a real street, build on it in 3D in your browser, and take it to your FiveM server. Free, no account.","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E8\u05D7\u05D5\u05D1 \u05D0\u05DE\u05D9\u05EA\u05D9, \u05D1\u05D5\u05E0\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5 \u05D1\u05EA\u05DC\u05EA \u05DE\u05D9\u05DE\u05D3 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF, \u05D5\u05DC\u05D5\u05E7\u05D7\u05D9\u05DD \u05DC\u05E9\u05E8\u05EA FiveM. \u05D1\u05D7\u05D9\u05E0\u05DD, \u05D1\u05DC\u05D9 \u05D4\u05E8\u05E9\u05DE\u05D4.","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0443\u044E \u0443\u043B\u0438\u0446\u0443, \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043D\u0430 \u043D\u0435\u0439 \u0432 3D \u043F\u0440\u044F\u043C\u043E \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0438 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0438\u0442\u0435 \u043D\u0430 \u0441\u0432\u043E\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 FiveM. \u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E \u0438 \u0431\u0435\u0437 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438.","\u0627\u062E\u062A\u0631 \u0634\u0627\u0631\u0639\u064B\u0627 \u062D\u0642\u064A\u0642\u064A\u064B\u0627 \u0648\u0627\u0628\u0646\u0650 \u0639\u0644\u064A\u0647 \u0628\u062A\u0642\u0646\u064A\u0629 3D \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062B\u0645 \u0627\u0646\u0642\u0644\u0647 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645 FiveM. \u0645\u062C\u0627\u0646\u064B\u0627 \u0648\u0645\u0646 \u062F\u0648\u0646 \u062D\u0633\u0627\u0628."],start:["Start building","\u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05DC\u05D1\u05E0\u05D5\u05EA","\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u0442\u0440\u043E\u0438\u0442\u044C","\u0627\u0628\u062F\u0623 \u0627\u0644\u0628\u0646\u0627\u0621"],pickPlace:["Choose a place","\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05E7\u05D5\u05DD","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043C\u0435\u0441\u0442\u043E","\u0627\u062E\u062A\u0631 \u0645\u0643\u0627\u0646\u064B\u0627"],resume:["Continue {n}","\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05D0\u05EA {n}","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C {n}","\u0645\u062A\u0627\u0628\u0639\u0629 {n}"],s1:["The real map, to scale","\u05D4\u05DE\u05E4\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9\u05EA, \u05D1\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4","\u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u0432 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0435","\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0628\u0645\u0642\u064A\u0627\u0633\u0647\u0627"],s1t:["{a} road points, {b} named streets and {c} street lights sit at their game coordinates. Click anywhere and build there.","{a} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DB\u05D1\u05D9\u05E9, {b} \u05E8\u05D7\u05D5\u05D1\u05D5\u05EA \u05E2\u05DD \u05E9\u05DD \u05D5-{c} \u05E4\u05E0\u05E1\u05D9 \u05E8\u05D7\u05D5\u05D1 \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05E9\u05D7\u05E7. \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05D1\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD \u05D5\u05D1\u05D5\u05E0\u05D9\u05DD \u05E9\u05DD.","{a} \u0442\u043E\u0447\u0435\u043A \u0434\u043E\u0440\u043E\u0433, {b} \u043D\u0430\u0437\u0432\u0430\u043D\u043D\u044B\u0445 \u0443\u043B\u0438\u0446 \u0438 {c} \u0444\u043E\u043D\u0430\u0440\u0435\u0439 \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u0441\u0432\u043E\u0438\u0445 \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u0430\u0445. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0432 \u043B\u044E\u0431\u043E\u043C \u043C\u0435\u0441\u0442\u0435 \u0438 \u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0442\u0430\u043C.","{a} \u0646\u0642\u0637\u0629 \u0637\u0631\u064A\u0642 \u0648{b} \u0634\u0627\u0631\u0639\u064B\u0627 \u0645\u0633\u0645\u0649 \u0648{c} \u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629 \u0641\u064A \u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A\u0647\u0627 \u062F\u0627\u062E\u0644 \u0627\u0644\u0644\u0639\u0628\u0629. \u0627\u0636\u063A\u0637 \u0641\u064A \u0623\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u0628\u0646\u0650 \u0647\u0646\u0627\u0643."],openMap:["Open the map","\u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05DE\u05E4\u05D4","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443","\u0627\u0641\u062A\u062D \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],s2:["Start from something standing","\u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05DE\u05DE\u05E9\u05D4\u05D5 \u05E9\u05DB\u05D1\u05E8 \u05E2\u05D5\u05DE\u05D3","\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0441 \u0433\u043E\u0442\u043E\u0432\u043E\u0433\u043E","\u0627\u0628\u062F\u0623 \u0645\u0646 \u0645\u0628\u0646\u0649 \u062C\u0627\u0647\u0632"],s2t:["Open one, walk through it, then change everything.","\u05E4\u05D5\u05EA\u05D7\u05D9\u05DD, \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05E4\u05E0\u05D9\u05DD, \u05D5\u05D0\u05D6 \u05DE\u05E9\u05E0\u05D9\u05DD \u05D4\u05DB\u05D5\u05DC.","\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435, \u043F\u0440\u043E\u0439\u0434\u0438\u0442\u0435\u0441\u044C \u0432\u043D\u0443\u0442\u0440\u0438 \u0438 \u043C\u0435\u043D\u044F\u0439\u0442\u0435 \u0447\u0442\u043E \u0443\u0433\u043E\u0434\u043D\u043E.","\u0627\u0641\u062A\u062D \u0648\u0627\u062D\u062F\u064B\u0627 \u0648\u062A\u062C\u0648\u0651\u0644 \u062F\u0627\u062E\u0644\u0647 \u062B\u0645 \u063A\u064A\u0651\u0631 \u0643\u0644 \u0634\u064A\u0621."],s3:["Or build inside the game itself","\u05D0\u05D5 \u05DC\u05D1\u05E0\u05D5\u05EA \u05D1\u05EA\u05D5\u05DA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05E2\u05E6\u05DE\u05D5","\u0418\u043B\u0438 \u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u044F\u043C\u043E \u0432 \u0438\u0433\u0440\u0435","\u0623\u0648 \u0627\u0628\u0646\u0650 \u062F\u0627\u062E\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0646\u0641\u0633\u0647\u0627"],s3t:["One resource gives your server a build mode: your character, the real map, every MLO, no traffic. What you place there shows up here, and the other way round.","resource \u05D0\u05D7\u05D3 \u05DE\u05D5\u05E1\u05D9\u05E3 \u05DC\u05E9\u05E8\u05EA \u05E9\u05DC\u05DA \u05DE\u05E6\u05D1 \u05D1\u05E0\u05D9\u05D9\u05D4: \u05D4\u05D3\u05DE\u05D5\u05EA \u05E9\u05DC\u05DA, \u05D4\u05DE\u05E4\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9\u05EA, \u05DB\u05DC MLO, \u05D1\u05DC\u05D9 \u05E8\u05DB\u05D1\u05D9\u05DD. \u05DE\u05D4 \u05E9\u05DE\u05E0\u05D9\u05D7\u05D9\u05DD \u05E9\u05DD \u05DE\u05D5\u05E4\u05D9\u05E2 \u05DB\u05D0\u05DF, \u05D5\u05DC\u05D4\u05E4\u05DA.","\u041E\u0434\u0438\u043D \u0440\u0435\u0441\u0443\u0440\u0441 \u0434\u043E\u0431\u0430\u0432\u0438\u0442 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440 \u0440\u0435\u0436\u0438\u043C \u0441\u0442\u0440\u043E\u0439\u043A\u0438: \u0432\u0430\u0448 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436, \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0430\u044F \u043A\u0430\u0440\u0442\u0430, \u043B\u044E\u0431\u044B\u0435 MLO, \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D. \u0412\u0441\u0451, \u0447\u0442\u043E \u0432\u044B \u0441\u0442\u0430\u0432\u0438\u0442\u0435 \u0442\u0430\u043C, \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C, \u0438 \u043D\u0430\u043E\u0431\u043E\u0440\u043E\u0442.","\u0645\u0648\u0631\u062F \u0648\u0627\u062D\u062F \u064A\u0636\u064A\u0641 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645\u0643 \u0648\u0636\u0639 \u0627\u0644\u0628\u0646\u0627\u0621: \u0634\u062E\u0635\u064A\u062A\u0643 \u0648\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0648\u0643\u0644 MLO \u0645\u0646 \u062F\u0648\u0646 \u0633\u064A\u0627\u0631\u0627\u062A. \u0645\u0627 \u062A\u0636\u0639\u0647 \u0647\u0646\u0627\u0643 \u064A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0648\u0627\u0644\u0639\u0643\u0633."],openLive:["Set it up","\u05DC\u05D4\u05EA\u05E7\u05D9\u05DF","\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C","\u0627\u0644\u0625\u0639\u062F\u0627\u062F"],s4:["Bend it with code","\u05DC\u05D4\u05E8\u05D7\u05D9\u05D1 \u05E2\u05DD \u05E7\u05D5\u05D3","\u0420\u0430\u0441\u0448\u0438\u0440\u044F\u0439\u0442\u0435 \u043A\u043E\u0434\u043E\u043C","\u0637\u0648\u0651\u0631\u0647 \u0628\u0627\u0644\u0643\u0648\u062F"],s4t:["Install a plugin from a link, or write one in a few lines of JavaScript. Every plugin runs in its own sealed frame.","\u05DE\u05EA\u05E7\u05D9\u05E0\u05D9\u05DD \u05EA\u05D5\u05E1\u05E3 \u05DE\u05E7\u05D9\u05E9\u05D5\u05E8, \u05D0\u05D5 \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05D7\u05D3 \u05D1\u05DB\u05DE\u05D4 \u05E9\u05D5\u05E8\u05D5\u05EA JavaScript. \u05DB\u05DC \u05EA\u05D5\u05E1\u05E3 \u05E8\u05E5 \u05D1\u05DE\u05E1\u05D2\u05E8\u05EA \u05E1\u05D2\u05D5\u05E8\u05D4 \u05DE\u05E9\u05DC\u05D5.","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043F\u043B\u0430\u0433\u0438\u043D \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435 \u0438\u043B\u0438 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u043E\u043A JavaScript. \u041A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u0438\u0437\u043E\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0440\u0430\u043C\u043A\u0435.","\u062B\u0628\u0651\u062A \u0625\u0636\u0627\u0641\u0629 \u0645\u0646 \u0631\u0627\u0628\u0637 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0648\u0627\u062D\u062F\u0629 \u0628\u0628\u0636\u0639\u0629 \u0623\u0633\u0637\u0631 JavaScript. \u0643\u0644 \u0625\u0636\u0627\u0641\u0629 \u062A\u0639\u0645\u0644 \u062F\u0627\u062E\u0644 \u0625\u0637\u0627\u0631 \u0645\u0639\u0632\u0648\u0644."],openPlugins:["See the plugins","\u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05EA\u05D5\u05E1\u05E4\u05D9\u05DD","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043B\u0430\u0433\u0438\u043D\u044B","\u0639\u0631\u0636 \u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A"],legal:["SyncDeck is an independent fan-made tool. It is not affiliated with Rockstar Games, Take-Two or Cfx.re, and it contains no game models.","SyncDeck \u05D4\u05D5\u05D0 \u05DB\u05DC\u05D9 \u05E2\u05E6\u05DE\u05D0\u05D9 \u05E9\u05DC \u05DE\u05E2\u05E8\u05D9\u05E6\u05D9\u05DD. \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E7\u05E9\u05D5\u05E8 \u05DC-Rockstar Games, \u05DC-Take-Two \u05D0\u05D5 \u05DC-Cfx.re, \u05D5\u05D0\u05D9\u05DF \u05D1\u05D5 \u05D3\u05D2\u05DE\u05D9\u05DD \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7.","SyncDeck \u0441\u043E\u0437\u0434\u0430\u043D \u0444\u0430\u043D\u0430\u0442\u0430\u043C\u0438 \u0438 \u043D\u0435 \u0441\u0432\u044F\u0437\u0430\u043D \u0441 Rockstar Games, Take-Two \u0438\u043B\u0438 Cfx.re. \u041C\u043E\u0434\u0435\u043B\u0435\u0439 \u0438\u0437 \u0438\u0433\u0440\u044B \u0432 \u043D\u0451\u043C \u043D\u0435\u0442.","SyncDeck \u0623\u062F\u0627\u0629 \u0645\u0633\u062A\u0642\u0644\u0629 \u0645\u0646 \u0635\u0646\u0639 \u0627\u0644\u0645\u0639\u062C\u0628\u064A\u0646 \u0648\u0644\u0627 \u0639\u0644\u0627\u0642\u0629 \u0644\u0647\u0627 \u0628\u0640 Rockstar Games \u0623\u0648 Take-Two \u0623\u0648 Cfx.re \u0648\u0644\u0627 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0646\u0645\u0627\u0630\u062C \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629."],credit:["Map data","\u05E0\u05EA\u05D5\u05E0\u05D9 \u05DE\u05E4\u05D4","\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u0430\u0440\u0442\u044B","\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],find:["Street, area, MLO, postal or x, y","\u05E8\u05D7\u05D5\u05D1, \u05D0\u05D6\u05D5\u05E8, MLO, postal \u05D0\u05D5 x, y","\u0423\u043B\u0438\u0446\u0430, \u0440\u0430\u0439\u043E\u043D, MLO, \u0438\u043D\u0434\u0435\u043A\u0441 \u0438\u043B\u0438 x, y","\u0634\u0627\u0631\u0639 \u0623\u0648 \u0645\u0646\u0637\u0642\u0629 \u0623\u0648 MLO \u0623\u0648 \u0631\u0645\u0632 \u0623\u0648 x, y"],tapMap:["Click the map to choose where to build","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E4\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D0\u05D9\u05E4\u05D4 \u05DC\u05D1\u05E0\u05D5\u05EA","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0430\u0440\u0442\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043C\u0435\u0441\u0442\u043E","\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0643\u0627\u0646 \u0627\u0644\u0628\u0646\u0627\u0621"],buildHere:["Build here","\u05DC\u05D1\u05E0\u05D5\u05EA \u05DB\u05D0\u05DF","\u0421\u0442\u0440\u043E\u0438\u0442\u044C \u0437\u0434\u0435\u0441\u044C","\u0627\u0628\u0646\u0650 \u0647\u0646\u0627"],moveHere:["Move the build here","\u05DC\u05D4\u05E2\u05D1\u05D9\u05E8 \u05DC\u05DB\u05D0\u05DF \u05D0\u05EA \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u0441\u044E\u0434\u0430","\u0627\u0646\u0642\u0644 \u0627\u0644\u0628\u0646\u0627\u0621 \u0625\u0644\u0649 \u0647\u0646\u0627"],onWater:["That is water. Pick a spot on land.","\u05D6\u05D4 \u05DE\u05D9\u05DD. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D7\u05D5\u05E8 \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D9\u05D1\u05E9\u05D4.","\u0417\u0434\u0435\u0441\u044C \u0432\u043E\u0434\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0435\u0441\u0442\u043E \u043D\u0430 \u0441\u0443\u0448\u0435.","\u0647\u0630\u0627 \u0645\u0627\u0621. \u0627\u062E\u062A\u0631 \u0645\u0643\u0627\u0646\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u064A\u0627\u0628\u0633\u0629."],copied:["Copied","\u05D4\u05D5\u05E2\u05EA\u05E7","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E","\u062A\u0645 \u0627\u0644\u0646\u0633\u062E"],street:["Near {s}","\u05DC\u05D9\u05D3 {s}","\u0420\u044F\u0434\u043E\u043C \u0441 {s}","\u0628\u0627\u0644\u0642\u0631\u0628 \u0645\u0646 {s}"],postal:["Postal {p}","Postal {p}","\u0418\u043D\u0434\u0435\u043A\u0441 {p}","\u0627\u0644\u0631\u0645\u0632 {p}"],none:["Nothing found","\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05DB\u05DC\u05D5\u05DD","\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E","\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C"],good:["Good open spots","\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD \u05D8\u05D5\u05D1\u05D9\u05DD","\u0425\u043E\u0440\u043E\u0448\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043C\u0435\u0441\u0442\u0430","\u0623\u0645\u0627\u0643\u0646 \u0645\u0641\u062A\u0648\u062D\u0629 \u0645\u0646\u0627\u0633\u0628\u0629"],mapFail:["The map did not load. You can still build on an empty plot.","\u05D4\u05DE\u05E4\u05D4 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05E0\u05D4. \u05E2\u05D3\u05D9\u05D9\u05DF \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05E0\u05D5\u05EA \u05E2\u05DC \u05DE\u05D2\u05E8\u05E9 \u05E8\u05D9\u05E7.","\u041A\u0430\u0440\u0442\u0430 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C. \u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043D\u0430 \u043F\u0443\u0441\u0442\u043E\u043C \u0443\u0447\u0430\u0441\u0442\u043A\u0435.","\u0644\u0645 \u062A\u064F\u062D\u0645\u0651\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0628\u0646\u0627\u0621 \u0639\u0644\u0649 \u0623\u0631\u0636 \u0641\u0627\u0631\u063A\u0629."],area:["area","\u05D0\u05D6\u05D5\u05E8","\u0440\u0430\u0439\u043E\u043D","\u0645\u0646\u0637\u0642\u0629"],road:["street","\u05E8\u05D7\u05D5\u05D1","\u0443\u043B\u0438\u0446\u0430","\u0634\u0627\u0631\u0639"],select:["Select and move","\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D5\u05D4\u05D6\u05D6\u05D4","\u0412\u044B\u0431\u043E\u0440 \u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435","\u062A\u062D\u062F\u064A\u062F \u0648\u0646\u0642\u0644"],paint:["Paint a material","\u05E6\u05D1\u05D9\u05E2\u05D4 \u05D1\u05D7\u05D5\u05DE\u05E8","\u041F\u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u043C","\u0637\u0644\u0627\u0621 \u0628\u062E\u0627\u0645\u0629"],erase:["Delete pieces","\u05DE\u05D7\u05D9\u05E7\u05EA \u05D7\u05DC\u05E7\u05D9\u05DD","\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435","\u062D\u0630\u0641 \u0627\u0644\u0642\u0637\u0639"],measure:["Measure","\u05DE\u05D3\u05D9\u05D3\u05D4","\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C","\u0642\u064A\u0627\u0633"],turn:["Rotate","\u05E1\u05D9\u05D1\u05D5\u05D1","\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C","\u062A\u062F\u0648\u064A\u0631"],snap:["Snapping","\u05D4\u05E6\u05DE\u05D3\u05D4","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629"],cut:["Hide floors above","\u05D4\u05E1\u05EA\u05E8\u05EA \u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05E2\u05DC","\u0421\u043A\u0440\u044B\u0442\u044C \u044D\u0442\u0430\u0436\u0438 \u0432\u044B\u0448\u0435","\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u0627\u0644\u0639\u0644\u064A\u0627"],top:["View from above","\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4","\u0412\u0438\u0434 \u0441\u0432\u0435\u0440\u0445\u0443","\u0645\u0646\u0638\u0631 \u0639\u0644\u0648\u064A"],focus:["See the whole build","\u05DB\u05DC \u05D4\u05DE\u05D1\u05E0\u05D4 \u05D1\u05DE\u05E1\u05DA","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0451","\u0639\u0631\u0636 \u0627\u0644\u0628\u0646\u0627\u0621 \u0643\u0627\u0645\u0644\u064B\u0627"],undo:["Undo","\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4","\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C","\u062A\u0631\u0627\u062C\u0639"],redo:["Redo","\u05D1\u05D9\u05E6\u05D5\u05E2 \u05DE\u05D7\u05D3\u05E9","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","\u0625\u0639\u0627\u062F\u0629"],time:["Time of day","\u05E9\u05E2\u05D4 \u05D1\u05D9\u05D5\u05DD","\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A","\u0648\u0642\u062A \u0627\u0644\u064A\u0648\u0645"],walk:["Walk inside","\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05DE\u05D1\u05E0\u05D4","\u0412\u043E\u0439\u0442\u0438 \u0432\u043D\u0443\u0442\u0440\u044C","\u062A\u062C\u0648\u0651\u0644 \u0628\u0627\u0644\u062F\u0627\u062E\u0644"],menu:["File","\u05E7\u05D5\u05D1\u05E5","\u0424\u0430\u0439\u043B","\u0645\u0644\u0641"],up:["Up","\u05DC\u05DE\u05E2\u05DC\u05D4","\u0412\u0432\u0435\u0440\u0445","\u0623\u0639\u0644\u0649"],down:["Down","\u05DC\u05DE\u05D8\u05D4","\u0412\u043D\u0438\u0437","\u0623\u0633\u0641\u0644"],copy:["Duplicate","\u05E9\u05DB\u05E4\u05D5\u05DC","\u0414\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C","\u062A\u0643\u0631\u0627\u0631"],copyText:["Copy","\u05D4\u05E2\u05EA\u05E7\u05D4","\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C","\u0646\u0633\u062E"],del:["Delete","\u05DE\u05D7\u05D9\u05E7\u05D4","\u0423\u0434\u0430\u043B\u0438\u0442\u044C","\u062D\u0630\u0641"],name:["Build name","\u05E9\u05DD \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435","\u0627\u0633\u0645 \u0627\u0644\u0628\u0646\u0627\u0621"],palette:["Search everything","\u05D7\u05D9\u05E4\u05D5\u05E9 \u05D1\u05D4\u05DB\u05D5\u05DC","\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0432\u0441\u0435\u043C\u0443","\u0627\u0644\u0628\u062D\u062B \u0641\u064A \u0643\u0644 \u0634\u064A\u0621"],move:["Change place","\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E7\u05D5\u05DD","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u0435\u0441\u0442\u043E","\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0643\u0627\u0646"],snap2:["Snap: automatic","\u05D4\u05E6\u05DE\u05D3\u05D4: \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430: \u0430\u0432\u0442\u043E","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629: \u062A\u0644\u0642\u0627\u0626\u064A\u0629"],snap1:["Snap: half a meter","\u05D4\u05E6\u05DE\u05D3\u05D4: \u05D7\u05E6\u05D9 \u05DE\u05D8\u05E8","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430: \u043F\u043E\u043B\u043C\u0435\u0442\u0440\u0430","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629: \u0646\u0635\u0641 \u0645\u062A\u0631"],snap0:["Snap: off","\u05D4\u05E6\u05DE\u05D3\u05D4: \u05DB\u05D1\u05D5\u05D9\u05D4","\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430: \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430","\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629: \u0645\u062A\u0648\u0642\u0641\u0629"],cutOn:["Floors above are hidden","\u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05E2\u05DC \u05DE\u05D5\u05E1\u05EA\u05E8\u05D5\u05EA","\u042D\u0442\u0430\u0436\u0438 \u0432\u044B\u0448\u0435 \u0441\u043A\u0440\u044B\u0442\u044B","\u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u0627\u0644\u0639\u0644\u064A\u0627 \u0645\u062E\u0641\u064A\u0629"],cutOff:["All floors are visible","\u05DB\u05DC \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA","\u0412\u0438\u0434\u043D\u044B \u0432\u0441\u0435 \u044D\u0442\u0430\u0436\u0438","\u0643\u0644 \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u0638\u0627\u0647\u0631\u0629"],many:["{n} pieces selected","\u05E0\u05D1\u05D7\u05E8\u05D5 {n} \u05D7\u05DC\u05E7\u05D9\u05DD","\u0412\u044B\u0431\u0440\u0430\u043D\u043E: {n}","\u062A\u0645 \u062A\u062D\u062F\u064A\u062F {n} \u0642\u0637\u0639\u0629"],full:["A build can hold up to 3,000 pieces.","\u05D0\u05E4\u05E9\u05E8 \u05E2\u05D3 3,000 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05D1\u05E0\u05D9\u05D9\u05D4.","\u0412 \u043F\u0440\u043E\u0435\u043A\u0442\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0434\u043E 3 000 \u0434\u0435\u0442\u0430\u043B\u0435\u0439.","\u064A\u062A\u0633\u0639 \u0627\u0644\u0628\u0646\u0627\u0621 \u0644\u063A\u0627\u064A\u0629 3,000 \u0642\u0637\u0639\u0629."],empty:["Place at least one piece first.","\u05E7\u05D5\u05D3\u05DD \u05DE\u05E0\u05D9\u05D7\u05D9\u05DD \u05DC\u05E4\u05D7\u05D5\u05EA \u05D7\u05DC\u05E7 \u05D0\u05D7\u05D3.","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0434\u0435\u0442\u0430\u043B\u044C.","\u0636\u0639 \u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0623\u0648\u0644\u064B\u0627."],hintTap:["Tap the ground to place it","\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E7\u05E8\u05E7\u05E2 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E0\u05D9\u05D7","\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u0437\u0435\u043C\u043B\u0438, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C","\u0627\u0644\u0645\u0633 \u0627\u0644\u0623\u0631\u0636 \u0644\u0648\u0636\u0639\u0647\u0627"],hintClick:["Click to place, {r} to rotate, Esc to stop","\u05E7\u05DC\u05D9\u05E7 \u05DC\u05D4\u05E0\u05D7\u05D4, {r} \u05DC\u05E1\u05D9\u05D1\u05D5\u05D1, Esc \u05DC\u05E1\u05D9\u05D5\u05DD","\u041A\u043B\u0438\u043A, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C, {r} \u043F\u043E\u0432\u043E\u0440\u043E\u0442, Esc \u0432\u044B\u0445\u043E\u0434","\u0627\u0646\u0642\u0631 \u0644\u0644\u0648\u0636\u0639 \u0648{r} \u0644\u0644\u062A\u062F\u0648\u064A\u0631 \u0648Esc \u0644\u0644\u0625\u064A\u0642\u0627\u0641"],hintMeasure:["Click two points","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E9\u05EA\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0434\u0432\u0435 \u0442\u043E\u0447\u043A\u0438","\u0627\u0646\u0642\u0631 \u0646\u0642\u0637\u062A\u064A\u0646"],kept:["Saved on this device automatically.","\u05E0\u05E9\u05DE\u05E8 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4.","\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438.","\u064A\u064F\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."],fresh:["New build","\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D7\u05D3\u05E9\u05D4","\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442","\u0628\u0646\u0627\u0621 \u062C\u062F\u064A\u062F"],open:["Open a file","\u05E4\u05EA\u05D9\u05D7\u05EA \u05E7\u05D5\u05D1\u05E5","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u0430\u0439\u043B","\u0641\u062A\u062D \u0645\u0644\u0641"],save:["Save as file","\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05E7\u05D5\u05D1\u05E5","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432 \u0444\u0430\u0439\u043B","\u062D\u0641\u0638 \u0643\u0645\u0644\u0641"],photo:["Save a picture","\u05E9\u05DE\u05D9\u05E8\u05EA \u05EA\u05DE\u05D5\u05E0\u05D4","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A","\u062D\u0641\u0638 \u0635\u0648\u0631\u0629"],share:["Copy share link","\u05D4\u05E2\u05EA\u05E7\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05E9\u05D9\u05EA\u05D5\u05E3","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443","\u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629"],shared:["Link copied. Anyone who opens it gets a copy of this build.","\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7. \u05DE\u05D9 \u05E9\u05E4\u05D5\u05EA\u05D7 \u05D0\u05D5\u05EA\u05D5 \u05DE\u05E7\u05D1\u05DC \u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4.","\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430. \u041E\u0442\u043A\u0440\u044B\u0432\u0448\u0438\u0439 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u043A\u043E\u043F\u0438\u044E \u043F\u0440\u043E\u0435\u043A\u0442\u0430.","\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637. \u0645\u0646 \u064A\u0641\u062A\u062D\u0647 \u064A\u062D\u0635\u0644 \u0639\u0644\u0649 \u0646\u0633\u062E\u0629 \u0645\u0646 \u0627\u0644\u0628\u0646\u0627\u0621."],tooBig:["This build is too big for a link. Send the file instead.","\u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05D3\u05D9 \u05DC\u05E7\u05D9\u05E9\u05D5\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5.","\u041F\u0440\u043E\u0435\u043A\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0434\u043B\u044F \u0441\u0441\u044B\u043B\u043A\u0438. \u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0444\u0430\u0439\u043B.","\u0627\u0644\u0628\u0646\u0627\u0621 \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0631\u0627\u0628\u0637. \u0623\u0631\u0633\u0644 \u0627\u0644\u0645\u0644\u0641 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646\u0647."],bad:["That file could not be opened as a build.","\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05D6\u05D4 \u05DB\u05D1\u05E0\u05D9\u05D9\u05D4.","\u042D\u0442\u043E\u0442 \u0444\u0430\u0439\u043B \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442.","\u062A\u0639\u0630\u0651\u0631 \u0641\u062A\u062D \u0647\u0630\u0627 \u0627\u0644\u0645\u0644\u0641 \u0643\u0628\u0646\u0627\u0621."],imported:["{n} pieces opened","\u05E0\u05E4\u05EA\u05D7\u05D5 {n} \u05D7\u05DC\u05E7\u05D9\u05DD","\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0435\u0439: {n}","\u062A\u0645 \u0641\u062A\u062D {n} \u0642\u0637\u0639\u0629"],tilted:["{n} tilted objects were set upright.","{n} \u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8\u05D9\u05DD \u05DE\u05D5\u05D8\u05D9\u05DD \u05D9\u05D5\u05E9\u05E8\u05D5.","\u0412\u044B\u0440\u043E\u0432\u043D\u0435\u043D\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u0451\u043D\u043D\u044B\u0445 \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432: {n}.","\u062A\u0645 \u062A\u0642\u0648\u064A\u0645 {n} \u0643\u0627\u0626\u0646\u0627\u062A \u0645\u0627\u0626\u0644\u0629."],noBuilds:["Nothing here yet. Your builds are saved on this device.","\u05E2\u05D3\u05D9\u05D9\u05DF \u05D0\u05D9\u05DF \u05DB\u05D0\u05DF \u05DB\u05DC\u05D5\u05DD. \u05D4\u05D1\u05E0\u05D9\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05D5\u05EA \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4.","\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u041F\u0440\u043E\u0435\u043A\u0442\u044B \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.","\u0644\u0627 \u0634\u064A\u0621 \u0647\u0646\u0627 \u0628\u0639\u062F. \u062A\u064F\u062D\u0641\u0638 \u0645\u0634\u0627\u0631\u064A\u0639\u0643 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."],pieces:["{n} pieces","{n} \u05D7\u05DC\u05E7\u05D9\u05DD","\u0414\u0435\u0442\u0430\u043B\u0435\u0439: {n}","{n} \u0642\u0637\u0639\u0629"],askDelete:["Delete {n}?","\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA {n}?","\u0423\u0434\u0430\u043B\u0438\u0442\u044C {n}?","\u062D\u0630\u0641 {n}\u061F"],askDeleteText:["It will be removed from this device and cannot be brought back.","\u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05EA\u05D9\u05DE\u05D7\u05E7 \u05DE\u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D5\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05D6\u05E8 \u05D0\u05D5\u05EA\u05D4.","\u041F\u0440\u043E\u0435\u043A\u0442 \u0438\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430, \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0435\u0433\u043E \u043D\u0435\u043B\u044C\u0437\u044F.","\u0633\u064A\u064F\u062D\u0630\u0641 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0633\u062A\u0631\u062C\u0627\u0639\u0647."],keep:["Keep it","\u05DC\u05D4\u05E9\u05D0\u05D9\u05E8","\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C","\u0627\u062D\u062A\u0641\u0638 \u0628\u0647"],help:["Q pieces, click to place, {r} rotate, X delete, G pick up, {e} doors, F fly, V camera, Esc leave","Q \u05D7\u05DC\u05E7\u05D9\u05DD, \u05E7\u05DC\u05D9\u05E7 \u05DC\u05D4\u05E0\u05D7\u05D4, {r} \u05E1\u05D9\u05D1\u05D5\u05D1, X \u05DE\u05D7\u05D9\u05E7\u05D4, G \u05DC\u05E7\u05D9\u05D7\u05D4, {e} \u05D3\u05DC\u05EA\u05D5\u05EA, F \u05EA\u05E2\u05D5\u05E4\u05D4, V \u05DE\u05E6\u05DC\u05DE\u05D4, Esc \u05D9\u05E6\u05D9\u05D0\u05D4","Q \u0434\u0435\u0442\u0430\u043B\u0438, \u043A\u043B\u0438\u043A \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C, {r} \u043F\u043E\u0432\u043E\u0440\u043E\u0442, X \u0443\u0434\u0430\u043B\u0438\u0442\u044C, G \u0432\u0437\u044F\u0442\u044C, {e} \u0434\u0432\u0435\u0440\u0438, F \u043F\u043E\u043B\u0451\u0442, V \u043A\u0430\u043C\u0435\u0440\u0430, Esc \u0432\u044B\u0445\u043E\u0434","Q \u0627\u0644\u0642\u0637\u0639\u060C \u0627\u0646\u0642\u0631 \u0644\u0644\u0648\u0636\u0639\u060C {r} \u062A\u062F\u0648\u064A\u0631\u060C X \u062D\u0630\u0641\u060C G \u0623\u062E\u0630\u060C {e} \u0623\u0628\u0648\u0627\u0628\u060C F \u0637\u064A\u0631\u0627\u0646\u060C V \u0643\u0627\u0645\u064A\u0631\u0627\u060C Esc \u062E\u0631\u0648\u062C"],play:["Play on the map","\u05DC\u05E9\u05D7\u05E7 \u05E2\u05DC \u05D4\u05DE\u05E4\u05D4","\u0418\u0433\u0440\u0430\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435","\u0627\u0644\u0639\u0628 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],playHere:["Walk here","\u05DC\u05D4\u05E1\u05EA\u05D5\u05D1\u05D1 \u05DB\u05D0\u05DF","\u041F\u0440\u043E\u0439\u0442\u0438\u0441\u044C \u0437\u0434\u0435\u0441\u044C","\u062A\u062C\u0648\u0651\u0644 \u0647\u0646\u0627"],put:["Place","\u05D4\u05E0\u05D7\u05D4","\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C","\u0636\u0639"],pickUp:["Pick up","\u05DC\u05E7\u05D9\u05D7\u05D4","\u0412\u0437\u044F\u0442\u044C","\u0623\u062E\u0630"],chooser:["Choose a piece","\u05D1\u05D7\u05D9\u05E8\u05EA \u05D7\u05DC\u05E7","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u044C","\u0627\u062E\u062A\u064A\u0627\u0631 \u0642\u0637\u0639\u0629"],fly:["Fly","\u05EA\u05E2\u05D5\u05E4\u05D4","\u041F\u043E\u043B\u0451\u0442","\u0637\u064A\u0631\u0627\u0646"],flyOn:["Flying. Shift is faster.","\u05EA\u05E2\u05D5\u05E4\u05D4 \u05E4\u05E2\u05D9\u05DC\u05D4. Shift \u05DE\u05D0\u05D9\u05E5.","\u041F\u043E\u043B\u0451\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D. Shift \u0431\u044B\u0441\u0442\u0440\u0435\u0435.","\u0627\u0644\u0637\u064A\u0631\u0627\u0646 \u0645\u0641\u0639\u0651\u0644. Shift \u0623\u0633\u0631\u0639."],flyOff:["Back on the ground","\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E7\u05E8\u05E7\u05E2","\u0421\u043D\u043E\u0432\u0430 \u043D\u0430 \u0437\u0435\u043C\u043B\u0435","\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0623\u0631\u0636"],person:["Change camera","\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E6\u05DC\u05DE\u05D4","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443","\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627"],cap:["Frame rate while playing","\u05E7\u05E6\u05D1 \u05E4\u05E8\u05D9\u05D9\u05DE\u05D9\u05DD \u05D1\u05DE\u05E9\u05D7\u05E7","\u0427\u0430\u0441\u0442\u043E\u0442\u0430 \u043A\u0430\u0434\u0440\u043E\u0432 \u0432 \u0438\u0433\u0440\u0435","\u0645\u0639\u062F\u0644 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0644\u0639\u0628"],noCap:["No limit","\u05D1\u05DC\u05D9 \u05D4\u05D2\u05D1\u05DC\u05D4","\u0411\u0435\u0437 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F","\u0628\u0644\u0627 \u062D\u062F"],thirdP:["See my character","\u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05D3\u05DE\u05D5\u05EA \u05E9\u05DC\u05D9","\u0412\u0438\u0434\u0435\u0442\u044C \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430","\u0631\u0624\u064A\u0629 \u0634\u062E\u0635\u064A\u062A\u064A"],mloNote:["MLO {n}. The inside is visible in the game.","MLO {n}. \u05D4\u05E4\u05E0\u05D9\u05DD \u05DE\u05D5\u05E6\u05D2 \u05D1\u05DE\u05E9\u05D7\u05E7.","MLO {n}. \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440 \u0432\u0438\u0434\u0435\u043D \u0432 \u0438\u0433\u0440\u0435.","MLO {n}. \u0627\u0644\u062F\u0627\u062E\u0644 \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629."],leave:["Back to building","\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D1\u05E0\u05D9\u05D9\u05D4","\u041D\u0430\u0437\u0430\u0434 \u043A \u0441\u0442\u0440\u043E\u0439\u043A\u0435","\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0628\u0646\u0627\u0621"],jump:["Jump","\u05E7\u05E4\u05D9\u05E6\u05D4","\u041F\u0440\u044B\u0436\u043E\u043A","\u0642\u0641\u0632"],ship:["Export","\u05D4\u05D5\u05E8\u05D3\u05D4","\u042D\u043A\u0441\u043F\u043E\u0440\u0442","\u062A\u0635\u062F\u064A\u0631"],shipText:["{n} pieces, {m} different models.","{n} \u05D7\u05DC\u05E7\u05D9\u05DD, {m} \u05D3\u05D2\u05DE\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD.","\u0414\u0435\u0442\u0430\u043B\u0435\u0439: {n}, \u0440\u0430\u0437\u043D\u044B\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439: {m}.","{n} \u0642\u0637\u0639\u0629 \u0648{m} \u0646\u0645\u0648\u0630\u062C\u064B\u0627 \u0645\u062E\u062A\u0644\u0641\u064B\u0627."],fFive:["FiveM resource","FiveM resource","\u0420\u0435\u0441\u0443\u0440\u0441 FiveM","\u0645\u0648\u0631\u062F FiveM"],fFiveT:["Models, collision, textures and scripts in one zip.","\u05D3\u05D2\u05DE\u05D9\u05DD, \u05D4\u05EA\u05E0\u05D2\u05E9\u05D5\u05EA, \u05DE\u05E8\u05E7\u05DE\u05D9\u05DD \u05D5\u05E1\u05E7\u05E8\u05D9\u05E4\u05D8\u05D9\u05DD \u05D1-zip \u05D0\u05D7\u05D3.","\u041C\u043E\u0434\u0435\u043B\u0438, \u043A\u043E\u043B\u043B\u0438\u0437\u0438\u044F, \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B \u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u044B \u0432 \u043E\u0434\u043D\u043E\u043C zip.","\u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0648\u0627\u0644\u062A\u0635\u0627\u062F\u0645 \u0648\u0627\u0644\u062E\u0627\u0645\u0627\u062A \u0648\u0627\u0644\u0633\u0643\u0631\u0628\u062A\u0627\u062A \u0641\u064A \u0645\u0644\u0641 zip \u0648\u0627\u062D\u062F."],fYmap:["CodeWalker YMAP","CodeWalker YMAP","YMAP \u0434\u043B\u044F CodeWalker","YMAP \u0644\u0640 CodeWalker"],fYmapT:["An XML map file. Import it in CodeWalker to turn it into a ymap.","\u05E7\u05D5\u05D1\u05E5 \u05DE\u05E4\u05D4 \u05D1-XML. \u05DE\u05D9\u05D9\u05D1\u05D0\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D1-CodeWalker \u05D5\u05D4\u05D5\u05D0 \u05D4\u05D5\u05E4\u05DA \u05DC-ymap.","XML-\u0444\u0430\u0439\u043B \u043A\u0430\u0440\u0442\u044B. \u0418\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439\u0442\u0435 \u0435\u0433\u043E \u0432 CodeWalker, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C ymap.","\u0645\u0644\u0641 \u062E\u0631\u064A\u0637\u0629 XML. \u0627\u0633\u062A\u0648\u0631\u062F\u0647 \u0641\u064A CodeWalker \u0644\u064A\u0635\u0628\u062D ymap."],fGlb:["Blender GLB","Blender GLB","GLB \u0434\u043B\u044F Blender","GLB \u0644\u0640 Blender"],fGlbT:["The whole build with materials, for Blender or any 3D program.","\u05DB\u05DC \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05E2\u05DD \u05D4\u05D7\u05D5\u05DE\u05E8\u05D9\u05DD, \u05DC-Blender \u05D0\u05D5 \u05DC\u05DB\u05DC \u05EA\u05D5\u05DB\u05E0\u05EA 3D.","\u0412\u0441\u044F \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430\u043C\u0438 \u0434\u043B\u044F Blender \u0438 \u0434\u0440\u0443\u0433\u0438\u0445 3D-\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C.","\u0627\u0644\u0628\u0646\u0627\u0621 \u0643\u0627\u0645\u0644\u064B\u0627 \u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0627\u062A \u0644\u0628\u0631\u0646\u0627\u0645\u062C Blender \u0623\u0648 \u0623\u064A \u0628\u0631\u0646\u0627\u0645\u062C 3D."],fLua:["Lua table","Lua table","\u0422\u0430\u0431\u043B\u0438\u0446\u0430 Lua","\u062C\u062F\u0648\u0644 Lua"],fLuaT:["Model names and coordinates to paste into your own script.","\u05E9\u05DE\u05D5\u05EA \u05D3\u05D2\u05DE\u05D9\u05DD \u05D5\u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA \u05DC\u05D4\u05D3\u05D1\u05E7\u05D4 \u05D1\u05E1\u05E7\u05E8\u05D9\u05E4\u05D8 \u05E9\u05DC\u05DA.","\u0418\u043C\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u0438 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u0434\u043B\u044F \u0432\u0430\u0448\u0435\u0433\u043E \u0441\u043A\u0440\u0438\u043F\u0442\u0430.","\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0648\u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0644\u0644\u0635\u0642\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u0643\u0631\u0628\u062A \u0627\u0644\u062E\u0627\u0635 \u0628\u0643."],shipName:["Resource name","\u05E9\u05DD \u05D4-resource","\u0418\u043C\u044F \u0440\u0435\u0441\u0443\u0440\u0441\u0430","\u0627\u0633\u0645 \u0627\u0644\u0645\u0648\u0631\u062F"],shipWhere:["Where in the game","\u05D0\u05D9\u05E4\u05D4 \u05D1\u05DE\u05E9\u05D7\u05E7","\u0413\u0434\u0435 \u0432 \u0438\u0433\u0440\u0435","\u0627\u0644\u0645\u0643\u0627\u0646 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629"],heading:["Heading","\u05DB\u05D9\u05D5\u05D5\u05DF","\u041F\u043E\u0432\u043E\u0440\u043E\u0442","\u0627\u0644\u0627\u062A\u062C\u0627\u0647"],shipBig:["Over 1,500 pieces can be heavy for players. Splitting into two resources is safer.","\u05DE\u05E2\u05DC 1,500 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E2\u05DC\u05D5\u05DC \u05DC\u05D4\u05DB\u05D1\u05D9\u05D3 \u05E2\u05DC \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD. \u05E2\u05D3\u05D9\u05E3 \u05DC\u05E4\u05E6\u05DC \u05DC\u05E9\u05E0\u05D9 resources.","\u0411\u043E\u043B\u044C\u0448\u0435 1 500 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043C\u043E\u0433\u0443\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u041B\u0443\u0447\u0448\u0435 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u044C \u043D\u0430 \u0434\u0432\u0430 \u0440\u0435\u0441\u0443\u0440\u0441\u0430.","\u0623\u0643\u062B\u0631 \u0645\u0646 1,500 \u0642\u0637\u0639\u0629 \u0642\u062F \u062A\u062B\u0642\u0644 \u0639\u0644\u0649 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. \u0645\u0646 \u0627\u0644\u0623\u0641\u0636\u0644 \u062A\u0642\u0633\u064A\u0645\u0647\u0627 \u0625\u0644\u0649 \u0645\u0648\u0631\u062F\u064A\u0646."],download:["Download","\u05D4\u05D5\u05E8\u05D3\u05D4","\u0421\u043A\u0430\u0447\u0430\u0442\u044C","\u062A\u0646\u0632\u064A\u0644"],failed:["A file did not download. Check your connection and try again.","\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05D9\u05E8\u05D3. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.","\u0424\u0430\u0439\u043B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.","\u0644\u0645 \u064A\u064F\u0646\u0632\u0651\u0644 \u0623\u062D\u062F \u0627\u0644\u0645\u0644\u0641\u0627\u062A. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0648\u062D\u0627\u0648\u0644 \u0645\u062C\u062F\u062F\u064B\u0627."],done:["Your file is ready.","\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DE\u05D5\u05DB\u05DF.","\u0424\u0430\u0439\u043B \u0433\u043E\u0442\u043E\u0432.","\u0645\u0644\u0641\u0643 \u062C\u0627\u0647\u0632."],live4:["In the game, type this to start building on the real map, inside any MLO.","\u05D1\u05DE\u05E9\u05D7\u05E7 \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D6\u05D4, \u05D5\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05DC\u05D1\u05E0\u05D5\u05EA \u05E2\u05DC \u05D4\u05DE\u05E4\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9\u05EA, \u05D2\u05DD \u05D1\u05EA\u05D5\u05DA \u05DB\u05DC MLO.","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u044D\u0442\u043E \u0432 \u0438\u0433\u0440\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043D\u0430 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0439 \u043A\u0430\u0440\u0442\u0435 \u0438 \u0432\u043D\u0443\u0442\u0440\u0438 \u043B\u044E\u0431\u043E\u0433\u043E MLO.","\u0627\u0643\u062A\u0628 \u0647\u0630\u0627 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u062A\u0628\u062F\u0623 \u0627\u0644\u0628\u0646\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0648\u062F\u0627\u062E\u0644 \u0623\u064A MLO."],liveBoth:["There is already a build in the game","\u05DB\u05D1\u05E8 \u05D9\u05E9 \u05D1\u05E0\u05D9\u05D9\u05D4 \u05D1\u05DE\u05E9\u05D7\u05E7","\u0412 \u0438\u0433\u0440\u0435 \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0430","\u064A\u0648\u062C\u062F \u0628\u0646\u0627\u0621 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u0628\u0627\u0644\u0641\u0639\u0644"],liveBothText:["The game has {a} pieces, this page has {b}. Which one should both show?","\u05D1\u05DE\u05E9\u05D7\u05E7 \u05D9\u05E9 {a} \u05D7\u05DC\u05E7\u05D9\u05DD, \u05D5\u05D1\u05D3\u05E3 \u05D4\u05D6\u05D4 {b}. \u05D0\u05D9\u05D6\u05D5 \u05D1\u05E0\u05D9\u05D9\u05D4 \u05EA\u05D5\u05E4\u05D9\u05E2 \u05D1\u05E9\u05E0\u05D9\u05D4\u05DD?","\u0412 \u0438\u0433\u0440\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: {a}, \u0437\u0434\u0435\u0441\u044C: {b}. \u0427\u0442\u043E \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0432 \u043E\u0431\u043E\u0438\u0445 \u043C\u0435\u0441\u0442\u0430\u0445?","\u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 {a} \u0642\u0637\u0639\u0629 \u0648\u0647\u0646\u0627 {b}. \u0623\u064A\u0647\u0645\u0627 \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0643\u0627\u0646\u064A\u0646\u061F"],liveTheirs:["The one in the game","\u05D6\u05D5 \u05E9\u05D1\u05DE\u05E9\u05D7\u05E7","\u0418\u0437 \u0438\u0433\u0440\u044B","\u0627\u0644\u062A\u064A \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629"],liveMine:["The one here","\u05D6\u05D5 \u05E9\u05DB\u05D0\u05DF","\u041E\u0442\u0441\u044E\u0434\u0430","\u0627\u0644\u062A\u064A \u0647\u0646\u0627"],gFind:["Search pieces and 21,631 props","\u05D7\u05D9\u05E4\u05D5\u05E9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D5-21,631 props","\u041F\u043E\u0438\u0441\u043A \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0438 21 631 \u043E\u0431\u044A\u0435\u043A\u0442\u0430","\u0627\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u0642\u0637\u0639 \u064821,631 \u063A\u0631\u0636\u064B\u0627"],gLeave:["Stop building","\u05E1\u05D9\u05D5\u05DD \u05D1\u05E0\u05D9\u05D9\u05D4","\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C","\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u0628\u0646\u0627\u0621"],gHeld:["Click place \xB7 Wheel rotate \xB7 Q pieces \xB7 X delete \xB7 G pick up \xB7 Z undo \xB7 F fly \xB7 B snap","\u05E7\u05DC\u05D9\u05E7 \u05D4\u05E0\u05D7\u05D4 \xB7 \u05D2\u05DC\u05D2\u05DC\u05EA \u05E1\u05D9\u05D1\u05D5\u05D1 \xB7 Q \u05D7\u05DC\u05E7\u05D9\u05DD \xB7 X \u05DE\u05D7\u05D9\u05E7\u05D4 \xB7 G \u05DC\u05E7\u05D9\u05D7\u05D4 \xB7 Z \u05D1\u05D9\u05D8\u05D5\u05DC \xB7 F \u05EA\u05E2\u05D5\u05E4\u05D4 \xB7 B \u05D4\u05E6\u05DE\u05D3\u05D4","\u041A\u043B\u0438\u043A \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \xB7 \u041A\u043E\u043B\u0435\u0441\u043E \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \xB7 Q \u0434\u0435\u0442\u0430\u043B\u0438 \xB7 X \u0443\u0434\u0430\u043B\u0438\u0442\u044C \xB7 G \u0432\u0437\u044F\u0442\u044C \xB7 Z \u043E\u0442\u043C\u0435\u043D\u0430 \xB7 F \u043F\u043E\u043B\u0451\u0442 \xB7 B \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0430","\u0646\u0642\u0631\u0629 \u0644\u0644\u0648\u0636\u0639 \xB7 \u0627\u0644\u0639\u062C\u0644\u0629 \u0644\u0644\u062A\u062F\u0648\u064A\u0631 \xB7 Q \u0627\u0644\u0642\u0637\u0639 \xB7 X \u062D\u0630\u0641 \xB7 G \u0623\u062E\u0630 \xB7 Z \u062A\u0631\u0627\u062C\u0639 \xB7 F \u0637\u064A\u0631\u0627\u0646 \xB7 B \u0645\u062D\u0627\u0630\u0627\u0629"],gFree:["Q pieces \xB7 X delete \xB7 G pick up \xB7 Z undo \xB7 F fly","Q \u05D7\u05DC\u05E7\u05D9\u05DD \xB7 X \u05DE\u05D7\u05D9\u05E7\u05D4 \xB7 G \u05DC\u05E7\u05D9\u05D7\u05D4 \xB7 Z \u05D1\u05D9\u05D8\u05D5\u05DC \xB7 F \u05EA\u05E2\u05D5\u05E4\u05D4","Q \u0434\u0435\u0442\u0430\u043B\u0438 \xB7 X \u0443\u0434\u0430\u043B\u0438\u0442\u044C \xB7 G \u0432\u0437\u044F\u0442\u044C \xB7 Z \u043E\u0442\u043C\u0435\u043D\u0430 \xB7 F \u043F\u043E\u043B\u0451\u0442","Q \u0627\u0644\u0642\u0637\u0639 \xB7 X \u062D\u0630\u0641 \xB7 G \u0623\u062E\u0630 \xB7 Z \u062A\u0631\u0627\u062C\u0639 \xB7 F \u0637\u064A\u0631\u0627\u0646"],gMissing:["That model is not on this server","\u05D4\u05D3\u05D2\u05DD \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05E7\u05D9\u05D9\u05DD \u05D1\u05E9\u05E8\u05EA","\u0422\u0430\u043A\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 \u043D\u0435\u0442 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435","\u0647\u0630\u0627 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0639\u0644\u0649 \u0627\u0644\u062E\u0627\u062F\u0645"],live:["Build inside FiveM","\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D1\u05EA\u05D5\u05DA FiveM","\u0421\u0442\u0440\u043E\u0438\u0442\u044C \u0432\u043D\u0443\u0442\u0440\u0438 FiveM","\u0627\u0644\u0628\u0646\u0627\u0621 \u062F\u0627\u062E\u0644 FiveM"],liveText:["Walk the real map as your character, build on it with no traffic or people, and see every change here too.","\u05DE\u05E1\u05EA\u05D5\u05D1\u05D1\u05D9\u05DD \u05D1\u05DE\u05E4\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9\u05EA \u05DB\u05D3\u05DE\u05D5\u05EA, \u05D1\u05D5\u05E0\u05D9\u05DD \u05D1\u05DC\u05D9 \u05E8\u05DB\u05D1\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD, \u05D5\u05E8\u05D5\u05D0\u05D9\u05DD \u05DB\u05DC \u05E9\u05D9\u05E0\u05D5\u05D9 \u05D2\u05DD \u05DB\u05D0\u05DF.","\u0425\u043E\u0434\u0438\u0442\u0435 \u043F\u043E \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0439 \u043A\u0430\u0440\u0442\u0435 \u0441\u0432\u043E\u0438\u043C \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0435\u043C, \u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D \u0438 \u043F\u0440\u043E\u0445\u043E\u0436\u0438\u0445 \u0438 \u0432\u0438\u0434\u044C\u0442\u0435 \u043A\u0430\u0436\u0434\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C.","\u062A\u062C\u0648\u0651\u0644 \u0641\u064A \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0628\u0634\u062E\u0635\u064A\u062A\u0643 \u0648\u0627\u0628\u0646\u0650 \u0645\u0646 \u062F\u0648\u0646 \u0633\u064A\u0627\u0631\u0627\u062A \u0623\u0648 \u0623\u0634\u062E\u0627\u0635 \u0648\u0634\u0627\u0647\u062F \u0643\u0644 \u062A\u063A\u064A\u064A\u0631 \u0647\u0646\u0627 \u0623\u064A\u0636\u064B\u0627."],live1:["Download the link resource and put it in your server's resources folder. It holds a private key made for this browser.","\u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05D0\u05EA resource \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E9\u05DE\u05D9\u05DD \u05D1\u05EA\u05D9\u05E7\u05D9\u05D9\u05EA resources \u05E9\u05DC \u05D4\u05E9\u05E8\u05EA. \u05D9\u05E9 \u05D1\u05D5 \u05DE\u05E4\u05EA\u05D7 \u05E4\u05E8\u05D8\u05D9 \u05E9\u05E0\u05D5\u05E6\u05E8 \u05DC\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4.","\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0440\u0435\u0441\u0443\u0440\u0441 \u0441\u0432\u044F\u0437\u0438 \u0438 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435 \u0432 \u043F\u0430\u043F\u043A\u0443 resources \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u0412 \u043D\u0451\u043C \u043B\u0438\u0447\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.","\u0646\u0632\u0651\u0644 \u0645\u0648\u0631\u062F \u0627\u0644\u0631\u0628\u0637 \u0648\u0636\u0639\u0647 \u0641\u064A \u0645\u062C\u0644\u062F resources \u0644\u062E\u0627\u062F\u0645\u0643. \u064A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0645\u0641\u062A\u0627\u062D \u062E\u0627\u0635 \u0623\u064F\u0646\u0634\u0626 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D."],live2:["Add these lines to server.cfg and restart the server. Admins can then build.","\u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05D0\u05EA \u05D4\u05E9\u05D5\u05E8\u05D5\u05EA \u05D4\u05D0\u05DC\u05D4 \u05DC-server.cfg \u05D5\u05DE\u05E4\u05E2\u05D9\u05DC\u05D9\u05DD \u05DE\u05D7\u05D3\u05E9. \u05D0\u05D7\u05E8\u05D9 \u05D6\u05D4 \u05D0\u05D3\u05DE\u05D9\u05E0\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D1\u05E0\u05D5\u05EA.","\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u044D\u0442\u0438 \u0441\u0442\u0440\u043E\u043A\u0438 \u0432 server.cfg \u0438 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440. \u0421\u0442\u0440\u043E\u0438\u0442\u044C \u0441\u043C\u043E\u0433\u0443\u0442 \u0430\u0434\u043C\u0438\u043D\u044B.","\u0623\u0636\u0641 \u0647\u0630\u0647 \u0627\u0644\u0623\u0633\u0637\u0631 \u0625\u0644\u0649 server.cfg \u0648\u0623\u0639\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062E\u0627\u062F\u0645. \u0628\u0639\u062F\u0647\u0627 \u064A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0645\u0634\u0631\u0641\u0648\u0646 \u0627\u0644\u0628\u0646\u0627\u0621."],live3:["Enter the server address and connect.","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05E9\u05E8\u05EA \u05D5\u05DE\u05EA\u05D7\u05D1\u05E8\u05D9\u05DD.","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u0441\u044C.","\u0623\u062F\u062E\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062E\u0627\u062F\u0645 \u0648\u0627\u062A\u0635\u0644."],connect:["Connect","\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5\u05EA","\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C","\u0627\u062A\u0635\u0627\u0644"],disconnect:["Disconnect","\u05E0\u05D9\u05EA\u05D5\u05E7","\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C","\u0642\u0637\u0639 \u0627\u0644\u0627\u062A\u0635\u0627\u0644"],online:["Connected. The game and this page show the same build.","\u05DE\u05D7\u05D5\u05D1\u05E8. \u05D4\u05DE\u05E9\u05D7\u05E7 \u05D5\u05D4\u05D3\u05E3 \u05D4\u05D6\u05D4 \u05DE\u05E6\u05D9\u05D2\u05D9\u05DD \u05D0\u05EA \u05D0\u05D5\u05EA\u05D4 \u05D1\u05E0\u05D9\u05D9\u05D4.","\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E. \u0412 \u0438\u0433\u0440\u0435 \u0438 \u0437\u0434\u0435\u0441\u044C \u043E\u0434\u043D\u0430 \u0438 \u0442\u0430 \u0436\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0430.","\u0645\u062A\u0635\u0644. \u062A\u0639\u0631\u0636 \u0627\u0644\u0644\u0639\u0628\u0629 \u0648\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0646\u0641\u0633\u0647."],offline:["The server did not answer. Check that the resource is running and the address is right.","\u05D4\u05E9\u05E8\u05EA \u05DC\u05D0 \u05E2\u05E0\u05D4. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05E9\u05D4-resource \u05E4\u05D5\u05E2\u05DC \u05D5\u05E9\u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05E0\u05DB\u05D5\u05E0\u05D4.","\u0421\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043B\u0438 \u0440\u0435\u0441\u0443\u0440\u0441 \u0438 \u0432\u0435\u0440\u0435\u043D \u043B\u0438 \u0430\u0434\u0440\u0435\u0441.","\u0644\u0645 \u064A\u0631\u062F \u0627\u0644\u062E\u0627\u062F\u0645. \u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0648\u0631\u062F \u0648\u0635\u062D\u0629 \u0627\u0644\u0639\u0646\u0648\u0627\u0646."],here:["Use my place in the game","\u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05DC\u05D9 \u05D1\u05DE\u05E9\u05D7\u05E7","\u0412\u0437\u044F\u0442\u044C \u043C\u043E\u0451 \u043C\u0435\u0441\u0442\u043E \u0438\u0437 \u0438\u0433\u0440\u044B","\u0627\u0633\u062A\u062E\u062F\u0645 \u0645\u0648\u0642\u0639\u064A \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629"],hereText:["Type /syncdeck_here in the game first.","\u05E7\u05D5\u05D3\u05DD \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD /syncdeck_here \u05D1\u05DE\u05E9\u05D7\u05E7.","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0432 \u0438\u0433\u0440\u0435 /syncdeck_here.","\u0627\u0643\u062A\u0628 \u200E/syncdeck_here \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u0648\u0644\u064B\u0627."],liveNote:["Works with a server on this computer, or one with an https address.","\u05E2\u05D5\u05D1\u05D3 \u05E2\u05DD \u05E9\u05E8\u05EA \u05E2\u05DC \u05D4\u05DE\u05D7\u05E9\u05D1 \u05D4\u05D6\u05D4, \u05D0\u05D5 \u05E9\u05E8\u05EA \u05E2\u05DD \u05DB\u05EA\u05D5\u05D1\u05EA https.","\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C \u043D\u0430 \u044D\u0442\u043E\u043C \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435 \u0438\u043B\u0438 \u0441 \u0430\u0434\u0440\u0435\u0441\u043E\u043C https.","\u064A\u0639\u0645\u0644 \u0645\u0639 \u062E\u0627\u062F\u0645 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0623\u0648 \u062E\u0627\u062F\u0645 \u0628\u0639\u0646\u0648\u0627\u0646 https."],installed:["Ready to use","\u05DE\u05D5\u05DB\u05E0\u05D9\u05DD \u05DC\u05E9\u05D9\u05DE\u05D5\u05E9","\u0413\u043E\u0442\u043E\u0432\u044B \u043A \u0440\u0430\u0431\u043E\u0442\u0435","\u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645"],run:["Open","\u05E4\u05EA\u05D9\u05D7\u05D4","\u041E\u0442\u043A\u0440\u044B\u0442\u044C","\u0641\u062A\u062D"],remove:["Remove","\u05D4\u05E1\u05E8\u05D4","\u0423\u0434\u0430\u043B\u0438\u0442\u044C","\u0625\u0632\u0627\u0644\u0629"],addPlugin:["Install from a link","\u05D4\u05EA\u05E7\u05E0\u05D4 \u05DE\u05E7\u05D9\u05E9\u05D5\u05E8","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435","\u062A\u062B\u0628\u064A\u062A \u0645\u0646 \u0631\u0627\u0628\u0637"],fromFile:["Install a file","\u05D4\u05EA\u05E7\u05E0\u05EA \u05E7\u05D5\u05D1\u05E5","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0444\u0430\u0439\u043B","\u062A\u062B\u0628\u064A\u062A \u0645\u0644\u0641"],write:["Write your own","\u05DC\u05DB\u05EA\u05D5\u05D1 \u05D1\u05E2\u05E6\u05DE\u05DA","\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0441\u0432\u043E\u0439","\u0627\u0643\u062A\u0628 \u0625\u0636\u0627\u0641\u062A\u0643"],writeText:["Change the code and press Run.","\u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3 \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05E8\u05E6\u05D4.","\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u043A\u043E\u0434 \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C\xBB.","\u0639\u062F\u0651\u0644 \u0627\u0644\u0643\u0648\u062F \u0648\u0627\u0636\u063A\u0637 \u062A\u0634\u063A\u064A\u0644."],runCode:["Run","\u05D4\u05E8\u05E6\u05D4","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C","\u062A\u0634\u063A\u064A\u0644"],keepIt:["Save as plugin","\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05EA\u05D5\u05E1\u05E3","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u043A \u043F\u043B\u0430\u0433\u0438\u043D","\u062D\u0641\u0638 \u0643\u0625\u0636\u0627\u0641\u0629"],askInstall:["Install {n}?","\u05DC\u05D4\u05EA\u05E7\u05D9\u05DF \u05D0\u05EA {n}?","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C {n}?","\u062A\u062B\u0628\u064A\u062A {n}\u061F"],permBase:["It can read and change the build that is open.","\u05D4\u05D5\u05D0 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D5\u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D4\u05E4\u05EA\u05D5\u05D7\u05D4.","\u041E\u043D \u0441\u043C\u043E\u0436\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442.","\u064A\u0645\u0643\u0646\u0647\u0627 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0627\u0644\u0645\u0641\u062A\u0648\u062D \u0648\u062A\u0639\u062F\u064A\u0644\u0647."],permNet:["It can also send and receive data over the internet.","\u05D4\u05D5\u05D0 \u05D9\u05DB\u05D5\u05DC \u05D2\u05DD \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D5\u05DC\u05E7\u05D1\u05DC \u05DE\u05D9\u05D3\u05E2 \u05DE\u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8.","\u041E\u043D \u0442\u0430\u043A\u0436\u0435 \u0441\u043C\u043E\u0436\u0435\u0442 \u043E\u0431\u043C\u0435\u043D\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u0434\u0430\u043D\u043D\u044B\u043C\u0438 \u043F\u043E \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0443.","\u0648\u064A\u0645\u0643\u0646\u0647\u0627 \u0623\u064A\u0636\u064B\u0627 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0633\u062A\u0642\u0628\u0627\u0644\u0647\u0627 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A."],permWarn:["Install only from people you trust.","\u05DE\u05EA\u05E7\u05D9\u05E0\u05D9\u05DD \u05E8\u05E7 \u05DE\u05DE\u05D9 \u05E9\u05E1\u05D5\u05DE\u05DB\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5.","\u0423\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0439\u0442\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442 \u0442\u0435\u0445, \u043A\u043E\u043C\u0443 \u0434\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0435.","\u062B\u0628\u0651\u062A \u0641\u0642\u0637 \u0645\u0645\u0646 \u062A\u062B\u0642 \u0628\u0647\u0645."],install:["Install","\u05D4\u05EA\u05E7\u05E0\u05D4","\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C","\u062A\u062B\u0628\u064A\u062A"],noPlugin:["No plugin was found there. It needs an @name line at the top.","\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05E9\u05DD \u05EA\u05D5\u05E1\u05E3. \u05E6\u05E8\u05D9\u05DA \u05E9\u05D5\u05E8\u05EA @name \u05D1\u05E8\u05D0\u05E9 \u05D4\u05E7\u05D5\u05D1\u05E5.","\u041F\u043B\u0430\u0433\u0438\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u0412\u0432\u0435\u0440\u0445\u0443 \u043D\u0443\u0436\u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0430 @name.","\u0644\u0645 \u064A\u064F\u0639\u062B\u0631 \u0639\u0644\u0649 \u0625\u0636\u0627\u0641\u0629. \u064A\u0644\u0632\u0645 \u0633\u0637\u0631 \u200E@name \u0641\u064A \u0627\u0644\u0623\u0639\u0644\u0649."],openFirst:["Open a build to use this plugin.","\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D1\u05E0\u05D9\u05D9\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05EA\u05D5\u05E1\u05E3.","\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u043E\u0435\u043A\u0442, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043F\u043B\u0430\u0433\u0438\u043D.","\u0627\u0641\u062A\u062D \u0628\u0646\u0627\u0621\u064B \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0647\u0630\u0647 \u0627\u0644\u0625\u0636\u0627\u0641\u0629."],by:["by {a}","\u05DE\u05D0\u05EA {a}","\u0430\u0432\u0442\u043E\u0440 {a}","\u0645\u0646 {a}"],usesNet:["Uses the internet","\u05DE\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442","\u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A"],docs:["What a plugin can do","\u05DE\u05D4 \u05EA\u05D5\u05E1\u05E3 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E2\u05E9\u05D5\u05EA","\u0427\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u043F\u043B\u0430\u0433\u0438\u043D","\u0645\u0627 \u0627\u0644\u0630\u064A \u062A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0641\u0639\u0644\u0647"],looks:["Picture","\u05EA\u05DE\u05D5\u05E0\u05D4","\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430","\u0627\u0644\u0635\u0648\u0631\u0629"],controls:["Controls","\u05E9\u05DC\u05D9\u05D8\u05D4","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435","\u0627\u0644\u062A\u062D\u0643\u0645"],keysTitle:["Keys","\u05DE\u05E7\u05E9\u05D9\u05DD","\u041A\u043B\u0430\u0432\u0438\u0448\u0438","\u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D"],data:["Your data","\u05D4\u05DE\u05D9\u05D3\u05E2 \u05E9\u05DC\u05DA","\u0412\u0430\u0448\u0438 \u0434\u0430\u043D\u043D\u044B\u0435","\u0628\u064A\u0627\u0646\u0627\u062A\u0643"],quality:["Quality","\u05D0\u05D9\u05DB\u05D5\u05EA","\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E","\u0627\u0644\u062C\u0648\u062F\u0629"],qAuto:["Automatic","\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA","\u0410\u0432\u0442\u043E","\u062A\u0644\u0642\u0627\u0626\u064A\u0629"],q0:["Fast","\u05DE\u05D4\u05D9\u05E8\u05D4","\u0411\u044B\u0441\u0442\u0440\u043E","\u0633\u0631\u064A\u0639\u0629"],q1:["Balanced","\u05DE\u05D0\u05D5\u05D6\u05E0\u05EA","\u0411\u0430\u043B\u0430\u043D\u0441","\u0645\u062A\u0648\u0627\u0632\u0646\u0629"],q2:["Best","\u05D4\u05DB\u05D9 \u05D2\u05D1\u05D5\u05D4\u05D4","\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C","\u0627\u0644\u0623\u0641\u0636\u0644"],reload:["Reload to apply map detail","\u05D8\u05E2\u05D9\u05E0\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05EA\u05D7\u05D9\u05DC \u05D0\u05EA \u05E4\u05D9\u05E8\u05D5\u05D8 \u05D4\u05DE\u05E4\u05D4","\u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u0430\u0440\u0442\u044B","\u0623\u0639\u062F \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0644\u062A\u0637\u0628\u064A\u0642 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],fov:["Field of view","\u05E9\u05D3\u05D4 \u05E8\u05D0\u05D9\u05D9\u05D4","\u0423\u0433\u043E\u043B \u043E\u0431\u0437\u043E\u0440\u0430","\u0645\u062C\u0627\u0644 \u0627\u0644\u0631\u0624\u064A\u0629"],showFps:["Show FPS","\u05D4\u05E6\u05D2\u05EA FPS","\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C FPS","\u0625\u0638\u0647\u0627\u0631 FPS"],around:["Show the city around the build","\u05D4\u05E6\u05D2\u05EA \u05D4\u05E2\u05D9\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0433\u043E\u0440\u043E\u0434 \u0432\u043E\u043A\u0440\u0443\u0433","\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u062D\u0648\u0644 \u0627\u0644\u0628\u0646\u0627\u0621"],cars:["Moving lights on the home map","\u05D0\u05D5\u05E8\u05D5\u05EA \u05E0\u05E2\u05D9\u05DD \u05D1\u05DE\u05E4\u05EA \u05D4\u05D1\u05D9\u05EA","\u0414\u0432\u0438\u0436\u0443\u0449\u0438\u0435\u0441\u044F \u043E\u0433\u043D\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435","\u0623\u0636\u0648\u0627\u0621 \u0645\u062A\u062D\u0631\u0643\u0629 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],calm:["Less movement","\u05E4\u05D7\u05D5\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4","\u041C\u0435\u043D\u044C\u0448\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F","\u062D\u0631\u0643\u0629 \u0623\u0642\u0644"],accent:["Highlight color","\u05E6\u05D1\u05E2 \u05D4\u05D3\u05D2\u05E9\u05D4","\u0426\u0432\u0435\u0442 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u044F","\u0644\u0648\u0646 \u0627\u0644\u062A\u0645\u064A\u064A\u0632"],size:["Text and button size","\u05D2\u05D5\u05D3\u05DC \u05D8\u05E7\u05E1\u05D8 \u05D5\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD","\u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430 \u0438 \u043A\u043D\u043E\u043F\u043E\u043A","\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631"],sens:["Mouse sensitivity","\u05E8\u05D2\u05D9\u05E9\u05D5\u05EA \u05E2\u05DB\u05D1\u05E8","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438","\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0644\u0641\u0623\u0631\u0629"],invert:["Invert up and down","\u05D4\u05D9\u05E4\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05DC\u05DE\u05D8\u05D4","\u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438","\u0639\u0643\u0633 \u0627\u0644\u0623\u0639\u0644\u0649 \u0648\u0627\u0644\u0623\u0633\u0641\u0644"],speed:["Walking speed","\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05D4\u05DC\u05D9\u05DB\u05D4","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0445\u043E\u0434\u044C\u0431\u044B","\u0633\u0631\u0639\u0629 \u0627\u0644\u0645\u0634\u064A"],radius:["Clear space around the build","\u05E9\u05D8\u05D7 \u05E4\u05E0\u05D5\u05D9 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05D1\u05E0\u05D9\u05D9\u05D4","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u0432\u043E\u043A\u0440\u0443\u0433","\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062E\u0627\u0644\u064A\u0629 \u062D\u0648\u0644 \u0627\u0644\u0628\u0646\u0627\u0621"],press:["Press a key","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05DE\u05E7\u05E9","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0443","\u0627\u0636\u063A\u0637 \u0645\u0641\u062A\u0627\u062D\u064B\u0627"],reset:["Reset settings","\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A"],backup:["Download all builds","\u05D4\u05D5\u05E8\u05D3\u05EA \u05DB\u05DC \u05D4\u05D1\u05E0\u05D9\u05D5\u05EA","\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0441\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u062A\u0646\u0632\u064A\u0644 \u0643\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"],restore:["Restore from a backup","\u05E9\u05D7\u05D6\u05D5\u05E8 \u05DE\u05D2\u05D9\u05D1\u05D5\u05D9","\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438\u0437 \u043A\u043E\u043F\u0438\u0438","\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0645\u0646 \u0646\u0633\u062E\u0629"],dataText:["Builds, settings and plugins stay in this browser. Clearing site data deletes them.","\u05D1\u05E0\u05D9\u05D5\u05EA, \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D5\u05EA\u05D5\u05E1\u05E4\u05D9\u05DD \u05E0\u05E9\u05D0\u05E8\u05D9\u05DD \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4. \u05DE\u05D7\u05D9\u05E7\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D0\u05EA\u05E8 \u05DE\u05D5\u05D7\u05E7\u05EA \u05D0\u05D5\u05EA\u05DD.","\u041F\u0440\u043E\u0435\u043A\u0442\u044B, \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438 \u043F\u043B\u0430\u0433\u0438\u043D\u044B \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041E\u0447\u0438\u0441\u0442\u043A\u0430 \u0434\u0430\u043D\u043D\u044B\u0445 \u0441\u0430\u0439\u0442\u0430 \u0443\u0434\u0430\u043B\u0438\u0442 \u0438\u0445.","\u062A\u0628\u0642\u0649 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0648\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0648\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0645\u0633\u062D \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639 \u064A\u062D\u0630\u0641\u0647\u0627."],meters:["{n} m","{n} \u05DE\u05F3","{n} \u043C","{n} \u0645"],tNames:["Names","\u05E9\u05DE\u05D5\u05EA","\u0418\u043C\u0435\u043D\u0430","\u0627\u0644\u0623\u0633\u0645\u0627\u0621"],tHash:["Hash","Hash","\u0425\u0435\u0448","Hash"],tCoords:["Coordinates","\u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA","\u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B","\u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A"],tText:["Text colors","\u05E6\u05D1\u05E2\u05D9 \u05D8\u05E7\u05E1\u05D8","\u0426\u0432\u0435\u0442\u0430 \u0442\u0435\u043A\u0441\u0442\u0430","\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0646\u0635"],tManifest:["fxmanifest","fxmanifest","fxmanifest","fxmanifest"],namesHint:["Search props, vehicles, weapons and peds","\u05D7\u05D9\u05E4\u05D5\u05E9 props, \u05E8\u05DB\u05D1\u05D9\u05DD, \u05E0\u05E9\u05E7\u05D9\u05DD \u05D5\u05D3\u05DE\u05D5\u05D9\u05D5\u05EA","\u041F\u043E\u0438\u0441\u043A \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432, \u043C\u0430\u0448\u0438\u043D, \u043E\u0440\u0443\u0436\u0438\u044F \u0438 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0435\u0439","\u0627\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0623\u063A\u0631\u0627\u0636 \u0648\u0627\u0644\u0645\u0631\u0643\u0628\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0644\u062D\u0629 \u0648\u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A"],hashHint:["Type a model or event name","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05E9\u05DD \u05E9\u05DC \u05D3\u05D2\u05DD \u05D0\u05D5 event","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043C\u044F \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u043B\u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u044F","\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0646\u0645\u0648\u0630\u062C \u0623\u0648 \u062D\u062F\u062B"],coordsHint:["Paste coordinates in any format","\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05E7\u05D5\u05D0\u05D5\u05E8\u05D3\u05D9\u05E0\u05D8\u05D5\u05EA \u05D1\u05DB\u05DC \u05E4\u05D5\u05E8\u05DE\u05D8","\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u0432 \u043B\u044E\u0431\u043E\u043C \u0432\u0438\u0434\u0435","\u0627\u0644\u0635\u0642 \u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0628\u0623\u064A \u0635\u064A\u063A\u0629"],coordsBad:["Needs at least x, y, z","\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA x, y, z","\u041D\u0443\u0436\u043D\u044B \u0445\u043E\u0442\u044F \u0431\u044B x, y, z","\u064A\u0644\u0632\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 x, y, z"],show:["Show on map","\u05D4\u05E6\u05D2\u05D4 \u05D1\u05DE\u05E4\u05D4","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435","\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"],textHint:["Type a message with ~r~ codes","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D4\u05D5\u05D3\u05E2\u05D4 \u05E2\u05DD \u05E7\u05D5\u05D3\u05D9\u05DD \u05DB\u05DE\u05D5 ~r~","\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0441 \u043A\u043E\u0434\u0430\u043C\u0438 ~r~","\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u0629 \u0645\u0639 \u0631\u0645\u0648\u0632 \u0645\u062B\u0644 ~r~"],manifestHint:["Resource name","\u05E9\u05DD \u05D4-resource","\u0418\u043C\u044F \u0440\u0435\u0441\u0443\u0440\u0441\u0430","\u0627\u0633\u0645 \u0627\u0644\u0645\u0648\u0631\u062F"],gtaProps:["GTA props","GTA props","\u041E\u0431\u044A\u0435\u043A\u0442\u044B GTA","\u0623\u063A\u0631\u0627\u0636 GTA"],propsHint:["Search 21,631 game props by name","\u05D7\u05D9\u05E4\u05D5\u05E9 \u05D1-21,631 props \u05E9\u05DC \u05D4\u05DE\u05E9\u05D7\u05E7","\u041F\u043E\u0438\u0441\u043A \u043F\u043E 21 631 \u043E\u0431\u044A\u0435\u043A\u0442\u0443 \u0438\u0433\u0440\u044B","\u0627\u0628\u062D\u062B \u0628\u064A\u0646 21,631 \u063A\u0631\u0636\u064B\u0627 \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629"],propsNote:["Shown here as a marker. The real model appears in the game.","\u05DB\u05D0\u05DF \u05DE\u05D5\u05E6\u05D2 \u05E1\u05D9\u05DE\u05D5\u05DF. \u05D4\u05D3\u05D2\u05DD \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05DE\u05E9\u05D7\u05E7.","\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D \u043C\u0430\u0440\u043A\u0435\u0440. \u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0432 \u0438\u0433\u0440\u0435.","\u064A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0643\u0639\u0644\u0627\u0645\u0629. \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629."],gl:["3D could not start. Turn on hardware acceleration in your browser, or open the site in Chrome.","\u05EA\u05DC\u05EA \u05DE\u05D9\u05DE\u05D3 \u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05D4\u05D0\u05E6\u05EA \u05D7\u05D5\u05DE\u05E8\u05D4 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF, \u05D0\u05D5 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D0\u05EA\u05E8 \u05D1-Chrome.","3D \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C. \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0430\u0439\u0442 \u0432 Chrome.","\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 3D. \u0641\u0639\u0651\u0644 \u062A\u0633\u0631\u064A\u0639 \u0627\u0644\u0639\u062A\u0627\u062F \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0623\u0648 \u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0648\u0642\u0639 \u0641\u064A Chrome."],net:["The models did not load. Check your connection and refresh.","\u05D4\u05D3\u05D2\u05DE\u05D9\u05DD \u05DC\u05D0 \u05E0\u05D8\u05E2\u05E0\u05D5. \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05DC\u05E8\u05E2\u05E0\u05DF.","\u041C\u043E\u0434\u0435\u043B\u0438 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.","\u0644\u0645 \u062A\u064F\u062D\u0645\u0651\u0644 \u0627\u0644\u0646\u0645\u0627\u0630\u062C. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0648\u062D\u062F\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629."],walls:["Walls","\u05E7\u05D9\u05E8\u05D5\u05EA","\u0421\u0442\u0435\u043D\u044B","\u0627\u0644\u062C\u062F\u0631\u0627\u0646"],floors:["Floors","\u05E8\u05E6\u05E4\u05D5\u05EA","\u041F\u043E\u043B\u044B","\u0627\u0644\u0623\u0631\u0636\u064A\u0627\u062A"],roofs:["Roofs","\u05D2\u05D2\u05D5\u05EA","\u041A\u0440\u044B\u0448\u0438","\u0627\u0644\u0623\u0633\u0642\u0641"],stairs:["Stairs","\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B","\u0627\u0644\u0633\u0644\u0627\u0644\u0645"],doors:["Doors","\u05D3\u05DC\u05EA\u05D5\u05EA","\u0414\u0432\u0435\u0440\u0438","\u0627\u0644\u0623\u0628\u0648\u0627\u0628"],fades:["Fades","\u05E4\u05D9\u05D9\u05D3\u05D9\u05DD","\u0420\u0430\u043C\u043F\u044B","\u0627\u0644\u0645\u0646\u062D\u062F\u0631\u0627\u062A"],cover:["Cover","\u05DE\u05D7\u05E1\u05D5\u05EA","\u0423\u043A\u0440\u044B\u0442\u0438\u044F","\u0627\u0644\u0633\u0648\u0627\u062A\u0631"],streetCat:["Street","\u05E8\u05D7\u05D5\u05D1","\u0423\u043B\u0438\u0446\u0430","\u0627\u0644\u0634\u0627\u0631\u0639"],props:["Props","\u05E8\u05D9\u05D4\u05D5\u05D8","\u041F\u0440\u0435\u0434\u043C\u0435\u0442\u044B","\u0627\u0644\u0623\u062B\u0627\u062B"],lights:["Lights","\u05EA\u05D0\u05D5\u05E8\u05D4","\u0421\u0432\u0435\u0442","\u0627\u0644\u0625\u0636\u0627\u0621\u0629"],concrete:["Concrete","\u05D1\u05D8\u05D5\u05DF","\u0411\u0435\u0442\u043E\u043D","\u062E\u0631\u0633\u0627\u0646\u0629"],plaster:["Plaster","\u05D8\u05D9\u05D7","\u0428\u0442\u0443\u043A\u0430\u0442\u0443\u0440\u043A\u0430","\u062C\u0635"],brick:["Brick","\u05DC\u05D1\u05E0\u05D9\u05DD","\u041A\u0438\u0440\u043F\u0438\u0447","\u0637\u0648\u0628"],wood:["Wood","\u05E2\u05E5","\u0414\u0435\u0440\u0435\u0432\u043E","\u062E\u0634\u0628"],panel:["Metal panel","\u05E4\u05D0\u05E0\u05DC \u05DE\u05EA\u05DB\u05EA","\u041C\u0435\u0442\u0430\u043B\u043B","\u0644\u0648\u062D \u0645\u0639\u062F\u0646\u064A"],black:["Black","\u05E9\u05D7\u05D5\u05E8","\u0427\u0451\u0440\u043D\u044B\u0439","\u0623\u0633\u0648\u062F"],marble:["Marble","\u05E9\u05D9\u05E9","\u041C\u0440\u0430\u043C\u043E\u0440","\u0631\u062E\u0627\u0645"],tile:["Tile","\u05D0\u05E8\u05D9\u05D7\u05D9\u05DD","\u041F\u043B\u0438\u0442\u043A\u0430","\u0628\u0644\u0627\u0637"],corrugated:["Corrugated","\u05E4\u05D7 \u05D2\u05DC\u05D9","\u041F\u0440\u043E\u0444\u043B\u0438\u0441\u0442","\u0635\u0641\u064A\u062D \u0645\u0645\u0648\u062C"],steel:["Steel","\u05E4\u05DC\u05D3\u05D4","\u0421\u0442\u0430\u043B\u044C","\u0641\u0648\u0644\u0627\u0630"],house:["Modern house","\u05D1\u05D9\u05EA \u05DE\u05D5\u05D3\u05E8\u05E0\u05D9","\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u043E\u043C","\u0628\u064A\u062A \u062D\u062F\u064A\u062B"],arena:["PvP arena","\u05D6\u05D9\u05E8\u05EA PvP","PvP-\u0430\u0440\u0435\u043D\u0430","\u0633\u0627\u062D\u0629 PvP"],garage:["Garage and shop","\u05DE\u05D5\u05E1\u05DA \u05D5\u05D7\u05E0\u05D5\u05EA","\u0413\u0430\u0440\u0430\u0436 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D","\u0643\u0631\u0627\u062C \u0648\u0645\u062A\u062C\u0631"],tower:["Office tower","\u05DE\u05D2\u05D3\u05DC \u05DE\u05E9\u05E8\u05D3\u05D9\u05DD","\u041E\u0444\u0438\u0441\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F","\u0628\u0631\u062C \u0645\u0643\u0627\u062A\u0628"]},Zr={ru:"wall4=\u0421\u0442\u0435\u043D\u0430 4 \u043C|wall2=\u0421\u0442\u0435\u043D\u0430 2 \u043C|wall1=\u0421\u0442\u0435\u043D\u0430 1 \u043C|wall_low=\u041D\u0438\u0437\u043A\u0430\u044F \u0441\u0442\u0435\u043D\u0430|wall_window=\u0421\u0442\u0435\u043D\u0430 \u0441 \u043E\u043A\u043D\u043E\u043C|wall_band=\u041B\u0435\u043D\u0442\u043E\u0447\u043D\u043E\u0435 \u043E\u043A\u043D\u043E|wall_door=\u041F\u0440\u043E\u0451\u043C|wall_wide=\u0428\u0438\u0440\u043E\u043A\u0438\u0439 \u043F\u0440\u043E\u0451\u043C|wall_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430|wall_fins=\u0420\u0435\u0435\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430|pillar=\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u043A\u043E\u043B\u043E\u043D\u043D\u0430|column=\u041A\u0440\u0443\u0433\u043B\u0430\u044F \u043A\u043E\u043B\u043E\u043D\u043D\u0430|beam=\u0421\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0431\u0430\u043B\u043A\u0430|floor4=\u041F\u043E\u043B 4 \u043C|floor8=\u041F\u043E\u043B 8 \u043C|floor2=\u041F\u043E\u043B 2 \u043C|floor_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u044B\u0439 \u043F\u043E\u043B|floor_light=\u0421\u0432\u0435\u0442\u044F\u0449\u0438\u0439\u0441\u044F \u043F\u043E\u043B|floor_corner=\u0421\u043A\u0440\u0443\u0433\u043B\u0451\u043D\u043D\u044B\u0439 \u0443\u0433\u043E\u043B|platform=\u041F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430|roof_flat=\u041F\u043B\u043E\u0441\u043A\u0430\u044F \u043A\u0440\u044B\u0448\u0430|parapet=\u041F\u0430\u0440\u0430\u043F\u0435\u0442|roof_slope=\u0421\u043A\u0430\u0442\u043D\u0430\u044F \u043A\u0440\u044B\u0448\u0430|roof_end=\u0424\u0440\u043E\u043D\u0442\u043E\u043D|skylight=\u0421\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u043B\u044E\u043A|canopy=\u041D\u0430\u0432\u0435\u0441|stairs=\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430|stairs_open=\u041E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430|ladder=\u041F\u0440\u0438\u0441\u0442\u0430\u0432\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430|rail=\u041F\u0435\u0440\u0438\u043B\u0430|rail_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0438\u043B\u0430|balcony=\u0411\u0430\u043B\u043A\u043E\u043D|door=\u0414\u0432\u0435\u0440\u044C|door_glass=\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0434\u0432\u0435\u0440\u044C|garage=\u0413\u0430\u0440\u0430\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430|gate=\u0420\u0435\u0448\u0451\u0442\u043A\u0430|fade_s=\u0420\u0430\u043C\u043F\u0430 1,5 \u043C|fade_m=\u0420\u0430\u043C\u043F\u0430 2,4 \u043C|fade_l=\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0440\u0430\u043C\u043F\u0430 4 \u043C|fade_corner=\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u0440\u0430\u043C\u043F\u0430|spine=\u0421\u043F\u0430\u0439\u043D|ramp=\u041F\u0440\u044F\u043C\u0430\u044F \u0440\u0430\u043C\u043F\u0430|ramp_level=\u0420\u0430\u043C\u043F\u0430 \u043D\u0430 \u044D\u0442\u0430\u0436|kicker=\u041A\u0438\u043A\u0435\u0440|bank=\u0411\u044D\u043D\u043A|container=\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440|crate=\u042F\u0449\u0438\u043A|barrier=\u0414\u043E\u0440\u043E\u0436\u043D\u044B\u0439 \u0431\u0430\u0440\u044C\u0435\u0440|cover_low=\u041D\u0438\u0437\u043A\u043E\u0435 \u0443\u043A\u0440\u044B\u0442\u0438\u0435|cover_tall=\u0412\u044B\u0441\u043E\u043A\u043E\u0435 \u0443\u043A\u0440\u044B\u0442\u0438\u0435|barrel=\u0411\u043E\u0447\u043A\u0430|tires=\u0421\u0442\u043E\u043F\u043A\u0430 \u0448\u0438\u043D|sandbags=\u041C\u0435\u0448\u043A\u0438 \u0441 \u043F\u0435\u0441\u043A\u043E\u043C|road=\u0414\u043E\u0440\u043E\u0433\u0430 8 \u043C|road_plain=\u0410\u0441\u0444\u0430\u043B\u044C\u0442 8 \u043C|crosswalk=\u041F\u0435\u0440\u0435\u0445\u043E\u0434|parking=\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430|sidewalk=\u0422\u0440\u043E\u0442\u0443\u0430\u0440 4 \u043C|grass=\u0422\u0440\u0430\u0432\u0430 8 \u043C|lamp=\u0424\u043E\u043D\u0430\u0440\u044C|fence=\u0421\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u0437\u0430\u0431\u043E\u0440|bollard=\u0421\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u0441\u0442\u043E\u043B\u0431\u0438\u043A|bench=\u0421\u043A\u0430\u043C\u0435\u0439\u043A\u0430|planter=\u041A\u043B\u0443\u043C\u0431\u0430|tree=\u0414\u0435\u0440\u0435\u0432\u043E|table=\u0421\u0442\u043E\u043B|chair=\u0421\u0442\u0443\u043B|sofa=\u0414\u0438\u0432\u0430\u043D|screen=\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D|sign=\u041F\u0443\u0441\u0442\u0430\u044F \u0432\u044B\u0432\u0435\u0441\u043A\u0430|ac=\u041A\u043E\u043D\u0434\u0438\u0446\u0438\u043E\u043D\u0435\u0440|dumpster=\u041C\u0443\u0441\u043E\u0440\u043D\u044B\u0439 \u0431\u0430\u043A|pc=\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0441\u0442\u043E\u043B|strip=\u0421\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u043B\u0435\u043D\u0442\u0430|ceiling=\u041F\u043E\u0442\u043E\u043B\u043E\u0447\u043D\u044B\u0439 \u0441\u0432\u0435\u0442|ring=\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u043E\u0439 \u0441\u0432\u0435\u0442|spot=\u041F\u0440\u043E\u0436\u0435\u043A\u0442\u043E\u0440|neon=\u041D\u0435\u043E\u043D\u043E\u0432\u0430\u044F \u0442\u0440\u0443\u0431\u043A\u0430",ar:"wall4=\u062C\u062F\u0627\u0631 4 \u0645|wall2=\u062C\u062F\u0627\u0631 2 \u0645|wall1=\u062C\u062F\u0627\u0631 1 \u0645|wall_low=\u062C\u062F\u0627\u0631 \u0645\u0646\u062E\u0641\u0636|wall_window=\u062C\u062F\u0627\u0631 \u0628\u0646\u0627\u0641\u0630\u0629|wall_band=\u0646\u0627\u0641\u0630\u0629 \u0634\u0631\u064A\u0637\u064A\u0629|wall_door=\u0641\u062A\u062D\u0629 \u0628\u0627\u0628|wall_wide=\u0641\u062A\u062D\u0629 \u0648\u0627\u0633\u0639\u0629|wall_glass=\u062C\u062F\u0627\u0631 \u0632\u062C\u0627\u062C\u064A|wall_fins=\u062C\u062F\u0627\u0631 \u0634\u0631\u0627\u0626\u062D|pillar=\u0639\u0645\u0648\u062F \u0632\u0627\u0648\u064A\u0629|column=\u0639\u0645\u0648\u062F \u062F\u0627\u0626\u0631\u064A|beam=\u0639\u0627\u0631\u0636\u0629 \u0641\u0648\u0644\u0627\u0630|floor4=\u0623\u0631\u0636\u064A\u0629 4 \u0645|floor8=\u0623\u0631\u0636\u064A\u0629 8 \u0645|floor2=\u0623\u0631\u0636\u064A\u0629 2 \u0645|floor_glass=\u0623\u0631\u0636\u064A\u0629 \u0632\u062C\u0627\u062C\u064A\u0629|floor_light=\u0623\u0631\u0636\u064A\u0629 \u0645\u0636\u064A\u0626\u0629|floor_corner=\u0632\u0627\u0648\u064A\u0629 \u0645\u0633\u062A\u062F\u064A\u0631\u0629|platform=\u0645\u0646\u0635\u0629|roof_flat=\u0633\u0642\u0641 \u0645\u0633\u062A\u0648\u064D|parapet=\u062D\u0627\u062C\u0632 \u0633\u0637\u062D|roof_slope=\u0633\u0642\u0641 \u0645\u0627\u0626\u0644|roof_end=\u0645\u062B\u0644\u062B \u0633\u0642\u0641|skylight=\u0645\u0646\u0648\u0631|canopy=\u0645\u0638\u0644\u0629|stairs=\u0633\u0644\u0627\u0644\u0645|stairs_open=\u0633\u0644\u0627\u0644\u0645 \u0645\u0639\u0644\u0642\u0629|ladder=\u0633\u0644\u0645|rail=\u062F\u0631\u0627\u0628\u0632\u064A\u0646|rail_glass=\u062F\u0631\u0627\u0628\u0632\u064A\u0646 \u0632\u062C\u0627\u062C\u064A|balcony=\u0634\u0631\u0641\u0629|door=\u0628\u0627\u0628|door_glass=\u0628\u0627\u0628 \u0632\u062C\u0627\u062C\u064A|garage=\u0628\u0627\u0628 \u0643\u0631\u0627\u062C|gate=\u0628\u0648\u0627\u0628\u0629 \u0642\u0636\u0628\u0627\u0646|fade_s=\u0645\u0646\u062D\u062F\u0631 1.5 \u0645|fade_m=\u0645\u0646\u062D\u062F\u0631 2.4 \u0645|fade_l=\u0645\u0646\u062D\u062F\u0631 \u0639\u0631\u064A\u0636 4 \u0645|fade_corner=\u0645\u0646\u062D\u062F\u0631 \u0632\u0627\u0648\u064A\u0629|spine=\u0633\u0628\u0627\u064A\u0646|ramp=\u0645\u0646\u062D\u062F\u0631 \u0645\u0633\u062A\u0642\u064A\u0645|ramp_level=\u0645\u0646\u062D\u062F\u0631 \u0644\u0637\u0627\u0628\u0642|kicker=\u0643\u064A\u0643\u0631|bank=\u0628\u0627\u0646\u0643|container=\u062D\u0627\u0648\u064A\u0629|crate=\u0635\u0646\u062F\u0648\u0642|barrier=\u062D\u0627\u062C\u0632 \u0637\u0631\u064A\u0642|cover_low=\u0633\u0627\u062A\u0631 \u0645\u0646\u062E\u0641\u0636|cover_tall=\u0633\u0627\u062A\u0631 \u0639\u0627\u0644\u064D|barrel=\u0628\u0631\u0645\u064A\u0644|tires=\u0643\u0648\u0645\u0629 \u0625\u0637\u0627\u0631\u0627\u062A|sandbags=\u0623\u0643\u064A\u0627\u0633 \u0631\u0645\u0644|road=\u0637\u0631\u064A\u0642 8 \u0645|road_plain=\u0623\u0633\u0641\u0644\u062A 8 \u0645|crosswalk=\u0645\u0645\u0631 \u0645\u0634\u0627\u0629|parking=\u0645\u0648\u0642\u0641 \u0633\u064A\u0627\u0631\u0627\u062A|sidewalk=\u0631\u0635\u064A\u0641 4 \u0645|grass=\u0639\u0634\u0628 8 \u0645|lamp=\u0639\u0645\u0648\u062F \u0625\u0646\u0627\u0631\u0629|fence=\u0633\u064A\u0627\u062C \u0634\u0628\u0643\u064A|bollard=\u0639\u0645\u0648\u062F \u0645\u0636\u064A\u0621|bench=\u0645\u0642\u0639\u062F|planter=\u062D\u0648\u0636 \u0646\u0628\u0627\u062A|tree=\u0634\u062C\u0631\u0629|table=\u0637\u0627\u0648\u0644\u0629|chair=\u0643\u0631\u0633\u064A|sofa=\u0623\u0631\u064A\u0643\u0629|screen=\u0634\u0627\u0634\u0629 \u0643\u0628\u064A\u0631\u0629|sign=\u0644\u0627\u0641\u062A\u0629 \u0641\u0627\u0631\u063A\u0629|ac=\u0645\u0643\u064A\u0641|dumpster=\u062D\u0627\u0648\u064A\u0629 \u0642\u0645\u0627\u0645\u0629|pc=\u0645\u0643\u062A\u0628 \u0623\u0644\u0639\u0627\u0628|strip=\u0634\u0631\u064A\u0637 \u0625\u0636\u0627\u0621\u0629|ceiling=\u0625\u0636\u0627\u0621\u0629 \u0633\u0642\u0641|ring=\u0625\u0636\u0627\u0621\u0629 \u062D\u0644\u0642\u064A\u0629|spot=\u0643\u0634\u0627\u0641|neon=\u0623\u0646\u0628\u0648\u0628 \u0646\u064A\u0648\u0646"};for(let i in Zr)Zr[i]=Object.fromEntries(Zr[i].split("|").map(e=>e.split("=")));var Wt={now:"en",get rtl(){return this.now==="he"||this.now==="ar"}},N=(i,e={})=>dM[i][uM.indexOf(Wt.now)].replace(/\{(\w)\}/g,(t,n)=>e[n]);var Xi=i=>i.id[0]==="@"?i.id.slice(1):Wt.now==="he"?i.he:Zr[Wt.now]?.[i.id]||i.en,nm=i=>[i.id,i.en,i.he,Zr.ru[i.id],Zr.ar[i.id]].join(" ").toLowerCase(),Ri=i=>i.toLocaleString("en-US");var bc=new Map,on={get(i,e=null){try{let t=localStorage.getItem("sd:"+i);return t===null?e:JSON.parse(t)}catch{return bc.has(i)?bc.get(i):e}},set(i,e){bc.set(i,e);try{localStorage.setItem("sd:"+i,JSON.stringify(e))}catch{}},del(i){bc.delete(i);try{localStorage.removeItem("sd:"+i)}catch{}}},fM,pM=()=>fM??=new Promise((i,e)=>{let t=indexedDB.open("syncdeck",1);t.onupgradeneeded=()=>t.result.createObjectStore("builds",{keyPath:"id"}),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)}),Bu=async(i,e)=>{let t=(await pM()).transaction("builds",i).objectStore("builds");return new Promise((n,s)=>{let r=e(t);r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)})},zu=new Map,qi={async all(){let i;try{i=await Bu("readonly",e=>e.getAll())}catch{i=[...zu.values()]}return i.sort((e,t)=>t.at-e.at)},async put(i){zu.set(i.id,i);try{await Bu("readwrite",e=>e.put(i))}catch{}},async del(i){zu.delete(i);try{await Bu("readwrite",e=>e.delete(i))}catch{}}},ku={lang:null,quality:"auto",fov:48,fps:!1,around:!0,cars:!0,cap:"30",third:!0,calm:!1,accent:"#ffffff",ui:1,sens:1,invert:!1,speed:1,radius:26,keys:{turn:"KeyR",door:"KeyE",walk:"KeyG",focus:"KeyF",top:"KeyT",measure:"KeyM",up:"PageUp",down:"PageDown"}},im=on.get("settings",{})||{},Le={...ku,...im,keys:{...ku.keys,...im.keys}},Jr=()=>on.set("settings",Le),sm=()=>{let i=Le.lang;Object.assign(Le,structuredClone(ku),{lang:i}),Jr()};var Ys=["building","repeat","mirror","scatter","letters","swap"];function Ec(i){let e={};for(let t of i.slice(0,4e3).split(`
`)){let n=t.match(/^\/\/\s*@([a-z]+)(?::([a-z]{2}))?\s+(.{1,200}?)\s*$/);if(n)(e[n[1]]??={})[n[2]||"en"]=n[3];else if(t.trim()&&!t.trim().startsWith("//"))break}return e.name?.en?{name:e.name,about:e.about||{},author:e.author?.en||"",network:e.network?.en==="true",code:i}:null}var rm=i=>{let e=new URL(i),t=e.hostname==="github.com"&&e.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);if(e.protocol!=="https:")throw 0;return t?`https://raw.githubusercontent.com/${t[1]}/${t[2]}/${t[3]}`:e.hostname==="gist.github.com"?`https://gist.githubusercontent.com${e.pathname.replace(/\/$/,"")}/raw`:e.href},wc=class{constructor(e,t){this.base=e,this.api=t,this.frame=null,addEventListener("message",async n=>{if(!this.frame||n.source!==this.frame.contentWindow)return;let s=n.data,r=a=>this.frame?.contentWindow?.postMessage(a,"*");if(s?.ready)return r({boot:{code:this.plugin.code,info:this.info,accent:this.accent}});if(!(typeof s?.name!="string"||!Object.hasOwn(this.api,s.name)||!Array.isArray(s.args)))try{r({id:s.id,value:await this.api[s.name](...s.args)})}catch(a){r({id:s.id,error:String(a?.message||a)})}})}open(e,t,n,s){this.close(),this.plugin=e,this.info=n,this.accent=s;let r=this.frame=document.createElement("iframe");r.setAttribute("sandbox","allow-scripts allow-forms"),r.title=e.name[n.lang]||e.name.en,r.src=this.base+(e.network?"sandbox-net.html":"sandbox.html"),t.replaceChildren(r)}tell(e,t){this.frame?.contentWindow?.postMessage({event:e,data:t},"*")}close(){this.frame?.remove(),this.frame=null}};var Tc=(i,e,t=0)=>{let n=new Ia(i,e,5,12);return n.rotateX(Math.PI/2),n.translate(0,0,t),n},Ac=class{constructor(e){let t=(p,g=.75,_=0)=>new $t({color:p,roughness:g,metalness:_}),n=t(2303530),s=t(14277855,.6),r=t(12159592),a=t(987153),o=t(16251129,.28),l=this.band=t(e,.4),c=this.root=new Ot,h=(p,g,_,T=0,M=0,E=0)=>{let S=new vt(g,_);return S.position.set(T,M,E),S.castShadow=!0,p.add(S),S},u=(p,g,_,T)=>{let M=new Ot;return M.position.set(g,_,T),p.add(M),M};this.body=u(c,0,0,.95);let d=Tc(.17,.3,.33);d.scale(.82,1.18,1),h(this.body,d,s),h(this.body,new zt(.3,.39,.07),n,0,0,.06),h(this.body,new zt(.31,.45,.045),l,0,0,.33),h(this.body,new zt(.12,.3,.34),n,-.19,0,.38),this.head=u(this.body,0,0,.68),h(this.head,Tc(.05,.06),r,0,0,-.02),h(this.head,new ks(.115,18,14),r,.01,0,.13).scale.set(1,.88,1.12);let f=new ks(.142,20,10,0,6.2832,0,1.5708);f.rotateX(Math.PI/2),h(this.head,f,o,0,0,.165);let m=new Gi(.165,.17,.016,22);m.rotateX(Math.PI/2),h(this.head,m,o,.03,0,.168),h(this.head,new zt(.24,.03,.02),l,0,0,.3);let y=(p,g,_,T,M,E,S,x,v)=>{let C=u(p,g,_,T);h(C,Tc(S,M-S,-M/2),x);let A=u(C,0,0,-M);return h(A,Tc(S*.86,E-S,-E/2),x),v(A,E),[C,A]};this.legs=[-1,1].map(p=>y(this.body,0,p*.1,.02,.44,.44,.082,n,(g,_)=>h(g,new zt(.27,.11,.1),a,.045,0,-_+0))),this.arms=[-1,1].map(p=>y(this.body,0,p*.25,.52,.29,.27,.056,s,(g,_)=>h(g,new ks(.062,10,8),a,0,0,-_))),this.t=0,this.pace=0}move(e,t,n,s,r,a){this.pace+=(Math.min(t/4.4,1.7)-this.pace)*Math.min(1,e*10),this.t+=e*(3.2+t*1.55);let o=Math.min(1,this.pace),l=Math.max(0,this.pace-1),c=Math.sin(this.t)*(.62+l*.5)*o,h=Math.abs(Math.cos(this.t))*.045*o;this.body.position.z=.95-h+Math.sin(this.t*.4)*.004,this.body.rotation.y=s?.5*o:.05*o+l*.25,[1,-1].forEach((u,d)=>{let[f,m]=this.legs[d],[y,p]=this.arms[d],g=c*u;f.rotation.y=n&&!s?-.5*u-.3:s?.15*u:-g,m.rotation.y=n&&!s?.9:s?.3:Math.max(0,Math.sin(this.t+(u>0?1.9:5.04)))*(.95+l)*o;let _=a&&d===1;y.rotation.y=_?-1.15+r*-.7:n?-.6:g*.8,y.rotation.x=_?0:(n?.5:.1)*u*-1,p.rotation.y=_?-.35:-.25-l*.9}),this.head.rotation.y=-r*.6}};var am=i=>{let e=0;for(let t of new TextEncoder().encode(i.toLowerCase()))e=e+t>>>0,e=e+(e<<10)>>>0,e^=e>>>6,e>>>=0;return e=e+(e<<3)>>>0,e^=e>>>11,e>>>=0,e+(e<<15)>>>0},om=i=>"0x"+i.toString(16).toUpperCase().padStart(8,"0"),lm,Cc=i=>lm??=fetch(i+"names.json.gz?v=3").then(async e=>{if(!e.ok)throw 0;let t=await e.arrayBuffer();return JSON.parse(new Uint8Array(t)[0]===31?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).text():new TextDecoder().decode(t))}).catch(e=>{throw lm=null,e});function Hu(i,e,t){let n=e.toLowerCase().split(/[\s_]+/).filter(Boolean),s=[];for(let r of i){let a=r.toLowerCase();n.every(o=>a.includes(o))&&s.push(r)}return[s.sort((r,a)=>a.toLowerCase().startsWith("prop_")-r.toLowerCase().startsWith("prop_")||r.length-a.length).slice(0,t),s.length]}var Rc={r:"#e03232",b:"#5db6e5",g:"#72cc72",y:"#f0c850",p:"#8466e2",o:"#ff8555",c:"#8c8c8c",m:"#636363",u:"#000",s:"#fafafa",w:"#fafafa"},Gu=["tNames","tHash","tCoords","tText","tManifest"];function cm(i,e,{base:t,copy:n,goto:s}){let r=(l,c)=>{let h=document.createElement("button");return h.className="copyline",h.append(Object.assign(document.createElement("span"),{textContent:l}),Object.assign(document.createElement("code"),{textContent:c})),h.onclick=()=>n(c),h},a=(l,c="input")=>{let h=document.createElement(c);return h.placeholder=l,h.setAttribute("aria-label",l),h.spellcheck=!1,h.dir="auto",h},o=document.createElement("div");if(o.className="results",i==="tNames"){let l=a(N("namesHint")),c=async()=>{let h=l.value.trim();if(h.length<2)return o.replaceChildren();let u=await Cc(t).catch(()=>null);if(!u)return o.textContent=N("failed");let d=[...u.vehicles,...u.weapons,...u.peds,...u.props],[f,m]=Hu(d,h,60);o.replaceChildren(...m?f.map(y=>r(y,om(am(y)))):[Object.assign(document.createElement("p"),{textContent:N("none")})]),o.querySelectorAll(".copyline").forEach((y,p)=>y.onclick=()=>n(f[p])),m>60&&o.append(Object.assign(document.createElement("p"),{textContent:`60 / ${Ri(m)}`}))};l.oninput=c,e.replaceChildren(l,o)}if(i==="tHash"){let l=a(N("hashHint"));l.oninput=()=>{let c=l.value.trim();if(!c)return o.replaceChildren();let h=am(c);o.replaceChildren(r("Hex",om(h)),r("Unsigned",String(h)),r("Signed",String(h|0)),r("Lua","`"+c+"`"),r("JavaScript",`GetHashKey('${c.replace(/['\\]/g,"\\$&")}')`))},e.replaceChildren(l,o)}if(i==="tCoords"){let l=a(N("coordsHint"),"textarea");l.oninput=()=>{let c=(l.value.replace(/vector[234]|vec[234]/gi," ").match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);if(!l.value.trim())return o.replaceChildren();if(c.length<3)return o.textContent=N("coordsBad");let[h,u,d,f=0]=c,m=p=>Number.isInteger(p)?p+".0":String(+p.toFixed(3)),y=document.createElement("button");y.textContent=N("show"),y.onclick=()=>s(h,u),o.replaceChildren(r("vector3",`vector3(${m(h)}, ${m(u)}, ${m(d)})`),r("vector4",`vector4(${m(h)}, ${m(u)}, ${m(d)}, ${m(f)})`),r("Lua table",`{ x = ${m(h)}, y = ${m(u)}, z = ${m(d)}, h = ${m(f)} }`),r("JSON",JSON.stringify({x:h,y:u,z:d,h:f})),r("JavaScript",`[${h}, ${u}, ${d}]`),y)},e.replaceChildren(l,o)}if(i==="tText"){let l=a(N("textHint"));l.value="~g~SyncDeck~s~ ~b~~h~online~h~~n~~y~128~s~ players",o.className="gametext",o.dir="auto",l.oninput=()=>{let h="s",u=!1;o.replaceChildren();for(let d of l.value.split(/(~[a-z]~)/i)){let f=d.match(/^~([a-z])~$/i);if(f){let m=f[1].toLowerCase();m==="n"?o.append(document.createElement("br")):m==="h"?u=!u:Rc[m]&&(h=m,m==="s"&&(u=!1))}else if(d){let m=document.createElement("span");m.textContent=d,m.style.color=Rc[h],m.style.fontWeight=u?800:500,o.append(m)}}};let c=document.createElement("div");c.className="chips";for(let h of"rgbypocmushn"){let u=document.createElement("button");u.textContent=`~${h}~`,Rc[h]&&h!=="u"&&(u.style.color=Rc[h]),u.onclick=()=>{l.setRangeText(u.textContent,l.selectionStart,l.selectionEnd,"end"),l.focus(),l.oninput()},c.append(u)}l.oninput(),e.replaceChildren(l,c,o)}if(i==="tManifest"){let l=a(N("manifestHint"));l.value="my_resource";let c=document.createElement("div");c.className="chips";let h={client:1,server:1,shared:1,ui:0,ox_lib:0,oxmysql:0,map:0},u=document.createElement("pre"),d=document.createElement("button");d.textContent=N("copyText");let f=()=>{let m=l.value.trim().replace(/[^\w-]/g,"_")||"my_resource",y=["fx_version 'cerulean'","game 'gta5'","lua54 'yes'","",`name '${m}'`,"version '1.0.0'"],p=[...h.ox_lib?["@ox_lib/init.lua"]:[],...h.shared?["config.lua"]:[]],g=[...h.oxmysql?["@oxmysql/lib/MySQL.lua"]:[],...h.server?["server.lua"]:[]],_=(M,E)=>E.length&&y.push("",E.length===1?`${M} '${E[0]}'`:`${M}s {
${E.map(S=>`  '${S}'`).join(`,
`)}
}`);_("shared_script",p),_("client_script",h.client?["client.lua"]:[]),_("server_script",g),h.ui&&y.push("","ui_page 'html/index.html'","",`files {
  'html/**/*'
}`),h.map&&y.push("","this_is_a_map 'yes'");let T=[...h.ox_lib?["ox_lib"]:[],...h.oxmysql?["oxmysql"]:[]];T.length&&y.push("",`dependencies {
${T.map(M=>`  '${M}'`).join(`,
`)}
}`),u.textContent=y.join(`
`)+`
`};for(let m in h){let y=document.createElement("button");y.textContent=m,y.setAttribute("aria-pressed",!!h[m]),y.onclick=()=>{h[m]=!h[m],y.setAttribute("aria-pressed",h[m]),f()},c.append(y)}d.onclick=()=>n(u.textContent),l.oninput=f,f(),e.replaceChildren(l,c,u,d)}}var ci="/kit/",pi=3.4,W=i=>document.querySelector(i),er=i=>document.querySelectorAll(i),rr=matchMedia("(pointer:coarse)").matches,As=Math.PI/180,Jn=i=>String(i).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),mM={select:"M5 3l14 8-6 2-2 6z",paint:"M4 4h13v5H4zM17 6h3v5h-9v3M9.500 14h3v7h-3z",erase:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",measure:"M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2",turn:"M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5",snap:"M4 4h16v16H4zM4 12h16M12 4v16",cut:"M4 20h16M4 15h16M7 10l5-6 5 6z",top:"M4 9l8-5 8 5-8 5zM4 14l8 5 8-5",focus:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",undo:"M9 6L4 11l5 5M4 11h10a6 6 0 0 1 0 9h-2",redo:"M15 6l5 5-5 5M20 11H10a6 6 0 0 0 0 9h2",time:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19",walk:"M13 5.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM12 8l-3 4 3 3-1 6M12 8l3 3h3M12 15l3 2 1 4M9 12l-3 1",menu:"M5 7h14M5 12h14M5 17h14",check:"M5 13l4.500 4.500L19 7",pieces:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",fly:"M3 13l18-9-7 17-3-7z",person:"M12 4a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM5 20c0-4 3-6 7-6s7 2 7 6",play:"M7 4l13 8-13 8z",up:"M6 15l6-6 6 6",down:"M6 9l6 6 6-6",copy:"M9 9h11v11H9zM5 15H4V4h11v1",close:"M6 6l12 12M18 6L6 18",undock:"M6 6l12 12M18 6L6 18",palette:"M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500L21 21",settings:"M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM9 14.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z",plugins:"M9 4a2 2 0 0 1 4 0v2h4a1 1 0 0 1 1 1v4h1a2 2 0 0 1 0 4h-1v4a1 1 0 0 1-1 1h-4v-1a2 2 0 0 0-4 0v1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3z"},Js=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${mM[i]}"/></svg>`,wm=["walls","floors","roofs","stairs","doors","fades","cover","street","props","lights","gta"],td=i=>N(i==="street"?"streetCat":i==="gta"?"gtaProps":i),Ki=["concrete","plaster","brick","wood","panel","black","marble","tile","corrugated","steel"],gM={tower:20.4,arena:21,garage:18.4,house:17.2},$u=[["Los Santos International Airport",-1336,-3044],["Sandy Shores Airfield",1720,3270],["Vespucci Beach",-1500,-1180],["Legion Square",195,-935],["Mirror Park",1080,-690],["Grapeseed",2090,4790],["Fort Zancudo",-2300,3130],["Paleto Bay",110,6600],["Davis Quartz",2950,2790],["Mount Chiliad",501,5604]],Zi=[{at:[-60,-760,60],yaw:-2.15,pitch:.3,dist:1250},{at:[2500,900,0],yaw:-1.62,pitch:1.02,dist:11500},{at:[-1600,-1e3,0],yaw:-2.7,pitch:.24,dist:1300},{at:[250,-100,60],yaw:-1.2,pitch:.2,dist:900},{at:[500,5300,380],yaw:-1.35,pitch:.22,dist:2600}],Mn,le,_e=null,st,Ce=[],hi=[],ji=[],ht=new Set,xM=1,Sn="select",it=null,ui="concrete",Pi=0,Zn=0,di=2,Ii=!1,ao="walls",Kt=null,Fn=null,Re=null,Fe="",De=null,Yn=null,na=!1,Ci=null,Xe={at:new L,yaw:-.75,pitch:.5,dist:34},Ae={at:new L,yaw:-.75,pitch:.5,dist:34},At=new Set,kt=new Ha,Yu=new ke,Mt=new L,Lc=()=>Le.calm||matchMedia("(prefers-reduced-motion:reduce)").matches,Ks=()=>Le.quality==="auto"?rr||innerWidth<760?0:2:+Le.quality;var yM=/^@[a-z0-9_]{1,60}$/;function ho(i){if(Object.hasOwn(st,i))return!0;if(typeof i!="string"||!yM.test(i))return!1;let e=new zt(.9,.9,.9);return e.translate(0,0,.45),e.setAttribute("color",new Ke(new Float32Array(e.attributes.position.count*3).fill(1),3)),st[i]={id:i,cat:"gta",en:i.slice(1),he:i.slice(1),min:[-.45,-.45,0],max:[.45,.45,.9],geo:[["Q",e]]},!0}var la=i=>({i:xM++,p:i.p,f:st[i.p].a?Ki.includes(i.f)?i.f:st[i.p].finish:"",x:+i.x,y:+i.y,z:+i.z,r:(+i.r%360+360)%360}),Em=()=>Ii?Ce.filter(i=>i.z<(Zn+1)*pi-.3):Ce,Hc=()=>({app:"syncdeck",v:2,name:De.name,hour:le.hour,site:De.site,objects:Ce.map(({p:i,f:e,x:t,y:n,z:s,r})=>[i,e,+t.toFixed(3),+n.toFixed(3),+s.toFixed(3),+r.toFixed(2)])}),Nc,nd=0;function _M(){let i=document.createElement("canvas"),e=W("#view");i.width=320,i.height=200;let t=Math.max(320/e.width,200/e.height);Sd(),i.getContext("2d").drawImage(e,(320-e.width*t)/2,(200-e.height*t)/2,e.width*t,e.height*t),De.thumb=i.toDataURL("image/jpeg",.75),nd=Date.now()}async function Qi(i){clearTimeout(Nc),!(!De||!Ce.length&&!De.kept)&&(Fe==="studio"&&(i||Date.now()-nd>15e3)&&_M(),De.kept=!0,await qi.put({id:De.id,name:De.name,at:Date.now(),count:Ce.length,thumb:De.thumb,data:Hc()}))}function mi(i=!0){le.sync(Em()),es(),Rs(),W("[data-act=undo]").disabled=!hi.length,W("[data-act=redo]").disabled=!ji.length,i&&Fe==="studio"&&(clearTimeout(Nc),Nc=setTimeout(Qi,600),RM(),nr.tell("change"))}function Kn(i){return i.length>3e3?(ct(N("full")),!1):(hi.push(Ce),hi.length>200&&hi.shift(),ji=[],Ce=i,mi(),!0)}function Qr(i,e){if(!i.length)return;e.push(Ce),Ce=i.pop();let t=new Set(Ce.map(n=>n.i));ht=new Set([...ht].filter(n=>t.has(n))),mi()}function es(){Fn&&(le.scene.remove(Fn),Fn.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),Fn=new Ot;let i=Ce.filter(e=>ht.has(e.i));if(i.length>60){let e=new Rn;for(let t of i){let n=Math.hypot(...st[t.p].max.slice(0,2))*.72;e.expandByPoint(Mt.set(t.x-n,t.y-n,t.z)),e.expandByPoint(Mt.set(t.x+n,t.y+n,t.z+st[t.p].max[2]))}Fn.add(new Ga(e,Le.accent))}else for(let e of i){let t=le.frame(e.p,!0);t.traverse(n=>n.material?.color.set(Le.accent)),t.position.set(e.x,e.y,e.z),t.rotation.z=e.r*As,Fn.add(t)}le.scene.add(Fn),le.dirty=!0}var Dc=i=>Kn(Ce.map(e=>ht.has(e.i)?i(e):e)),Zu=()=>{if(!ht.size)return;let i=ht;ht=new Set,Kn(Ce.filter(e=>!i.has(e.i)))};function Tm(i){let e=i.map(la);return Ce.length+e.length>3e3?(ct(N("full")),[]):(ht=new Set(e.map(t=>t.i)),Kn([...Ce,...e]),e.map(t=>t.i))}function Am(){let i=Ce.filter(r=>ht.has(r.i));if(!i.length)return;let[e]=i,t=st[e.p],n=i.length>1?4:Math.max(1,Math.round(t.max[0]-t.min[0])),s=e.r*As;Tm(i.map(r=>({...r,x:r.x+Math.cos(s)*n,y:r.y+Math.sin(s)*n})))}function id(i){if(Sn==="place"){Pi=(Pi+i+360)%360,uo();return}let e=Ce.filter(a=>ht.has(a.i));if(!e.length)return;let t=a=>e.length===1?e[0][a]:Math.round(e.reduce((o,l)=>o+l[a],0)/e.length),n=t("x"),s=t("y"),r=i*As;Dc(a=>({...a,x:n+(a.x-n)*Math.cos(r)-(a.y-s)*Math.sin(r),y:s+(a.x-n)*Math.sin(r)+(a.y-s)*Math.cos(r),r:(a.r+i+360)%360}))}var hm;function ct(i){let e=W("#toast");e.textContent=i,(document.querySelector("dialog[open]")||document.body).append(e),e.classList.add("on"),clearTimeout(hm),hm=setTimeout(()=>e.classList.remove("on"),2800)}var bs=async i=>{try{await navigator.clipboard.writeText(i),ct(N("copied"))}catch{let e=document.createElement("textarea");e.value=i,(document.querySelector("dialog[open]")||document.body).append(e),e.select(),document.execCommand("copy"),e.remove(),ct(N("copied"))}},Uc=i=>i.replace(/^(Key|Digit)/,"").replace("PageUp","PgUp").replace("PageDown","PgDn");function wt(i,e){if(Sn=i,it=i==="place"?e:null,Kt&&(le.scene.remove(Kt),Kt=null),i!=="measure"&&(Ci=null,W("#ruler").hidden=!0),it){let t=st[it];t.a&&!wt.kept&&(ui=t.finish),Kt=le.ghost(it,t.a?ui:""),Kt.visible=!1,le.scene.add(Kt),ht.clear(),!wt.told&&!Re&&(wt.told=1,ct(N(rr?"hintTap":"hintClick",{r:Uc(Le.keys.turn)})))}i==="erase"&&ht.clear(),i==="measure"&&(ht.clear(),ct(N("hintMeasure"))),er("#tools [data-tool]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.tool===Sn)),er("#cards [data-id]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.id===it)),es(),Rs(),uo()}var Ju=new Set(["walls","floors","roofs","stairs","fades","street"]),ia=(i,e)=>e?Math.round(i/e)*e:i,ca=i=>{Yu.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),kt.setFromCamera(Yu,le.camera)};function Rm(i,e,t){ca(i);let n=st[e],s=Zn*pi,r=Ju.has(n.cat)&&!["lamp","bollard","fence"].includes(e),a=r?null:le.hit(kt),o=new L,l=s;if(a&&a.normal.z>.7&&a.point.z>s-.3)o.copy(a.point),l=Math.round(a.point.z*200)/200;else if(!kt.ray.intersectPlane(new gn(new L(0,0,1),-s),o)||o.distanceTo(le.camera.position)>320)return null;let c=di===2?r?n.max[0]-n.min[0]<3&&n.cat==="walls"?1:2:.5:di===1?.5:0,h=ia(o.x,c),u=ia(o.y,c);if((e==="ceiling"||e==="ring"||e==="beam")&&(l=s+3.2),di&&vs[e]){let d=e==="garage"||e==="gate"?"wall_wide":"wall_door",f=null,m=2.4;for(let y of Ce)if(y.p===d&&Math.abs(y.z-s)<.1){let p=Math.hypot(y.x-o.x,y.y-o.y);p<m&&(m=p,f=y)}if(f)return{x:f.x,y:f.y,z:f.z,r:f.r}}return{x:h,y:u,z:l,r:t}}var Fc=null;function uo(){if(!Kt)return;let i=Fc&&Rm(Fc,it,Pi);Kt.visible=!!i,i&&(Kt.position.set(i.x,i.y,i.z),Kt.rotation.z=i.r*As),le.dirty=!0}function vM(i){ca(i);let e=le.hit(kt);if(e)return e.point.clone();let t=new L;return kt.ray.intersectPlane(new gn(new L(0,0,1),-Zn*pi),t)&&t.length()<500?t:null}function MM(i){if(Sn==="place"){let t=Rm(i,it,Pi);return!t||Ce.some(n=>n.p===it&&Math.abs(n.x-t.x)+Math.abs(n.y-t.y)+Math.abs(n.z-t.z)<.02&&n.r===t.r)?void 0:Kn([...Ce,la({p:it,f:ui,...t})])}if(Sn==="measure"){let t=vM(i);if(!t)return;if(!Ci||Ci.b)Ci={a:t};else{Ci.b=t,ht.clear(),es();let n=new yt().setFromPoints([Ci.a,t]);Fn.add(new Dr(n,new ri({color:Le.accent,depthTest:!1}))),W("#ruler").hidden=!1,W("#ruler").textContent=N("meters",{n:Ci.a.distanceTo(t).toFixed(2)})}le.dirty=!0;return}ca(i);let e=le.hit(kt)?.o;if(Sn==="erase")return e&&Kn(Ce.filter(t=>t.i!==e.i));if(Sn==="paint")return e&&st[e.p].a&&e.f!==ui&&Kn(Ce.map(t=>t.i===e.i?{...t,f:ui}:t));if(i.shiftKey)e&&(ht.has(e.i)?ht.delete(e.i):ht.add(e.i));else{let t=e&&ht.size===1&&ht.has(e.i);ht.clear(),e&&!t&&ht.add(e.i)}es(),Rs(),nr.tell("select")}function Rs(){let i=W("#info"),e=Ce.filter(o=>ht.has(o.i)),t=Sn==="paint"||Sn==="place"&&st[it].a;if(i.hidden=Fe!=="studio"||!e.length&&!t||!W("#dock").hidden,i.hidden)return;let n=e.length===1&&e[0],s=t||e.some(o=>st[o.p].a),r=t?ui:n?n.f:"",a=t?Sn==="paint"?N("paint"):Xi(st[it]):n?Xi(st[n.p]):N("many",{n:e.length});i.innerHTML=`<h2 dir="auto">${Jn(a)}${s&&r?` <small>${N(r)}</small>`:""}</h2>`+(n&&n.p[0]==="@"?`<small>${N("propsNote")}</small>`:"")+(s?`<div class="swatches">${Ki.map(o=>`<button data-fin="${o}" aria-label="${N(o)}" title="${N(o)}" aria-pressed="${o===r}" style="background-image:url(${ci}tex/${o}.jpg?v=2)"></button>`).join("")}</div>`:"")+(e.length?`<div class="row">${["turn","copy","up","erase"].map(o=>`<button data-do="${o}" aria-label="${N(o==="erase"?"del":o)}" title="${N(o==="erase"?"del":o)}">${Js(o)}</button>`).join("")}</div>`:"")+(n?`<div class="nums">${[["x","X"],["y","Y"],["z","Z"],["r","\xB0"]].map(([o,l])=>`<label>${l}<input data-num="${o}" type="number" step="${o==="r"?15:.1}" value="${+n[o].toFixed(2)}"></label>`).join("")}</div>`:"")}W("#info").addEventListener("click",i=>{let e=i.target.closest("[data-fin]")?.dataset.fin,t=i.target.closest("[data-do]")?.dataset.do;e&&(ui=e,Sn==="place"?(wt.kept=1,wt("place",it)):Sn==="paint"?Rs():Dc(n=>st[n.p].a?{...n,f:e}:n)),t==="turn"&&id(90),t==="copy"&&Am(),t==="up"&&Dc(n=>({...n,z:n.z+.2})),t==="erase"&&Zu()});W("#info").addEventListener("change",i=>{let e=i.target.dataset.num,t=+i.target.value;e&&Number.isFinite(t)&&Dc(n=>({...n,[e]:e==="r"?(t%360+360)%360:Math.max(-2e3,Math.min(2e3,t))}))});var Es=[];function sd(){W("#tabs").innerHTML=wm.map(e=>`<button role="tab" data-cat="${e}" aria-selected="${e===ao}">${td(e)}</button>`).join("");let i=W("#cards");if(ao==="gta"){i.innerHTML=`<input class="field seek" dir="auto" autocomplete="off" spellcheck="false" aria-label="${N("propsHint")}" placeholder="${N("propsHint")}"><span class="note">${N("propsNote")}</span>`;let e=i.firstChild;e.oninput=async()=>{let t=e.value.trim();if(i.querySelectorAll(".prop").forEach(r=>r.remove()),i.querySelector(".note").hidden=t.length>1,t.length<2)return;let n=await Cc(ci).catch(()=>null);if(!n)return ct(N("failed"));if(e.value.trim()!==t)return;i.querySelectorAll(".prop").forEach(r=>r.remove());let[s]=Hu(n.props,t,40);for(let r of s){let a=document.createElement("button");a.className="prop",a.dataset.id="@"+r.toLowerCase(),a.textContent=r,a.setAttribute("aria-pressed",a.dataset.id===it),i.append(a)}s.length||(i.querySelector(".note").hidden=!1,i.querySelector(".note").textContent=N("none"))};return}i.innerHTML=Es.filter(e=>st[e].cat===ao).map(e=>{let t=Es.indexOf(e);return`<button data-id="${e}" aria-pressed="${e===it}"><i style="background-position:calc(var(--t)*-${t%10}) calc(var(--t)*-${Math.floor(t/10)})"></i>${Xi(st[e])}</button>`}).join("")}function Cm(i){ao=i,sd(),W("#cards").scrollLeft=0,W(`[data-cat=${ao}]`).scrollIntoView({inline:"center",block:"nearest"})}W("#tabs").addEventListener("click",i=>{let e=i.target.closest("[data-cat]");e&&Cm(e.dataset.cat)});W("#cards").addEventListener("click",i=>{let e=i.target.closest("[data-id]");if(e&&ho(e.dataset.id)){if(wt.kept=0,Re)return Xm(e.dataset.id),wt("place",e.dataset.id),yd();it===e.dataset.id?wt("select"):wt("place",e.dataset.id)}});W("#cards").addEventListener("wheel",i=>{i.deltaX||(W("#cards").scrollLeft+=i.deltaY*(Wt.rtl?-1:1))},{passive:!0});function Oc(i){Zn=Math.max(0,Math.min(40,i)),le.lines.position.z=Zn*pi+.02,Ae.at.z=Zn*pi+1.6,W("#floor").textContent=Zn,Ii&&mi(!1),uo()}function Bc(){document.documentElement.lang=Wt.now,document.documentElement.dir=Wt.rtl?"rtl":"ltr",er("[data-t]").forEach(i=>i.textContent=N(i.dataset.t)),er("[data-act]").forEach(i=>{let e=i.dataset.act==="undock"?"close":i.dataset.act;i.innerHTML=Js(i.dataset.act),i.title=N(e),i.setAttribute("aria-label",i.title)}),W("#sheet-close").innerHTML=Js("close"),W("#sheet-close").setAttribute("aria-label",N("close")),W("#lang").innerHTML=Object.entries($s).map(([i,e])=>`<option value="${i}" ${i===Wt.now?"selected":""}>${e}</option>`).join(""),W("#lang").setAttribute("aria-label",N("language")),W("#to-home").setAttribute("aria-label","SyncDeck, "+N("home")),W("#to-home").title=N("home"),W("#name").setAttribute("aria-label",N("name")),W("#s1t").textContent=N("s1t",{a:Ri(_e?_e.d.nodes.length/3:64270),b:Ri(_e?_e.d.streets.length:225),c:Ri(_e?_e.d.lamps.length/4:5800)}),W("#tools").innerHTML=["select","paint","erase","measure"].map(i=>`<button data-tool="${i}" aria-pressed="${Sn===i}" aria-label="${N(i)}" title="${N(i)}">${Js(i)}</button>`).join("")+["turn","snap","cut","top","focus"].map(i=>`<button data-opt="${i}" ${i==="cut"?`aria-pressed="${Ii}"`:""} aria-label="${N(i)}" title="${N(i)}">${Js(i)}</button>`).join(""),W("#menu-pop").innerHTML=["fresh","builds","open","save","share","photo","live","toolbox","settings",...rr?["redo","palette"]:[]].map(i=>`<button data-file="${i}">${N(i)}</button>`).join(""),W("#templates").innerHTML=Object.keys(Mc).map(i=>`<button data-template="${i}"><img src="${ci}t-${i}.jpg?v=3" alt="" width="640" height="480"><span>${N(i)}</span></button>`).join(""),W("#find").placeholder=N("find"),W("#find").setAttribute("aria-label",N("find")),W("#walk-help").textContent=N("help",{e:Uc(Le.keys.door),r:Uc(Le.keys.turn)}),W("#walk-out").textContent=N("leave"),Re&&po(),Im(),sd(),Rs(),ud(),ad()}function rd(i){Wt.now=Le.lang=i,Jr(),Bc(),W("#sheet").open&&Lt(Lt.now),W("#dock").hidden||zc(nr.plugin)}W("#lang").addEventListener("change",i=>rd(i.target.value));function Im(){let i=De?.site,e=i&&_e?.describe(i.x,i.y);W("#site").hidden=!_e,W("#site").textContent=e?`${e.street}, ${e.zone}`:N("pickPlace"),W("#site").title=N("move")}async function ad(){let[i]=await qi.all();W("#resume").hidden=!i,i&&(W("#resume").textContent=N("resume",{n:i.name}),W("#resume").dataset.id=i.id)}var od={turn:()=>id(90),snap:()=>{di=(di+2)%3,ct(N("snap"+di))},cut:()=>{Ii=!Ii,W("[data-opt=cut]").setAttribute("aria-pressed",Ii),ct(N(Ii?"cutOn":"cutOff")),mi(!1)},top:()=>{Ae.pitch>1.4?Ae.pitch=.55:(Ae.pitch=1.55,Ae.yaw=-Math.PI/2)},focus:()=>fo()};W("#tools").addEventListener("click",i=>{let e=i.target.closest("button");e&&(e.dataset.tool?wt(e.dataset.tool):od[e.dataset.opt]())});function fo(){let i=Ce.filter(t=>!ht.size||ht.has(t.i));if(!i.length){Ae.at.set(0,0,Zn*pi+1.6),Ae.dist=34;return}let e=new Rn;i.forEach(t=>{e.expandByPoint(Mt.set(t.x-2,t.y-2,t.z)),e.expandByPoint(Mt.set(t.x+2,t.y+2,t.z+3))}),e.getCenter(Ae.at),Ae.dist=Math.min(190,Math.max(12,e.getSize(new L).length()*(innerWidth<innerHeight?1.45:.95)))}var um=i=>{let e=W(i),t=e.hidden;er(".pop").forEach(n=>n.hidden=!0),e.hidden=!t},ws={undo:()=>Qr(hi,ji),redo:()=>Qr(ji,hi),up:()=>Oc(Zn+1),down:()=>Oc(Zn-1),time:()=>um("#time-pop"),menu:()=>um("#menu-pop"),walk:()=>md(),palette:()=>Vc(),settings:()=>Lt("settings"),plugins:()=>Lt("plugins"),undock:()=>pd(),play:()=>Md(),fresh:()=>tr(),builds:()=>Lt("builds"),toolbox:()=>Lt("toolbox"),live:()=>Lt("live"),open:()=>Ku(".json,.xml,.ymap",bM),save:()=>$i(new Blob([JSON.stringify(Hc())],{type:"application/json"}),De.name+".json"),share:()=>wM(),photo:()=>SM()};document.addEventListener("click",i=>{let e=i.target.closest("[data-act]")?.dataset.act,t=i.target.closest("[data-file]")?.dataset.file,n=i.target.closest("[data-go]")?.dataset.go,s=i.target.closest("[data-sheet]")?.dataset.sheet;if(t)return W("#menu-pop").hidden=!0,ws[t]();if(e)return ws[e]();i.target.closest(".pop")||er(".pop").forEach(r=>r.hidden=!0),n&&bn(n),s&&Lt(s)});var Pm=()=>{W("#hour").value=le.hour,W("#clock").textContent=String(Math.floor(le.hour)%24).padStart(2,"0")+":"+String(Math.floor(le.hour%1*60)).padStart(2,"0")};W("#hour").addEventListener("input",i=>{le.time(+i.target.value),Pm()});W("#hour").addEventListener("change",()=>mi());var sa=i=>String(i).toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^[-_]+|[-_]+$/g,"").slice(0,32)||"my-build";W("#name").addEventListener("change",i=>{De.name=i.target.value=sa(i.target.value),mi()});function $i(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}function SM(){let i=Kt?.visible;i&&(Kt.visible=!1),Fn.visible=le.lines.visible=!1,Sd(),W("#view").toBlob(e=>$i(e,De.name+".png")),Fn.visible=le.lines.visible=!0,i&&(Kt.visible=!0),le.dirty=!0}var Lm=null;function Ku(i,e){Lm=e,W("#file").accept=i,W("#file").click()}W("#file").addEventListener("change",async i=>{let e=i.target.files[0];i.target.value="",e&&Lm?.(e)});async function bM(i){try{if(i.size>12e6)throw 0;let e=await i.text();if(/^\s*</.test(e)){let t=jp(e,st,Ki,null);if(t.objects.length>3e3)return ct(N("full"));await Ts({name:i.name.replace(/\.ymap\.xml$|\.xml$/i,""),hour:15,site:t.site,objects:t.objects}),ct(t.tilted?N("tilted",{n:t.tilted}):N("imported",{n:t.objects.length}))}else{let t=JSON.parse(e);Gc(t),await Ts(t)}W("#sheet").close()}catch{ct(N("bad"))}}var Nm=async(i,e)=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate-raw"))).arrayBuffer());async function wM(){if(!Ce.length)return ct(N("empty"));let i=await Nm(JSON.stringify(Hc()),CompressionStream);if(i.length>24e3)return ct(N("tooBig"));let e="";for(let t of i)e+=String.fromCharCode(t);await bs(location.origin+"/#b="+btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")),ct(N("shared"))}async function EM(){let i=location.hash.match(/^#b=([\w-]{8,60000})$/)?.[1];if(!i)return null;history.replaceState(null,"","/");try{let e=Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),n=>n.charCodeAt(0)),t=JSON.parse(new TextDecoder().decode(await Nm(e,DecompressionStream)));return Gc(t),t}catch{return null}}function ld(i,e,t,n){let s=W("#ask");return W("#ask-title").textContent=i,W("#ask-text").textContent=e,W("#ask-yes").textContent=t,W("#ask-no").textContent=n,s.returnValue="no",s.showModal(),new Promise(r=>s.addEventListener("close",()=>r(s.returnValue==="yes"),{once:!0}))}var cd=i=>i&&["x","y","z"].every(e=>Number.isFinite(i[e])&&Math.abs(i[e])<16e3)?{x:+i.x,y:+i.y,z:+i.z,h:Number.isFinite(i.h)?(i.h%360+360)%360:0}:null;function Gc(i){if(i?.app!==void 0&&i.app!=="syncdeck"||!Array.isArray(i?.objects)||i.objects.length>3e3)throw 0;return i.objects.map(([e,t,n,s,r,a])=>{if(!ho(e)||![n,s,r,a].every(Number.isFinite))throw 0;return la({p:e,f:t,x:n,y:s,z:r,r:a})})}async function Ts(i,e){let t=Gc(i);await Qi(),ht.clear(),hi=[],ji=[],Ce=t,De={id:e||crypto.randomUUID(),name:sa(i.name||""),site:cd(i.site)||(_e?Kr($u[0][1],$u[0][2]):null),hour:Number.isFinite(i.hour)?Math.min(24,Math.max(0,i.hour)):16.6,kept:!!e},nd=0,bn("studio",!0),Oc(0),wt("select"),mi(!!t.length),fo(),Object.assign(Ae,{yaw:-.75,pitch:.5}),Xe.at.copy(Ae.at),Xe.dist=Ae.dist*1.6,Xe.pitch=.8,Xe.yaw=Ae.yaw-.5}var tr=i=>Ts({name:"my-build",hour:16.6,site:i,objects:[]}).then(()=>Ae.dist=32),Kr=(i,e)=>{let t=_e.describe(i,e),n=t.turn%90;return n>45&&(n-=90),n<-45&&(n+=90),{x:+i.toFixed(2),y:+e.toFixed(2),z:+t.z.toFixed(2),h:(Math.round(n)+360)%360}},Dm=i=>({name:"syncdeck-"+i,hour:gM[i],objects:Mc[i][2]().map(e=>[e.p,e.f,e.x,e.y,e.z,e.r])});W("#play").addEventListener("click",()=>Md());W("#start").addEventListener("click",()=>tr());W("#resume").addEventListener("click",i=>Um(i.currentTarget.dataset.id));W("#templates").addEventListener("click",i=>{let e=i.target.closest("[data-template]")?.dataset.template;e&&Ts(Dm(e))});async function Um(i){let e=(await qi.all()).find(t=>t.id===i);e&&(W("#sheet").close(),await Ts(e.data,e.id))}W("#to-home").addEventListener("click",async()=>{await Qi(!0),bn("home")});W("#site").addEventListener("click",async()=>{await Qi(!0),na=!0,bn("map",!0),De.site&&(ra(De.site.x,De.site.y),lo(De.site.x,De.site.y,420))});function bn(i,e){if(i==="map"&&!_e)return ct(N("mapFail"));Fe==="studio"&&i!=="studio"&&(wt("select"),ht.clear(),pd(),clearTimeout(Nc)),(!e||i!=="map")&&(na=!1);let t=Fe;Fe=i,W("#home").hidden=Fe!=="home",W("#mapview").hidden=Fe!=="map",W("#studio").hidden=Fe!=="studio",W("#nav").hidden=Fe==="studio";let n=Fe==="studio";le.holder.visible=le.lines.visible=le.halos.visible=n,Fn&&(Fn.visible=n),le.studio=n,_e&&(_e.place(n?De.site:null,Le.radius),_e.root.visible=!n||Le.around&&!!De.site,_e.look(n?0:1,1),_e.moving.visible=Le.cars&&!n,_e.marks(Fe==="map"),_e.glow.material.size=n?6:22,_e.moving.material.size=n?5:26),le.floor.visible=n&&!(_e&&_e.root.visible),n?(W("#name").value=De.name,le.time(De.hour??16.6),Pm(),Im()):(le.sync([]),le.time(22),t!=="home"&&Fe==="home"&&(W("#home").scrollTop=0,Object.assign(Xe,{yaw:Zi[0].yaw,pitch:.5,dist:3e3}),Xe.at.set(...Zi[0].at))),Fe==="map"&&(t!=="map"&&(Ae.at.set(100,500,0),Ae.dist=7200,Ae.yaw=-Math.PI/2,Ae.pitch=1.1),Yn=null,ud(),dd()),Fe==="home"&&ad(),le.dirty=!0}var ju=[];function hd(){let i=W("#labels");i.replaceChildren(),ju.length=0;for(let[t,n,s,r,a]of _e.d.zones){let o=document.createElement("b");o.textContent=t,a>5e3&&(o.className="big"),i.append(o),ju.push({el:o,v:new L(n,s,r+20),size:a,w:t.length*(a>5e3?12:9)+14})}let e=document.createElement("b");e.className="pin",e.hidden=!0,i.append(e),hd.pin=e}function TM(){let i=[],e=innerWidth,t=innerHeight;for(let s of ju){Mt.copy(s.v).project(le.camera);let r=(Mt.x+1)/2*e,a=(1-Mt.y)/2*t,o=Mt.z<1&&r>-50&&r<e+50&&a>(e<900?180:70)&&a<t&&(s.size>900||Xe.dist<5200)&&(s.size>200||Xe.dist<2600)&&!i.some(l=>Math.abs(l[0]-r)<(l[2]+s.w)/2&&Math.abs(l[1]-a)<26);o&&i.push([r,a,s.w]),s.el.style.opacity=o?1:0,o&&(s.el.style.transform=`translate(${r}px,${a}px)`)}let n=hd.pin;n.hidden=!Yn,Yn&&(Mt.set(Yn.x,Yn.y,Yn.z).project(le.camera),n.style.left=(Mt.x+1)/2*e+"px",n.style.top=(1-Mt.y)/2*t+"px")}function lo(i,e,t){Ae.at.set(i,e,Math.max(0,_e.height(i,e))),Ae.dist=t,Ae.pitch=Math.min(Ae.pitch,.85)}function ra(i,e,t){Yn=_e.describe(i,e);let n=t||_e.d.mlo.find(s=>Math.hypot(s[2]-i,s[3]-e)<14);n&&(Yn={...Yn,x:n[2],y:n[3],z:n[4],mlo:n,water:!1}),ud(),le.dirty=!0}function ud(){let i=W("#spot");if(!_e)return;if(!Yn){i.innerHTML=`<p style="margin:0">${N("tapMap")}</p>`;return}let e=Yn,t=[e.x,e.y,e.z].map(n=>n.toFixed(2)).join(", ");i.innerHTML=`<h2 dir="auto">${Jn(e.mlo?e.mlo[1]||e.mlo[0]:e.zone)}</h2><p>${e.water?N("onWater"):`${Jn(N("street",{s:e.street}))}. ${N("postal",{p:e.postal})}.`}${e.mlo?`<br>${N("mloNote",{n:Jn(e.mlo[0])})}`:""}</p><code>${t}</code><div class="go">${e.water?"":`<button class="main" data-spot="build">${N(na?"moveHere":"buildHere")}</button>${na?"":`<button data-spot="play">${N("playHere")}</button>`}`}<button data-spot="v3" dir="ltr">vector3</button><button data-spot="v4" dir="ltr">vector4</button></div>`}W("#spot").addEventListener("click",i=>{let e=i.target.dataset.spot,t=Yn;if(!e||!t)return;let n=s=>s.toFixed(2);if(e==="v3"&&bs(`vector3(${n(t.x)}, ${n(t.y)}, ${n(t.z)})`),e==="v4"&&bs(`vector4(${n(t.x)}, ${n(t.y)}, ${n(t.z)}, ${n(Kr(t.x,t.y).h)})`),e==="play")return Md(t.mlo?{...Kr(t.x,t.y),z:t.z}:Kr(t.x,t.y));if(e==="build"){let s=Kr(t.x,t.y);t.mlo&&(s.z=t.z),na?(De.site=s,De.hour=16.6,bn("studio",!0),mi(),fo()):tr(s)}});function dd(){let i=W("#find").value.trim().toLowerCase(),e=W("#found");if(!_e)return;let t=(a,o,l,c,h)=>`<button data-x="${l}" data-y="${c}" data-d="${h}"><span dir="ltr">${Jn(a)}</span><small>${o}</small></button>`;if(!i){e.hidden=innerWidth<760,e.innerHTML=`<h3>${N("good")}</h3>`+$u.map(([a,o,l])=>t(a,"",o,l,700)).join("")+"<h3>MLO</h3>"+_e.d.mlo.map((a,o)=>[a,o]).filter(([a])=>a[1]).map(([a,o])=>t(a[1],"",a[2],a[3],260).replace("<button",`<button data-mlo="${o}"`)).join("");return}e.hidden=!1;let n=i.match(/^\D*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/);if(n){e.innerHTML=t(`${n[1]}, ${n[2]}`,"",n[1],n[2],400);return}let s=a=>a.toLowerCase().includes(i),r=[..._e.d.mlo.map((a,o)=>[a,o]).filter(([a])=>s(a[0])||s(a[1])||i==="mlo").slice(0,60).map(([a,o])=>t(a[1]||a[0],"MLO",a[2],a[3],260).replace("<button",`<button data-mlo="${o}"`)),..._e.d.zones.filter(a=>s(a[0])).map(a=>t(a[0],N("area"),a[1],a[2],1400)),..._e.d.streets.filter(a=>a[1]&&s(a[0])).map(a=>t(a[0],N("road"),a[1],a[2],500)),..._e.d.postal.filter(a=>a[0].startsWith(i)).slice(0,12).map(a=>t(a[0],N("postal",{p:""}),a[1],a[2],350))].slice(0,80);e.innerHTML=r.join("")||`<h3 style="padding-bottom:12px">${N("none")}</h3>`}W("#find").addEventListener("input",dd);W("#find").addEventListener("focus",()=>{dd(),W("#found").hidden=!1});W("#find").addEventListener("keydown",i=>{i.key==="Enter"&&W("#found button")?.click()});W("#found").addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=+e.dataset.x,n=+e.dataset.y;ra(t,n,e.dataset.mlo&&_e.d.mlo[+e.dataset.mlo]),lo(t,n,+e.dataset.d),innerWidth<760&&(W("#found").hidden=!0)});var ft={on:!1,url:on.get("live-url","http://localhost:30120"),key:on.get("live-key")||(()=>{let i=[...crypto.getRandomValues(new Uint8Array(24))].map(e=>e.toString(16).padStart(2,"0")).join("");return on.set("live-key",i),i})()},jr=(i,e)=>fetch(ft.url.replace(/\/+$/,"")+"/syncdeck_live"+i,{method:e?"POST":"GET",headers:{"x-syncdeck-key":ft.key,...e&&{"content-type":"application/json"}},body:e&&JSON.stringify(e),signal:AbortSignal.timeout(8e3)}).then(t=>{if(!t.ok)throw new Error(t.status);return t.json()}),AM="s"+Math.random().toString(36).slice(2,7),ea=new Map,$n=new Map,fd=i=>(ea.has(i.i)||ea.set(i.i,AM+i.i.toString(36)),ea.get(i.i)),dm,oo,fm=Promise.resolve(),Fm=i=>fm=fm.then(i,i);function RM(){!ft.on||!De?.site||De.id!==ft.build||(clearTimeout(dm),dm=setTimeout(()=>Fm(async()=>{if(!ft.on||De?.id!==ft.build)return;let i=[],e=new Map(Ce.map(t=>[fd(t),Sc(Mn,t,De.site)]));for(let[t,n]of e)$n.get(t)!==n.join()&&i.push([t,n]);for(let t of $n.keys())e.has(t)||i.push([t,!1]);if(i.length)try{await jr("/ops",{origin:De.site,ops:i});for(let[t,n]of i)n?$n.set(t,n.join()):$n.delete(t)}catch{Om()}}),180))}function Om(){ft.on=!1,clearInterval(oo),ct(N("offline"))}function pm(i){if(!i.objects)return;ft.rev=i.rev;let e=new Map([...ea].map(([a,o])=>[o,a])),t=new Map(Ce.map(a=>[a.i,a])),n=new Set,s=[],r=!1;for(let[a,...o]of i.objects){n.add(a);let l=e.get(a),c=l!==void 0&&t.get(l);if(c&&($n.get(a)===o.join()||Sc(Mn,c,De.site).join()===o.join())){$n.set(a,o.join()),s.push(c);continue}if(!c&&$n.get(a)===o.join())continue;let h=em(o,st,Ki,De.site);if(!ho(h.p))continue;let u=la(h);l!==void 0?u.i=l:ea.set(u.i,a),$n.set(a,o.join()),s.push(u),r=!0}for(let a of Ce){let o=fd(a);n.has(o)||($n.has(o)?($n.delete(o),r=!0):s.push(a))}r&&(ht=new Set([...ht].filter(a=>s.some(o=>o.i===a))),Kn(s))}async function CM(){await jr("/");let i=await jr("/state/999999999");$n.clear(),ea.clear();let e=i.objects?.length,t=Fe==="studio"&&Ce.length;if(e&&(!t||await ld(N("liveBoth"),N("liveBothText",{a:Ri(e),b:Ri(t)}),N("liveTheirs"),N("liveMine")))){let n=cd(i.origin)||{x:i.objects[0][2],y:i.objects[0][3],z:i.objects[0][4],h:0};await Ts({name:"fivem-build",hour:14,site:n,objects:[]}),ft.build=De.id,ft.on=!0,pm(i),fo()}else{if(Fe!=="studio"&&await tr(),!De.site)throw 0;let n=Ce.map(s=>[fd(s),...Sc(Mn,s,De.site)]);await jr("/replace",{origin:De.site,objects:n});for(let[s,...r]of n)$n.set(s,r.join());ft.build=De.id,ft.on=!0,ft.rev=-1}clearInterval(oo),oo=setInterval(()=>{if(!(!ft.on||document.hidden)){if(De?.id!==ft.build){ft.on=!1,clearInterval(oo);return}Fm(async()=>{if(ft.on)try{let n=await jr("/state/"+Math.max(0,ft.rev));ft.fails=0,n.objects?pm(n):ft.rev=n.rev}catch{(ft.fails=(ft.fails||0)+1)>4&&Om()}})}},900)}var mm=`ensure syncdeck_live
add_ace group.admin command.syncdeck_build allow
add_ace group.admin command.syncdeck_here allow
add_ace group.admin command.syncdeck allow`,IM=()=>({lang:Wt.now,finishes:Ki,pieces:Es.map(i=>({id:i,cat:st[i].cat,w:st[i].max[0]-st[i].min[0],a:!!st[i].a})),ui:{lang:Wt.now,finishes:Ki,finishNames:Object.fromEntries(Ki.map(i=>[i,N(i)])),cats:Object.fromEntries(wm.filter(i=>i!=="gta").map(i=>[i,td(i)])),pieces:Object.fromEntries(Es.map(i=>[i,{name:Xi(st[i]),cat:st[i].cat}])),text:Object.fromEntries(["find","leave","keysHeld","keysFree","missing","snap0","snap1","snap2"].map(i=>[i,N({find:"gFind",leave:"gLeave",keysHeld:"gHeld",keysFree:"gFree",missing:"gMissing"}[i]||i)]))}}),js=()=>on.get("plugins",[]),Pc=new Map,Bm=async i=>{if(!Ys.includes(i))return js().find(e=>e.id===i);if(!Pc.has(i)){let e=await fetch(`${ci}plugins/${i}.js?v=3`);if(!e.ok)throw 0;Pc.set(i,{id:i,...Ec(await e.text())})}return Pc.get(i)},Vu=i=>({id:i.i,piece:i.p,finish:i.f,x:i.x,y:i.y,z:i.z,turn:i.r}),gm=i=>{if(!Array.isArray(i)||i.length>3e3)throw new Error("Expected a list of up to 3000 objects");return i.map(e=>{if(!ho(e?.piece))throw new Error(`Unknown piece: ${e?.piece}`);let t={p:e.piece,f:e.finish,x:+e.x,y:+e.y,z:+(e.z??0),r:+(e.turn??0)};if(![t.x,t.y,t.z,t.r].every(n=>Number.isFinite(n)&&Math.abs(n)<1e5))throw new Error("x, y, z and turn must be numbers");return t})},nr=new wc(ci,{pieces:()=>Es.map(i=>{let e=st[i];return{id:i,name:Xi(e),category:e.cat,size:e.max.map((t,n)=>+(t-e.min[n]).toFixed(3)),finishes:!!e.a}}),finishes:()=>Ki.map(i=>({id:i,name:N(i)})),objects:()=>Ce.map(Vu),selection:()=>Ce.filter(i=>ht.has(i.i)).map(Vu),project:()=>({name:De.name,hour:le.hour,pieces:Ce.length}),site:()=>De.site,add:i=>Tm(gm(i)),update:i=>{let e=new Map((Array.isArray(i)?i:[]).map(n=>[n.id,n])),t=Ce.map(n=>{let s=e.get(n.i);return s?{...la(gm([{...Vu(n),...s}])[0]),i:n.i}:n});return Kn(t),e.size},remove:i=>{let e=new Set(i),t=Ce.length;return Kn(Ce.filter(n=>!e.has(n.i))),t-Ce.length},select:i=>{let e=new Set(i);ht=new Set(Ce.filter(t=>e.has(t.i)).map(t=>t.i)),es()},toast:i=>ct(String(i).slice(0,200)),focus:()=>({x:Math.round(Ae.at.x/2)*2,y:Math.round(Ae.at.y/2)*2,z:Zn*pi}),ground:(i,e)=>_e&&De.site?+_e.ground(+i,+e,1e4).toFixed(3):0,store:i=>{if(JSON.stringify(i??null).length>1e5)throw new Error("Too much data");on.set("p:"+nr.plugin.id,i)},load:()=>on.get("p:"+nr.plugin.id),copy:i=>bs(String(i).slice(0,5e5)),download:(i,e)=>$i(new Blob([String(e)],{type:"text/plain"}),sa(String(i).replace(/\.\w+$/,""))+(String(i).match(/\.(txt|json|lua|csv|xml|md)$/)?.[0]||".txt"))}),co=i=>i?.[Wt.now]||i?.en||"";function zc(i){if(Fe!=="studio")return ct(N("openFirst"));W("#sheet").close(),W("#dock").hidden=!1,W("#dock-name").textContent=co(i.name),nr.open(i,W("#dock-body"),{lang:Wt.now,rtl:Wt.rtl},Le.accent),Rs()}function pd(){nr.close(),W("#dock").hidden=!0,le&&Rs()}async function Wu(i){let e=i.length<4e5&&Ec(i);if(!e)return ct(N("noPlugin"));if(!await ld(N("askInstall",{n:co(e.name)}),[N("permBase"),e.network&&N("permNet"),N("permWarn")].filter(Boolean).join(`
`),N("install"),N("close")))return;let t=js().filter(n=>n.name.en!==e.name.en);t.push({id:"u"+Date.now().toString(36),...e}),on.set("plugins",t),Lt("plugins")}var re=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t.filter(s=>s!=null&&s!==!1)),n},Dt=(i,e,t)=>re("button",{type:"button",textContent:i,className:t?"main":"",onclick:e}),ro={settings(i){let e=(c,...h)=>re("label",{className:"set"},re("span",{textContent:c}),re("span",{},...h)),t=c=>{Jr(),c?.(),le.dirty=!0},n=(c,h,u)=>e(h,re("input",{type:"checkbox",className:"switch",checked:Le[c],onchange:d=>{Le[c]=d.target.checked,t(u)}})),s=(c,h,u,d,f,m,y=p=>p)=>{let p=re("output",{textContent:y(Le[c])});return e(h,re("input",{type:"range",min:u,max:d,step:f,value:Le[c],oninput:g=>{Le[c]=+g.target.value,p.textContent=y(Le[c]),t(m)}}),p)},r=(c,h,u,d)=>e(h,re("select",{onchange:f=>{Le[c]=f.target.value,t(d)}},...u.map(([f,m])=>re("option",{value:f,textContent:m,selected:String(Le[c])===f})))),a=c=>re("h3",{textContent:c}),o=re("div",{className:"dots"},...["#ffffff","#8b7bff","#35d4e6","#4f8dff","#3ee08a","#ff5d5d"].map(c=>{let h=Dt("",()=>{Le.accent=c,t(Ss),Lt("settings")});return h.style.background=c,h.setAttribute("aria-pressed",Le.accent===c),h.setAttribute("aria-label",c),h})),l=re("div",{className:"keys"},...Object.keys(Le.keys).map(c=>{let h=Dt(Uc(Le.keys[c]),()=>{h.textContent=N("press"),addEventListener("keydown",u=>{if(u.preventDefault(),u.stopImmediatePropagation(),u.code!=="Escape"){for(let d in Le.keys)Le.keys[d]===u.code&&(Le.keys[d]=Le.keys[c]);Le.keys[c]=u.code,Jr(),Bc()}Lt("settings")},{once:!0,capture:!0})});return re("div",{className:"set"},re("span",{textContent:c==="door"?N("doors"):N(c)}),h)}));i.append(e(N("language"),re("select",{onchange:c=>rd(c.target.value)},...Object.entries($s).map(([c,h])=>re("option",{value:c,textContent:h,selected:c===Wt.now})))),a(N("looks")),r("quality",N("quality"),[["auto",N("qAuto")],["0",N("q0")],["1",N("q1")],["2",N("q2")]],()=>{Ss(),ct(N("reload"))}),s("fov",N("fov"),35,90,1,Ss,c=>c+"\xB0"),n("around",N("around"),()=>Fe==="studio"&&bn("studio",!0)),n("cars",N("cars"),()=>_e&&(_e.moving.visible=Le.cars&&Fe!=="studio")),r("cap",N("cap"),[["30","30 FPS"],["60","60 FPS"],["0",N("noCap")]]),n("third",N("thirdP")),n("calm",N("calm")),n("fps",N("showFps"),Ss),re("div",{className:"set"},re("span",{textContent:N("accent")}),o),s("ui",N("size"),.85,1.3,.05,Ss,c=>Math.round(c*100)+"%"),a(N("controls")),s("sens",N("sens"),.3,2.5,.1,null,c=>c.toFixed(1)),s("speed",N("speed"),.5,3,.1,null,c=>c.toFixed(1)),s("radius",N("radius"),10,80,2,()=>{clearTimeout(Le.timer);let c=setTimeout(()=>Fe==="studio"&&_e?.place(De.site,Le.radius),200);Object.defineProperty(Le,"timer",{value:c,configurable:!0,enumerable:!1})},c=>N("meters",{n:c})),n("invert",N("invert")),a(N("keysTitle")),l,a(N("data")),re("p",{textContent:N("dataText")}),re("div",{className:"go"},Dt(N("backup"),async()=>$i(new Blob([JSON.stringify({app:"syncdeck-backup",builds:await qi.all(),plugins:js()})],{type:"application/json"}),"syncdeck-backup.json")),Dt(N("restore"),()=>Ku(".json",async c=>{try{let h=JSON.parse(await c.text());if(h.app!=="syncdeck-backup"||!Array.isArray(h.builds))throw 0;let u=0;for(let d of h.builds)Gc(d.data),await qi.put({id:String(d.id),name:sa(d.name),at:+d.at||Date.now(),count:d.data.objects.length,thumb:/^data:image\/jpeg;base64,[\w+/=]+$/.test(d.thumb)?d.thumb:"",data:d.data}),u++;ct(`${u}`),Lt("builds")}catch{ct(N("bad"))}})),Dt(N("reset"),()=>{sm(),Ss(),Bc(),Lt("settings")})))},async builds(i){let e=await qi.all();if(i.append(re("div",{className:"go",style:"margin-bottom:16px"},Dt(N("fresh"),()=>{W("#sheet").close(),tr()},!0),Dt(N("open"),ws.open))),!e.length)return i.append(re("p",{textContent:N("noBuilds")}));i.append(re("div",{className:"lists"},...e.map(t=>re("div",{className:"item"},t.thumb?re("img",{src:t.thumb,alt:""}):re("i"),re("div",{},re("b",{textContent:t.name,dir:"ltr",style:`text-align:${Wt.rtl?"right":"left"}`}),re("small",{textContent:`${N("pieces",{n:Ri(t.count)})}, ${new Date(t.at).toLocaleDateString(Wt.now,{day:"numeric",month:"long"})}`})),Dt(N("run"),()=>Um(t.id),!0),(()=>{let n=Dt("",async()=>{await ld(N("askDelete",{n:t.name}),N("askDeleteText"),N("del"),N("keep"))&&(De?.id===t.id&&(De=null,Fe==="studio"&&bn("home")),await qi.del(t.id),ad(),Lt("builds"))});return n.className="round",n.innerHTML=Js("erase"),n.setAttribute("aria-label",N("del")),n})()))))},async plugins(i){let e=[...(await Promise.all(Ys.map(s=>Bm(s).catch(()=>null)))).filter(Boolean),...js()],t=re("input",{className:"field",type:"url",placeholder:"https://github.com/\u2026/plugin.js"});t.setAttribute("aria-label",N("addPlugin"));let n=async()=>{try{let s=await fetch(rm(t.value.trim()));if(!s.ok)throw 0;await Wu(await s.text())}catch{ct(N("noPlugin"))}};i.append(re("h3",{textContent:N("installed")}),re("div",{className:"lists"},...e.map(s=>re("div",{className:"item"},re("div",{},re("b",{textContent:co(s.name)}),re("small",{textContent:[co(s.about),!Ys.includes(s.id)&&s.author&&N("by",{a:s.author}),s.network&&N("usesNet")].filter(Boolean).join(". ")})),!Ys.includes(s.id)&&Dt(N("remove"),()=>{on.set("plugins",js().filter(r=>r.id!==s.id)),on.del("p:"+s.id),Lt("plugins")}),Dt(N("run"),()=>zc(s),!0)))),re("h3",{textContent:N("addPlugin")}),re("div",{className:"join"},t,Dt(N("install"),n)),re("div",{className:"go",style:"margin-top:10px"},Dt(N("fromFile"),()=>Ku(".js",async s=>Wu(await s.text()))),Dt(N("write"),()=>Lt("write"))))},write(i){let e=re("textarea",{className:"code",spellcheck:!1,value:on.get("draft")||`// @name My plugin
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
`});e.setAttribute("aria-label",N("write")),e.oninput=()=>on.set("draft",e.value),e.onkeydown=n=>{n.key==="Tab"&&!n.shiftKey&&(n.preventDefault(),e.setRangeText("  ",e.selectionStart,e.selectionEnd,"end"))};let t=[["pieces()","id, name, category, size"],["finishes()","id, name"],["objects() \xB7 selection()","id, piece, finish, x, y, z, turn"],["add(list) \xB7 update(list)","ids"],["remove(ids) \xB7 select(ids)",""],["focus()","x, y, z"],["ground(x, y)","z"],["site() \xB7 project()","x, y, z, h \xB7 name, hour"],["on('change' | 'select', fn)",""],["form(fields, button, fn)",""],["store(value) \xB7 load()",""],["toast(text) \xB7 copy(text)",""],["download(name, text)",""],["text({ en, he, ru, ar }) \xB7 lang",""],["// @network true","fetch()"]].map(([n,s])=>`${n.padEnd(32)}${s}`.trimEnd()).join(`
`);i.append(re("p",{textContent:N("writeText")}),e,re("div",{className:"go",style:"margin-top:12px"},Dt(N("runCode"),()=>{let n=Ec(e.value);n?zc({id:"draft",...n,network:!1}):ct(N("noPlugin"))},!0),Dt(N("keepIt"),()=>Wu(e.value))),re("h3",{textContent:N("docs")}),re("pre",{textContent:t}))},toolbox(i){let e=ro.toolbox.tab||Gu[0],t=re("div",{className:"tool"});i.append(re("div",{className:"chips"},...Gu.map(n=>{let s=Dt(N(n),()=>{ro.toolbox.tab=n,Lt("toolbox")});return s.setAttribute("aria-pressed",n===e),s})),t),cm(e,t,{base:ci,copy:bs,goto:async(n,s)=>{if(!_e)return ct(N("mapFail"));W("#sheet").close(),Fe==="studio"&&await Qi(!0),bn("map"),ra(n,s),lo(n,s,500)}})},live(i){let e=re("div",{className:"meter"},re("b")),t=re("input",{className:"field",value:ft.url,type:"url",placeholder:"http://localhost:30120"}),n=re("p",{className:"state"+(ft.on?" on":""),textContent:ft.on?N("online"):N("liveNote")});t.setAttribute("aria-label",N("live3"));let s=Dt(N(ft.on?"disconnect":"connect"),async()=>{if(ft.on)return ft.on=!1,clearInterval(oo),Lt("live");ft.url=t.value.trim(),on.set("live-url",ft.url),s.disabled=!0;try{await CM(),Lt("live")}catch{n.textContent=N("offline")}s.disabled=!1},!ft.on),r=Dt(N("download"),async()=>{r.disabled=!0;try{let a=IM();a.ui.props=(await Cc(ci)).props.map(o=>o.toLowerCase()),$i(await tm(ci,ft.key,a,o=>e.firstChild.style.scale=o+" 1"),"syncdeck_live.zip"),ct(N("done"))}catch{ct(N("failed"))}e.firstChild.style.scale="0 1",r.disabled=!1});i.append(re("p",{textContent:N("liveText")}),re("ol",{className:"steps"},re("li",{},re("p",{textContent:N("live1")}),r,re("div",{style:"height:10px"}),e),re("li",{},re("p",{textContent:N("live2")}),re("div",{className:"join"},re("pre",{className:"cfg",dir:"ltr",textContent:mm}),Dt(N("copyText"),()=>bs(mm)))),re("li",{},re("p",{textContent:N("live4")}),re("div",{className:"join"},re("code",{className:"field",textContent:"/syncdeck_build",style:"display:flex;align-items:center"}),Dt(N("copyText"),()=>bs("/syncdeck_build"))),re("p",{style:"margin-top:10px",textContent:N("gHeld")})),re("li",{},re("p",{textContent:N("live3")}),re("div",{className:"join"},t,s))),re("div",{style:"height:18px"}),n,ft.on&&re("div",{className:"stack"},re("p",{textContent:N("hereText")}),Dt(N("here"),async()=>{try{let{here:a}=await jr("/here");if(!a)return ct(N("hereText"));let o=cd(a);if(!o)return;Fe==="studio"?(De.site=o,bn("studio",!0),mi()):tr(o),W("#sheet").close()}catch{ct(N("offline"))}})))},ship(i){let e=ro.ship.fmt||"five",t=new Set(Ce.map(u=>_s(Mn,u))).size,n=De.site||{x:-1336,y:-3044,z:13.94,h:0},s=re("div",{className:"meter"},re("b")),r=u=>s.firstChild.style.scale=u+" 1",a=re("input",{className:"field",value:De.name,maxLength:32,spellcheck:!1}),o=["x","y","z","h"].map(u=>{let d=re("input",{className:"field",type:"number",step:"any",value:n[u]});return d.setAttribute("aria-label",u==="h"?N("heading"):u.toUpperCase()),d}),l=()=>{let[u,d,f,m]=o.map(y=>+y.value||0);return{x:u,y:d,z:f,h:m}},c=[["five","fFive"],["ymap","fYmap"],["glb","fGlb"],["lua","fLua"]].map(([u,d])=>{let f=re("button",{type:"button",onclick:()=>{ro.ship.fmt=u,Lt("ship")}},re("b",{textContent:N(d)}),re("small",{textContent:N(d+"T")}));return f.setAttribute("aria-pressed",u===e),f}),h=Dt(N("download"),async()=>{h.disabled=!0;let u=sa(a.value),d=l();try{if(e==="five"&&$i(await Jp(Mn,ci,Ce,{name:u,...d},Hc(),r),u+".zip"),e==="ymap"&&$i(new Blob([Kp(Mn,Ce,d,u)],{type:"application/xml"}),u+".ymap.xml"),e==="lua"&&$i(new Blob([Qp(Mn,Ce,d)],{type:"text/plain"}),u+".lua"),e==="glb"){let f=new Ot;f.rotation.x=-Math.PI/2;for(let m of Ce){let y=new Ot;y.name=_s(Mn,m);for(let[p,g]of st[m.p].geo)y.add(new vt(g,Mn.material(p,m.f)));y.position.set(m.x,m.y,m.z),y.rotation.z=m.r*As,f.add(y)}$i(new Blob([await new xs().parseAsync(f,{binary:!0,maxTextureSize:512})],{type:"model/gltf-binary"}),u+".glb")}ct(N("done")),W("#sheet").close()}catch(f){console.error(f),ct(N("failed"))}h.disabled=!1},!0);i.append(re("p",{textContent:N("shipText",{n:Ri(Ce.length),m:t})}),re("div",{className:"formats"},...c),re("div",{className:"stack"},re("label",{},N("shipName"),a),e!=="glb"&&re("label",{},N("shipWhere")+" (x, y, z, h)",re("span",{className:"four"},...o)),Ce.length>1500&&re("p",{textContent:N("shipBig")}),e==="five"&&s,re("div",{className:"ends"},h)))}},PM={ship:"ship",write:"write"};async function Lt(i){let e=W("#sheet"),t=document.createElement("div"),n=W("#sheet-body"),s=Lt.now===i?n.scrollTop:0;Lt.now=i,await ro[i](t),Lt.now===i&&(W("#sheet-title").textContent=N(PM[i]||i),n.replaceChildren(...t.childNodes),e.open||e.showModal(),n.scrollTop=s)}W("#sheet-close").addEventListener("click",()=>W("#sheet").close());W("#sheet").addEventListener("click",i=>{i.target===W("#sheet")&&W("#sheet").close()});W("#palette").addEventListener("click",i=>{i.target===W("#palette")&&W("#palette").close()});W("#export").addEventListener("click",()=>Ce.length?Lt("ship"):ct(N("empty")));var Qs=[],Ms=0;function LM(){let i=Fe==="studio",e=[],t=(n,s,r,a="")=>e.push({name:n,kind:s,run:r,words:(n+" "+a).toLowerCase()});if(i){for(let n of["select","paint","erase","measure"])t(N(n),"",()=>wt(n),n);for(let n of["snap","cut","top","focus"])t(N(n),"",od[n],n);for(let n of["undo","redo","walk","save","share","photo"])t(N(n),"",ws[n],n);t(N("ship"),"",()=>W("#export").click(),"export fivem ymap glb"),t(N("move"),"",()=>W("#site").click(),"map site")}for(let n of["fresh","builds","open","plugins","toolbox","live","settings"])t(N(n),"",ws[n],n);t(N("openMap"),"",()=>bn("map"),"map");for(let n of Object.keys($s))t($s[n],N("language"),()=>rd(n),n);for(let n of Object.keys(Mc))t(N(n),N("s2"),()=>Ts(Dm(n)),n);if(i){for(let n of Es)t(Xi(st[n]),td(st[n].cat),()=>{Cm(st[n].cat),wt.kept=0,wt("place",n)},nm(st[n]));for(let n of Ki)t(N(n),N("paint"),()=>{ui=n,wt("paint")},n)}for(let n of[...Ys,...js().map(s=>s.id)]){let s=Pc.get(n)||js().find(r=>r.id===n);s&&t(co(s.name),N("plugins"),()=>zc(s),s.name.en)}if(t(N("play"),"",ws.play,"play walk character"),_e)for(let n of _e.d.mlo)n[1]&&t(n[1],"MLO",async()=>{Fe==="studio"&&await Qi(!0),bn("map"),ra(n[2],n[3],n),lo(n[2],n[3],260)},n[0]);if(_e)for(let n of _e.d.zones)t(n[0],N("map"),async()=>{Fe==="studio"&&await Qi(!0),bn("map"),ra(n[1],n[2]),lo(n[1],n[2],1400)});return e}function Vc(){let i=W("#palette-in");i.value="",i.placeholder=N("palette"),i.setAttribute("aria-label",N("palette")),Vc.list=LM(),zm(),W("#palette").showModal(),i.focus()}function zm(){let i=W("#palette-in").value.trim().toLowerCase().split(/\s+/).filter(Boolean);Qs=Vc.list.filter(e=>i.every(t=>e.words.includes(t))).slice(0,40),Ms=0,W("#palette-out").replaceChildren(...Qs.map((e,t)=>{let n=re("button",{type:"button",onclick:()=>km(t)},re("span",{textContent:e.name}),re("small",{textContent:e.kind}));return n.setAttribute("role","option"),n.setAttribute("aria-selected",t===Ms),n}),...Qs.length?[]:[re("p",{textContent:N("none"),style:"padding:14px"})])}function km(i){let e=Qs[i];W("#palette").close(),e?.run()}W("#palette-in").addEventListener("input",zm);W("#palette-in").addEventListener("keydown",i=>{if(i.key==="Enter")return i.preventDefault(),km(Ms);let e=(i.key==="ArrowDown")-(i.key==="ArrowUp");if(!e||!Qs.length)return;i.preventDefault();let t=W("#palette-out").children;t[Ms].setAttribute("aria-selected",!1),Ms=(Ms+e+Qs.length)%Qs.length,t[Ms].setAttribute("aria-selected",!0),t[Ms].scrollIntoView({block:"nearest"})});var fi=W("#view"),ir=new Map,Jt=null,Yi=null;fi.addEventListener("contextmenu",i=>i.preventDefault());fi.addEventListener("pointerdown",i=>{if(Fe!=="home"){if(fi.focus({preventScroll:!0}),innerWidth<760&&(W("#found").hidden=!0),Re)return zM(i);if(fi.setPointerCapture(i.pointerId),ir.set(i.pointerId,i),ir.size===2){NM(),Yi=Hm(),Jt=null;return}if(Jt={e:i,moved:0,x:i.clientX,y:i.clientY,pan:Fe==="map"?i.button===0:i.button>0,tap:i.button===0},Fe==="studio"&&Sn==="select"&&ht.size&&!i.button&&!i.shiftKey){ca(i);let e=le.hit(kt);e&&ht.has(e.o.i)&&(Jt.drag={plane:new gn(new L(0,0,1),-e.point.z),from:e.point.clone(),before:Ce})}}});var Hm=()=>{let[i,e]=[...ir.values()];return{x:(i.clientX+e.clientX)/2,y:(i.clientY+e.clientY)/2,d:Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY),a:Math.atan2(e.clientY-i.clientY,e.clientX-i.clientX)}};function NM(){Jt?.drag&&Jt.moved>6&&(Ce=Jt.drag.before,mi(!1))}var Qu={studio:[3,260,700],map:[60,12500,9e3]};function ed(i,e){let t=Ae.dist*1.1/innerHeight,n=Math.sin(Ae.yaw),s=Math.cos(Ae.yaw),r=Qu[Fe]?.[2]||300,a=e/Math.max(.35,Math.sin(Ae.pitch));Ae.at.x=Math.max(-r,Math.min(r,Ae.at.x+(i*n-a*s)*t)),Ae.at.y=Math.max(-r,Math.min(r,Ae.at.y+(-i*s-a*n)*t))}var Gm=i=>{let[e,t]=Qu[Fe]||Qu.studio;Ae.dist=Math.max(e,Math.min(t,Ae.dist*i))};fi.addEventListener("pointermove",i=>{if(Fe==="home")return;if(Re)return kM(i);if(i.pointerType!=="touch"&&(Fc=i,Jt||uo()),!ir.has(i.pointerId))return;if(ir.set(i.pointerId,i),Yi){let n=Hm();if(ed(n.x-Yi.x,n.y-Yi.y),Gm(Yi.d/Math.max(1,n.d)),Fe==="map"){let s=n.a-Yi.a;Math.abs(s)<1&&(Ae.yaw+=s)}Yi=n;return}if(!Jt)return;let e=i.clientX-Jt.x,t=i.clientY-Jt.y;if(Jt.moved+=Math.abs(e)+Math.abs(t),Jt.x=i.clientX,Jt.y=i.clientY,!(Jt.moved<7))if(Jt.drag){let n=new L,s=Jt.drag;if(ca(i),!kt.ray.intersectPlane(s.plane,n))return;let r=di===2?1:di===1?.5:0,a=ia(n.x-s.from.x,r),o=ia(n.y-s.from.y,r);if(a===s.mx&&o===s.my)return;s.mx=a,s.my=o,Ce=s.before.map(l=>ht.has(l.i)?{...l,x:l.x+a,y:l.y+o}:l),le.sync(Em()),es()}else Jt.pan?ed(e,t):(Ae.yaw-=e*.0052,Ae.pitch=Math.max(Fe==="map"?.16:.03,Math.min(1.55,Ae.pitch+t*.0052)))});function Vm(i){if(Re)return HM(i);if(!ir.delete(i.pointerId))return;if(Yi){ir.size||(Yi=null);return}let e=Jt;if(Jt=null,!(!e||i.type==="pointercancel")){if(e.moved<7){if(e.tap)if(Fe==="map"){ca(i);let t=_e.pick(kt.ray);t&&ra(t.x,t.y)}else MM(i)}else if(e.drag){let t=Ce;Ce=e.drag.before,Kn(t)}uo()}}fi.addEventListener("pointerup",Vm);fi.addEventListener("pointercancel",Vm);fi.addEventListener("pointerleave",()=>{Fc=null,Kt&&(Kt.visible=!1,le.dirty=!0)});fi.addEventListener("wheel",i=>{if(i.preventDefault(),Re){if(it){let e=oa(),t=e.indexOf(it);Wc(e[(t+Math.sign(i.deltaY)+e.length)%e.length])}return}Fe!=="home"&&Gm(Math.exp(Math.sign(i.deltaY)*.14))},{passive:!1});addEventListener("keydown",i=>{let e=i.ctrlKey||i.metaKey;if(e&&i.code==="KeyK"&&!Re&&le)return i.preventDefault(),document.querySelector("dialog[open]")?null:Vc();if(Fe==="home"||!Fe||document.querySelector("dialog[open]")||i.target.closest?.("input,textarea,select"))return;At.add(i.code);let t=Le.keys;if(Re)return OM(i);if(Fe==="map"){i.code==="Escape"&&bn(na?"studio":"home",!0);return}let n={[t.walk]:md,[t.focus]:fo,[t.top]:od.top,[t.measure]:()=>wt("measure"),[t.up]:ws.up,[t.down]:ws.down,[t.turn]:()=>id(i.shiftKey?-15:90),Escape:()=>{ht.clear(),wt("select")},Delete:Zu,Backspace:Zu},r=(e?{KeyZ:()=>i.shiftKey?Qr(ji,hi):Qr(hi,ji),KeyY:()=>Qr(ji,hi),KeyD:Am,KeyA:()=>{wt("select"),ht=new Set(Ce.map(a=>a.i)),es(),Rs()},KeyS:()=>{Qi(!0),ct(N("kept"))}}:n)[i.code];r&&(i.preventDefault(),r()),e&&At.clear()});addEventListener("keyup",i=>At.delete(i.code));addEventListener("blur",()=>At.clear());addEventListener("pagehide",()=>{Fe==="studio"&&Qi()});var On={x:0,y:0,id:null},DM=new L(0,0,-1),Un=new L,UM=new L,FM=new L(0,0,1),qn=new L,xm=new L,aa=()=>_e&&_e.root.visible&&De.site;function ta(i,e,t){if(!aa())return 0;let n=_e.ground(i,e,t);for(let[,s]of _e.boxes(i,e))s>n&&s<=t+.1&&(n=s);return n}var Ji=null;function md(){wt("select"),ht.clear(),es(),pd();let i=Ii;Ii=!1,le.sync(Ce);let e=Math.min(Ae.dist,16),t=new L(Ae.at.x+Math.cos(Ae.yaw)*e,Ae.at.y+Math.sin(Ae.yaw)*e,0);Re={p:t,vz:0,yaw:Ae.yaw+Math.PI,pitch:-.12,cut:i,open:new Set,fingers:new Map,face:Ae.yaw+Math.PI,third:Le.third,fly:!1,speed:0,lamps:new ke(0,0)},t.z=vd(t.x,t.y,Math.max(Zn*pi,0)+6,400)??0,Ji??=new Ac(Le.accent),Ji.band.color.set(Le.accent),le.scene.add(Ji.root),document.body.classList.toggle("touch",rr),W("#studio").hidden=!0,W("#walk-ui").hidden=!1,le.lines.visible=!1,po(),gd()}var gd=()=>{rr||fi.requestPointerLock?.()?.catch?.(()=>{})};function xd(){let i=Re;Re=null,Ii=i.cut,On.x=On.y=0,At.clear(),document.body.classList.remove("choosing"),document.pointerLockElement&&document.exitPointerLock(),le.scene.remove(Ji.root),wt("select"),W("#studio").hidden=!1,W("#walk-ui").hidden=!0,le.lines.visible=!0,Ae.at.x=i.p.x,Ae.at.y=i.p.y;let e=i.fly?vd(i.p.x,i.p.y,i.p.z+.5,2e3)??0:i.p.z;Oc(Math.max(0,Math.round(e/pi))),Ae.at.z=e+1.6,Xe.at.copy(Ae.at),Ae.dist=Math.min(Ae.dist,40),_e&&De.site&&_e.lampsNear(De.site.x,De.site.y),mi(!1)}document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Re&&!Re.choosing&&!rr&&xd()});W("#walk-out").addEventListener("click",xd);function Wm(){if(Re.choosing)return yd();Re.choosing=!0,At.clear(),document.body.classList.add("choosing"),W("#studio").hidden=!1,sd(),document.pointerLockElement&&document.exitPointerLock()}function yd(){Re.choosing=!1,document.body.classList.remove("choosing"),W("#studio").hidden=!0,po(),gd()}var oa=()=>on.get("hot",["floor4","wall4","wall_window","wall_door","door","stairs","fade_m","crate"]).filter(ho).slice(0,8);function Xm(i){let e=oa();e.includes(i)||(e.unshift(i),on.set("hot",e.slice(0,8)))}function po(){W("#hot").innerHTML=oa().map((i,e)=>{let t=Es.indexOf(i);return`<button data-hot="${i}" aria-pressed="${i===it}" aria-label="${Jn(Xi(st[i]))}">${t<0?`<small>${Jn(i.slice(1,14))}</small>`:`<i style="background-position:calc(var(--t)*-${t%10}) calc(var(--t)*-${Math.floor(t/10)})"></i>`}<b>${e+1}</b></button>`}).join(""),W("#held").textContent=it?Xi(st[it]):"",er("#walk-ui [data-play]").forEach(i=>{let e=i.dataset.play;i.innerHTML=Js(e==="place"?"check":e),i.setAttribute("aria-label",N(Zs[e][0])),i.hidden=(e==="place"||e==="turn")&&!it})}var Wc=i=>{wt.kept=0,it===i?wt("select"):wt("place",i),po()};W("#hot").addEventListener("click",i=>{let e=i.target.closest("[data-hot]")?.dataset.hot;e&&Re&&Wc(e)});var Zs={place:["put",()=>Ym()],turn:["turn",()=>{Pi=(Pi+90)%360}],erase:["del",()=>{let i=ym();i&&Kn(Ce.filter(e=>e.i!==i.i))}],copy:["pickUp",()=>{let i=ym();i&&(ui=i.f||ui,Pi=i.r,Xm(i.p),wt.kept=1,wt("place",i.p),po())}],pieces:["chooser",Wm],fly:["fly",()=>{Re.fly=!Re.fly,Re.vz=0,ct(N(Re.fly?"flyOn":"flyOff"))}],person:["person",()=>{Re.third=Le.third=!Re.third,Jr()}],up:["jump",()=>{Re.jump=!0}]};W("#walk-ui").addEventListener("pointerdown",i=>{let e=i.target.closest("[data-play]")?.dataset.play;e&&Re&&(i.preventDefault(),Zs[e][1](),e==="up"&&(Re.rise=!0))});addEventListener("pointerup",()=>{Re&&(Re.rise=!1)});function OM(i){let e=i.code,t=Le.keys,n=e.match(/^Digit([1-8])$/)?.[1];if(Re.choosing){(e==="Escape"||e==="KeyQ")&&yd();return}if(n&&oa()[n-1])return Wc(oa()[n-1]);if(e==="Space")return i.preventDefault(),Zs.up[1]();if(e===t.door)return _d();if(i.ctrlKey&&e==="KeyZ"||e==="KeyZ")return Qr(hi,ji);let s={[t.turn]:()=>{Pi=(Pi+(i.shiftKey?15:90))%360},KeyX:Zs.erase[1],KeyG:Zs.copy[1],KeyQ:Wm,KeyF:Zs.fly[1],KeyV:Zs.person[1],KeyC:()=>{let[r,a]=_e&&De.site?_e.toWorld(Re.p.x,Re.p.y):[Re.p.x,Re.p.y];bs(`vector4(${r.toFixed(2)}, ${a.toFixed(2)}, ${(Re.p.z+(De.site?.z||0)).toFixed(2)}, ${((Re.yaw/As-90+(De.site?.h||0))%360+360).toFixed(1)%360})`)},Escape:xd}[e];s&&(i.preventDefault(),s())}function qm(){kt.setFromCamera(Yu.set(0,0),le.camera);let i=kt.ray.origin,e=kt.ray.direction,t=Re.third?Math.max(0,i.distanceTo(qn)-.2):0,n=t+16;kt.near=t,kt.far=n;let s=le.hit(kt);kt.near=0,kt.far=1/0;let r=s?s.distance:n;for(let a=t;a<r;a+=.14){if(Mt.copy(i).addScaledVector(e,a),Mt.z<=ta(Mt.x,Mt.y,Mt.z+1.2)+.005)return{point:new L(Mt.x,Mt.y,ta(Mt.x,Mt.y,Mt.z+1.2)),up:!0};if(aa()&&_e.boxes(Mt.x,Mt.y).some(([o,l])=>Mt.z>o&&Mt.z<l))return null}return s?{point:s.point,up:s.normal.z>.7,o:s.o}:null}var ym=()=>qm()?.o;function $m(){let i=qm();if(!i)return null;let e=st[it],t=Ju.has(e.cat)&&!["lamp","bollard","fence"].includes(it),n=di===2?t?e.max[0]-e.min[0]<3&&e.cat==="walls"?1:2:.25:di===1?.5:0,s=Math.round(i.point.z*200)/200;if(t||vs[it]||["ceiling","ring","beam"].includes(it)){let r=14;for(let a of Ce)if(Ju.has(st[a.p].cat)){let o=Math.hypot(a.x-i.point.x,a.y-i.point.y);if(o<r){let l=a.z+Math.round((i.point.z-a.z)/pi)*pi;Math.abs(l-i.point.z)<1.5&&(r=o,s=l)}}}if(di&&vs[it]){let r=it==="garage"||it==="gate"?"wall_wide":"wall_door",a=null,o=2.6;for(let l of Ce)if(l.p===r&&i.point.z-l.z>-.5&&i.point.z-l.z<3.4){let c=Math.hypot(l.x-i.point.x,l.y-i.point.y);c<o&&(o=c,a=l)}if(a)return{x:a.x,y:a.y,z:a.z,r:a.r}}return["ceiling","ring","beam"].includes(it)&&(s+=3.2),{x:ia(i.point.x,n),y:ia(i.point.y,n),z:s,r:Pi}}function Ym(){if(!it)return _d();let i=$m();!i||Ce.some(e=>e.p===it&&Math.abs(e.x-i.x)+Math.abs(e.y-i.y)+Math.abs(e.z-i.z)<.02&&e.r===i.r)||Kn([...Ce,la({p:it,f:ui,...i})])}function BM(i){if(!Re.open.has(i.i))return i;let[e,,t,n]=vs[i.p],s=i.r*As,r=n?-.5:e,a=n?.5:0;return{...i,x:i.x+r*Math.cos(s)-a*Math.sin(s),y:i.y+r*Math.sin(s)+a*Math.cos(s),z:i.z+t,r:i.r+n}}function _d(){let i=null,e=2.6;for(let t of Ce)if(vs[t.p]){let n=Math.hypot(t.x-Re.p.x,t.y-Re.p.y,t.z-Re.p.z);n<e&&(e=n,i=t)}return i?(Re.open.has(i.i)?Re.open.delete(i.i):Re.open.add(i.i),le.sync(Ce.map(BM)),!0):!1}var _m=(i,e,t)=>{t*=Le.sens,Re.yaw-=i*t,Re.pitch=Math.max(-1.35,Math.min(1.4,Re.pitch-e*t*(Le.invert?-1:1)))};function zM(i){if(i.pointerType!=="touch"){if(!document.pointerLockElement&&!rr)return gd();i.button===0&&Ym(),i.button===2&&Wc(it||oa()[0]);return}Re.fingers.set(i.pointerId,{x:i.clientX,y:i.clientY,m:0})}function kM(i){if(document.pointerLockElement)return _m(i.movementX,i.movementY,.0022);let e=Re.fingers.get(i.pointerId);if(e){let t=i.clientX-e.x,n=i.clientY-e.y;e.m+=Math.abs(t)+Math.abs(n),_m(t,n,.006),e.x=i.clientX,e.y=i.clientY}}function HM(i){let e=Re.fingers.get(i.pointerId);Re.fingers.delete(i.pointerId),e&&e.m<7&&_d()}var sr=W("#stick");sr.addEventListener("pointerdown",i=>{sr.setPointerCapture(i.pointerId),On.id=i.pointerId,Zm(i)});sr.addEventListener("pointermove",i=>{i.pointerId===On.id&&Zm(i)});for(let i of["pointerup","pointercancel"])sr.addEventListener(i,()=>{On.id=null,On.x=On.y=0,sr.firstElementChild.style.translate=""});function Zm(i){let e=sr.getBoundingClientRect(),t=(i.clientX-e.left-e.width/2)/44,n=(i.clientY-e.top-e.height/2)/44,s=Math.max(1,Math.hypot(t,n));On.x=t/s,On.y=n/s,sr.firstElementChild.style.translate=`${On.x*36}px ${On.y*36}px`}function kc(i,e,t,n,s){kt.set(UM.set(i,e,t),n),kt.far=s;let r=le.hit(kt);return kt.far=1/0,r}function vd(i,e,t,n){let s=ta(i,e,t),r=kc(i,e,t,DM,n);return r&&r.point.z>s?r.point.z:t-n<=s?s:null}function vm(i,e){let t=Math.hypot(i,e);if(t<1e-5)return!1;Un.set(i/t,e/t,0);let n=Un.clone(),s=-n.y*.22,r=n.x*.22,a=Re.p;if(aa()&&(_e.boxes(a.x+i,a.y+e,.32).some(([o,l])=>o<a.z+1.7&&l>a.z+.5)&&!_e.boxes(a.x,a.y,.3).some(([o,l])=>o<a.z+1.7&&l>a.z+.5)||!Re.fly&&_e.ground(a.x+n.x*.5,a.y+n.y*.5,a.z+1.5)-a.z>1.1))return!0;for(let o of[.62,1.5])for(let l of[-1,1]){let c=kc(a.x+s*l,a.y+r*l,a.z+o,n,t+.32);if(c&&Math.abs(c.normal.z)<.62)return!0}return!1}function GM(i){let e=Re,t=e.choosing,n=t?0:(At.has("KeyW")||At.has("ArrowUp"))-(At.has("KeyS")||At.has("ArrowDown"))-On.y,s=t?0:(At.has("KeyD")||At.has("ArrowRight"))-(At.has("KeyA")||At.has("ArrowLeft"))+On.x,r=Math.max(1,Math.hypot(n,s)),a=At.has("ShiftLeft")||At.has("ShiftRight"),o=(e.fly?a?90:22:a?8:4.4)*Le.speed*i/r,l=Math.cos(e.yaw),c=Math.sin(e.yaw),h=Mt.copy(e.p).clone(),u=(n*l+s*c)*o,d=(n*c-s*l)*o;if(u&&!vm(u,0)&&(e.p.x+=u),d&&!vm(0,d)&&(e.p.y+=d),e.fly)e.p.z+=(At.has("Space")||e.rise?1:0)*o*r*.7+Math.sin(e.pitch)*n*o*.8,e.p.z=Math.max(ta(e.p.x,e.p.y,e.p.z+.6),Math.min(1400,e.p.z)),e.air=!0;else{let _=vd(e.p.x,e.p.y,e.p.z+.55,.55+Math.max(.5,-e.vz*i+.05));if(_!==null&&e.vz<=0&&e.p.z-_<(e.air?.05-e.vz*i:.5))e.p.z=_,e.vz=0,e.air=!1,e.jump&&(e.vz=5.2,e.air=!0);else{e.air=!0,e.vz=Math.max(-60,e.vz-15*i),e.vz>0&&kc(e.p.x,e.p.y,e.p.z+1.6,FM,e.vz*i+.25)&&(e.vz=0),e.p.z+=e.vz*i;let T=ta(e.p.x,e.p.y,e.p.z+2.5);e.p.z<T&&(e.p.z=T,e.vz=0,e.air=!1)}}e.jump=!1,e.eye=e.eye===void 0||e.fly||Math.abs(e.eye-e.p.z)>1.2?e.p.z:e.eye+(e.p.z-e.eye)*Math.min(1,i*16);let f=Math.hypot(e.p.x-h.x,e.p.y-h.y)/Math.max(i,.001),m=it||!f||f<.3?it?e.yaw:e.face:Math.atan2(e.p.y-h.y,e.p.x-h.x);e.face+=Math.atan2(Math.sin(m-e.face),Math.cos(m-e.face))*Math.min(1,i*11),Ji.root.visible=e.third,Ji.root.position.set(e.p.x,e.p.y,e.eye),Ji.root.rotation.z=e.face,Ji.move(i,f,e.air,e.fly,e.pitch,!!it);let y=Math.cos(e.pitch),p=Math.sin(e.pitch);if(Un.set(l*y,c*y,p),qn.set(e.p.x,e.p.y,e.eye+(e.third?1.62:1.68)),e.third){let _=innerWidth<innerHeight?.3:.62,T=3.5,M=c*_,E=-l*_,S=T;xm.copy(Un).negate();let x=kc(qn.x+M,qn.y+E,qn.z,xm.clone(),T);x&&(S=Math.max(.3,x.distance-.25));for(let v=.3;v<S;v+=.3){let C=qn.x+M-Un.x*v,A=qn.y+E-Un.y*v,U=qn.z-Un.z*v;if(U<ta(C,A,U+1)+.25||aa()&&_e.boxes(C,A,.2).some(([O,P])=>U>O&&U<P)){S=Math.max(.25,v-.3);break}}e.k=e.k===void 0||S<e.k?S:e.k+(S-e.k)*Math.min(1,i*6),Ji.root.visible=e.k>.7,le.camera.position.set(qn.x+M-Un.x*e.k,qn.y+E-Un.y*e.k,qn.z-Un.z*e.k)}else le.camera.position.copy(qn);if(le.camera.lookAt(le.camera.position.x+Un.x,le.camera.position.y+Un.y,le.camera.position.z+Un.z),le.camera.updateMatrixWorld(),Kt){let _=t?null:$m();Kt.visible=!!_,_&&(Kt.position.set(_.x,_.y,_.z),Kt.rotation.z=_.r*As)}let g=performance.now();if(g-(e.said||0)>700)if(e.said=g,aa()){let[_,T]=_e.toWorld(e.p.x,e.p.y),M=e.p.z+De.site.z,E=_e.d.mlo.find(x=>Math.hypot(x[2]-_,x[3]-T)<22&&Math.abs(x[4]-M)<14),S=_e.describe(_,T);W("#place").innerHTML=`<b>${Jn(E?E[1]||E[0]:S.street)}</b>${E?`MLO ${Jn(E[0])}`:Jn(S.zone)}<br>${_.toFixed(1)}, ${T.toFixed(1)}, ${M.toFixed(1)}`,Math.hypot(e.p.x-e.lamps.x,e.p.y-e.lamps.y)>160&&(e.lamps.set(e.p.x,e.p.y),_e.lampsNear(_,T))}else W("#place").textContent=`${e.p.x.toFixed(1)}, ${e.p.y.toFixed(1)}, ${e.p.z.toFixed(1)}`}async function Md(i){Fe!=="studio"&&await tr(i||(_e?Kr(195,-935):null)),Object.assign(Xe,Ae),md()}var Mm=0,Sm=0;function VM(i,e){let t=W("#home"),n=Math.max(0,Math.min(Zi.length-1,t.scrollTop/Math.max(1,innerHeight))),s=Math.min(Zi.length-2,Math.floor(n)),r=n-s,a=r*r*(3-2*r),o=Zi[s],l=Zi[s+1],c=(d,f)=>d+(f-d)*a,h=innerWidth<innerHeight?1.5:1;Lc()||(Mm+=i*.022);let u=d=>d.at[0]+(d===Zi[1]?h>1?-2300:Wt.rtl?-4400:0:0);if(Ae.at.set(c(u(o),u(l)),c(o.at[1],l.at[1]),c(o.at[2],l.at[2])),Ae.yaw=c(o.yaw,l.yaw)+Math.sin(Mm)*.9,Ae.pitch=c(o.pitch,l.pitch)+(h>1?.16:0),Ae.dist=Math.exp(c(Math.log(o.dist),Math.log(l.dist)))*h,_e&&e-Sm>500&&t.scrollTop<innerHeight*.6){Sm=e;let d=le.camera.position,f=_e.describe(d.x,d.y);W("#where").innerHTML=`<b>${Jn(f.water?f.zone:f.street)}</b>${f.water?"":Jn(f.zone)+"<br>"}${d.x.toFixed(1)}, ${d.y.toFixed(1)}, ${d.z.toFixed(1)}`}}function WM(i,e){let t=(At.has("KeyD")||At.has("ArrowRight"))-(At.has("KeyA")||At.has("ArrowLeft")),n=(At.has("KeyW")||At.has("ArrowUp"))-(At.has("KeyS")||At.has("ArrowDown"));(t||n)&&ed(-t*i*620,n*i*620),Fe==="home"&&VM(i,e),Fe==="map"&&(Ae.at.z=Math.max(0,_e.height(Ae.at.x,Ae.at.y)));let s=Lc()?1:1-Math.exp(-i*(Fe==="home"?2.6:Fe==="map"?7:16)),r=Xe.yaw+Xe.pitch+Xe.at.x+Xe.at.y+Xe.at.z,a=Xe.dist;Xe.at.lerp(Ae.at,s),Xe.yaw+=(Ae.yaw-Xe.yaw)*s,Xe.pitch+=(Ae.pitch-Xe.pitch)*s,Xe.dist*=Math.pow(Ae.dist/Xe.dist,s),Math.abs(r-(Xe.yaw+Xe.pitch+Xe.at.x+Xe.at.y+Xe.at.z))+Math.abs(a/Xe.dist-1)>1e-5&&(le.dirty=!0);let o=Math.cos(Xe.pitch),l=Xe.at.x+Math.cos(Xe.yaw)*o*Xe.dist,c=Xe.at.y+Math.sin(Xe.yaw)*o*Xe.dist,h=_e?Fe==="studio"?(aa()?_e.ground(l,c,1e4):0)+.6:Math.max(0,_e.height(l,c))+40:.4;le.camera.position.set(l,c,Math.max(h,Xe.at.z+Math.sin(Xe.pitch)*Xe.dist)),le.camera.lookAt(Xe.at)}var Ic=0,Xu=0,qu=0,bm=0;function Sd(){let i=Fe==="studio",e=Re?6:Xe.dist;le.lines.material.uniforms.c.value.set(Xe.at.x,Xe.at.y),le.scale(i?_e?.root.visible?42e-5:.0042:Math.min(22e-5,.12/e),Re?.08:i?Math.min(1.2,Math.max(.12,e*.02)):Math.max(4,e*.03)),le.render(Re?Re.p:Xe.at,Re?40:i?Xe.dist:60)}function Jm(i){if(requestAnimationFrame(Jm),document.hidden||Re&&+Le.cap&&i-Ic<1e3/Le.cap-3||Ks()===0&&Fe==="home"&&i-Ic<30)return;let t=Math.min(.05,(i-Ic)/1e3);Ic=i,Re?GM(t):WM(t,i);let n=_e?.root.visible&&Le.cars&&!Lc()&&Fe!=="studio";if(_e&&(le.dirty||n||Re)&&(le.camera.updateMatrixWorld(),_e.update(Lc()?0:t,le.camera,Fe==="studio"?[900,2200,5200][Ks()]:Math.max([2600,6e3,12e3][Ks()],Xe.dist*(Ks()?1.5:1.1)))),(le.dirty||Re||n)&&(le.dirty=!1,Sd(),Fe==="map"&&_e&&TM(),Ci?.b&&(Mt.copy(Ci.a).add(Ci.b).multiplyScalar(.5).project(le.camera),W("#ruler").style.transform=`translate(${(Mt.x+1)/2*innerWidth}px,${(1-Mt.y)/2*innerHeight}px) translate(-50%,-50%)`)),Xu++,i-qu>500){let s=Math.round(Xu*1e3/(i-qu));W("#fps").textContent=s+" FPS",Le.quality==="auto"&&n&&s<24&&++bm===8&&(le.renderer.setPixelRatio(Math.max(.75,le.renderer.getPixelRatio()*.7)),le.size(innerWidth,innerHeight),bm=3),Xu=0,qu=i}}function Ss(){document.documentElement.style.setProperty("--accent",Le.accent),document.documentElement.style.setProperty("--ui",Le.ui),W("#fps").hidden=!Le.fps,le&&(le.fov=Le.fov,le.quality(Ks()),le.size(innerWidth,innerHeight),Fn&&es())}async function XM(){let i=W("#bar"),e=a=>{W("#load-text").textContent=N(a),W("#load i").hidden=!0};Wt.now=$s[Le.lang]?Le.lang:"en",document.documentElement.dir=Wt.rtl?"rtl":"ltr",Ss();try{if(!document.createElement("canvas").getContext("webgl2"))return e("gl")}catch{return e("gl")}let t=Yp(ci).catch(()=>null);try{Mn=await $p(ci,a=>i.style.scale=a*.8+" 1")}catch{return e("net")}st=Mn.pieces,Es=Object.keys(st),Mn.slots.Q="marker",Mn.mats.marker=new $t({color:15922422,transparent:!0,opacity:.55,roughness:.4,depthWrite:!1});try{le=new _c(fi,Mn,Ks()===0)}catch{return e("gl")}let n=await t;n&&(_e=new vc(n,le,Ks()),le.attach(_e),hd()),i.style.scale="1 1",addEventListener("resize",()=>le.size(innerWidth,innerHeight)),Ss(),Bc();let s=localStorage.getItem("build");if(s){try{let a=JSON.parse(s);a.objects.length&&await qi.put({id:crypto.randomUUID(),name:sa(a.name),at:Date.now(),count:a.objects.length,thumb:"",data:a})}catch{}localStorage.removeItem("build")}W("#nav").hidden=!1,bn("home"),Object.assign(Xe,{yaw:Zi[0].yaw-.4,pitch:.9,dist:5200}),Xe.at.set(...Zi[0].at);let r=await EM();r&&await Ts(r),Ys.forEach(a=>Bm(a).catch(()=>{})),requestAnimationFrame(Jm),setTimeout(()=>{W("#load").style.opacity=0,setTimeout(()=>W("#load").remove(),500)},200),n||ct(N("mapFail"))}XM();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
