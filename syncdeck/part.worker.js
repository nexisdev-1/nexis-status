var Gd=Object.defineProperty;var gu=(o,t)=>{for(var e in t)Gd(o,e,{get:t[e],enumerable:!0})};var ih=1;var rh=3,Tn=0,Ci=1,Lr=2;var sh=1;var oh=100;var ah=204,lh=205;var rl=0,sl=1,ol=2,Js=3,al=4,ll=5,cl=6,ul=7,El=0,ch=1,uh=2;var Rl=1,Il=2,Cl=3,ql=4,Pl=5,Ll=6,Nl=7;var Dl=300;var hh=302;var hl=1e3,cr=1001,fl=1002,Le=1003;var fh=1006;var dh=1008;var Nr=1009,Mo=1010,Ul=1011,Bl=1012,qi=1013,an=1014,ye=1015;var Ye=1023;var Fl=1028,bo=1029,Ol=1030,Dr=1031;var Ur=1033;var dr=2300,$s=2301,Xs=2302,dl=2303,pl=2400,ml=2401,gl=2402;var zl="",_e="srgb",xl="srgb-linear",_l="linear",Ys="srgb";var Zs=7680;var ph=519;var mh=35044;var gn=2e3,Ks=2001;function Hd(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function xu(o,t){let e=o.length;for(o.push(t);e>0;){let n=e-1>>1;if(o[n]<=t)break;o[e]=o[n],e=n}o[e]=t}function _u(o){let t=o[0],e=o.pop(),n=o.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&o[r+1]<o[r]&&r++,!(o[r]>=e));)o[i]=o[r],i=r;return o[i]=e,t}var Wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wd.Float16Array=Float16Array);function Xd(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function yl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var yu={},Qs=null;function gh(o){let t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Bt(...o){o=gh(o);let t="THREE."+o.shift();if(Qs)Qs("warn",t,...o);else{let e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function Pt(...o){o=gh(o);let t="THREE."+o.shift();if(Qs)Qs("error",t,...o);else{let e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function xn(...o){let t=o.join(" ");t in yu||(yu[t]=!0,Bt(...o))}var Yd={[rl]:rl,[ol]:cl,[al]:al,[Js]:ll,[sl]:sl,[cl]:ol,[ul]:ul,[ll]:Js},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var A2=Math.PI/180,Zd=180/Math.PI;function Pi(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[o&255]+Jt[o>>8&255]+Jt[o>>16&255]+Jt[o>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[e&63|128]+Jt[e>>8&255]+"-"+Jt[e>>16&255]+Jt[e>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function ft(o,t,e){return Math.max(t,Math.min(e,o))}function Jd(o,t){return(o%t+t)%t}function Ia(o,t,e){return(1-e)*o+e*t}function Vl(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/e,-1)}function Kd(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*e)}var Y=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ft(this.x,t.x,e.x),this.y=ft(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ft(this.x,t,e),this.y=ft(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],m=r[s+0],g=r[s+1],x=r[s+2],y=r[s+3];if(d!==y||l!==m||c!==g||h!==x){let S=l*m+c*g+h*x+d*y;S<0&&(m=-m,g=-g,x=-x,y=-y,S=-S);let w=1-a;if(S<.9995){let v=Math.acos(S),p=Math.sin(v);w=Math.sin(w*v)/p,a=Math.sin(a*v)/p,l=l*w+m*a,c=c*w+g*a,h=h*w+x*a,d=d*w+y*a}else{l=l*w+m*a,c=c*w+g*a,h=h*w+x*a,d=d*w+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,s){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[s],m=r[s+1],g=r[s+2],x=r[s+3];return t[e]=a*x+h*d+l*g-c*m,t[e+1]=l*x+h*m+c*d-a*g,t[e+2]=c*x+h*g+a*m-l*d,t[e+3]=h*x-a*d-l*m-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),m=l(n/2),g=l(i/2),x=l(r/2);switch(s){case"XYZ":this._x=m*h*d+c*g*x,this._y=c*g*d-m*h*x,this._z=c*h*x+m*g*d,this._w=c*h*d-m*g*x;break;case"YXZ":this._x=m*h*d+c*g*x,this._y=c*g*d-m*h*x,this._z=c*h*x-m*g*d,this._w=c*h*d+m*g*x;break;case"ZXY":this._x=m*h*d-c*g*x,this._y=c*g*d+m*h*x,this._z=c*h*x+m*g*d,this._w=c*h*d-m*g*x;break;case"ZYX":this._x=m*h*d-c*g*x,this._y=c*g*d+m*h*x,this._z=c*h*x-m*g*d,this._w=c*h*d+m*g*x;break;case"YZX":this._x=m*h*d+c*g*x,this._y=c*g*d+m*h*x,this._z=c*h*x-m*g*d,this._w=c*h*d-m*g*x;break;case"XZY":this._x=m*h*d-c*g*x,this._y=c*g*d-m*h*x,this._z=c*h*x+m*g*d,this._w=c*h*d+m*g*x;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],m=n+a+d;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(s-i)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(h-l)/g,this._x=.25*g,this._y=(i+s)/g,this._z=(r+c)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-c)/g,this._x=(i+s)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(s-i)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ft(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+s*a+i*c-r*l,this._y=i*h+s*l+r*a-n*c,this._z=r*h+s*c+n*l-i*a,this._w=s*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,s=-s,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,l=t.w,c=2*(s*i-a*n),h=2*(a*e-r*i),d=2*(r*n-s*e);return this.x=e+l*c+s*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ft(this.x,t.x,e.x),this.y=ft(this.y,t.y,e.y),this.z=ft(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ft(this.x,t,e),this.y=ft(this.y,t,e),this.z=ft(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*s-n*l,this.z=n*a-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new C,vu=new ve,ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,l,c)}set(t,e,n,i,r,s,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],m=n[2],g=n[5],x=n[8],y=i[0],S=i[3],w=i[6],v=i[1],p=i[4],u=i[7],_=i[2],f=i[5],I=i[8];return r[0]=s*y+a*v+l*_,r[3]=s*S+a*p+l*f,r[6]=s*w+a*u+l*I,r[1]=c*y+h*v+d*_,r[4]=c*S+h*p+d*f,r[7]=c*w+h*u+d*I,r[2]=m*y+g*v+x*_,r[5]=m*S+g*p+x*f,r[8]=m*w+g*u+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*a*c-n*r*h+n*a*l+i*r*c-i*s*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*s-a*c,m=a*l-h*r,g=c*r-s*l,x=e*d+n*m+i*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(i*c-h*n)*y,t[2]=(a*n-i*s)*y,t[3]=m*y,t[4]=(h*e-i*l)*y,t[5]=(i*r-a*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(s*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*a)+s+t,-i*c,i*l,-i*(-c*s+l*a)+a+e,0,0,1),this}scale(t,e){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qa.makeScale(t,e)),this}rotate(t){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qa=new ht,Su=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let o={enabled:!0,workingColorSpace:xl,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===Ys&&(i.r=rn(i.r),i.g=rn(i.g),i.b=rn(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ys&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zl?_l:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[xl]:{primaries:t,whitePoint:n,transfer:_l,toXYZ:Su,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:Ys,toXYZ:Su,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),o}var ue=Qd();function rn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function pi(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var ei,js=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ei===void 0&&(ei=yl("canvas")),ei.width=t.width,ei.height=t.height;let i=ei.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=rn(r[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rn(e[n]/255)*255):e[n]=rn(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,to=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(Pa(i[s].image)):r.push(Pa(i[s]))}else r=Pa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pa(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?js.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var tp=0,La=new C,On=class o extends _n{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=cr,i=cr,r=fh,s=dh,a=Ye,l=Nr,c=o.DEFAULT_ANISOTROPY,h=zl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Pi(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hl:t.x=t.x-Math.floor(t.x);break;case cr:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hl:t.y=t.y-Math.floor(t.y);break;case cr:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Dl;On.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ft(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],g=l[5],x=l[9],y=l[2],S=l[6],w=l[10];if(Math.abs(h-m)<.01&&Math.abs(d-y)<.01&&Math.abs(x-S)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+y)<.1&&Math.abs(x+S)<.1&&Math.abs(c+g+w-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let p=(c+1)/2,u=(g+1)/2,_=(w+1)/2,f=(h+m)/4,I=(d+y)/4,T=(x+S)/4;return p>u&&p>_?p<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(p),i=f/n,r=I/n):u>_?u<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(u),n=f/i,r=T/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=I/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((S-x)*(S-x)+(d-y)*(d-y)+(m-h)*(m-h));return Math.abs(v)<.001&&(v=1),this.x=(S-x)/v,this.y=(d-y)/v,this.z=(m-h)/v,this.w=Math.acos((c+g+w-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ft(this.x,t.x,e.x),this.y=ft(this.y,t.y,e.y),this.z=ft(this.z,t.z,e.z),this.w=ft(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ft(this.x,t,e),this.y=ft(this.y,t,e),this.z=ft(this.z,t,e),this.w=ft(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ot=class o{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,s,a,l,c,h,d,m,g,x,y,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,l,c,h,d,m,g,x,y,S)}set(t,e,n,i,r,s,a,l,c,h,d,m,g,x,y,S){let w=this.elements;return w[0]=t,w[4]=e,w[8]=n,w[12]=i,w[1]=r,w[5]=s,w[9]=a,w[13]=l,w[2]=c,w[6]=h,w[10]=d,w[14]=m,w[3]=g,w[7]=x,w[11]=y,w[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ni.setFromMatrixColumn(t,0).length(),r=1/ni.setFromMatrixColumn(t,1).length(),s=1/ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let m=s*h,g=s*d,x=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=g+x*c,e[5]=m-y*c,e[9]=-a*l,e[2]=y-m*c,e[6]=x+g*c,e[10]=s*l}else if(t.order==="YXZ"){let m=l*h,g=l*d,x=c*h,y=c*d;e[0]=m+y*a,e[4]=x*a-g,e[8]=s*c,e[1]=s*d,e[5]=s*h,e[9]=-a,e[2]=g*a-x,e[6]=y+m*a,e[10]=s*l}else if(t.order==="ZXY"){let m=l*h,g=l*d,x=c*h,y=c*d;e[0]=m-y*a,e[4]=-s*d,e[8]=x+g*a,e[1]=g+x*a,e[5]=s*h,e[9]=y-m*a,e[2]=-s*c,e[6]=a,e[10]=s*l}else if(t.order==="ZYX"){let m=s*h,g=s*d,x=a*h,y=a*d;e[0]=l*h,e[4]=x*c-g,e[8]=m*c+y,e[1]=l*d,e[5]=y*c+m,e[9]=g*c-x,e[2]=-c,e[6]=a*l,e[10]=s*l}else if(t.order==="YZX"){let m=s*l,g=s*c,x=a*l,y=a*c;e[0]=l*h,e[4]=y-m*d,e[8]=x*d+g,e[1]=d,e[5]=s*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*d+x,e[10]=m-y*d}else if(t.order==="XZY"){let m=s*l,g=s*c,x=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=m*d+y,e[5]=s*h,e[9]=g*d-x,e[2]=x*d-g,e[6]=a*h,e[10]=y*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let i=this.elements;return le.subVectors(t,e),le.lengthSq()===0&&(le.z=1),le.normalize(),dn.crossVectors(n,le),dn.lengthSq()===0&&(Math.abs(n.z)===1?le.x+=1e-4:le.z+=1e-4,le.normalize(),dn.crossVectors(n,le)),dn.normalize(),ps.crossVectors(le,dn),i[0]=dn.x,i[4]=ps.x,i[8]=le.x,i[1]=dn.y,i[5]=ps.y,i[9]=le.y,i[2]=dn.z,i[6]=ps.z,i[10]=le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],m=n[9],g=n[13],x=n[2],y=n[6],S=n[10],w=n[14],v=n[3],p=n[7],u=n[11],_=n[15],f=i[0],I=i[4],T=i[8],b=i[12],M=i[1],E=i[5],A=i[9],R=i[13],N=i[2],L=i[6],H=i[10],X=i[14],J=i[3],Z=i[7],st=i[11],Q=i[15];return r[0]=s*f+a*M+l*N+c*J,r[4]=s*I+a*E+l*L+c*Z,r[8]=s*T+a*A+l*H+c*st,r[12]=s*b+a*R+l*X+c*Q,r[1]=h*f+d*M+m*N+g*J,r[5]=h*I+d*E+m*L+g*Z,r[9]=h*T+d*A+m*H+g*st,r[13]=h*b+d*R+m*X+g*Q,r[2]=x*f+y*M+S*N+w*J,r[6]=x*I+y*E+S*L+w*Z,r[10]=x*T+y*A+S*H+w*st,r[14]=x*b+y*R+S*X+w*Q,r[3]=v*f+p*M+u*N+_*J,r[7]=v*I+p*E+u*L+_*Z,r[11]=v*T+p*A+u*H+_*st,r[15]=v*b+p*R+u*X+_*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],m=t[10],g=t[14],x=t[3],y=t[7],S=t[11],w=t[15],v=l*g-c*m,p=a*g-c*d,u=a*m-l*d,_=s*g-c*h,f=s*m-l*h,I=s*d-a*h;return e*(y*v-S*p+w*u)-n*(x*v-S*_+w*f)+i*(x*p-y*_+w*I)-r*(x*u-y*f+S*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],s=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(s*h-a*c)-n*(r*h-a*l)+i*(r*c-s*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],m=t[10],g=t[11],x=t[12],y=t[13],S=t[14],w=t[15],v=e*a-n*s,p=e*l-i*s,u=e*c-r*s,_=n*l-i*a,f=n*c-r*a,I=i*c-r*l,T=h*y-d*x,b=h*S-m*x,M=h*w-g*x,E=d*S-m*y,A=d*w-g*y,R=m*w-g*S,N=v*R-p*A+u*E+_*M-f*b+I*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/N;return t[0]=(a*R-l*A+c*E)*L,t[1]=(i*A-n*R-r*E)*L,t[2]=(y*I-S*f+w*_)*L,t[3]=(m*f-d*I-g*_)*L,t[4]=(l*M-s*R-c*b)*L,t[5]=(e*R-i*M+r*b)*L,t[6]=(S*u-x*I-w*p)*L,t[7]=(h*I-m*u+g*p)*L,t[8]=(s*A-a*M+c*T)*L,t[9]=(n*M-e*A-r*T)*L,t[10]=(x*f-y*u+w*v)*L,t[11]=(d*u-h*f-g*v)*L,t[12]=(a*b-s*E-l*T)*L,t[13]=(e*E-n*b+i*T)*L,t[14]=(y*p-x*_-S*v)*L,t[15]=(h*_-d*p+m*v)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,l=t.z,c=r*s,h=r*a;return this.set(c*s+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*s,0,c*l-i*a,h*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,s=e._y,a=e._z,l=e._w,c=r+r,h=s+s,d=a+a,m=r*c,g=r*h,x=r*d,y=s*h,S=s*d,w=a*d,v=l*c,p=l*h,u=l*d,_=n.x,f=n.y,I=n.z;return i[0]=(1-(y+w))*_,i[1]=(g+u)*_,i[2]=(x-p)*_,i[3]=0,i[4]=(g-u)*f,i[5]=(1-(m+w))*f,i[6]=(S+v)*f,i[7]=0,i[8]=(x+p)*I,i[9]=(S-v)*I,i[10]=(1-(m+y))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let s=ni.set(i[0],i[1],i[2]).length(),a=ni.set(i[4],i[5],i[6]).length(),l=ni.set(i[8],i[9],i[10]).length();r<0&&(s=-s),Ee.copy(this);let c=1/s,h=1/a,d=1/l;return Ee.elements[0]*=c,Ee.elements[1]*=c,Ee.elements[2]*=c,Ee.elements[4]*=h,Ee.elements[5]*=h,Ee.elements[6]*=h,Ee.elements[8]*=d,Ee.elements[9]*=d,Ee.elements[10]*=d,e.setFromRotationMatrix(Ee),n.x=s,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,s,a=gn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),m=(e+t)/(e-t),g=(n+i)/(n-i),x,y;if(l)x=r/(s-r),y=s*r/(s-r);else if(a===gn)x=-(s+r)/(s-r),y=-2*s*r/(s-r);else if(a===Ks)x=-s/(s-r),y=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=gn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),m=-(e+t)/(e-t),g=-(n+i)/(n-i),x,y;if(l)x=1/(s-r),y=s/(s-r);else if(a===gn)x=-2/(s-r),y=-(s+r)/(s-r);else if(a===Ks)x=-1/(s-r),y=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ni=new C,Ee=new ot,ep=new C(0,0,0),np=new C(1,1,1),dn=new C,ps=new C,le=new C,bu=new ot,wu=new ve,yn=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],s=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],m=i[6],g=i[10];switch(e){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,Tu=new C,ii=new ve,Qe=new ot,ms=new C,rr=new C,rp=new C,sp=new ve,Au=new C(1,0,0),Eu=new C(0,1,0),Ru=new C(0,0,1),Iu={type:"added"},op={type:"removed"},ri={type:"childadded",child:null},Na={type:"childremoved",child:null},Da=!0,Ua=!0,Ne=class o extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new C,e=new yn,n=new ve,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new ht}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Da,this.matrixWorldAutoUpdate=Ua,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.multiply(ii),this}rotateOnWorldAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.premultiply(ii),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ms.copy(t):ms.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qe.lookAt(rr,ms,this.up):Qe.lookAt(ms,rr,this.up),this.quaternion.setFromRotationMatrix(Qe),i&&(Qe.extractRotation(i.matrixWorld),ii.setFromRotationMatrix(Qe),this.quaternion.premultiply(ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),ri.child=t,this.dispatchEvent(ri),ri.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),ri.child=t,this.dispatchEvent(ri),ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),m=s(t.skeletons),g=s(t.animations),x=s(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=i,n;function s(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Da}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Da=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ua}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ua=t}};Ne.DEFAULT_UP=new C(0,1,0);var pr=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}};var xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Re={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Ba(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=Jd(t,1),e=ft(e,0,1),n=ft(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=Ba(s,r,t+1/3),this.g=Ba(s,r,t),this.b=Ba(s,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ue.workingToColorSpace($t.copy(this),t),Math.round(ft($t.r*255,0,255))*65536+Math.round(ft($t.g*255,0,255))*256+Math.round(ft($t.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace($t.copy(this),e);let n=$t.r,i=$t.g,r=$t.b,s=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+s)/2;if(a===s)l=0,c=0;else{let d=s-a;switch(c=h<=.5?d/(s+a):d/(2-s-a),s){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace($t.copy(this),e),t.r=$t.r,t.g=$t.g,t.b=$t.b,t}getStyle(t=_e){ue.workingToColorSpace($t.copy(this),t);let e=$t.r,n=$t.g,i=$t.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Re),this.setHSL(Re.h+t,Re.s+e,Re.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Re),t.getHSL(Nn),Re.s===0&&(Re.h=Nn.h),Nn.s===0&&(Nn.h=Re.h);let n=Ia(Re.h,Nn.h,e),i=Ia(Re.s,Nn.s,e),r=Ia(Re.l,Nn.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Nt;Nt.NAMES=xh;var Ie=new C,je=new C,Fa=new C,tn=new C,si=new C,oi=new C,Cu=new C,Oa=new C,za=new C,Va=new C,ka=new Ht,Ga=new Ht,Ha=new Ht,St=class o{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ie.subVectors(t,e),i.cross(Ie);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ie.subVectors(i,e),je.subVectors(n,e),Fa.subVectors(t,e);let s=Ie.dot(Ie),a=Ie.dot(je),l=Ie.dot(Fa),c=je.dot(je),h=je.dot(Fa),d=s*c-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,g=(c*l-a*h)*m,x=(s*h-a*l)*m;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,tn)===null?!1:tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(t,e,n,i,r,s,a,l){return this.getBarycoord(t,e,n,i,tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,tn.x),l.addScaledVector(s,tn.y),l.addScaledVector(a,tn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,s){return ka.setScalar(0),Ga.setScalar(0),Ha.setScalar(0),ka.fromBufferAttribute(t,e),Ga.fromBufferAttribute(t,n),Ha.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(ka,r.x),s.addScaledVector(Ga,r.y),s.addScaledVector(Ha,r.z),s}static isFrontFacing(t,e,n,i){return Ie.subVectors(n,e),je.subVectors(t,e),Ie.cross(je).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ie.subVectors(this.c,this.b),je.subVectors(this.a,this.b),Ie.cross(je).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,s,a;si.subVectors(i,n),oi.subVectors(r,n),Oa.subVectors(t,n);let l=si.dot(Oa),c=oi.dot(Oa);if(l<=0&&c<=0)return e.copy(n);za.subVectors(t,i);let h=si.dot(za),d=oi.dot(za);if(h>=0&&d<=h)return e.copy(i);let m=l*d-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),e.copy(n).addScaledVector(si,s);Va.subVectors(t,r);let g=si.dot(Va),x=oi.dot(Va);if(x>=0&&g<=x)return e.copy(r);let y=g*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(oi,a);let S=h*x-g*d;if(S<=0&&d-h>=0&&g-x>=0)return Cu.subVectors(r,i),a=(d-h)/(d-h+(g-x)),e.copy(i).addScaledVector(Cu,a);let w=1/(S+y+m);return s=y*w,a=m*w,e.copy(n).addScaledVector(si,s).addScaledVector(oi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pt=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ce.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ce.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ce.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let s=0,a=r.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,Ce):Ce.fromBufferAttribute(r,s),Ce.applyMatrix4(t.matrixWorld),this.expandByPoint(Ce);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gs.copy(n.boundingBox)),gs.applyMatrix4(t.matrixWorld),this.union(gs)}let i=t.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ce),Ce.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(sr),xs.subVectors(this.max,sr),ai.subVectors(t.a,sr),li.subVectors(t.b,sr),ci.subVectors(t.c,sr),!Wa(ap,ai,li,ci,xs)))return!1;pn.subVectors(li,ai),mn.subVectors(ci,li),Dn.subVectors(ai,ci);let e=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-Dn.z,Dn.y,pn.z,0,-pn.x,mn.z,0,-mn.x,Dn.z,0,-Dn.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-Dn.y,Dn.x,0];return Wa(e,ai,li,ci,xs)?(_s.crossVectors(pn,mn),e=[_s.x,_s.y,_s.z],Wa(e,ai,li,ci,xs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ce).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ce).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(en),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},en=[new C,new C,new C,new C,new C,new C,new C,new C],Ce=new C,gs=new pt,ai=new C,li=new C,ci=new C,pn=new C,mn=new C,Dn=new C,sr=new C,xs=new C,_s=new C,Un=new C,ap=[1,0,0,0,1,0,0,0,1];function Wa(o,t,e,n,i){for(let r=0,s=o.length-3;r<=s;r+=3){Un.fromArray(o,r);let a=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),c=e.dot(Un),h=n.dot(Un);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gt=new C,ys=new Y,lp=0,Mt=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=ye,this.version=0,this._normalizationScale=t!==void 0?Vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ys.fromBufferAttribute(this,e),ys.applyMatrix3(t),this.setXY(e,ys.x,ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.applyMatrix3(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.applyMatrix4(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.applyNormalMatrix(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.transformDirection(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.array)}};var mi=class extends Mt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gi=class extends Mt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var mt=class extends Mt{constructor(t,e,n){super(new Float32Array(t),e,n)}},cp=new pt,or=new C,Xa=new C,Qt=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,s=t.length;r<s;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Xa)),this.expandByPoint(or.copy(t.center).sub(Xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},up=0,xe=new ot,Ya=new Ne,ui=new C,ce=new pt,ar=new pt,He=new C,vs=new C,Ss=new C,bt=class o extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?gi:mi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xe.makeRotationFromQuaternion(t),this.applyMatrix4(xe),this}rotateX(t){return xe.makeRotationX(t),this.applyMatrix4(xe),this}rotateY(t){return xe.makeRotationY(t),this.applyMatrix4(xe),this}rotateZ(t){return xe.makeRotationZ(t),this.applyMatrix4(xe),this}translate(t,e,n){return xe.makeTranslation(t,e,n),this.applyMatrix4(xe),this}scale(t,e,n){return xe.makeScale(t,e,n),this.applyMatrix4(xe),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ce.setFromBufferAttribute(r),this.morphTargetsRelative?(vs.addVectors(this.boundingBox.min,ce.min),Ss.addVectors(this.boundingBox.max,ce.max),this.boundingBox.expandByPoint(vs),this.boundingBox.expandByPoint(Ss)):(this.boundingBox.expandByPoint(ce.min),this.boundingBox.expandByPoint(ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(ce.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(vs.addVectors(ce.min,ar.min),Ss.addVectors(ce.max,ar.max),ce.expandByPoint(vs),ce.expandByPoint(Ss)):(ce.expandByPoint(ar.min),ce.expandByPoint(ar.max))}ce.getCenter(n);let i=0;for(let r=0,s=t.count;r<s;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,s=e.length;r<s;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(ui.fromBufferAttribute(t,c),He.add(ui)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let a=[],l=[],c=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new C,l[b]=new C;let h=new C,d=new C,m=new C,g=new Y,x=new Y,y=new Y,S=new C,w=new C;function v(b,M,E){c[b]=c[M]=c[E]=1,h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),m.fromBufferAttribute(n,E),g.fromBufferAttribute(r,b),x.fromBufferAttribute(r,M),y.fromBufferAttribute(r,E),d.sub(h),m.sub(h),x.sub(g),y.sub(g);let A=1/(x.x*y.y-y.x*x.y);isFinite(A)&&(S.copy(d).multiplyScalar(y.y).addScaledVector(m,-x.y).multiplyScalar(A),w.copy(m).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(A),a[b].add(S),a[M].add(S),a[E].add(S),l[b].add(w),l[M].add(w),l[E].add(w))}let p=this.groups;p.length===0&&(p=[{start:0,count:t.count}]);for(let b=0,M=p.length;b<M;++b){let E=p[b],A=E.start,R=E.count;for(let N=A,L=Math.min(t.count,A+R);N<L;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let u=new C,_=new C,f=new C,I=new C;function T(b){f.fromBufferAttribute(i,b),I.copy(f);let M=a[b];u.copy(M),u.sub(f.multiplyScalar(f.dot(M))).normalize(),u.lengthSq()===0&&(Math.abs(I.x)<.9?u.set(1,0,0):u.set(0,1,0),u.crossVectors(I,u).normalize()),_.crossVectors(I,M);let A=_.dot(l[b])<0?-1:1;s.setXYZW(b,u.x,u.y,u.z,A)}for(let b=0,M=n.count;b<M;++b)c[b]&&T(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let i=new C,r=new C,s=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let m=0,g=t.count;m<g;m+=3){let x=t.getX(m+0),y=t.getX(m+1),S=t.getX(m+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),s.fromBufferAttribute(e,S),h.subVectors(s,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,S),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let m=0,g=e.count;m<g;m+=3)i.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),s.fromBufferAttribute(e,m+2),h.subVectors(s,r),d.subVectors(i,r),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,m=new c.constructor(l.length*h),g=0,x=0;for(let y=0,S=l.length;y<S;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*h;for(let w=0;w<h;w++)m[x++]=c[g++]}return new Mt(m,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let m=c[h],g=t(m,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,m=c.length;d<m;d++){let g=c[d];h.push(g.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let m=0,g=d.length;m<g;m++)h.push(d[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Za=new C,hp=new C,fp=new ht,Xt=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Za.subVectors(n,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Za),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),i=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dp=0,xi=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=sh,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=oh,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let a in r){let l=r[a];delete l.metadata,s.push(l)}return s}if(e){let r=i(t.textures),s=i(t.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xt().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Y().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var nn=new C,Ja=new C,Ms=new C,bs=new C,Wt=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nn.copy(this.origin).addScaledVector(this.direction,e),nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ja.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),bs.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,s=-this.direction.dot(Ms),a=bs.dot(this.direction),l=-bs.dot(Ms),c=bs.lengthSq(),h=Math.abs(1-s*s),d,m,g,x;if(h>0)if(d=s*l-a,m=s*a-l,x=r*h,d>=0)if(m>=-x)if(m<=x){let y=1/h;d*=y,m*=y,g=d*(d+s*m+2*a)+m*(s*d+m+2*l)+c}else m=r,d=Math.max(0,-(s*m+a)),g=-d*d+m*(m+2*l)+c;else m=-r,d=Math.max(0,-(s*m+a)),g=-d*d+m*(m+2*l)+c;else m<=-x?(d=Math.max(0,-(-s*r+a)),m=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+m*(m+2*l)+c):m<=x?(d=0,m=Math.min(Math.max(-r,-l),r),g=m*(m+2*l)+c):(d=Math.max(0,-(s*r+a)),m=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+m*(m+2*l)+c);else m=s>0?-r:r,d=Math.max(0,-(s*m+a)),g=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ja).addScaledVector(Ms,m),g}intersectSphere(t,e){if(t.radius<0)return null;nn.subVectors(t.center,this.origin);let n=nn.dot(this.direction),i=nn.dot(nn)-n*n,r=t.radius*t.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=n-s,l=n+s;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,i=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,i=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,s=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,s=(t.min.y-m.y)*h),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),d>=0?(a=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(a=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,nn)!==null}intersectTriangle(t,e,n,i,r){let s=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-s.x,m=t.y-s.y,g=t.z-s.z,x=e.x-s.x,y=e.y-s.y,S=e.z-s.z,w=n.x-s.x,v=n.y-s.y,p=n.z-s.z,u=Math.abs(l),_=Math.abs(c),f=Math.abs(h),I,T,b,M,E,A,R,N,L,H,X,J;if(u>=_&&u>=f?(b=l,A=d,L=x,J=w,l>=0?(I=c,T=h,M=m,E=g,R=y,N=S,H=v,X=p):(I=h,T=c,M=g,E=m,R=S,N=y,H=p,X=v)):_>=f?(b=c,A=m,L=y,J=v,c>=0?(I=h,T=l,M=g,E=d,R=S,N=x,H=p,X=w):(I=l,T=h,M=d,E=g,R=x,N=S,H=w,X=p)):(b=h,A=g,L=S,J=p,h>=0?(I=l,T=c,M=d,E=m,R=x,N=y,H=w,X=v):(I=c,T=l,M=m,E=d,R=y,N=x,H=v,X=w)),b===0)return null;let Z=I/b,st=T/b,Q=1/b,nt=M-Z*A,at=E-st*A,q=R-Z*L,P=N-st*L,D=H-Z*J,V=X-st*J,F=D*P-V*q,O=nt*V-at*D,k=q*at-P*nt;if(i){if(F<0||O<0||k<0)return null}else if((F<0||O<0||k<0)&&(F>0||O>0||k>0))return null;let K=F+O+k;if(K===0)return null;let tt=Q*(F*A+O*L+k*J);return(K>0?tt<0:tt>0)?null:this.at(tt/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new ot,Bn=new Wt,ws=new Qt,Pu=new C,Ts=new C,As=new C,Es=new C,Lu=new C,Nu=new C,Du=new C,Rs=new Y,Is=new Y,Cs=new Y,$a=new Ht,qs=new Ht,Uu=new C,Ps=new C,te=class extends Ne{constructor(t=new bt,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],s=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){qs.setScalar(0);for(let c=0,h=s.length;c<h;c++){let d=l[c];d!==0&&($a.fromBufferAttribute(s[c],e),a?qs.addScaledVector($a,d):qs.addScaledVector($a.sub(n),d))}n.add(qs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),Bn.copy(t.ray).recast(t.near),!(ws.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(ws,Pu)===null||Bn.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),Bn.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bn)))}_computeIntersections(t,e,n){let i,r=this.geometry,s=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,m=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(s))for(let x=0,y=m.length;x<y;x++){let S=m[x],w=s[S.materialIndex],v=Math.max(S.start,g.start),p=Math.min(a.count,Math.min(S.start+S.count,g.start+g.count));for(let u=v,_=p;u<_;u+=3){let f=a.getX(u),I=a.getX(u+1),T=a.getX(u+2);i=Ls(this,w,t,n,c,h,d,f,I,T),i&&(i.faceIndex=Math.floor(u/3),i.face.materialIndex=S.materialIndex,e.push(i))}}else{let x=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let S=x,w=y;S<w;S+=3){let v=a.getX(S),p=a.getX(S+1),u=a.getX(S+2);i=Ls(this,s,t,n,c,h,d,v,p,u),i&&(i.faceIndex=Math.floor(S/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,y=m.length;x<y;x++){let S=m[x],w=s[S.materialIndex],v=Math.max(S.start,g.start),p=Math.min(l.count,Math.min(S.start+S.count,g.start+g.count));for(let u=v,_=p;u<_;u+=3){let f=u,I=u+1,T=u+2;i=Ls(this,w,t,n,c,h,d,f,I,T),i&&(i.faceIndex=Math.floor(u/3),i.face.materialIndex=S.materialIndex,e.push(i))}}else{let x=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let S=x,w=y;S<w;S+=3){let v=S,p=S+1,u=S+2;i=Ls(this,s,t,n,c,h,d,v,p,u),i&&(i.faceIndex=Math.floor(S/3),e.push(i))}}}};function pp(o,t,e,n,i,r,s,a){let l;if(t.side===Ci?l=n.intersectTriangle(s,r,i,!0,a):l=n.intersectTriangle(i,r,s,t.side===Tn,a),l===null)return null;Ps.copy(a),Ps.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(Ps);return c<e.near||c>e.far?null:{distance:c,point:Ps.clone(),object:o}}function Ls(o,t,e,n,i,r,s,a,l,c){o.getVertexAttribute("position",a,Ts),o.getVertexAttribute("position",l,As),o.getVertexAttribute("position",c,Es);let h=pp(o,t,e,n,Ts,As,Es,Uu);if(h){let d=new C;St.getBarycoord(Uu,Ts,As,Es,d),i&&(o.getVertexAttribute("uv",a,Rs),o.getVertexAttribute("uv",l,Is),o.getVertexAttribute("uv",c,Cs),h.uv=new Y().addScaledVector(Rs,d.x).addScaledVector(Is,d.y).addScaledVector(Cs,d.z)),r&&(o.getVertexAttribute("uv1",a,Rs),o.getVertexAttribute("uv1",l,Is),o.getVertexAttribute("uv1",c,Cs),h.uv1=new Y().addScaledVector(Rs,d.x).addScaledVector(Is,d.y).addScaledVector(Cs,d.z)),s&&(o.getVertexAttribute("normal",a,Lu),o.getVertexAttribute("normal",l,Nu),o.getVertexAttribute("normal",c,Du),h.normal=new C().addScaledVector(Lu,d.x).addScaledVector(Nu,d.y).addScaledVector(Du,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new C,materialIndex:0};St.getNormal(Ts,As,Es,m.normal),h.face=m,h.barycoord=d}return h}var Pe=class extends On{constructor(t=null,e=1,n=1,i,r,s,a,l,c=Le,h=Le,d,m){super(null,s,a,l,c,h,i,r,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=new Qt,mp=new Y(.5,.5),Ns=new C,yi=class{constructor(t=new Xt,e=new Xt,n=new Xt,i=new Xt,r=new Xt,s=new Xt){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let i=this.planes,r=t.elements,s=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],m=r[6],g=r[7],x=r[8],y=r[9],S=r[10],w=r[11],v=r[12],p=r[13],u=r[14],_=r[15];if(i[0].setComponents(c-s,g-h,w-x,_-v).normalize(),i[1].setComponents(c+s,g+h,w+x,_+v).normalize(),i[2].setComponents(c+a,g+d,w+y,_+p).normalize(),i[3].setComponents(c-a,g-d,w-y,_-p).normalize(),n)i[4].setComponents(l,m,S,u).normalize(),i[5].setComponents(c-l,g-m,w-S,_-u).normalize();else if(i[4].setComponents(c-l,g-m,w-S,_-u).normalize(),e===gn)i[5].setComponents(c+l,g+m,w+S,_+u).normalize();else if(e===Ks)i[5].setComponents(l,m,S,u).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);let e=mp.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ns.x=i.normal.x>0?t.max.x:t.min.x,Ns.y=i.normal.y>0?t.max.y:t.min.y,Ns.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bu=new ot,no=class o{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new yi),n[i].setFromProjectionMatrix(Bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new yi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new o().copy(this)}};function gp(o,t){return o-t}function xp(o,t){return o.z-t.z}function _p(o,t){return t.z-o.z}var vl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];s.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},se=new ot,yp=new Nt(1,1,1),vp=new yi,Sp=new no,Ds=new pt,We=new Qt,Ka=new C,Fu=new C,Ou=new C,Mp=new C,Qa=new vl,Kt=new te,Us=[];function bp(o,t,e=0){let n=t.itemSize;if(o.isInterleavedBufferAttribute||o.array.constructor!==t.array.constructor){let i=o.count;for(let r=0;r<i;r++)for(let s=0;s<n;s++)t.setComponent(r+e,s,o.getComponent(r,s))}else t.array.set(o.array,e*n);t.needsUpdate=!0}function Xe(o,t){if(o.constructor!==t.constructor){let e=Math.min(o.length,t.length);for(let n=0;n<e;n++)t[n]=o[n]}else{let e=Math.min(o.length,t.length);t.set(new o.constructor(o.buffer,0,e))}}var mr=class extends te{constructor(t,e,n=e*2,i){super(new bt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Pe(e,t,t,bo,an)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Pe(e,t,t,Ye,ye);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Pe(e,t,t,Ye,ye);n.colorSpace=ue.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let s=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=s,h=new a.constructor(n*l),d=new Mt(h,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Mt(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pt);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,se),this.getBoundingBoxAt(r,Ds).applyMatrix4(se),t.union(Ds)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,se),this.getBoundingSphereAt(r,We).applyMatrix4(se),t.union(We)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=_u(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;se.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let s=this._colorsTexture;return s&&(yp.toArray(s.image.data,i*4),s.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let s=t.getIndex();if(s!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?s.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=_u(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),s=e.getIndex(),a=this._geometryInfo[t];if(i&&s.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),m=n.getAttribute(h);bp(d,m,l);let g=d.itemSize;for(let x=d.count,y=c;x<y;x++){let S=l+x;for(let w=0;w<g;w++)m.setComponent(S,w,0)}m.needsUpdate=!0,m.addUpdateRange(l*g,c*g)}if(i){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let m=0;m<s.count;m++)r.setX(h+m,l+s.getX(m));for(let m=s.count,g=d;m<g;m++)r.setX(h+m,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,xu(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,xu(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((s,a)=>a).sort((s,a)=>n[s].vertexStart-n[a].vertexStart),r=this.geometry;for(let s=0,a=n.length;s<a;s++){let l=i[s],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:m}=c,g=r.index,x=g.array,y=t-d;for(let S=h;S<h+m;S++)x[S]=x[S]+y;g.array.copyWithin(e,h,h+m),g.addUpdateRange(e,m),g.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=c,m=r.attributes;for(let g in m){let x=m[g],{array:y,itemSize:S}=x;y.copyWithin(t*S,h*S,(h+d)*S),x.addUpdateRange(t*S,d*S),x.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new pt,s=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;s&&(h=s.getX(h)),r.expandByPoint(Ka.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Qt;this.getBoundingBoxAt(t,Ds),Ds.getCenter(r.center);let s=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;s&&(d=s.getX(d)),Ka.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(Ka))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(gp);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Xe(this._multiDrawCounts,i),Xe(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let s=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);Xe(this._mergedDrawCounts,s),Xe(this._mergedDrawStarts,a),Xe(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=s,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Xe(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Xe(h.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),Xe(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new bt,this._initializeGeometry(r));let s=this.geometry;r.index&&Xe(r.index.array,s.index.array);for(let a in r.attributes)Xe(r.attributes[a].array,s.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,s=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),We.copy(this.boundingSphere),We.applyMatrix4(r),t.ray.intersectsSphere(We)!==!1){Kt.material=this.material,Kt.geometry.index=s.index,Kt.geometry.attributes=s.attributes,Kt.geometry.boundingBox===null&&(Kt.geometry.boundingBox=new pt),Kt.geometry.boundingSphere===null&&(Kt.geometry.boundingSphere=new Qt);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];Kt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Kt.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Kt.geometry.boundingBox),this.getBoundingSphereAt(c,Kt.geometry.boundingSphere),Kt.raycast(t,Us);for(let d=0,m=Us.length;d<m;d++){let g=Us[d];g.object=this,g.batchId=a,e.push(g)}Us.length=0}Kt.material=null,Kt.geometry.index=null,Kt.geometry.attributes={},Kt.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let s=e.getIndex(),a=s===null?1:s.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,a=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,d=this._multiDrawCounts,m=this._mergedDrawStarts,g=this._mergedDrawCounts,x=this._mergedDrawInstanceCounts,y=this._geometryInfo,S=this.perObjectFrustumCulled,w=r.image.data,v=t.isArrayCamera?Sp:vp;S&&(t.isArrayCamera?v.setFromArrayCamera(t):(se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(se,t.coordinateSystem,t.reversedDepth)));let p=0,u=0;if(this.sortObjects){se.copy(this.matrixWorld).invert(),Fu.setFromMatrixPosition(t.matrixWorld).applyMatrix4(se),Ou.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(se);for(let I=0,T=c.length;I<T;I++)if(c[I].visible&&c[I].active){let b=c[I].geometryIndex;this.getMatrixAt(I,se),this.getBoundingSphereAt(b,We).applyMatrix4(se);let M=!1;if(S&&(M=!v.intersectsSphere(We)),!M){let E=y[b],A=Mp.subVectors(We.center,Fu).dot(Ou);Qa.push(E.start,E.count,A,I)}}let _=Qa.list,f=this.customSort;f===null?_.sort(n.transparent?_p:xp):f.call(this,_,t);for(let I=0,T=_.length;I<T;I++){let b=_[I],M=b.start*a*l,E=b.count*l;i==="merged"?u>0&&m[u-1]===M&&g[u-1]===E?x[u-1]++:(m[u]=M,g[u]=E,x[u]=1,u++):(h[p]=M,d[p]=E),w[p]=b.index,p++}Qa.reset()}else for(let _=0,f=c.length;_<f;_++)if(c[_].visible&&c[_].active){let I=c[_].geometryIndex,T=!1;if(S&&(this.getMatrixAt(_,se),this.getBoundingSphereAt(I,We).applyMatrix4(se),T=!v.intersectsSphere(We)),!T){let b=y[I],M=b.start*a*l,E=b.count*l;i==="merged"?u>0&&m[u-1]===M&&g[u-1]===E?x[u-1]++:(m[u]=M,g[u]=E,x[u]=1,u++):(h[p]=M,d[p]=E),w[p]=_,p++}}r.needsUpdate=!0,this._multiDrawCount=p,this._mergedDrawCount=u,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,s){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,s)}},vi=class extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},io=new C,ro=new C,zu=new ot,lr=new Wt,Bs=new Qt,ja=new C,Vu=new C,vn=class extends Ne{constructor(t=new bt,e=new vi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)io.fromBufferAttribute(e,i-1),ro.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=io.distanceTo(ro);t.setAttribute("lineDistance",new mt(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(i),Bs.radius+=r,t.ray.intersectsSphere(Bs)===!1)return;zu.copy(i).invert(),lr.copy(t.ray).applyMatrix4(zu);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let g=Math.max(0,s.start),x=Math.min(h.count,s.start+s.count);for(let y=g,S=x-1;y<S;y+=c){let w=h.getX(y),v=h.getX(y+1),p=Fs(this,t,lr,l,w,v,y);p&&e.push(p)}if(this.isLineLoop){let y=h.getX(x-1),S=h.getX(g),w=Fs(this,t,lr,l,y,S,x-1);w&&e.push(w)}}else{let g=Math.max(0,s.start),x=Math.min(m.count,s.start+s.count);for(let y=g,S=x-1;y<S;y+=c){let w=Fs(this,t,lr,l,y,y+1,y);w&&e.push(w)}if(this.isLineLoop){let y=Fs(this,t,lr,l,x-1,g,x-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fs(o,t,e,n,i,r,s){let a=o.geometry.attributes.position;if(io.fromBufferAttribute(a,i),ro.fromBufferAttribute(a,r),e.distanceSqToSegment(io,ro,ja,Vu)>n)return;ja.applyMatrix4(o.matrixWorld);let c=t.ray.origin.distanceTo(ja);if(!(c<t.near||c>t.far))return{distance:c,point:Vu.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}var ku=new C,Gu=new C,Si=class extends vn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ku.fromBufferAttribute(e,i),Gu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ku.distanceTo(Gu);t.setAttribute("lineDistance",new mt(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mi=class extends vn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hu=new ot,Sl=new Wt,Os=new Qt,zs=new C,bi=class extends Ne{constructor(t=new bt,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(i),Os.radius+=r,t.ray.intersectsSphere(Os)===!1)return;Hu.copy(i).invert(),Sl.copy(t.ray).applyMatrix4(Hu);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let m=Math.max(0,s.start),g=Math.min(c.count,s.start+s.count);for(let x=m,y=g;x<y;x++){let S=c.getX(x);zs.fromBufferAttribute(d,S),Wu(zs,S,l,i,t,e,this)}}else{let m=Math.max(0,s.start),g=Math.min(d.count,s.start+s.count);for(let x=m,y=g;x<y;x++)zs.fromBufferAttribute(d,x),Wu(zs,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wu(o,t,e,n,i,r,s){let a=Sl.distanceSqToPoint(o);if(a<e){let l=new C;Sl.closestPointToPoint(o,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Sn=class o extends bt{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],h=[],d=[],m=0,g=0;x("z","y","x",-1,-1,n,e,t,s,r,0),x("z","y","x",1,-1,n,e,-t,s,r,1),x("x","z","y",1,1,t,n,e,i,s,2),x("x","z","y",1,-1,t,n,-e,i,s,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function x(y,S,w,v,p,u,_,f,I,T,b){let M=u/I,E=_/T,A=u/2,R=_/2,N=f/2,L=I+1,H=T+1,X=0,J=0,Z=new C;for(let st=0;st<H;st++){let Q=st*E-R;for(let nt=0;nt<L;nt++){let at=nt*M-A;Z[y]=at*v,Z[S]=Q*p,Z[w]=N,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[S]=0,Z[w]=f>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(nt/I),d.push(1-st/T),X+=1}}for(let st=0;st<T;st++)for(let Q=0;Q<I;Q++){let nt=m+Q+L*st,at=m+Q+L*(st+1),q=m+(Q+1)+L*(st+1),P=m+(Q+1)+L*st;l.push(nt,at,P),l.push(at,q,P),J+=6}a.addGroup(g,J,b),g+=J,m+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gr=class o extends bt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let s=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,m=e,g=2*d+m,x=n*2+r,y=i+1,S=new C,w=new C;for(let v=0;v<=x;v++){let p=0,u=0,_=0,f=0;if(v<=n){let b=v/n,M=b*Math.PI/2;u=-h-t*Math.cos(M),_=t*Math.sin(M),f=-t*Math.cos(M),p=b*d}else if(v<=n+r){let b=(v-n)/r;u=-h+b*e,_=t,f=0,p=d+b*m}else{let b=(v-n-r)/n,M=b*Math.PI/2;u=h+t*Math.sin(M),_=t*Math.cos(M),f=t*Math.sin(M),p=d+m+b*d}let I=Math.max(0,Math.min(1,p/g)),T=0;v===0?T=-.5/i:v===x&&(T=.5/i);for(let b=0;b<=i;b++){let M=b/i,E=M*Math.PI*2,A=Math.sin(E),R=Math.cos(E);w.x=-_*R,w.y=u,w.z=_*A,a.push(w.x,w.y,w.z),S.set(-_*R,f,_*A),S.normalize(),l.push(S.x,S.y,S.z),c.push(M+T,I)}if(v>0){let b=(v-1)*y;for(let M=0;M<i;M++){let E=b+M,A=b+M+1,R=v*y+M,N=v*y+M+1;s.push(E,A,R),s.push(A,N,R)}}}this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var xr=class o extends bt{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],m=[],g=[],x=0,y=[],S=n/2,w=0;v(),s===!1&&(t>0&&p(!0),e>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(m,3)),this.setAttribute("uv",new mt(g,2));function v(){let u=new C,_=new C,f=0,I=(e-t)/n;for(let T=0;T<=r;T++){let b=[],M=T/r,E=M*(e-t)+t;for(let A=0;A<=i;A++){let R=A/i,N=R*l+a,L=Math.sin(N),H=Math.cos(N);_.x=E*L,_.y=-M*n+S,_.z=E*H,d.push(_.x,_.y,_.z),u.set(L,I,H).normalize(),m.push(u.x,u.y,u.z),g.push(R,1-M),b.push(x++)}y.push(b)}for(let T=0;T<i;T++)for(let b=0;b<r;b++){let M=y[b][T],E=y[b+1][T],A=y[b+1][T+1],R=y[b][T+1];(t>0||b!==0)&&(h.push(M,E,R),f+=3),(e>0||b!==r-1)&&(h.push(E,A,R),f+=3)}c.addGroup(w,f,0),w+=f}function p(u){let _=x,f=new Y,I=new C,T=0,b=u===!0?t:e,M=u===!0?1:-1;for(let A=1;A<=i;A++)d.push(0,S*M,0),m.push(0,M,0),g.push(.5,.5),x++;let E=x;for(let A=0;A<=i;A++){let N=A/i*l+a,L=Math.cos(N),H=Math.sin(N);I.x=b*H,I.y=S*M,I.z=b*L,d.push(I.x,I.y,I.z),m.push(0,M,0),f.x=L*.5+.5,f.y=H*.5*M+.5,g.push(f.x,f.y),x++}for(let A=0;A<i;A++){let R=_+A,N=E+A;u===!0?h.push(N,N+1,R):h.push(N+1,N,R),T+=3}c.addGroup(w,T,u===!0?1:2),w+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oo=class o extends bt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],s=[];a(i),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let p=new C,u=new C,_=new C;for(let f=0;f<e.length;f+=3)g(e[f+0],p),g(e[f+1],u),g(e[f+2],_),l(p,u,_,v)}function l(v,p,u,_){let f=_+1,I=[];for(let T=0;T<=f;T++){I[T]=[];let b=v.clone().lerp(u,T/f),M=p.clone().lerp(u,T/f),E=f-T;for(let A=0;A<=E;A++)A===0&&T===f?I[T][A]=b:I[T][A]=b.clone().lerp(M,A/E)}for(let T=0;T<f;T++)for(let b=0;b<2*(f-T)-1;b++){let M=Math.floor(b/2);b%2===0?(m(I[T][M+1]),m(I[T+1][M]),m(I[T][M])):(m(I[T][M+1]),m(I[T+1][M+1]),m(I[T+1][M]))}}function c(v){let p=new C;for(let u=0;u<r.length;u+=3)p.x=r[u+0],p.y=r[u+1],p.z=r[u+2],p.normalize().multiplyScalar(v),r[u+0]=p.x,r[u+1]=p.y,r[u+2]=p.z}function h(){let v=new C;for(let p=0;p<r.length;p+=3){v.x=r[p+0],v.y=r[p+1],v.z=r[p+2];let u=S(v)/2/Math.PI+.5,_=w(v)/Math.PI+.5;s.push(u,1-_)}x(),d()}function d(){for(let v=0;v<s.length;v+=6){let p=s[v+0],u=s[v+2],_=s[v+4],f=Math.max(p,u,_),I=Math.min(p,u,_);f>.9&&I<.1&&(p<.2&&(s[v+0]+=1),u<.2&&(s[v+2]+=1),_<.2&&(s[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function g(v,p){let u=v*3;p.x=t[u+0],p.y=t[u+1],p.z=t[u+2]}function x(){let v=new C,p=new C,u=new C,_=new C,f=new Y,I=new Y,T=new Y;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),p.set(r[b+3],r[b+4],r[b+5]),u.set(r[b+6],r[b+7],r[b+8]),f.set(s[M+0],s[M+1]),I.set(s[M+2],s[M+3]),T.set(s[M+4],s[M+5]),_.copy(v).add(p).add(u).divideScalar(3);let E=S(_);y(f,M+0,v,E),y(I,M+2,p,E),y(T,M+4,u,E)}}function y(v,p,u,_){_<0&&v.x===1&&(s[p]=v.x-1),u.x===0&&u.z===0&&(s[p]=_/2/Math.PI+.5)}function S(v){return Math.atan2(v.z,-v.x)}function w(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.vertices,t.indices,t.radius,t.detail)}};var he=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,s;e?s=e:s=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-s,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===s)return i/(r-1);let h=n[i],m=n[i+1]-h,g=(s-h)/m;return(i+g)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),a=this.getPoint(r),l=e||(s.isVector2?new Y:new C);return l.copy(a).sub(s).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],r=[],s=[],a=new C,l=new ot;for(let g=0;g<=t;g++){let x=g/t;i[g]=this.getTangentAt(x,new C)}r[0]=new C,s[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),s[g]=s[g-1].clone(),a.crossVectors(i[g-1],i[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ft(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,x))}s[g].crossVectors(i[g],r[g])}if(e===!0){let g=Math.acos(ft(r[0].dot(r[t]),-1,1));g/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],g*x)),s[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wi=class extends he{constructor(t=0,e=0,n=1,i=1,r=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Y){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,g=c-this.aY;l=m*h-g*d+this.aX,c=m*d+g*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends wi{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function kl(){let o=0,t=0,e=0,n=0;function i(r,s,a,l){o=r,t=a,e=-3*r+3*s-2*a-l,n=2*r-2*s+a+l}return{initCatmullRom:function(r,s,a,l,c){i(s,a,c*(a-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,a,l,c,h,d){let m=(s-r)/c-(a-r)/(c+h)+(a-s)/h,g=(a-s)/h-(l-s)/(h+d)+(l-a)/d;m*=h,g*=h,i(s,a,m,g)},calc:function(r){let s=r*r,a=s*r;return o+t*r+e*s+n*a}}}var Xu=new C,Yu=new C,tl=new kl,el=new kl,nl=new kl,Ti=class extends he{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Yu.subVectors(i[0],i[1]).add(i[0]),c=Yu);let d=i[a%r],m=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Xu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Xu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),g),y=Math.pow(d.distanceToSquared(m),g),S=Math.pow(m.distanceToSquared(h),g);y<1e-4&&(y=1),x<1e-4&&(x=y),S<1e-4&&(S=y),tl.initNonuniformCatmullRom(c.x,d.x,m.x,h.x,x,y,S),el.initNonuniformCatmullRom(c.y,d.y,m.y,h.y,x,y,S),nl.initNonuniformCatmullRom(c.z,d.z,m.z,h.z,x,y,S)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(c.x,d.x,m.x,h.x,this.tension),el.initCatmullRom(c.y,d.y,m.y,h.y,this.tension),nl.initCatmullRom(c.z,d.z,m.z,h.z,this.tension));return n.set(tl.calc(l),el.calc(l),nl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(o,t,e,n,i){let r=(n-t)*.5,s=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+r+s)*l+(-3*e+3*n-2*r-s)*a+r*o+e}function wp(o,t){let e=1-o;return e*e*t}function Tp(o,t){return 2*(1-o)*o*t}function Ap(o,t){return o*o*t}function hr(o,t,e,n){return wp(o,t)+Tp(o,e)+Ap(o,n)}function Ep(o,t){let e=1-o;return e*e*e*t}function Rp(o,t){let e=1-o;return 3*e*e*o*t}function Ip(o,t){return 3*(1-o)*o*o*t}function Cp(o,t){return o*o*o*t}function fr(o,t,e,n,i){return Ep(o,t)+Rp(o,e)+Ip(o,n)+Cp(o,i)}var _r=class extends he{constructor(t=new Y,e=new Y,n=new Y,i=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Y){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,s.x,a.x),fr(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends he{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,s.x,a.x),fr(t,i.y,r.y,s.y,a.y),fr(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends he{constructor(t=new Y,e=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ai=class extends he{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends he{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(hr(t,i.x,r.x,s.x),hr(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends he{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(hr(t,i.x,r.x,s.x),hr(t,i.y,r.y,s.y),hr(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends he{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Y){let n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],d=i[s>i.length-3?i.length-1:s+2];return n.set(Zu(a,l.x,c.x,h.x,d.x),Zu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this}},co=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:Ti,CubicBezierCurve:_r,CubicBezierCurve3:lo,EllipseCurve:wi,LineCurve:yr,LineCurve3:Ai,QuadraticBezierCurve:vr,QuadraticBezierCurve3:Sr,SplineCurve:Mr}),Ei=class extends he{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],a=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new co[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},sn=class extends Ei{constructor(t){super(),this.type="Path",this.currentPoint=new Y,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yr(this.currentPoint.clone(),new Y(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new vr(this.currentPoint.clone(),new Y(t,e),new Y(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){let a=new _r(this.currentPoint.clone(),new Y(t,e),new Y(n,i),new Y(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,s,a,l),this}absellipse(t,e,n,i,r,s,a,l){let c=new wi(t,e,n,i,r,s,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},on=class extends sn{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new sn().fromJSON(i))}return this}};function qp(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,r=_h(o,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let a,l,c;if(n&&(r=Up(o,t,r,e)),o.length>80*e){a=o[0],l=o[1];let h=a,d=l;for(let m=e;m<i;m+=e){let g=o[m],x=o[m+1];g<a&&(a=g),x<l&&(l=x),g>h&&(h=g),x>d&&(d=x)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return br(r,s,e,a,l,c,0),s}function _h(o,t,e,n,i){let r;if(i===Yp(o,t,e,n)>0)for(let s=t;s<e;s+=n)r=Ju(s/n|0,o[s],o[s+1],r);else for(let s=e-n;s>=t;s-=n)r=Ju(s/n|0,o[s],o[s+1],r);return r&&Ri(r,r.next)&&(Tr(r),r=r.next),r}function zn(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Ri(e,e.next)||Ot(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(o,t,e,n,i,r,s){if(!o)return;!s&&r&&Vp(o,n,i,r);let a=o;for(;o.prev!==o.next;){let l=o.prev,c=o.next;if(r?Lp(o,n,i,r):Pp(o)){t.push(l.i,o.i,c.i),Tr(o),o=c.next,a=c.next;continue}if(o=c,o===a){s?s===1?(o=Np(zn(o),t),br(o,t,e,n,i,r,2)):s===2&&Dp(o,t,e,n,i,r):br(zn(o),t,e,n,i,r,1);break}}}function Pp(o){let t=o.prev,e=o,n=o.next;if(Ot(t,e,n)>=0)return!1;let i=t.x,r=e.x,s=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,s),d=Math.min(a,l,c),m=Math.max(i,r,s),g=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=m&&x.y>=d&&x.y<=g&&ur(i,a,r,l,s,c,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Lp(o,t,e,n){let i=o.prev,r=o,s=o.next;if(Ot(i,r,s)>=0)return!1;let a=i.x,l=r.x,c=s.x,h=i.y,d=r.y,m=s.y,g=Math.min(a,l,c),x=Math.min(h,d,m),y=Math.max(a,l,c),S=Math.max(h,d,m),w=Ml(g,x,t,e,n),v=Ml(y,S,t,e,n),p=o.prevZ,u=o.nextZ;for(;p&&p.z>=w&&u&&u.z<=v;){if(p.x>=g&&p.x<=y&&p.y>=x&&p.y<=S&&p!==i&&p!==s&&ur(a,h,l,d,c,m,p.x,p.y)&&Ot(p.prev,p,p.next)>=0||(p=p.prevZ,u.x>=g&&u.x<=y&&u.y>=x&&u.y<=S&&u!==i&&u!==s&&ur(a,h,l,d,c,m,u.x,u.y)&&Ot(u.prev,u,u.next)>=0))return!1;u=u.nextZ}for(;p&&p.z>=w;){if(p.x>=g&&p.x<=y&&p.y>=x&&p.y<=S&&p!==i&&p!==s&&ur(a,h,l,d,c,m,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.prevZ}for(;u&&u.z<=v;){if(u.x>=g&&u.x<=y&&u.y>=x&&u.y<=S&&u!==i&&u!==s&&ur(a,h,l,d,c,m,u.x,u.y)&&Ot(u.prev,u,u.next)>=0)return!1;u=u.nextZ}return!0}function Np(o,t){let e=o;do{let n=e.prev,i=e.next.next;!Ri(n,i)&&vh(n,e,e.next,i)&&wr(n,i)&&wr(i,n)&&(t.push(n.i,e.i,i.i),Tr(e),Tr(e.next),e=o=i),e=e.next}while(e!==o);return zn(e)}function Dp(o,t,e,n,i,r){let s=o;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&Hp(s,a)){let l=Sh(s,a);s=zn(s,s.next),l=zn(l,l.next),br(s,t,e,n,i,r,0),br(l,t,e,n,i,r,0);return}a=a.next}s=s.next}while(s!==o)}function Up(o,t,e,n){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r]*n,l=r<s-1?t[r+1]*n:o.length,c=_h(o,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Gp(c))}i.sort(Bp);for(let r=0;r<i.length;r++)e=Fp(i[r],e);return e}function Bp(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Fp(o,t){let e=Op(o,t);if(!e)return t;let n=Sh(e,o);return zn(n,n.next),zn(e,e.next)}function Op(o,t){let e=t,n=o.x,i=o.y,r=-1/0,s;if(Ri(o,e))return e;do{if(Ri(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,s=e.x<e.next.x?e:e.next,d===n))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&yh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);wr(e,o)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&zp(s,e)))&&(s=e,h=d)}e=e.next}while(e!==a);return s}function zp(o,t){return Ot(o.prev,o,t.prev)<0&&Ot(t.next,o,o.next)<0}function Vp(o,t,e,n){let i=o;do i.z===0&&(i.z=Ml(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,kp(i)}function kp(o){let t,e=1;do{let n=o,i;o=null;let r=null;for(t=0;n;){t++;let s=n,a=0;for(let c=0;c<e&&(a++,s=s.nextZ,!!s);c++);let l=e;for(;a>0||l>0&&s;)a!==0&&(l===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,a--):(i=s,s=s.nextZ,l--),r?r.nextZ=i:o=i,i.prevZ=r,r=i;n=s}r.nextZ=null,e*=2}while(t>1);return o}function Ml(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Gp(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function yh(o,t,e,n,i,r,s,a){return(i-s)*(t-a)>=(o-s)*(r-a)&&(o-s)*(n-a)>=(e-s)*(t-a)&&(e-s)*(r-a)>=(i-s)*(n-a)}function ur(o,t,e,n,i,r,s,a){return!(o===s&&t===a)&&yh(o,t,e,n,i,r,s,a)}function Hp(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!Wp(o,t)&&(wr(o,t)&&wr(t,o)&&Xp(o,t)&&(Ot(o.prev,o,t.prev)||Ot(o,t.prev,t))||Ri(o,t)&&Ot(o.prev,o,o.next)>0&&Ot(t.prev,t,t.next)>0)}function Ot(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Ri(o,t){return o.x===t.x&&o.y===t.y}function vh(o,t,e,n){let i=ks(Ot(o,t,e)),r=ks(Ot(o,t,n)),s=ks(Ot(e,n,o)),a=ks(Ot(e,n,t));return!!(i!==r&&s!==a||i===0&&Vs(o,e,t)||r===0&&Vs(o,n,t)||s===0&&Vs(e,o,n)||a===0&&Vs(e,t,n))}function Vs(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function ks(o){return o>0?1:o<0?-1:0}function Wp(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&vh(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function wr(o,t){return Ot(o.prev,o,o.next)<0?Ot(o,t,o.next)>=0&&Ot(o,o.prev,t)>=0:Ot(o,t,o.prev)<0||Ot(o,o.next,t)<0}function Xp(o,t){let e=o,n=!1,i=(o.x+t.x)/2,r=(o.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function Sh(o,t){let e=bl(o.i,o.x,o.y),n=bl(t.i,t.x,t.y),i=o.next,r=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(o,t,e,n){let i=bl(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Tr(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function bl(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(o,t,e,n){let i=0;for(let r=t,s=e-n;r<e;r+=n)i+=(o[s]-o[r])*(o[r+1]+o[s+1]),s=r;return i}var wl=class{static triangulate(t,e,n=2){return qp(t,e,n)}},qe=class o{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];$u(t),Ku(n,t);let s=t.length;e.forEach($u);for(let l=0;l<e.length;l++)i.push(s),s+=e[l].length,Ku(n,e[l]);let a=wl.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $u(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Ku(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var Ii=class o extends bt{constructor(t=new on([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];s(c)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function s(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,S=e.bevelSegments!==void 0?e.bevelSegments:3,w=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Zp,p,u=!1,_,f,I,T;if(w){p=w.getSpacedPoints(h),u=!0,m=!1;let z=w.isCatmullRomCurve3?w.closed:!1;_=w.computeFrenetFrames(h,z),f=new C,I=new C,T=new C}m||(S=0,g=0,x=0,y=0);let b=a.extractPoints(c),M=b.shape,E=b.holes;!qe.isClockWise(M)&&(M=M.reverse());for(let z=0,U=E.length;z<U;z++){let B=E[z];qe.isClockWise(B)&&(E[z]=B.reverse())}function R(z){let B=10000000000000001e-36,G=z[0];for(let $=1;$<=z.length;$++){let et=$%z.length,j=z[et],ct=j.x-G.x,lt=j.y-G.y,ut=ct*ct+lt*lt,Ft=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(G.x),Math.abs(G.y)),_t=B*Ft*Ft;if(ut<=_t){z.splice(et,1),$--;continue}G=j}}R(M),E.forEach(R);let N=E.length,L=M;for(let z=0;z<N;z++){let U=E[z];M=M.concat(U)}function H(z,U,B){return U||Pt("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(U,B)}let X=M.length;function J(z,U,B){let G,$,et,j=z.x-U.x,ct=z.y-U.y,lt=B.x-z.x,ut=B.y-z.y,Ft=j*j+ct*ct,_t=j*ut-ct*lt;if(Math.abs(_t)>Number.EPSILON){let dt=Math.sqrt(Ft),gt=Math.sqrt(lt*lt+ut*ut),At=U.x-ct/dt,qt=U.y+j/dt,Ea=B.x-ut/gt,Ra=B.y+lt/gt,ir=((Ea-At)*ut-(Ra-qt)*lt)/(j*ut-ct*lt);G=At+j*ir-z.x,$=qt+ct*ir-z.y;let mu=G*G+$*$;if(mu<=2)return new Y(G,$);et=Math.sqrt(mu/2)}else{let dt=!1;j>Number.EPSILON?lt>Number.EPSILON&&(dt=!0):j<-Number.EPSILON?lt<-Number.EPSILON&&(dt=!0):Math.sign(ct)===Math.sign(ut)&&(dt=!0),dt?(G=-ct,$=j,et=Math.sqrt(Ft)):(G=j,$=ct,et=Math.sqrt(Ft/2))}return new Y(G/et,$/et)}let Z=[];for(let z=0,U=L.length,B=U-1,G=z+1;z<U;z++,B++,G++)B===U&&(B=0),G===U&&(G=0),Z[z]=J(L[z],L[B],L[G]);let st=[],Q,nt=Z.concat();for(let z=0,U=N;z<U;z++){let B=E[z];Q=[];for(let G=0,$=B.length,et=$-1,j=G+1;G<$;G++,et++,j++)et===$&&(et=0),j===$&&(j=0),Q[G]=J(B[G],B[et],B[j]);st.push(Q),nt=nt.concat(Q)}let at;if(S===0)at=qe.triangulateShape(L,E);else{let z=[],U=[];for(let B=0;B<S;B++){let G=B/S,$=g*Math.cos(G*Math.PI/2),et=x*Math.sin(G*Math.PI/2)+y;for(let j=0,ct=L.length;j<ct;j++){let lt=H(L[j],Z[j],et);O(lt.x,lt.y,-$),G===0&&z.push(lt)}for(let j=0,ct=N;j<ct;j++){let lt=E[j];Q=st[j];let ut=[];for(let Ft=0,_t=lt.length;Ft<_t;Ft++){let dt=H(lt[Ft],Q[Ft],et);O(dt.x,dt.y,-$),G===0&&ut.push(dt)}G===0&&U.push(ut)}}at=qe.triangulateShape(z,U)}let q=at.length,P=x+y;for(let z=0;z<X;z++){let U=m?H(M[z],nt[z],P):M[z];u?(I.copy(_.normals[0]).multiplyScalar(U.x),f.copy(_.binormals[0]).multiplyScalar(U.y),T.copy(p[0]).add(I).add(f),O(T.x,T.y,T.z)):O(U.x,U.y,0)}for(let z=1;z<=h;z++)for(let U=0;U<X;U++){let B=m?H(M[U],nt[U],P):M[U];u?(I.copy(_.normals[z]).multiplyScalar(B.x),f.copy(_.binormals[z]).multiplyScalar(B.y),T.copy(p[z]).add(I).add(f),O(T.x,T.y,T.z)):O(B.x,B.y,d/h*z)}for(let z=S-1;z>=0;z--){let U=z/S,B=g*Math.cos(U*Math.PI/2),G=x*Math.sin(U*Math.PI/2)+y;for(let $=0,et=L.length;$<et;$++){let j=H(L[$],Z[$],G);O(j.x,j.y,d+B)}for(let $=0,et=E.length;$<et;$++){let j=E[$];Q=st[$];for(let ct=0,lt=j.length;ct<lt;ct++){let ut=H(j[ct],Q[ct],G);u?O(ut.x,ut.y+p[h-1].y,p[h-1].x+B):O(ut.x,ut.y,d+B)}}}D(),V();function D(){let z=i.length/3;if(m){let U=0,B=X*U;for(let G=0;G<q;G++){let $=at[G];k($[2]+B,$[1]+B,$[0]+B)}U=h+S*2,B=X*U;for(let G=0;G<q;G++){let $=at[G];k($[0]+B,$[1]+B,$[2]+B)}}else{for(let U=0;U<q;U++){let B=at[U];k(B[2],B[1],B[0])}for(let U=0;U<q;U++){let B=at[U];k(B[0]+X*h,B[1]+X*h,B[2]+X*h)}}n.addGroup(z,i.length/3-z,0)}function V(){let z=i.length/3,U=0;F(L,U),U+=L.length;for(let B=0,G=E.length;B<G;B++){let $=E[B];F($,U),U+=$.length}n.addGroup(z,i.length/3-z,1)}function F(z,U){let B=z.length;for(;--B>=0;){let G=B,$=B-1;$<0&&($=z.length-1);for(let et=0,j=h+S*2;et<j;et++){let ct=X*et,lt=X*(et+1),ut=U+G+ct,Ft=U+$+ct,_t=U+$+lt,dt=U+G+lt;K(ut,Ft,_t,dt)}}}function O(z,U,B){l.push(z),l.push(U),l.push(B)}function k(z,U,B){tt(z),tt(U),tt(B);let G=i.length/3,$=v.generateTopUV(n,i,G-3,G-2,G-1);W($[0]),W($[1]),W($[2])}function K(z,U,B,G){tt(z),tt(U),tt(G),tt(U),tt(B),tt(G);let $=i.length/3,et=v.generateSideWallUV(n,i,$-6,$-3,$-2,$-1);W(et[0]),W(et[1]),W(et[3]),W(et[1]),W(et[2]),W(et[3])}function tt(z){i.push(l[z*3+0]),i.push(l[z*3+1]),i.push(l[z*3+2])}function W(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new co[i.type]().fromJSON(i)),new o(n,t.options)}},Zp={generateTopUV:function(o,t,e,n,i){let r=t[e*3],s=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Y(r,s),new Y(a,l),new Y(c,h)]},generateSideWallUV:function(o,t,e,n,i,r){let s=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],m=t[i*3],g=t[i*3+1],x=t[i*3+2],y=t[r*3],S=t[r*3+1],w=t[r*3+2];return Math.abs(a-h)<Math.abs(s-c)?[new Y(s,1-l),new Y(c,1-d),new Y(m,1-x),new Y(y,1-w)]:[new Y(a,1-l),new Y(h,1-d),new Y(g,1-x),new Y(S,1-w)]}};function Jp(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let r=o[n];e.shapes.push(r.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ar=class o extends oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}},Er=class o extends bt{constructor(t=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ft(i,0,Math.PI*2);let r=[],s=[],a=[],l=[],c=[],h=1/e,d=new C,m=new Y,g=new C,x=new C,y=new C,S=0,w=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:S=t[v+1].x-t[v].x,w=t[v+1].y-t[v].y,g.x=w*1,g.y=-S,g.z=w*0,y.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:S=t[v+1].x-t[v].x,w=t[v+1].y-t[v].y,g.x=w*1,g.y=-S,g.z=w*0,x.copy(g),g.x+=y.x,g.y+=y.y,g.z+=y.z,g.normalize(),l.push(g.x,g.y,g.z),y.copy(x)}for(let v=0;v<=e;v++){let p=n+v*h*i,u=Math.sin(p),_=Math.cos(p);for(let f=0;f<=t.length-1;f++){d.x=t[f].x*u,d.y=t[f].y,d.z=t[f].x*_,s.push(d.x,d.y,d.z),m.x=v/e,m.y=f/(t.length-1),a.push(m.x,m.y);let I=l[3*f+0]*u,T=l[3*f+1],b=l[3*f+0]*_;c.push(I,T,b)}}for(let v=0;v<e;v++)for(let p=0;p<t.length-1;p++){let u=p+v*t.length,_=u,f=u+t.length,I=u+t.length+1,T=u+1;r.push(_,f,T),r.push(I,T,f)}this.setIndex(r),this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}};var Rr=class o extends bt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(s+a,Math.PI),c=0,h=[],d=new C,m=new C,g=[],x=[],y=[],S=[];for(let w=0;w<=n;w++){let v=[],p=w/n,u=s+p*a,_=t*Math.cos(u),f=Math.sqrt(t*t-_*_),I=0;w===0&&s===0?I=.5/e:w===n&&l===Math.PI&&(I=-.5/e);for(let T=0;T<=e;T++){let b=T/e,M=i+b*r;d.x=-f*Math.cos(M),d.y=_,d.z=f*Math.sin(M),x.push(d.x,d.y,d.z),m.copy(d).normalize(),y.push(m.x,m.y,m.z),S.push(b+I,1-p),v.push(c++)}h.push(v)}for(let w=0;w<n;w++)for(let v=0;v<e;v++){let p=h[w][v+1],u=h[w][v],_=h[w+1][v],f=h[w+1][v+1];(w!==0||s>0)&&g.push(p,u,f),(w!==n-1||l<Math.PI)&&g.push(u,_,f)}this.setIndex(g),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ir=class o extends bt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,s=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:s,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],m=new C,g=new C,x=new C;for(let y=0;y<=n;y++){let S=s+y/n*a;for(let w=0;w<=i;w++){let v=w/i*r;g.x=(t+e*Math.cos(S))*Math.cos(v),g.y=(t+e*Math.cos(S))*Math.sin(v),g.z=e*Math.sin(S),c.push(g.x,g.y,g.z),m.x=t*Math.cos(v),m.y=t*Math.sin(v),x.subVectors(g,m).normalize(),h.push(x.x,x.y,x.z),d.push(w/i),d.push(y/n)}}for(let y=1;y<=n;y++)for(let S=1;S<=i;S++){let w=(i+1)*y+S-1,v=(i+1)*(y-1)+S-1,p=(i+1)*(y-1)+S,u=(i+1)*y+S;l.push(w,v,u),l.push(v,p,u)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Cr=class o extends bt{constructor(t=new Sr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new C,l=new C,c=new Y,h=new C,d=[],m=[],g=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(m,3)),this.setAttribute("uv",new mt(g,2));function y(){for(let p=0;p<e;p++)S(p);S(r===!1?e:0),v(),w()}function S(p){h=t.getPointAt(p/e,h);let u=s.normals[p],_=s.binormals[p];for(let f=0;f<=i;f++){let I=f/i*Math.PI*2,T=Math.sin(I),b=-Math.cos(I);l.x=b*u.x+T*_.x,l.y=b*u.y+T*_.y,l.z=b*u.z+T*_.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function w(){for(let p=1;p<=e;p++)for(let u=1;u<=i;u++){let _=(i+1)*(p-1)+(u-1),f=(i+1)*p+(u-1),I=(i+1)*p+u,T=(i+1)*(p-1)+u;x.push(_,f,T),x.push(f,I,T)}}function v(){for(let p=0;p<=e;p++)for(let u=0;u<=i;u++)c.x=p/e,c.y=u/i,g.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Mh(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];if(Qu(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Qu(i[0])){let r=[];for(let s=0,a=i.length;s<a;s++)r[s]=i[s].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ee(o){let t={};for(let e=0;e<o.length;e++){let n=Mh(o[e]);for(let i in n)t[i]=n[i]}return t}function Qu(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function hi(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function Gs(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}var Mn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}s=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let a=n+s>>>1;t<e[a]?s=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uo=class extends Mn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pl,endingEnd:pl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,s=t+1,a=i[r],l=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case ml:r=t,a=2*e-n;break;case gl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ml:s=t,l=2*n-e;break;case gl:s=1,l=n+i[1]-i[0];break;default:s=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,g=this._weightNext,x=(n-e)/(i-e),y=x*x,S=y*x,w=-m*S+2*m*y-m*x,v=(1+m)*S+(-1.5-2*m)*y+(-.5+m)*x+1,p=(-1-g)*S+(1.5+g)*y+.5*x,u=g*S-g*y;for(let _=0;_!==a;++_)r[_]=w*s[h+_]+v*s[c+_]+p*s[l+_]+u*s[d+_];return r}},ho=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let m=0;m!==a;++m)r[m]=s[c+m]*d+s[l+m]*h;return r}},fo=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},po=class extends Mn{interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(i-e),y=1-x;for(let S=0;S!==a;++S)r[S]=s[c+S]*y+s[l+S]*x;return r}let m=a*2,g=t-1;for(let x=0;x!==a;++x){let y=s[c+x],S=s[l+x],w=g*m+x*2,v=d[w],p=d[w+1],u=t*m+x*2,_=h[u],f=h[u+1],I=Kp(n,e,v,_,i);r[x]=bh(I,y,p,f,S)}return r}};function bh(o,t,e,n,i){let r=1-o;return r*r*r*t+3*r*r*o*e+3*r*o*o*n+o*o*o*i}function $p(o,t,e,n,i){let r=1-o;return 3*r*r*(e-t)+6*r*o*(n-e)+3*o*o*(i-n)}function Kp(o,t,e,n,i){let r=(o-t)/(i-t);for(let s=0;s<8;s++){let a=bh(r,t,e,n,i)-o;if(Math.abs(a)<1e-10)break;let l=$p(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hi(e,this.TimeBufferType),this.values=hi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hi(t.times,Array),values:hi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Gs(t.settings)&&(n.settings={inTangents:hi(t.settings.inTangents,Array),outTangents:hi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case $s:e=this.InterpolantFactoryMethodLinear;break;case Xs:e=this.InterpolantFactoryMethodSmooth;break;case dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return Xs;case this.InterpolantFactoryMethodBezier:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Gs(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Gs(this.settings)&&(th(this.settings.inTangents,t),th(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(s!==null&&s>l){Pt("KeyframeTrack: Out of order keys.",this,a,l,s),t=!1;break}s=l}if(i!==void 0&&Xd(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xs,r=t.length-1,s=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,m=d-n,g=d+n;for(let x=0;x!==n;++x){let y=e[d+x];if(y!==e[m+x]||y!==e[g+x]){l=!0;break}}}if(l){if(a!==s){t[s]=t[a];let d=a*n,m=s*n;for(let g=0;g!==n;++g)e[m+g]=e[d+g]}++s}}if(r>0){t[s]=t[r];for(let a=r*n,l=s*n,c=0;c!==n;++c)e[l+c]=e[a+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Gs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ju(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]+=t}function th(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]*=t}fe.prototype.ValueTypeName="";fe.prototype.TimeBufferType=Float32Array;fe.prototype.ValueBufferType=Float32Array;fe.prototype.DefaultInterpolation=$s;var bn=class extends fe{constructor(t,e,n){super(t,e,n)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=dr;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}};mo.prototype.ValueTypeName="color";var go=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}};go.prototype.ValueTypeName="number";var xo=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ve.slerpFlat(r,0,s,c-a,s,c,l);return r}},qr=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends fe{constructor(t,e,n){super(t,e,n)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=dr;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}};_o.prototype.ValueTypeName="vector";var yo=class{constructor(t,e,n){let i=this,r=!1,s=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,s,a),r=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,a),s===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=c.length;d<m;d+=2){let g=c[d],x=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wh=new yo,vo=class{constructor(t){this.manager=t!==void 0?t:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gl="\\[\\]\\.:\\/",Qp=new RegExp("["+Gl+"]","g"),Hl="[^"+Gl+"]",jp="[^"+Gl.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",Hl),e0=/(WCOD+)?/.source.replace("WCOD",jp),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),r0=new RegExp("^"+t0+e0+n0+i0+"$"),s0=["material","materials","bones","map"],Hs=["__proto__","constructor","prototype"],Tl=class{constructor(t,e,n){let i=n||Lt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Lt=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=r0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);s0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hs.includes(n)||Hs.includes(e.objectIndex)||Hs.includes(i)||Hs.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(s[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Tl;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E2=new Float32Array(1);var Al=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},eh=new Y,So=class{constructor(t=new Y(1/0,1/0),e=new Y(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=eh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,eh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},nh=new C,Ws=new C,fi=new C,di=new C,il=new C,o0=new C,a0=new C,It=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){nh.subVectors(t,this.start),Ws.subVectors(this.end,this.start);let n=Ws.dot(Ws);if(n===0)return 0;let r=Ws.dot(nh)/n;return e&&(r=ft(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=o0,n=a0){let i=10000000000000001e-32,r,s,a=this.start,l=t.start,c=this.end,h=t.end;fi.subVectors(c,a),di.subVectors(h,l),il.subVectors(a,l);let d=fi.dot(fi),m=di.dot(di),g=di.dot(il);if(d<=i&&m<=i)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(d<=i)r=0,s=g/m,s=ft(s,0,1);else{let x=fi.dot(il);if(m<=i)s=0,r=ft(-x/d,0,1);else{let y=fi.dot(di),S=d*m-y*y;S!==0?r=ft((y*g-x*m)/S,0,1):r=0,s=(y*r+g)/m,s<0?(s=0,r=ft(-x/d,0,1)):s>1&&(s=1,r=ft((y-x)/d,0,1))}}return e.copy(a).addScaledVector(fi,r),n.copy(l).addScaledVector(di,s),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Pr=class{constructor(){this.type="ShapePath",this.color=new Nt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new sn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let m=0,g=d-1;m<d;g=m++){let x=c[m],y=c[g];x.y>l.y!=y.y>l.y&&l.x<(y.x-x.x)*(l.y-x.y)/(y.y-x.y)+x.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Y);if(t(h,l))return h;let d=h.y,m=[],g=l.length;for(let x=0;x<g;x++){let y=l[x],S=l[(x+1)%g];if(y.y>d!=S.y>d){let w=y.x+(d-y.y)*(S.x-y.x)/(S.y-y.y);m.push(w)}}return m.length>1&&(m.sort((x,y)=>x-y),h.x=(m[0]+m[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Bt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=qe.area(c);if(h===0)continue;let d=new So;for(let m=0;m<c.length;m++)d.expandByPoint(c[m]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let m=r[d];if(m.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,m.points)){c.container=m.exclude?m.container:m,h=m.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let s=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new on;c.curves=l.subPath.curves,s.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new sn;h.curves=l.subPath.curves,c.holes.push(h)}return s}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,om=`#ifdef USE_ANISOTROPY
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,dm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:_0,alphatest_fragment:y0,alphatest_pars_fragment:v0,aomap_fragment:S0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:w0,begin_vertex:T0,beginnormal_vertex:A0,bsdfs:E0,iridescence_fragment:R0,bumpmap_pars_fragment:I0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:N0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:B0,common:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:z0,displacementmap_vertex:V0,emissivemap_fragment:k0,emissivemap_pars_fragment:G0,colorspace_fragment:H0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:om,envmap_vertex:$0,fog_vertex:K0,fog_pars_vertex:Q0,fog_fragment:j0,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:rm,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:um,lights_physical_fragment:hm,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,lightprobes_pars_fragment:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:vm,map_fragment:Sm,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:wm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Em,morphcolor_vertex:Rm,morphnormal_vertex:Im,morphtarget_pars_vertex:Cm,morphtarget_vertex:qm,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Nm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Vm,opaque_fragment:km,packing:Gm,premultiplied_alpha_fragment:Hm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Km,shadowmap_vertex:Qm,shadowmask_pars_fragment:jm,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:rg,specularmap_pars_fragment:sg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:ug,uv_pars_vertex:hg,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:yg,depth_vert:vg,depth_frag:Sg,distance_vert:Mg,distance_frag:bg,equirect_vert:wg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Eg,meshbasic_vert:Rg,meshbasic_frag:Ig,meshlambert_vert:Cg,meshlambert_frag:qg,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Ng,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Bg,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:zg,meshtoon_frag:Vg,points_vert:kg,points_frag:Gg,shadow_vert:Hg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:Yg};var rt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Th={basic:{uniforms:ee([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ee([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ee([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ee([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ee([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ee([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ee([rt.points,rt.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ee([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ee([rt.common,rt.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ee([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ee([rt.sprite,rt.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ee([rt.common,rt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ee([rt.lights,rt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Th.physical={uniforms:ee([Th.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Zg=new ht;Zg.set(-1,0,0,0,1,0,0,0,1);var Ov={[Rl]:"LINEAR_TONE_MAPPING",[Il]:"REINHARD_TONE_MAPPING",[Cl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Ll]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Pl]:"CUSTOM_TONE_MAPPING"};var zv=new Float32Array(16),Vv=new Float32Array(9),kv=new Float32Array(4);var Gv={[Rl]:"Linear",[Il]:"Reinhard",[Cl]:"Cineon",[ql]:"ACESFilmic",[Ll]:"AgX",[Nl]:"Neutral",[Pl]:"Custom"};var Hv={[ih]:"SHADOWMAP_TYPE_PCF",[rh]:"SHADOWMAP_TYPE_VSM"};var Wv={[hh]:"ENVMAP_MODE_REFRACTION"};var Xv={[El]:"ENVMAP_BLENDING_MULTIPLY",[ch]:"ENVMAP_BLENDING_MIX",[uh]:"ENVMAP_BLENDING_ADD"};var Jg=new ht;Jg.set(-1,0,0,0,1,0,0,0,1);var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var kc={};gu(kc,{AVERAGE:()=>Xl,BVH:()=>Vn,BVHHelper:()=>Cc,BVHShaderGLSL:()=>sa,CENTER:()=>Wl,CONTAINED:()=>wo,ExtendedTriangle:()=>Dt,FloatVertexAttributeTexture:()=>ns,GeometryBVH:()=>Fe,INTERSECTED:()=>De,IntVertexAttributeTexture:()=>Pc,LineBVH:()=>vc,LineLoopBVH:()=>$o,LineSegmentsBVH:()=>Jo,MeshBVH:()=>Oe,MeshBVHUniformStruct:()=>Lc,NOT_INTERSECTED:()=>ne,ObjectBVH:()=>Qr,OrientedBox:()=>zt,PointsBVH:()=>Mc,REVISION:()=>No,SAH:()=>Yl,SKIP_GENERATION:()=>Ze,STOP_TRAVERSAL:()=>Ah,SkinnedMeshBVH:()=>Ec,StaticGeometryGenerator:()=>Bc,UIntVertexAttributeTexture:()=>es,VertexAttributeTexture:()=>Ji,acceleratedRaycast:()=>I1,computeBatchedBoundsTree:()=>L1,computeBoundsTree:()=>q1,disposeBatchedBoundsTree:()=>N1,disposeBoundsTree:()=>P1,estimateMemoryInBytes:()=>zf,generateIndirectBuffer:()=>Bh,getBVHExtremes:()=>Of,getJSONStructure:()=>kf,getTriangleHitPointInfo:()=>Jh,shaderDistanceFunction:()=>H1,shaderIntersectFunction:()=>W1,shaderStructs:()=>G1,validateBounds:()=>Vf});var Wl=0,Xl=1,Yl=2,ne=0,De=1,wo=2,Ah=3;var Li=Math.pow(2,-24),Ze=Symbol("SKIP_GENERATION"),To={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ze]:!1};function wt(o,t,e){return e.min.x=t[o],e.min.y=t[o+1],e.min.z=t[o+2],e.max.x=t[o+3],e.max.y=t[o+4],e.max.z=t[o+5],e}function Br(o){let t=-1,e=-1/0;for(let n=0;n<3;n++){let i=o[n+3]-o[n];i>e&&(e=i,t=n)}return t}function Zl(o,t,e){for(let n=0;n<3;n++){let i=t[o+2*n],r=t[o+2*n+1],s=i-r,a=i+r;s<e[n]&&(e[n]=s),a>e[n+3]&&(e[n+3]=a)}}function Ao(o){let t=o[3]-o[0],e=o[4]-o[1],n=o[5]-o[2];return 2*(t*e+e*n+n*t)}function vt(o,t){return t[o+15]===65535}function Tt(o,t){return t[o+6]}function Ct(o,t){return t[o+14]}function Et(o){return o+8}function Rt(o,t){let e=t[o+6];return o+e*8}function An(o,t){return t[o+7]}function Eo(o,t,e,n,i){let r=1/0,s=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,d=1/0,m=1/0,g=1/0,x=-1/0,y=-1/0,S=-1/0,w=o.offset||0;for(let v=(t-w)*6,p=(t+e-w)*6;v<p;v+=6){let u=o[v+0],_=o[v+1],f=u-_,I=u+_;f<r&&(r=f),I>l&&(l=I),u<d&&(d=u),u>x&&(x=u);let T=o[v+2],b=o[v+3],M=T-b,E=T+b;M<s&&(s=M),E>c&&(c=E),T<m&&(m=T),T>y&&(y=T);let A=o[v+4],R=o[v+5],N=A-R,L=A+R;N<a&&(a=N),L>h&&(h=L),A<g&&(g=A),A>S&&(S=A)}n[0]=r,n[1]=s,n[2]=a,n[3]=l,n[4]=c,n[5]=h,i[0]=d,i[1]=m,i[2]=g,i[3]=x,i[4]=y,i[5]=S}var $e=8,Kl=8,$l=new Int32Array($e),Je=new Float32Array($e*6),Ni=new Float32Array($e*6),Ue=new Float32Array(6),Ro=new Float32Array(6),En=new Int32Array(Kl),Rh=new Float32Array(Kl*6);function Qg(o,t,e,n){for(let i=0;i<3;i++){let r=t[o+2*i],s=t[o+2*i+1],a=r-s,l=r+s;a<e[n+i]&&(e[n+i]=a),l>e[n+i+3]&&(e[n+i+3]=l)}}function Ih(o,t){let e=o[t+3]-o[t],n=o[t+4]-o[t+1],i=o[t+5]-o[t+2];return 2*(e*n+n*i+i*e)}function Ch(o,t,e,n,i,r){let s=-1,a=0;if(r===0)s=Br(t),s!==-1&&(a=(t[s]+t[s+3])/2);else if(r===1)s=Br(o),s!==-1&&(a=jg(e,n,i,s));else if(r===2){let l=Ao(o),c=1.25*i,h=e.offset||0,d=(n-h)*6,m=(n+i-h)*6;for(let g=0;g<3;g++){let x=t[g],w=(t[g+3]-x)/$e;if(i<Kl){for(let v=0;v<i;v++){let p=d+v*6,u=e[p+2*g],_=v;for(;_>0&&e[En[_-1]+2*g]>u;)En[_]=En[_-1],_--;En[_]=p}for(let v=0;v<3;v++)Ue[v]=1/0,Ue[v+3]=-1/0,Ro[v]=1/0,Ro[v+3]=-1/0;for(let v=i-1;v>=0;v--)Zl(En[v],e,Ro),Rh.set(Ro,v*6);for(let v=0;v<i-1;v++){Zl(En[v],e,Ue);let p=e[En[v+1]+2*g];if(e[En[v]+2*g]===p)continue;let u=v+1,_=i-u,f=Ao(Ue)/l,I=Ih(Rh,u*6)/l,T=1+1.25*(f*u+I*_);T<c&&(s=g,c=T,a=p)}}else{for(let u=0;u<$e;u++){$l[u]=0;for(let _=0;_<3;_++)Je[u*6+_]=1/0,Je[u*6+_+3]=-1/0}for(let u=d;u<m;u+=6){let I=~~((e[u+2*g]-x)/w);I>=$e&&(I=$e-1),$l[I]++,Qg(u,e,Je,I*6)}let v=($e-1)*6;for(let u=0;u<6;u++)Ni[v+u]=Je[v+u];for(let u=$e-2;u>=0;u--){let _=u*6,f=_+6;for(let I=0;I<3;I++)Ni[_+I]=Math.min(Je[_+I],Ni[f+I]),Ni[_+I+3]=Math.max(Je[_+I+3],Ni[f+I+3])}let p=0;for(let u=0;u<$e-1;u++){let _=u*6,f=$l[u];if(f!==0)for(let E=0;E<3;E++)p===0?(Ue[E]=Je[_+E],Ue[E+3]=Je[_+E+3]):(Ue[E]=Math.min(Ue[E],Je[_+E]),Ue[E+3]=Math.max(Ue[E+3],Je[_+E+3]));p+=f;let I=0,T=0;p!==0&&(I=Ao(Ue)/l);let b=i-p;b!==0&&(T=Ih(Ni,_+6)/l);let M=1+1.25*(I*p+T*b);M<c&&(s=g,c=M,a=x+w+u*w)}}}}else typeof r=="function"?{axis:s,pos:a}=r(o,t,e,n,i,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:s,pos:a}}function jg(o,t,e,n){let i=0,r=o.offset;for(let s=t,a=t+e;s<a;s++)i+=o[(s-r)*6+n*2];return i/e}function qh(o,t,e,n,i,r){let s=n,a=n+i-1,l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;s<=a&&e[(s-h)*6+c]<l;)s++;for(;s<=a&&e[(a-h)*6+c]>=l;)a--;if(s<a){for(let d=0;d<t;d++){let m=o[s*t+d];o[s*t+d]=o[a*t+d],o[a*t+d]=m}for(let d=0;d<6;d++){let m=s-h,g=a-h,x=e[m*6+d];e[m*6+d]=e[g*6+d],e[g*6+d]=x}s++,a--}else return s}}var t1=Math.pow(2,32),Di=new Float32Array(6),Io=new Float32Array(6);function e1(o,t,e,n,i,r){let{maxDepth:s,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:d,useSharedArrayBuffer:m=!1}=i,g=o.primitiveBuffer,x=o.primitiveBufferStride,y=m?SharedArrayBuffer:ArrayBuffer,S=new y(32*Math.max(1,2*Math.ceil(n)-1)),w=new Float32Array(S),v=new Uint32Array(S),p=new Uint16Array(S),u=0,_=!1;return Eo(t,e,n,Di,Io),T(e,n,0),S.slice(0,u*32);function f(b){d&&d((b-r.offset)/r.count)}function I(b,M,E){let A=b*2;v[b+6]=M,p[A+14]=E,p[A+15]=65535,f(M+E)}function T(b,M,E){let A=u++,R=A*8;w.set(Di,R),!_&&E>=s&&(_=!0,a&&console.warn(`BVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`));let N=M>c;if(M<=l&&!N||E>=s){I(R,b,M);return}let L=Ch(Di,Io,t,b,M,h),H=L.axis===-1?-1:qh(g,x,t,b,M,L);if(L.axis===-1||H===b||H===b+M){if(!N){I(R,b,M);return}L.axis=Math.max(0,Br(Di)),H=b+Math.max(1,Math.floor(M/2))}v[R+7]=L.axis;let X=H-b;Eo(t,b,X,Di,Io),T(b,X,E+1);let J=u-A;if(J>t1)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[R+6]=J;let Z=M-X;Eo(t,H,Z,Di,Io),T(H,Z,E+1)}}function Ph(o,t){let e=o.getRootRanges(t.range),n=e[0],i=e[e.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},s=new Float32Array(6*r.count);s.offset=r.offset,o.computePrimitiveBounds(r.offset,r.count,s),o._roots=e.map(a=>e1(o,s,a.offset,a.count,t,r))}var Me=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Ql=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},xt=new Ql;var Rn,Bi,Ui=[],Co=new Me(()=>new pt);function Lh(o,t,e,n,i,r){Rn=Co.getPrimitive(),Bi=Co.getPrimitive(),Ui.push(Rn,Bi),xt.setBuffer(o._roots[t]);let s=jl(0,o.geometry,e,n,i,r);xt.clearBuffer(),Co.releasePrimitive(Rn),Co.releasePrimitive(Bi),Ui.pop(),Ui.pop();let a=Ui.length;return a>0&&(Bi=Ui[a-1],Rn=Ui[a-2]),s}function jl(o,t,e,n,i=null,r=0,s=0){let{float32Array:a,uint16Array:l,uint32Array:c}=xt,h=o*2;if(vt(h,l)){let m=Tt(o,c),g=Ct(h,l);return wt(o,a,Rn),n(m,g,!1,s,r+o/8,Rn)}else{let M=function(A){let{uint16Array:R,uint32Array:N}=xt,L=A*2;for(;!vt(L,R);)A=Et(A),L=A*2;return Tt(A,N)},E=function(A){let{uint16Array:R,uint32Array:N}=xt,L=A*2;for(;!vt(L,R);)A=Rt(A,N),L=A*2;return Tt(A,N)+Ct(L,R)},m=Et(o),g=Rt(o,c),x=m,y=g,S,w,v,p;if(i&&(v=Rn,p=Bi,wt(x,a,v),wt(y,a,p),S=i(v),w=i(p),w<S)){x=g,y=m;let A=S;S=w,w=A,v=p}v||(v=Rn,wt(x,a,v));let u=vt(x*2,l),_=e(v,u,S,s+1,r+x/8),f;if(_===2){let A=M(x),N=E(x)-A;f=n(A,N,!0,s+1,r+x/8,v)}else f=_&&jl(x,t,e,n,i,r,s+1);if(f)return!0;p=Bi,wt(y,a,p);let I=vt(y*2,l),T=e(p,I,w,s+1,r+y/8),b;if(T===2){let A=M(y),N=E(y)-A;b=n(A,N,!0,s+1,r+y/8,p)}else b=T&&jl(y,t,e,n,i,r,s+1);return!!b}}var Fr=new xt.constructor,Po=new xt.constructor,In=new Me(()=>new pt),Fi=new pt,Oi=new pt,tc=new pt,ec=new pt,nc=!1;function Nh(o,t,e,n){if(nc)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");nc=!0;let i=o._roots,r=t._roots,s,a=0,l=0,c=new ot().copy(e).invert();for(let h=0,d=i.length;h<d;h++){Fr.setBuffer(i[h]),l=0;let m=In.getPrimitive();wt(0,Fr.float32Array,m),m.applyMatrix4(c);for(let g=0,x=r.length;g<x&&(Po.setBuffer(r[g]),s=Be(0,0,e,c,n,a,l,0,0,m),Po.clearBuffer(),l+=r[g].byteLength/32,!s);g++);if(In.releasePrimitive(m),Fr.clearBuffer(),a+=i[h].byteLength/32,s)break}return nc=!1,s}function Be(o,t,e,n,i,r=0,s=0,a=0,l=0,c=null,h=!1){let d,m;h?(d=Po,m=Fr):(d=Fr,m=Po);let g=d.float32Array,x=d.uint32Array,y=d.uint16Array,S=m.float32Array,w=m.uint32Array,v=m.uint16Array,p=o*2,u=t*2,_=vt(p,y),f=vt(u,v),I=!1;if(f&&_)h?I=i(Tt(t,w),Ct(t*2,v),Tt(o,x),Ct(o*2,y),l,s+t/8,a,r+o/8):I=i(Tt(o,x),Ct(o*2,y),Tt(t,w),Ct(t*2,v),a,r+o/8,l,s+t/8);else if(f){let T=In.getPrimitive();wt(t,S,T),T.applyMatrix4(e);let b=Et(o),M=Rt(o,x);wt(b,g,Fi),wt(M,g,Oi);let E=T.intersectsBox(Fi),A=T.intersectsBox(Oi);I=E&&Be(t,b,n,e,i,s,r,l,a+1,T,!h)||A&&Be(t,M,n,e,i,s,r,l,a+1,T,!h),In.releasePrimitive(T)}else{let T=Et(t),b=Rt(t,w);wt(T,S,tc),wt(b,S,ec);let M=c.intersectsBox(tc),E=c.intersectsBox(ec);if(M&&E)I=Be(o,T,e,n,i,r,s,a,l+1,c,h)||Be(o,b,e,n,i,r,s,a,l+1,c,h);else if(M)if(_)I=Be(o,T,e,n,i,r,s,a,l+1,c,h);else{let A=In.getPrimitive();A.copy(tc).applyMatrix4(e);let R=Et(o),N=Rt(o,x);wt(R,g,Fi),wt(N,g,Oi);let L=A.intersectsBox(Fi),H=A.intersectsBox(Oi);I=L&&Be(T,R,n,e,i,s,r,l,a+1,A,!h)||H&&Be(T,N,n,e,i,s,r,l,a+1,A,!h),In.releasePrimitive(A)}else if(E)if(_)I=Be(o,b,e,n,i,r,s,a,l+1,c,h);else{let A=In.getPrimitive();A.copy(ec).applyMatrix4(e);let R=Et(o),N=Rt(o,x);wt(R,g,Fi),wt(N,g,Oi);let L=A.intersectsBox(Fi),H=A.intersectsBox(Oi);I=L&&Be(b,R,n,e,i,s,r,l,a+1,A,!h)||H&&Be(b,N,n,e,i,s,r,l,a+1,A,!h),In.releasePrimitive(A)}}return I}var Lo=new class{constructor(){let o=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,s)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=s,this.buffer=o=r._roots[s],this.uint16Array=e=new Uint16Array(o),this.uint32Array=t=new Uint32Array(o)},this.reset=()=>{this.root=null,this.buffer=o=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let s=r*2;for(;!vt(s,e);)r=Et(r),s=r*2;return Tt(r,t)},this.getRangeEnd=r=>{let s=r*2;for(;!vt(s,e);)r=Rt(r,t),s=r*2;return Tt(r,t)+Ct(s,e)};let i=(r,s,a)=>{let l=s*2,c=vt(l,e);if(!r(a,c,s)&&!c){let d=Et(s),m=Rt(s,t);i(r,d,a+1),i(r,m,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((s,a,l)=>{if(a){let c=l*2,h=t[l+6],d=e[c+14];return r(s,a,new Float32Array(o,l*4,6),h,d)}else{let c=An(l,t);return r(s,a,new Float32Array(o,l*4,6),c)}})}}};var No="0.10.1";var Dh=new pt,zi=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=No);var Vn=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...To,...t},Ph(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let r=1/0,s=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let d=t,m=t+e;d<m;d++){this.writePrimitiveBounds(d,zi,0);let[g,x,y,S,w,v]=zi;g<r&&(r=g),S>l&&(l=S),x<s&&(s=x),w>c&&(c=w),y<a&&(a=y),v>h&&(h=v)}return n[i+0]=r,n[i+1]=s,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=h,n}computePrimitiveBounds(t,e,n){let i=n.offset||0;for(let r=t,s=t+e;r<s;r++){this.writePrimitiveBounds(r,zi,0);let[a,l,c,h,d,m]=zi,g=(a+h)/2,x=(l+d)/2,y=(c+m)/2,S=(h-a)/2,w=(d-l)/2,v=(m-c)/2,p=(r-i)*6;n[p+0]=g,n[p+1]=S+(Math.abs(g)+S)*Li,n[p+2]=x,n[p+3]=w+(Math.abs(x)+w)*Li,n[p+4]=y,n[p+5]=v+(Math.abs(y)+v)*Li}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,i=e.length;n<i;n++)e[n]+=t}else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],s=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,d=2*h;vt(d,a)&&(s[h+6]+=t)}}}}traverse(t,e=0){Lo.setBVH(this,e),Lo.traverse(t),Lo.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let i=t[e],r=new Uint32Array(i),s=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,d=h*2;if(vt(d,s)){let g=Tt(h,r),x=Ct(d,s);this.writePrimitiveRangeBounds(g,x,zi,0),a.set(zi,h)}else{let g=Et(h),x=Rt(h,r);for(let y=0;y<3;y++){let S=a[g+y],w=a[g+y+3],v=a[x+y],p=a[x+y+3];a[h+y]=S<v?S:v,a[h+y+3]=w>p?w:p}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{wt(0,new Float32Array(n),Dh),t.union(Dh)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:s,iterate:a}=t;if(i&&r){let d=i;i=(m,g,x,y,S)=>d(m,g,x,y,S)?!0:a(m,g,this,r,x,y,s)}else i||(r?i=(d,m,g,x)=>a(d,m,this,r,g,x,s):i=(d,m,g)=>g);let l=!1,c=0,h=this._roots;for(let d=0,m=h.length;d<m;d++){let g=h[d];if(l=Lh(this,d,n,i,e,c),l)break;c+=g.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:i}=n;return Nh(this,t,e,i)}};function Do(){return typeof SharedArrayBuffer<"u"}function Or(o){return o.index?o.index.count:o.attributes.position.count}function Cn(o){return Or(o)/3}function ic(o,t=ArrayBuffer){return o>65535?new Uint32Array(new t(4*o)):new Uint16Array(new t(2*o))}function Uh(o,t){if(!o.index){let e=o.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=ic(e,n);o.setIndex(new Mt(i,1));for(let r=0;r<e;r++)i[r]=r}}function rc(o,t,e){let n=Or(o)/e,i=t||o.drawRange,r=i.start/e,s=(i.start+i.count)/e,a=Math.max(0,r),l=Math.min(n,s)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function n1(o,t){return o.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function sc(o,t,e){let n=rc(o,t,e),i=n1(o,e);if(!i.length)return[n];let r=[],s=n.offset,a=n.offset+n.count,l=Or(o)/e,c=[];for(let m of i){let{offset:g,count:x}=m,y=g,S=isFinite(x)?x:l-g,w=g+S;y<a&&w>s&&(c.push({pos:Math.max(s,y),isStart:!0}),c.push({pos:Math.min(a,w),isStart:!1}))}c.sort((m,g)=>m.pos!==g.pos?m.pos-g.pos:m.type==="end"?-1:1);let h=0,d=null;for(let m of c){let g=m.pos;h!==0&&g!==d&&r.push({offset:d,count:g-d}),h+=m.isStart?1:-1,d=g}return r}function Bh(o,t){let e=o[o.length-1],n=e.offset+e.count>2**16,i=o.reduce((c,h)=>c+h.count,0),r=n?4:2,s=t?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(s):new Uint16Array(s),l=0;for(let c=0;c<o.length;c++){let{offset:h,count:d}=o[c];for(let m=0;m<d;m++)a[l+m]=h+m;l+=d}return a}var Fe=class extends Vn{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Do())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...To,...e},e[Ze]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let i=sc(e,t.range,n),r=Bh(i,t.useSharedArrayBuffer);this._indirectBuffer=r}else Uh(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new pt))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:sc(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var de=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let r=0,s=t.length;r<s;r++){let l=t[r][e];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let r=0,s=e.length;r<s;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}};de.prototype.setFromBox=(function(){let o=new C;return function(e,n){let i=n.min,r=n.max,s=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){o.x=i.x*l+r.x*(1-l),o.y=i.y*c+r.y*(1-c),o.z=i.z*h+r.z*(1-h);let d=e.dot(o);s=Math.min(d,s),a=Math.max(d,a)}this.min=s,this.max=a}})();var i1=(function(){let o=new C,t=new C,e=new C;return function(i,r,s){let a=i.start,l=o,c=r.start,h=t;e.subVectors(a,c),o.subVectors(i.end,i.start),t.subVectors(r.end,r.start);let d=e.dot(h),m=h.dot(l),g=h.dot(h),x=e.dot(l),S=l.dot(l)*g-m*m,w,v;S!==0?w=(d*m-x*g)/S:w=0,v=(d+w*m)/g,s.x=w,s.y=v}})(),zr=(function(){let o=new Y,t=new C,e=new C;return function(i,r,s,a){i1(i,r,o);let l=o.x,c=o.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,s),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,s);return}else if(c>=0&&c<=1){l<0?i.at(0,s):i.at(1,s),r.closestPointToPoint(s,!0,a);return}else{let h;l<0?h=i.start:h=i.end;let d;c<0?d=r.start:d=r.end;let m=t,g=e;if(i.closestPointToPoint(d,!0,t),r.closestPointToPoint(h,!0,e),m.distanceToSquared(d)<=g.distanceToSquared(h)){s.copy(m),a.copy(d);return}else{s.copy(h),a.copy(g);return}}}})(),Fh=(function(){let o=new C,t=new C,e=new Xt,n=new It;return function(r,s){let{radius:a,center:l}=r,{a:c,b:h,c:d}=s;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,o).distanceTo(l)<=a||(n.start=c,n.end=d,n.closestPointToPoint(l,!0,o).distanceTo(l)<=a)||(n.start=h,n.end=d,n.closestPointToPoint(l,!0,o).distanceTo(l)<=a))return!0;let y=s.getPlane(e);if(Math.abs(y.distanceToPoint(l))<=a){let w=y.projectPoint(l,t);if(s.containsPoint(w))return!0}return!1}})();var r1=["x","y","z"],ln=1e-15,Oh=ln*ln;function be(o){return Math.abs(o)<ln}var Dt=class extends St{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new de),this.points=[this.a,this.b,this.c],this.plane=new Xt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new It,this.needsUpdate=!0}intersectsSphere(t){return Fh(t,this)}update(){let t=this.a,e=this.b,n=this.c,i=this.points,r=this.satAxes,s=this.satBounds,a=r[0],l=s[0];this.getNormal(a),l.setFromPoints(a,i);let c=r[1],h=s[1];c.subVectors(t,e),h.setFromPoints(c,i);let d=r[2],m=s[2];d.subVectors(e,n),m.setFromPoints(d,i);let g=r[3],x=s[3];g.subVectors(n,t),x.setFromPoints(g,i);let y=c.length(),S=d.length(),w=g.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<ln?S<ln||w<ln?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):S<ln?w<ln?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):w<ln&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Dt.prototype.closestPointToSegment=(function(){let o=new C,t=new C,e=new It;return function(i,r=null,s=null){this.needsUpdate&&this.update();let{start:a,end:l}=i,c=this.points,h,d=1/0,m=this.plane.distanceToPoint(a),g=this.plane.distanceToPoint(l);if(m*g<0&&this.plane.intersectLine(i,o)!==null&&this.containsPoint(o))return r&&r.copy(o),s&&s.copy(o),0;for(let x=0;x<3;x++){let y=(x+1)%3;e.start.copy(c[x]),e.end.copy(c[y]),zr(e,i,o,t),h=o.distanceToSquared(t),h<d&&(d=h,r&&r.copy(o),s&&s.copy(t))}return this.closestPointToPoint(a,o),h=a.distanceToSquared(o),h<d&&(d=h,r&&r.copy(o),s&&s.copy(a)),this.closestPointToPoint(l,o),h=l.distanceToSquared(o),h<d&&(d=h,r&&r.copy(o),s&&s.copy(l)),Math.sqrt(d)}})();Dt.prototype.intersectsTriangle=(function(){let o=new Dt,t=new de,e=new de,n=new C,i=new C,r=new C,s=new C,a=new It,l=new It,c=new C,h=new Y,d=new Y;function m(p,u,_,f){let I=n;!p.isDegenerateIntoPoint&&!p.isDegenerateIntoSegment?I.copy(p.plane.normal):I.copy(u.plane.normal);let T=p.satBounds,b=p.satAxes;for(let A=1;A<4;A++){let R=T[A],N=b[A];if(t.setFromPoints(N,u.points),R.isSeparated(t)||(s.copy(I).cross(N),t.setFromPoints(s,p.points),e.setFromPoints(s,u.points),t.isSeparated(e)))return!1}let M=u.satBounds,E=u.satAxes;for(let A=1;A<4;A++){let R=M[A],N=E[A];if(t.setFromPoints(N,p.points),R.isSeparated(t)||(s.crossVectors(I,N),t.setFromPoints(s,p.points),e.setFromPoints(s,u.points),t.isSeparated(e)))return!1}return _&&(f||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),_.start.set(0,0,0),_.end.set(0,0,0)),!0}function g(p,u,_,f,I,T,b,M,E,A,R){let N=b/(b-M);A.x=f+(I-f)*N,R.start.subVectors(u,p).multiplyScalar(N).add(p),N=b/(b-E),A.y=f+(T-f)*N,R.end.subVectors(_,p).multiplyScalar(N).add(p)}function x(p,u,_,f,I,T,b,M,E,A,R){if(I>0)g(p.c,p.a,p.b,f,u,_,E,b,M,A,R);else if(T>0)g(p.b,p.a,p.c,_,u,f,M,b,E,A,R);else if(M*E>0||b!=0)g(p.a,p.b,p.c,u,_,f,b,M,E,A,R);else if(M!=0)g(p.b,p.a,p.c,_,u,f,M,b,E,A,R);else if(E!=0)g(p.c,p.a,p.b,f,u,_,E,b,M,A,R);else return!0;return!1}function y(p,u,_,f){let I=u.degenerateSegment,T=p.plane.distanceToPoint(I.start),b=p.plane.distanceToPoint(I.end);return be(T)?be(b)?m(p,u,_,f):(_&&(_.start.copy(I.start),_.end.copy(I.start)),p.containsPoint(I.start)):be(b)?(_&&(_.start.copy(I.end),_.end.copy(I.end)),p.containsPoint(I.end)):p.plane.intersectLine(I,n)!=null?(_&&(_.start.copy(n),_.end.copy(n)),p.containsPoint(n)):!1}function S(p,u,_){let f=u.a;return be(p.plane.distanceToPoint(f))&&p.containsPoint(f)?(_&&(_.start.copy(f),_.end.copy(f)),!0):!1}function w(p,u,_){let f=p.degenerateSegment,I=u.a;return f.closestPointToPoint(I,!0,n),I.distanceToSquared(n)<Oh?(_&&(_.start.copy(I),_.end.copy(I)),!0):!1}function v(p,u,_,f){if(p.isDegenerateIntoSegment)if(u.isDegenerateIntoSegment){let I=p.degenerateSegment,T=u.degenerateSegment,b=i,M=r;I.delta(b),T.delta(M);let E=n.subVectors(T.start,I.start),A=b.x*M.y-b.y*M.x;if(be(A))return!1;let R=(E.x*M.y-E.y*M.x)/A,N=-(b.x*E.y-b.y*E.x)/A;if(R<0||R>1||N<0||N>1)return!1;let L=I.start.z+b.z*R,H=T.start.z+M.z*N;return be(L-H)?(_&&(_.start.copy(I.start).addScaledVector(b,R),_.end.copy(I.start).addScaledVector(b,R)),!0):!1}else return u.isDegenerateIntoPoint?w(p,u,_):y(u,p,_,f);else{if(p.isDegenerateIntoPoint)return u.isDegenerateIntoPoint?u.a.distanceToSquared(p.a)<Oh?(_&&(_.start.copy(p.a),_.end.copy(p.a)),!0):!1:u.isDegenerateIntoSegment?w(u,p,_):S(u,p,_);if(u.isDegenerateIntoPoint)return S(p,u,_);if(u.isDegenerateIntoSegment)return y(p,u,_,f)}}return function(u,_=null,f=!1){this.needsUpdate&&this.update(),u.isExtendedTriangle?u.needsUpdate&&u.update():(o.copy(u),o.update(),u=o);let I=v(this,u,_,f);if(I!==void 0)return I;let T=this.plane,b=u.plane,M=b.distanceToPoint(this.a),E=b.distanceToPoint(this.b),A=b.distanceToPoint(this.c);be(M)&&(M=0),be(E)&&(E=0),be(A)&&(A=0);let R=M*E,N=M*A;if(R>0&&N>0)return!1;let L=T.distanceToPoint(u.a),H=T.distanceToPoint(u.b),X=T.distanceToPoint(u.c);be(L)&&(L=0),be(H)&&(H=0),be(X)&&(X=0);let J=L*H,Z=L*X;if(J>0&&Z>0)return!1;i.copy(T.normal),r.copy(b.normal);let st=i.cross(r),Q=0,nt=Math.abs(st.x),at=Math.abs(st.y);at>nt&&(nt=at,Q=1),Math.abs(st.z)>nt&&(Q=2);let P=r1[Q],D=this.a[P],V=this.b[P],F=this.c[P],O=u.a[P],k=u.b[P],K=u.c[P];if(x(this,D,V,F,R,N,M,E,A,h,a))return m(this,u,_,f);if(x(u,O,k,K,J,Z,L,H,X,d,l))return m(this,u,_,f);if(h.y<h.x){let tt=h.y;h.y=h.x,h.x=tt,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(d.y<d.x){let tt=d.y;d.y=d.x,d.x=tt,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<d.x||d.y<h.x?!1:(_&&(d.x>h.x?_.start.copy(l.start):_.start.copy(a.start),d.y<h.y?_.end.copy(l.end):_.end.copy(a.end)),!0)}})();Dt.prototype.distanceToPoint=(function(){let o=new C;return function(e){return this.closestPointToPoint(e,o),e.distanceTo(o)}})();Dt.prototype.distanceToTriangle=(function(){let o=new C,t=new C,e=["a","b","c"],n=new It,i=new It;return function(s,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(s,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let d=0;d<3;d++){let m,g=e[d],x=s[g];this.closestPointToPoint(x,o),m=x.distanceToSquared(o),m<h&&(h=m,a&&a.copy(o),l&&l.copy(x));let y=this[g];s.closestPointToPoint(y,o),m=y.distanceToSquared(o),m<h&&(h=m,a&&a.copy(y),l&&l.copy(o))}for(let d=0;d<3;d++){let m=e[d],g=e[(d+1)%3];n.set(this[m],this[g]);for(let x=0;x<3;x++){let y=e[x],S=e[(x+1)%3];i.set(s[y],s[S]),zr(n,i,o,t);let w=o.distanceToSquared(t);w<h&&(h=w,a&&a.copy(o),l&&l.copy(t))}}return Math.sqrt(h)}})();var zt=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new ot,this.invMatrix=new ot,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new de),this.alignedSatBounds=new Array(3).fill().map(()=>new de),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};zt.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){let m=1*c|2*h|4*d,g=i[m];g.x=c?n.x:e.x,g.y=h?n.y:e.y,g.z=d?n.z:e.z,g.applyMatrix4(t)}let r=this.satBounds,s=this.satAxes,a=i[0];for(let c=0;c<3;c++){let h=s[c],d=r[c],m=1<<c,g=i[m];h.subVectors(a,g),d.setFromPoints(h,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();zt.prototype.intersectsBox=(function(){let o=new de;return function(e){this.needsUpdate&&this.update();let n=e.min,i=e.max,r=this.satBounds,s=this.satAxes,a=this.alignedSatBounds;if(o.min=n.x,o.max=i.x,a[0].isSeparated(o)||(o.min=n.y,o.max=i.y,a[1].isSeparated(o))||(o.min=n.z,o.max=i.z,a[2].isSeparated(o)))return!1;for(let l=0;l<3;l++){let c=s[l],h=r[l];if(o.setFromBox(c,e),h.isSeparated(o))return!1}return!0}})();zt.prototype.intersectsTriangle=(function(){let o=new Dt,t=new Array(3),e=new de,n=new de,i=new C;return function(s){this.needsUpdate&&this.update(),s.isExtendedTriangle?s.needsUpdate&&s.update():(o.copy(s),o.update(),s=o);let a=this.satBounds,l=this.satAxes;t[0]=s.a,t[1]=s.b,t[2]=s.c;for(let m=0;m<3;m++){let g=a[m],x=l[m];if(e.setFromPoints(x,t),g.isSeparated(e))return!1}let c=s.satBounds,h=s.satAxes,d=this.points;for(let m=0;m<3;m++){let g=c[m],x=h[m];if(e.setFromPoints(x,d),g.isSeparated(e))return!1}for(let m=0;m<3;m++){let g=l[m];for(let x=0;x<4;x++){let y=h[x];if(i.crossVectors(g,y),e.setFromPoints(i,t),n.setFromPoints(i,d),e.isSeparated(n))return!1}}return!0}})();zt.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();zt.prototype.distanceToPoint=(function(){let o=new C;return function(e){return this.closestPointToPoint(e,o),e.distanceTo(o)}})();zt.prototype.distanceToBox=(function(){let o=["x","y","z"],t=new Array(12).fill().map(()=>new It),e=new Array(12).fill().map(()=>new It),n=new C,i=new C;return function(s,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(s))return(l||c)&&(s.getCenter(i),this.closestPointToPoint(i,n),s.clampPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let h=a*a,d=s.min,m=s.max,g=this.points,x=1/0;for(let S=0;S<8;S++){let w=g[S];i.copy(w).clamp(d,m);let v=w.distanceToSquared(i);if(v<x&&(x=v,l&&l.copy(w),c&&c.copy(i),v<h))return Math.sqrt(v)}let y=0;for(let S=0;S<3;S++)for(let w=0;w<=1;w++)for(let v=0;v<=1;v++){let p=(S+1)%3,u=(S+2)%3,_=w<<p|v<<u,f=1<<S|w<<p|v<<u,I=g[_],T=g[f];t[y].set(I,T);let M=o[S],E=o[p],A=o[u],R=e[y],N=R.start,L=R.end;N[M]=d[M],N[E]=w?d[E]:m[E],N[A]=v?d[A]:m[A],L[M]=m[M],L[E]=w?d[E]:m[E],L[A]=v?d[A]:m[A],y++}for(let S=0;S<=1;S++)for(let w=0;w<=1;w++)for(let v=0;v<=1;v++){i.x=S?m.x:d.x,i.y=w?m.y:d.y,i.z=v?m.z:d.z,this.closestPointToPoint(i,n);let p=i.distanceToSquared(n);if(p<x&&(x=p,l&&l.copy(n),c&&c.copy(i),p<h))return Math.sqrt(p)}for(let S=0;S<12;S++){let w=t[S];for(let v=0;v<12;v++){let p=e[v];zr(w,p,n,i);let u=n.distanceToSquared(i);if(u<x&&(x=u,l&&l.copy(n),c&&c.copy(i),u<h))return Math.sqrt(u)}}return Math.sqrt(x)}})();var oc=class extends Me{constructor(){super(()=>new Dt)}},re=new oc;var Vr=new C,ac=new C;function zh(o,t,e={},n=0,i=1/0){let r=n*n,s=i*i,a=1/0,l=null;if(o.shapecast({boundsTraverseOrder:h=>(Vr.copy(t).clamp(h.min,h.max),Vr.distanceToSquared(t)),intersectsBounds:(h,d,m)=>m<a&&m<s,intersectsTriangle:(h,d)=>{h.closestPointToPoint(t,Vr);let m=t.distanceToSquared(Vr);return m<a&&(ac.copy(Vr),a=m,l=d),m<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(ac):e.point=ac.clone(),e.distance=c,e.faceIndex=l,e}var Uo=parseInt("188")>=169,s1=parseInt("188")<=161,kn=new C,Gn=new C,Hn=new C,Bo=new Y,Fo=new Y,Oo=new Y,Vh=new C,kh=new C,Gh=new C,kr=new C;function o1(o,t,e,n,i,r,s,a){let l;if(r===Ci?l=o.intersectTriangle(n,e,t,!0,i):l=o.intersectTriangle(t,e,n,r!==Lr,i),l===null)return null;let c=o.origin.distanceTo(i);return c<s||c>a?null:{distance:c,point:i.clone()}}function Hh(o,t,e,n,i,r,s,a,l,c,h){kn.fromBufferAttribute(t,r),Gn.fromBufferAttribute(t,s),Hn.fromBufferAttribute(t,a);let d=o1(o,kn,Gn,Hn,kr,l,c,h);if(d){if(n){Bo.fromBufferAttribute(n,r),Fo.fromBufferAttribute(n,s),Oo.fromBufferAttribute(n,a),d.uv=new Y;let g=St.getInterpolation(kr,kn,Gn,Hn,Bo,Fo,Oo,d.uv);Uo||(d.uv=g)}if(i){Bo.fromBufferAttribute(i,r),Fo.fromBufferAttribute(i,s),Oo.fromBufferAttribute(i,a),d.uv1=new Y;let g=St.getInterpolation(kr,kn,Gn,Hn,Bo,Fo,Oo,d.uv1);Uo||(d.uv1=g),s1&&(d.uv2=d.uv1)}if(e){Vh.fromBufferAttribute(e,r),kh.fromBufferAttribute(e,s),Gh.fromBufferAttribute(e,a),d.normal=new C;let g=St.getInterpolation(kr,kn,Gn,Hn,Vh,kh,Gh,d.normal);d.normal.dot(o.direction)>0&&d.normal.multiplyScalar(-1),Uo||(d.normal=g)}let m={a:r,b:s,c:a,normal:new C,materialIndex:0};if(St.getNormal(kn,Gn,Hn,m.normal),d.face=m,d.faceIndex=r,Uo){let g=new C;St.getBarycoord(kr,kn,Gn,Hn,g),d.barycoord=g}}return d}function Wh(o){return o&&o.isMaterial?o.side:o}function Vi(o,t,e,n,i,r,s){let a=n*3,l=a+0,c=a+1,h=a+2,{index:d,groups:m}=o;o.index&&(l=d.getX(l),c=d.getX(c),h=d.getX(h));let{position:g,normal:x,uv:y,uv1:S}=o.attributes;if(Array.isArray(t)){let w=n*3;for(let v=0,p=m.length;v<p;v++){let{start:u,count:_,materialIndex:f}=m[v];if(w>=u&&w<u+_){let I=Wh(t[f]),T=Hh(e,g,x,y,S,l,c,h,I,r,s);if(T)if(T.faceIndex=n,T.face.materialIndex=f,i)i.push(T);else return T}}}else{let w=Wh(t),v=Hh(e,g,x,y,S,l,c,h,w,r,s);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}function Ut(o,t,e,n){let i=o.a,r=o.b,s=o.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c)}var Gr=new C,Hr=new C,Wr=new C,Xh=new Y,Yh=new Y,Zh=new Y;function Jh(o,t,e,n){let i=t.getIndex().array,r=t.getAttribute("position"),s=t.getAttribute("uv"),a=i[e*3],l=i[e*3+1],c=i[e*3+2];Gr.fromBufferAttribute(r,a),Hr.fromBufferAttribute(r,l),Wr.fromBufferAttribute(r,c);let h=0,d=t.groups,m=e*3;for(let y=0,S=d.length;y<S;y++){let w=d[y],{start:v,count:p}=w;if(m>=v&&m<v+p){h=w.materialIndex;break}}let g=n&&n.barycoord?n.barycoord:new C;St.getBarycoord(o,Gr,Hr,Wr,g);let x=null;return s&&(Xh.fromBufferAttribute(s,a),Yh.fromBufferAttribute(s,l),Zh.fromBufferAttribute(s,c),n&&n.uv?x=n.uv:x=new Y,St.getInterpolation(o,Gr,Hr,Wr,Xh,Yh,Zh,x)),n?(n.face||(n.face={}),n.face.a=a,n.face.b=l,n.face.c=c,n.face.materialIndex=h,n.face.normal||(n.face.normal=new C),St.getNormal(Gr,Hr,Wr,n.face.normal),x&&(n.uv=x),n.barycoord=g,n):{face:{a,b:l,c,materialIndex:h,normal:St.getNormal(Gr,Hr,Wr,new C)},uv:x,barycoord:g}}function $h(o,t,e,n,i,r,s,a){let{geometry:l,_indirectBuffer:c}=o;for(let h=n,d=n+i;h<d;h++)Vi(l,t,e,h,r,s,a)}function Kh(o,t,e,n,i,r,s){let{geometry:a,_indirectBuffer:l}=o,c=1/0,h=null;for(let d=n,m=n+i;d<m;d++){let g;g=Vi(a,t,e,d,null,r,s),g&&g.distance<c&&(h=g,c=g.distance)}return h}function Qh(o,t,e,n,i,r,s){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=o,d=t+o;h<d;h++){let m;if(m=h,Ut(s,m*3,l,c),s.needsUpdate=!0,n(s,m,i,r))return!0}return!1}function jh(o,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=o.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,s,a,l,c=0,h=o._roots;for(let m=0,g=h.length;m<g;m++)r=h[m],s=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(m,g,x=!1){let y=m*2;if(vt(y,a)){let S=Tt(m,s),w=Ct(y,a),v=1/0,p=1/0,u=1/0,_=-1/0,f=-1/0,I=-1/0;for(let T=3*S,b=3*(S+w);T<b;T++){let M=n[T],E=i.getX(M),A=i.getY(M),R=i.getZ(M);E<v&&(v=E),E>_&&(_=E),A<p&&(p=A),A>f&&(f=A),R<u&&(u=R),R>I&&(I=R)}return l[m+0]!==v||l[m+1]!==p||l[m+2]!==u||l[m+3]!==_||l[m+4]!==f||l[m+5]!==I?(l[m+0]=v,l[m+1]=p,l[m+2]=u,l[m+3]=_,l[m+4]=f,l[m+5]=I,!0):!1}else{let S=Et(m),w=Rt(m,s),v=x,p=!1,u=!1;if(t){if(!v){let M=S/8+g/32,E=w/8+g/32;p=t.has(M),u=t.has(E),v=!p&&!u}}else p=!0,u=!0;let _=v||p,f=v||u,I=!1;_&&(I=d(S,g,v));let T=!1;f&&(T=d(w,g,v));let b=I||T;if(b)for(let M=0;M<3;M++){let E=S+M,A=w+M,R=l[E],N=l[E+3],L=l[A],H=l[A+3];l[m+M]=R<L?R:L,l[m+M+3]=N>H?N:H}return b}}}function jt(o,t,e,n,i){let r,s,a,l,c,h,d=1/e.direction.x,m=1/e.direction.y,g=1/e.direction.z,x=e.origin.x,y=e.origin.y,S=e.origin.z,w=t[o],v=t[o+3],p=t[o+1],u=t[o+3+1],_=t[o+2],f=t[o+3+2];return d>=0?(r=(w-x)*d,s=(v-x)*d):(r=(v-x)*d,s=(w-x)*d),m>=0?(a=(p-y)*m,l=(u-y)*m):(a=(u-y)*m,l=(p-y)*m),r>l||a>s||((a>r||isNaN(r))&&(r=a),(l<s||isNaN(s))&&(s=l),g>=0?(c=(_-S)*g,h=(f-S)*g):(c=(f-S)*g,h=(_-S)*g),r>h||c>s)?!1:((c>r||r!==r)&&(r=c),(h<s||s!==s)&&(s=h),r<=i&&s>=n)}function tf(o,t,e,n,i,r,s,a){let{geometry:l,_indirectBuffer:c}=o;for(let h=n,d=n+i;h<d;h++){let m=c?c[h]:h;Vi(l,t,e,m,r,s,a)}}function ef(o,t,e,n,i,r,s){let{geometry:a,_indirectBuffer:l}=o,c=1/0,h=null;for(let d=n,m=n+i;d<m;d++){let g;g=Vi(a,t,e,l?l[d]:d,null,r,s),g&&g.distance<c&&(h=g,c=g.distance)}return h}function nf(o,t,e,n,i,r,s){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=o,d=t+o;h<d;h++){let m;if(m=e.resolveTriangleIndex(h),Ut(s,m*3,l,c),s.needsUpdate=!0,n(s,m,i,r))return!0}return!1}function rf(o,t,e,n,i,r,s){xt.setBuffer(o._roots[t]),jt(0,xt.float32Array,n,r,s)&&lc(0,o,e,n,i,r,s),xt.clearBuffer()}function lc(o,t,e,n,i,r,s){let{float32Array:a,uint16Array:l,uint32Array:c}=xt,h=o*2;if(vt(h,l)){let m=Tt(o,c),g=Ct(h,l);$h(t,e,n,m,g,i,r,s)}else{let m=Et(o);jt(m,a,n,r,s)&&lc(m,t,e,n,i,r,s);let g=Rt(o,c);jt(g,a,n,r,s)&&lc(g,t,e,n,i,r,s)}}var a1=["x","y","z"];function sf(o,t,e,n,i,r){xt.setBuffer(o._roots[t]);let s=null;return jt(0,xt.float32Array,n,i,r)&&(s=cc(0,o,e,n,i,r)),xt.clearBuffer(),s}function cc(o,t,e,n,i,r){let{float32Array:s,uint16Array:a,uint32Array:l}=xt,c=o*2;if(vt(c,a)){let d=Tt(o,l),m=Ct(c,a);return Kh(t,e,n,d,m,i,r)}else{let d=An(o,l),m=a1[d],x=n.direction[m]>=0,y,S;x?(y=Et(o),S=Rt(o,l)):(y=Rt(o,l),S=Et(o));let v=jt(y,s,n,i,r)?cc(y,t,e,n,i,r):null;if(v){let _=v.point[m];if(x?_<=s[S+d]:_>=s[S+d+3])return v}let u=jt(S,s,n,i,r)?cc(S,t,e,n,i,r):null;return v&&u?v.distance<=u.distance?v:u:v||u||null}}var zo=new pt,ki=new Dt,Gi=new Dt,Xr=new ot,of=new zt,Vo=new zt;function af(o,t,e,n){xt.setBuffer(o._roots[t]);let i=uc(0,o,e,n);return xt.clearBuffer(),i}function uc(o,t,e,n,i=null){let{float32Array:r,uint16Array:s,uint32Array:a}=xt,l=o*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),of.set(e.boundingBox.min,e.boundingBox.max,n),i=of),vt(l,s)){let h=t.geometry,d=h.index,m=h.attributes.position,g=e.index,x=e.attributes.position,y=Tt(o,a),S=Ct(l,s);if(Xr.copy(n).invert(),e.boundsTree)return wt(o,r,Vo),Vo.matrix.copy(Xr),Vo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Vo.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let p=y*3,u=(S+y)*3;p<u;p+=3)if(Ut(Gi,p,d,m),Gi.needsUpdate=!0,v.intersectsTriangle(Gi))return!0;return!1}});{let w=Cn(e);for(let v=y*3,p=(S+y)*3;v<p;v+=3){Ut(ki,v,d,m),ki.a.applyMatrix4(Xr),ki.b.applyMatrix4(Xr),ki.c.applyMatrix4(Xr),ki.needsUpdate=!0;for(let u=0,_=w*3;u<_;u+=3)if(Ut(Gi,u,g,x),Gi.needsUpdate=!0,ki.intersectsTriangle(Gi))return!0}}}else{let h=Et(o),d=Rt(o,a);return wt(h,r,zo),!!(i.intersectsBox(zo)&&uc(h,t,e,n,i)||(wt(d,r,zo),i.intersectsBox(zo)&&uc(d,t,e,n,i)))}}var ko=new ot,hc=new zt,Yr=new zt,l1=new C,c1=new C,u1=new C,h1=new C;function lf(o,t,e,n={},i={},r=0,s=1/0){t.boundingBox||t.computeBoundingBox(),hc.set(t.boundingBox.min,t.boundingBox.max,e),hc.needsUpdate=!0;let a=o.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,d=t.index,m=re.getPrimitive(),g=re.getPrimitive(),x=l1,y=c1,S=null,w=null;i&&(S=u1,w=h1);let v=1/0,p=null,u=null;return ko.copy(e).invert(),Yr.matrix.copy(ko),o.shapecast({boundsTraverseOrder:_=>hc.distanceToBox(_),intersectsBounds:(_,f,I)=>I<v&&I<s?(f&&(Yr.min.copy(_.min),Yr.max.copy(_.max),Yr.needsUpdate=!0),!0):!1,intersectsRange:(_,f)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:T=>Yr.distanceToBox(T),intersectsBounds:(T,b,M)=>M<v&&M<s,intersectsRange:(T,b)=>{for(let M=T,E=T+b;M<E;M++){Ut(g,3*M,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let A=_,R=_+f;A<R;A++){Ut(m,3*A,c,l),m.needsUpdate=!0;let N=m.distanceToTriangle(g,x,S);if(N<v&&(y.copy(x),w&&w.copy(S),v=N,p=A,u=M),N<r)return!0}}}});{let I=Cn(t);for(let T=0,b=I;T<b;T++){Ut(g,3*T,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let M=_,E=_+f;M<E;M++){Ut(m,3*M,c,l),m.needsUpdate=!0;let A=m.distanceToTriangle(g,x,S);if(A<v&&(y.copy(x),w&&w.copy(S),v=A,p=M,u=T),A<r)return!0}}}}}),re.releasePrimitive(m),re.releasePrimitive(g),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=p,i&&(i.point?i.point.copy(w):i.point=w.clone(),i.point.applyMatrix4(ko),y.applyMatrix4(ko),i.distance=y.sub(i.point).length(),i.faceIndex=u),n)}function cf(o,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=o.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,s,a,l,c=0,h=o._roots;for(let m=0,g=h.length;m<g;m++)r=h[m],s=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(m,g,x=!1){let y=m*2;if(vt(y,a)){let S=Tt(m,s),w=Ct(y,a),v=1/0,p=1/0,u=1/0,_=-1/0,f=-1/0,I=-1/0;for(let T=S,b=S+w;T<b;T++){let M=3*o.resolveTriangleIndex(T);for(let E=0;E<3;E++){let A=M+E;A=n?n[A]:A;let R=i.getX(A),N=i.getY(A),L=i.getZ(A);R<v&&(v=R),R>_&&(_=R),N<p&&(p=N),N>f&&(f=N),L<u&&(u=L),L>I&&(I=L)}}return l[m+0]!==v||l[m+1]!==p||l[m+2]!==u||l[m+3]!==_||l[m+4]!==f||l[m+5]!==I?(l[m+0]=v,l[m+1]=p,l[m+2]=u,l[m+3]=_,l[m+4]=f,l[m+5]=I,!0):!1}else{let S=Et(m),w=Rt(m,s),v=x,p=!1,u=!1;if(t){if(!v){let M=S/8+g/32,E=w/8+g/32;p=t.has(M),u=t.has(E),v=!p&&!u}}else p=!0,u=!0;let _=v||p,f=v||u,I=!1;_&&(I=d(S,g,v));let T=!1;f&&(T=d(w,g,v));let b=I||T;if(b)for(let M=0;M<3;M++){let E=S+M,A=w+M,R=l[E],N=l[E+3],L=l[A],H=l[A+3];l[m+M]=R<L?R:L,l[m+M+3]=N>H?N:H}return b}}}function uf(o,t,e,n,i,r,s){xt.setBuffer(o._roots[t]),jt(0,xt.float32Array,n,r,s)&&fc(0,o,e,n,i,r,s),xt.clearBuffer()}function fc(o,t,e,n,i,r,s){let{float32Array:a,uint16Array:l,uint32Array:c}=xt,h=o*2;if(vt(h,l)){let m=Tt(o,c),g=Ct(h,l);tf(t,e,n,m,g,i,r,s)}else{let m=Et(o);jt(m,a,n,r,s)&&fc(m,t,e,n,i,r,s);let g=Rt(o,c);jt(g,a,n,r,s)&&fc(g,t,e,n,i,r,s)}}var f1=["x","y","z"];function hf(o,t,e,n,i,r){xt.setBuffer(o._roots[t]);let s=null;return jt(0,xt.float32Array,n,i,r)&&(s=dc(0,o,e,n,i,r)),xt.clearBuffer(),s}function dc(o,t,e,n,i,r){let{float32Array:s,uint16Array:a,uint32Array:l}=xt,c=o*2;if(vt(c,a)){let d=Tt(o,l),m=Ct(c,a);return ef(t,e,n,d,m,i,r)}else{let d=An(o,l),m=f1[d],x=n.direction[m]>=0,y,S;x?(y=Et(o),S=Rt(o,l)):(y=Rt(o,l),S=Et(o));let v=jt(y,s,n,i,r)?dc(y,t,e,n,i,r):null;if(v){let _=v.point[m];if(x?_<=s[S+d]:_>=s[S+d+3])return v}let u=jt(S,s,n,i,r)?dc(S,t,e,n,i,r):null;return v&&u?v.distance<=u.distance?v:u:v||u||null}}var Go=new pt,Hi=new Dt,Wi=new Dt,Zr=new ot,ff=new zt,Ho=new zt;function df(o,t,e,n){xt.setBuffer(o._roots[t]);let i=pc(0,o,e,n);return xt.clearBuffer(),i}function pc(o,t,e,n,i=null){let{float32Array:r,uint16Array:s,uint32Array:a}=xt,l=o*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),ff.set(e.boundingBox.min,e.boundingBox.max,n),i=ff),vt(l,s)){let h=t.geometry,d=h.index,m=h.attributes.position,g=e.index,x=e.attributes.position,y=Tt(o,a),S=Ct(l,s);if(Zr.copy(n).invert(),e.boundsTree)return wt(o,r,Ho),Ho.matrix.copy(Zr),Ho.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Ho.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let p=y,u=S+y;p<u;p++)if(Ut(Wi,3*t.resolveTriangleIndex(p),d,m),Wi.needsUpdate=!0,v.intersectsTriangle(Wi))return!0;return!1}});{let w=Cn(e);for(let v=y,p=S+y;v<p;v++){let u=t.resolveTriangleIndex(v);Ut(Hi,3*u,d,m),Hi.a.applyMatrix4(Zr),Hi.b.applyMatrix4(Zr),Hi.c.applyMatrix4(Zr),Hi.needsUpdate=!0;for(let _=0,f=w*3;_<f;_+=3)if(Ut(Wi,_,g,x),Wi.needsUpdate=!0,Hi.intersectsTriangle(Wi))return!0}}}else{let h=Et(o),d=Rt(o,a);return wt(h,r,Go),!!(i.intersectsBox(Go)&&pc(h,t,e,n,i)||(wt(d,r,Go),i.intersectsBox(Go)&&pc(d,t,e,n,i)))}}var Wo=new ot,mc=new zt,Jr=new zt,d1=new C,p1=new C,m1=new C,g1=new C;function pf(o,t,e,n={},i={},r=0,s=1/0){t.boundingBox||t.computeBoundingBox(),mc.set(t.boundingBox.min,t.boundingBox.max,e),mc.needsUpdate=!0;let a=o.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,d=t.index,m=re.getPrimitive(),g=re.getPrimitive(),x=d1,y=p1,S=null,w=null;i&&(S=m1,w=g1);let v=1/0,p=null,u=null;return Wo.copy(e).invert(),Jr.matrix.copy(Wo),o.shapecast({boundsTraverseOrder:_=>mc.distanceToBox(_),intersectsBounds:(_,f,I)=>I<v&&I<s?(f&&(Jr.min.copy(_.min),Jr.max.copy(_.max),Jr.needsUpdate=!0),!0):!1,intersectsRange:(_,f)=>{if(t.boundsTree){let I=t.boundsTree;return I.shapecast({boundsTraverseOrder:T=>Jr.distanceToBox(T),intersectsBounds:(T,b,M)=>M<v&&M<s,intersectsRange:(T,b)=>{for(let M=T,E=T+b;M<E;M++){let A=I.resolveTriangleIndex(M);Ut(g,3*A,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let R=_,N=_+f;R<N;R++){let L=o.resolveTriangleIndex(R);Ut(m,3*L,c,l),m.needsUpdate=!0;let H=m.distanceToTriangle(g,x,S);if(H<v&&(y.copy(x),w&&w.copy(S),v=H,p=R,u=M),H<r)return!0}}}})}else{let I=Cn(t);for(let T=0,b=I;T<b;T++){Ut(g,3*T,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let M=_,E=_+f;M<E;M++){let A=o.resolveTriangleIndex(M);Ut(m,3*A,c,l),m.needsUpdate=!0;let R=m.distanceToTriangle(g,x,S);if(R<v&&(y.copy(x),w&&w.copy(S),v=R,p=M,u=T),R<r)return!0}}}}}),re.releasePrimitive(m),re.releasePrimitive(g),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=p,i&&(i.point?i.point.copy(w):i.point=w.clone(),i.point.applyMatrix4(Wo),y.applyMatrix4(Wo),i.distance=y.sub(i.point).length(),i.faceIndex=u),n)}function gc(o,t,e){return o===null?null:(o.point.applyMatrix4(t.matrixWorld),o.distance=o.point.distanceTo(e.ray.origin),o.object=t,o)}var Xo=new zt,Yo=new Wt,mf=new C,gf=new ot,xf=new C,xc=["getX","getY","getZ"],Oe=class o extends Fe{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,i=t._roots,r=t._indirectBuffer,s=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=s?s.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=s?s.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:s}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new o(e,{...n,[Ze]:!0});if(a._roots=r,a._indirectBuffer=s||null,n.setIndex){let c=e.getIndex();if(c===null){let h=new Mt(t.index,1,!1);e.setIndex(h)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let d=c[h],m=new Uint32Array(d),g=new Uint16Array(d);for(let x=0,y=d.byteLength/32;x<y;x++){let S=8*x,w=2*S;vt(w,g)||(m[S+6]=m[S+6]/8-x)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let i=this.geometry,r=this._indirectBuffer,s=i.attributes.position,a=i.index?i.index.array:null,c=(r?r[t]:t)*3,h=c+0,d=c+1,m=c+2;a&&(h=a[h],d=a[d],m=a[m]);for(let g=0;g<3;g++){let x=s[xc[g]](h),y=s[xc[g]](d),S=s[xc[g]](m),w=x;y<w&&(w=y),S<w&&(w=S);let v=x;y>v&&(v=y),S>v&&(v=S),e[n+g]=w,e[n+g+3]=v}return e}computePrimitiveBounds(t,e,n){let i=this.geometry,r=this._indirectBuffer,s=i.attributes.position,a=i.index?i.index.array:null,l=s.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=s.array,h=s.offset||0,d=3;s.isInterleavedBufferAttribute&&(d=s.data.stride);let m=["getX","getY","getZ"],g=n.offset;for(let x=t,y=t+e;x<y;x++){let w=(r?r[x]:x)*3,v=(x-g)*6,p=w+0,u=w+1,_=w+2;a&&(p=a[p],u=a[u],_=a[_]),l||(p=p*d+h,u=u*d+h,_=_*d+h);for(let f=0;f<3;f++){let I,T,b;l?(I=s[m[f]](p),T=s[m[f]](u),b=s[m[f]](_)):(I=c[p+f],T=c[u+f],b=c[_+f]);let M=I;T<M&&(M=T),b<M&&(M=b);let E=I;T>E&&(E=T),b>E&&(E=b);let A=(E-M)/2,R=f*2;n[v+R+0]=M+A,n[v+R+1]=A+(Math.abs(M)+A)*Li}}return n}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;gf.copy(t.matrixWorld).invert(),Yo.copy(e.ray).applyMatrix4(gf),xf.setFromMatrixScale(t.matrixWorld),mf.copy(Yo.direction).multiply(xf);let r=mf.length(),s=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(Yo,i,s,a);l=gc(l,t,e),l&&n.push(l)}else{let l=this.raycast(Yo,i,s,a);for(let c=0,h=l.length;c<h;c++){let d=gc(l[c],t,e);d&&n.push(d)}}return n}refit(t=null){return(this.indirect?cf:jh)(this,t)}raycast(t,e=Tn,n=0,i=1/0){let r=this._roots,s=[],a=this.indirect?uf:rf;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,s,n,i);return s}raycastFirst(t,e=Tn,n=0,i=1/0){let r=this._roots,s=null,a=this.indirect?hf:sf;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,e,t,n,i);h!=null&&(s==null||h.distance<s.distance)&&(s=h)}return s}intersectsGeometry(t,e){let n=!1,i=this._roots,r=this.indirect?df:af;for(let s=0,a=i.length;s<a&&(n=r(this,s,t,e),!n);s++);return n}shapecast(t){let e=re.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?nf:Qh});return re.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:r}=n,s=re.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=re.getPrimitive(),h=t.geometry.index,d=t.geometry.attributes.position;if(r){if(!(t instanceof o))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let m=(g,x,y,S,w,v,p,u)=>{for(let _=y,f=y+S;_<f;_++){let I=t.resolveTriangleIndex(_);Ut(c,I*3,h,d),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let T=g,b=g+x;T<b;T++){let M=this.resolveTriangleIndex(T);if(Ut(s,M*3,a,l),s.needsUpdate=!0,r(s,c,M,I,w,v,p,u))return!0}}return!1};if(i){let g=i;i=function(x,y,S,w,v,p,u,_){return g(x,y,S,w,v,p,u,_)?!0:m(x,y,S,w,v,p,u,_)}}else i=m}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return Xo.set(t.min,t.max,e),Xo.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Xo.intersectsBox(n),intersectsTriangle:n=>Xo.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},r=0,s=1/0){return(this.indirect?pf:lf)(this,t,e,n,i,r,s)}closestPointToPoint(t,e={},n=0,i=1/0){return zh(this,t,e,n,i)}};var x1=parseInt("188")>=188,_f=new ot,Xi=new Wt,yf=new Me(()=>new It),_c=new C,vf=new C,Zo=new pt,yc=new C,Sf=["getX","getY","getZ"],Jo=class extends Fe{get primitiveStride(){return 2}writePrimitiveBounds(t,e,n){let i=this._indirectBuffer,{geometry:r,primitiveStride:s}=this,a=r.attributes.position,l=r.index,h=(i?i[t]:t)*s,d=Mf(this,h);l&&(h=l.getX(h),d=l.getX(d));for(let m=0;m<3;m++){let g=a[Sf[m]](h),x=a[Sf[m]](d),y=g<x?g:x,S=g>x?g:x;e[n+m]=y,e[n+m+3]=S}return e}shapecast(t){let e=yf.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:_1});return yf.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{matrixWorld:i}=t,{firstHitOnly:r}=e;_f.copy(i).invert(),Xi.copy(e.ray).applyMatrix4(_f);let s=e.params.Line.threshold,a=x1?i.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,l=s/a,c=l*l,h=null,d=1/0;return this.shapecast({boundsTraverseOrder:m=>m.distanceToPoint(Xi.origin),intersectsBounds:m=>{if(Zo.copy(m).expandByScalar(l),r){if(!Xi.intersectBox(Zo,yc))return 0;let g;return Zo.containsPoint(Xi.origin)?g=0:(yc.applyMatrix4(i),g=e.ray.origin.distanceTo(yc)),g<d?1:0}else return Xi.intersectsBox(Zo)?1:0},intersectsLine:(m,g)=>{if(Xi.distanceSqToSegment(m.start,m.end,_c,vf)>c)return;_c.applyMatrix4(t.matrixWorld);let y=e.ray.origin.distanceTo(_c);y<e.near||y>e.far||r&&y>=d||(d=y,g=this.resolvePrimitiveIndex(g),h={distance:y,point:vf.clone().applyMatrix4(i),index:g*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},r||n.push(h))}}),r&&h&&n.push(h),n}},$o=class extends Jo{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}init(t){let{offset:e,count:n}=rc(this.geometry,t.range,1);this._loopStart=e,this._loopEnd=e+n,super.init(t)}},vc=class extends $o{getRootRanges(...t){let e=super.getRootRanges(...t);return e.forEach(n=>n.count=Math.max(n.count-1,0)),e}};function _1(o,t,e,n,i,r,s){let{geometry:a,primitiveStride:l}=e,{index:c}=a,h=a.attributes.position;for(let d=o,m=t+o;d<m;d++){let x=e.resolvePrimitiveIndex(d)*l,y=Mf(e,x);if(c&&(x=c.getX(x),y=c.getX(y)),s.start.fromBufferAttribute(h,x),s.end.fromBufferAttribute(h,y),n(s,d,i,r))return!0}return!1}function Mf(o,t){let e=t+1;return e===o._loopEnd?o._loopStart:e}var y1=parseInt("188")>=188,bf=new ot,Wn=new Wt,wf=new Me(()=>new C),Ko=new pt,Sc=new C,Mc=class extends Fe{get primitiveStride(){return 1}writePrimitiveBounds(t,e,n){let i=this._indirectBuffer,{geometry:r}=this,s=r.attributes.position,a=r.index,l=i?i[t]:t;a&&(l=a.getX(l));let c=s.getX(l),h=s.getY(l),d=s.getZ(l);return e[n+0]=c,e[n+1]=h,e[n+2]=d,e[n+3]=c,e[n+4]=h,e[n+5]=d,e}shapecast(t){let e=wf.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:v1});return wf.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{geometry:i}=this,{matrixWorld:r}=t,{firstHitOnly:s}=e;bf.copy(r).invert(),Wn.copy(e.ray).applyMatrix4(bf);let a=e.params.Points.threshold,l=y1?r.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,c=a/l,h=c*c,d=null,m=1/0;return this.shapecast({boundsTraverseOrder:g=>g.distanceToPoint(Wn.origin),intersectsBounds:g=>{if(Ko.copy(g).expandByScalar(c),s){if(!Wn.intersectBox(Ko,Sc))return 0;let x;return Ko.containsPoint(Wn.origin)?x=0:(Sc.applyMatrix4(r),x=e.ray.origin.distanceTo(Sc)),x<m?1:0}else return Wn.intersectsBox(Ko)?1:0},intersectsPoint:(g,x)=>{let y=Wn.distanceSqToPoint(g);if(y<h){let S=new C;Wn.closestPointToPoint(g,S),S.applyMatrix4(r);let w=e.ray.origin.distanceTo(S);if(w<e.near||w>e.far||s&&w>=m)return;m=w,x=this.resolvePrimitiveIndex(x),d={distance:w,distanceToRay:Math.sqrt(y),point:S,index:i.index?i.index.getX(x):x,face:null,faceIndex:null,barycoord:null,object:t},s||n.push(d)}}}),s&&d&&n.push(d),n}};function v1(o,t,e,n,i,r,s){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=o,d=t+o;h<d;h++){let m=e.resolvePrimitiveIndex(h),g=l?l.array[m]:m;if(s.fromBufferAttribute(c,g),n(s,h,i,r))return!0}return!1}function Tf(o,t){if(o.isInstancedMesh)for(let e=0,n=o.count;e<n;e++)t(e);else if(o.isBatchedMesh){let{instanceCount:e,maxInstanceCount:n}=o,i=0;for(let r=0;r<n&&i<e;r++)S1(o,r)&&(t(r),i++)}else t(0)}function S1(o,t){try{return o.getVisibleAt(t),!0}catch{return!1}}var we=new bt,Yt=new ot,$r=new ot,Af=new pt,Yi=new Qt,cn=new C,Kr=new Wt,Te=new te,Ef={},Qr=class extends Vn{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new ot:t.matrixWorld,targetLeafSize:1,...e},super();let n=new Set;If(t,n);let i=Array.from(n),r=Math.ceil(Math.log2(i.length)),s=(1<<r)-1;this.objects=i,this.idBits=r,this.idMask=s,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){let{idMask:e,objects:n}=this,i=wc(t,e);return n[i]}getInstanceFromId(t){let{idMask:e,idBits:n}=this;return Tc(t,n,e)}init(t){let{objects:e,idBits:n,matrixWorld:i}=this;$r.copy(i).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,n,this.primitiveBuffer),super.init(t)}refit(...t){$r.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,n){let{primitiveBuffer:i}=this;this._getPrimitiveBoundingBox(i[t],$r,Af);let{min:r,max:s}=Af;e[n+0]=r.x,e[n+1]=r.y,e[n+2]=r.z,e[n+3]=s.x,e[n+4]=s.y,e[n+5]=s.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:M1})}raycast(t,e=[]){let{matrixWorld:n,includeInstances:i}=this,{firstHitOnly:r}=t,s=[];$r.copy(n).invert(),Kr.copy(t.ray).applyMatrix4($r);let a=1/0,l=null;return this.shapecast({boundsTraverseOrder:c=>c.distanceToPoint(Kr.origin),intersectsBounds:c=>{if(r){if(!Kr.intersectBox(c,cn))return 0;let h;return c.containsPoint(Kr.origin)?h=0:(cn.applyMatrix4(n),h=t.ray.origin.distanceTo(cn)),h<a?1:0}else return Kr.intersectsBox(c)?1:0},intersectsObject(c,h){if(c.visible){if(s.length=0,c.isInstancedMesh&&i)Te.geometry=c.geometry,Te.material=c.material,c.getMatrixAt(h,Te.matrixWorld),Te.matrixWorld.premultiply(c.matrixWorld),Te.raycast(t,s),s.forEach(d=>{d.object=c,d.instanceId=h}),Te.material=null;else if(c.isBatchedMesh&&i){if(!c.getVisibleAt(h))return;let d=c.getGeometryIdAt(h),m=c.getGeometryRangeAt(d,Ef);we.index=c.geometry.index,we.attributes=c.geometry.attributes,we.setDrawRange(m.start,m.count),Te.geometry=we,Te.material=c.material,c.getMatrixAt(h,Te.matrixWorld),Te.matrixWorld.premultiply(c.matrixWorld),Te.raycast(t,s),s.forEach(g=>{g.object=c,g.batchId=h}),Te.material=null,we.index=null,we.attributes=null,we.setDrawRange(0,1/0)}else c.raycast(t,s);r?s.forEach(d=>{d.distance<a&&(a=d.distance,l=d)}):e.push(...s)}}}),r&&l&&e.push(l),e}_getPrimitiveBoundingBox(t,e,n){let{objects:i,idMask:r,idBits:s,precise:a,includeInstances:l}=this,c=wc(t,r),h=Tc(t,s,r),d=i[c];if(!l&&(d.isInstancedMesh||d.isBatchedMesh))d.boundingBox||d.computeBoundingBox(),d.boundingSphere||d.computeBoundingSphere(),Yt.copy(d.matrixWorld).premultiply(e),Yi.copy(d.boundingSphere).applyMatrix4(Yt),n.copy(d.boundingBox).applyMatrix4(Yt),bc(n,Yi);else if(a)if(d.isInstancedMesh)d.getMatrixAt(h,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),Rf(d.geometry,Yt,n);else if(d.isBatchedMesh){let m=d.getGeometryIdAt(h),g=d.getGeometryRangeAt(m,Ef);we.index=d.geometry.index,we.attributes=d.geometry.attributes,we.setDrawRange(g.start,g.count),d.getMatrixAt(h,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),Rf(we,Yt,n),we.attributes=null}else Yt.copy(d.matrixWorld).premultiply(e),n.setFromObject(d,!0).applyMatrix4(e);else if(d.isInstancedMesh)d.geometry.boundingBox||d.geometry.computeBoundingBox(),d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),d.getMatrixAt(h,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),Yi.copy(d.geometry.boundingSphere).applyMatrix4(Yt),n.copy(d.geometry.boundingBox).applyMatrix4(Yt),bc(n,Yi);else if(d.isBatchedMesh){let m=d.getGeometryIdAt(h);d.getMatrixAt(h,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),d.getBoundingSphereAt(m,Yi).applyMatrix4(Yt),d.getBoundingBoxAt(m,n).applyMatrix4(Yt),bc(n,Yi)}else n.setFromObject(d,!1).applyMatrix4(e)}_countPrimitives(t){let{includeInstances:e}=this,n=0;return t.forEach(i=>{if(i.isInstancedMesh&&e)n+=i.count;else if(i.isBatchedMesh&&e){if(!("instanceCount"in i))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");n+=i.instanceCount}else n++}),n}_fillPrimitiveBuffer(t,e,n){let{includeInstances:i}=this,r=0;t.forEach((s,a)=>{i?Tf(s,l=>{n[r]=l<<e|a,r++}):(n[r]=a,r++)})}};function wc(o,t){return o&t}function Tc(o,t,e){return(o&~e)>>>t}function If(o,t=new Set){Array.isArray(o)?o.forEach(e=>If(e,t)):o.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function Rf(o,t,e){e.makeEmpty();let n=o.drawRange,i=o.index,r=o.attributes.position,s=n.start,a=i?i.count:r.count,l=Math.min(a-s,n.count);for(let c=s,h=s+l;c<h;c++){let d=c;i&&(d=i.getX(d)),cn.fromBufferAttribute(r,d).applyMatrix4(t),e.expandByPoint(cn)}return e}function M1(o,t,e,n,i,r){let{primitiveBuffer:s,objects:a,idMask:l,idBits:c}=e;for(let h=o,d=t+o;h<d;h++){let m=s[h],g=wc(m,l),x=Tc(m,c,l),y=a[g];if(n(y,x,i,r))return!0}return!1}function bc(o,t){cn.copy(t.center).addScalar(-t.radius),o.min.max(cn),cn.copy(t.center).addScalar(t.radius),o.max.min(cn)}var Cf=new C,qf=new C,Pf=new C,un=new Wt,Lf=new ot,Xn=new C,Ac=new C,b1=["x","y","z"],Qo=parseInt("188")>=169,w1=parseInt("188")<=161,jo=new Y,ta=new Y,ea=new Y,Nf=new C,Df=new C,Uf=new C,Ec=class extends Fe{get primitiveStride(){return 3}constructor(t,e={}){if(!t.isMesh)throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");super(t.geometry,{...e,[Ze]:!0}),this.mesh=t,e[Ze]||this.init(e)}writePrimitiveBounds(t,e,n){let{mesh:i,geometry:r}=this,s=this._indirectBuffer,a=r.index?r.index.array:null,c=(s?s[t]:t)*3,h=c+0,d=c+1,m=c+2;a&&(h=a[h],d=a[d],m=a[m]),i.getVertexPosition(h,Cf),i.getVertexPosition(d,qf),i.getVertexPosition(m,Pf);for(let g=0;g<3;g++){let x=b1[g],y=Cf[x],S=qf[x],w=Pf[x],v=y;S<v&&(v=S),w<v&&(v=w);let p=y;S>p&&(p=S),w>p&&(p=w),e[n+g]=v,e[n+g+3]=p}return e}shapecast(t){let e=new Dt;return super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:T1})}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;let{matrixWorld:r}=t,{firstHitOnly:s}=e;Lf.copy(r).invert(),un.copy(e.ray).applyMatrix4(Lf);let a=null,l=1/0;return this.shapecast({boundsTraverseOrder:c=>c.distanceToPoint(un.origin),intersectsBounds:c=>{if(s){if(!un.intersectBox(c,Ac))return 0;let h;return c.containsPoint(un.origin)?h=0:(Ac.applyMatrix4(r),h=e.ray.origin.distanceTo(Ac)),h<l?1:0}else return un.intersectsBox(c)?1:0},intersectsTriangle:(c,h)=>{let d=null;if(i.side===Tn?d=un.intersectTriangle(c.a,c.b,c.c,!0,Xn):i.side===Ci?d=un.intersectTriangle(c.c,c.b,c.a,!0,Xn):d=un.intersectTriangle(c.a,c.b,c.c,!1,Xn),!d)return;d=d.clone().applyMatrix4(r);let m=e.ray.origin.distanceTo(d);if(m>=e.near&&m<=e.far){if(s&&m>=l)return;let{geometry:g}=this,{index:x}=g,y=this.resolvePrimitiveIndex(h),S=y*3,w=S+0,v=S+1,p=S+2;x&&(w=x.array[w],v=x.array[v],p=x.array[p]);let u={distance:m,point:d.clone(),object:t,uv:null,uv1:null,normal:null,face:{a:w,b:v,c:p,normal:St.getNormal(c.a,c.b,c.c,new C),materialIndex:0},faceIndex:y};if(Qo){let T=new C;St.getBarycoord(Xn,c.a,c.b,c.c,T),u.barycoord=T}let _=g.attributes.uv,f=g.attributes.uv1,I=g.attributes.normal;if(_){jo.fromBufferAttribute(_,w),ta.fromBufferAttribute(_,v),ea.fromBufferAttribute(_,p),u.uv=new Y;let T=St.getInterpolation(Xn,c.a,c.b,c.c,jo,ta,ea,u.uv);Qo||(u.uv=T)}if(f){jo.fromBufferAttribute(f,w),ta.fromBufferAttribute(f,v),ea.fromBufferAttribute(f,p),u.uv1=new Y;let T=St.getInterpolation(Xn,c.a,c.b,c.c,jo,ta,ea,u.uv1);Qo||(u.uv1=T),w1&&(u.uv2=u.uv1)}if(I){Nf.fromBufferAttribute(I,w),Df.fromBufferAttribute(I,v),Uf.fromBufferAttribute(I,p),u.normal=new C;let T=St.getInterpolation(Xn,c.a,c.b,c.c,Nf,Df,Uf,u.normal);u.normal.dot(un.direction)>0&&u.normal.multiplyScalar(-1),Qo||(u.normal=T)}l=u.distance,a=u,s||n.push(u)}}}),s&&a&&n.push(a),n}};function T1(o,t,e,n,i,r,s){let{mesh:a,geometry:l}=e,c=l.index?l.index.array:null;for(let h=o,d=t+o;h<d;h++){let m=e.resolvePrimitiveIndex(h),g=3*m+0,x=3*m+1,y=3*m+2;if(c&&(g=c[g],x=c[x],y=c[y]),a.getVertexPosition(g,s.a),a.getVertexPosition(x,s.b),a.getVertexPosition(y,s.c),s.needsUpdate=!0,n(s,h,i,r))return!0}return!1}var jr=new pt,Bf=new ot,Rc=new C,Ic=class extends Ne{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return te.prototype.getVertexPosition.call(this,...t)}constructor(t,e,n=10,i=0){super(),this.material=e,this.geometry=new bt,this.name="BVHRootHelper",this.depth=n,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=i}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){let t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){let e=this._group,n=null;if(e!==-1)n=this.getBVHBoundPositions(t,e);else{let s=t._roots.map((c,h)=>this.getBVHBoundPositions(t,h)),a=s.reduce((c,h)=>c+h.length,0);n=new Float32Array(a);let l=0;s.forEach(c=>{n.set(c,l),l+=c.length})}let i=this.getBVHBoundIndices(n),r=new bt;return r.setIndex(new Mt(i,1,!1)),r.setAttribute("position",new Mt(n,3,!1)),r}getBVHBoundIndices(t){let e=t.length/24,n,i;this.displayEdges?i=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):i=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?n=new Uint32Array(i.length*e):n=new Uint16Array(i.length*e);let r=i.length;for(let s=0;s<e;s++){let a=s*8,l=s*r;for(let c=0;c<r;c++)n[l+c]=a+i[c]}return n}getBVHBoundPositions(t,e=0,n=null){let i=this.depth-1,r=this.displayParents,s=0;t.traverse((c,h,d)=>{if(wt(0,d,jr),jr.isEmpty())return!0;if(c>=i||h)return s++,!0;r&&s++},e);let a=0,l=new Float32Array(24*s);return t.traverse((c,h,d)=>{if(wt(0,d,jr),jr.isEmpty())return!0;let m=c>=i||h;if(m||r){let{min:g,max:x}=jr;for(let y=-1;y<=1;y+=2){let S=y<0?g.x:x.x;for(let w=-1;w<=1;w+=2){let v=w<0?g.y:x.y;for(let p=-1;p<=1;p+=2){let u=p<0?g.z:x.z;Rc.set(S,v,u),n&&Rc.applyMatrix4(n),Rc.toArray(l,a),a+=3}}}return m}},e),l}},Cc=class o extends pr{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,n=10){t instanceof Oe&&(n=e||10,e=t,t=null),typeof e=="number"&&(n=e,e=null),super(),this.name="BVHHelper",this.depth=n,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this.displayChildBVHs=!1,this._roots=[],this._childHelpers=[];let i=new vi({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),r=new _i({color:65416,transparent:!0,opacity:.3,depthWrite:!1});r.color=i.color,this.edgeMaterial=i,this.meshMaterial=r,this.update()}update(){let t=this.mesh,e=this.instanceId,n=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!n&&e>=0){let l=(t._drawInfo||t._instanceInfo)[e];l&&(n=t.boundsTrees[l.geometryIndex]||n)}let i=n?n._roots.length:0;for(;this._roots.length>i;){let l=this._roots.pop();l.geometry.dispose(),this.remove(l)}for(let l=0;l<i;l++){let{depth:c,edgeMaterial:h,meshMaterial:d,displayParents:m,displayEdges:g}=this;if(l>=this._roots.length){let y=new Ic(n,h,c,l);this.add(y),this._roots.push(y)}let x=this._roots[l];x.bvh=n,x.depth=c,x.displayParents=m,x.displayEdges=g,x.material=g?h:d,x.update()}let r=this._childHelpers,s=this.displayChildBVHs&&n instanceof Qr?n.primitiveBuffer:[],a=s.length;for(;r.length>a;){let l=r.pop();l._disposeGeometry(),this.remove(l)}for(let l=0;l<a;l++){let c=n.getObjectFromId(s[l]);if(l>=r.length){let d=new o(c,this.depth);d.edgeMaterial.dispose(),d.meshMaterial.dispose(),d.edgeMaterial=this.edgeMaterial,d.meshMaterial=this.meshMaterial,this.add(d),r.push(d)}let h=r[l];h.mesh=c,h.instanceId=n.getInstanceFromId(s[l]),h.depth=this.depth,h.displayParents=this.displayParents,h.displayEdges=this.displayEdges,h.update()}}updateMatrixWorld(...t){let e=this.mesh,n=this.parent,i=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&i>=0&&(e.getMatrixAt(i,Bf),this.matrix.multiply(Bf)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new o().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose(),this._disposeGeometry()}_disposeGeometry(){this._roots.forEach(t=>t.geometry.dispose()),this._childHelpers.forEach(t=>t._disposeGeometry())}};var qc=new pt,ts=new pt;function Ff(o){switch(typeof o){case"number":return 8;case"string":return o.length*2;case"boolean":return 4;default:return 0}}function A1(o){return/(Uint|Int|Float)(8|16|32)Array/.test(o.constructor.name)}function E1(o,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return o.traverse((n,i,r,s,a)=>{let l=r[3]-r[0],c=r[4]-r[1],h=r[5]-r[2],d=2*(l*c+c*h+h*l);e.nodeCount++,i?(e.leafNodeCount++,e.depth.min=Math.min(n,e.depth.min),e.depth.max=Math.max(n,e.depth.max),e.primitives.min=Math.min(a,e.primitives.min),e.primitives.max=Math.max(a,e.primitives.max),e.surfaceAreaScore+=d*1.25*a):(e.splits[s]++,e.surfaceAreaScore+=d*1)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function Of(o){return o._roots.map((t,e)=>E1(o,e))}function zf(o){let t=new Set,e=[o],n=0;for(;e.length;){let i=e.pop();if(!t.has(i)){t.add(i);for(let r in i){if(!Object.hasOwn(i,r))continue;n+=Ff(r);let s=i[r];s&&(typeof s=="object"||typeof s=="function")?A1(s)||Do()&&s instanceof SharedArrayBuffer||s instanceof ArrayBuffer?n+=s.byteLength:e.push(s):n+=Ff(s)}}}return n}function Vf(o){let t=[],e=new Float32Array(6),n=!0;return o.traverse((i,r,s,a,l)=>{let c={depth:i,isLeaf:r,boundingData:s,offset:a,count:l};t[i]=c,wt(0,s,qc);let h=t[i-1];if(r){o.writePrimitiveRangeBounds(a,l,e,0),ts.min.set(e[0],e[1],e[2]),ts.max.set(e[3],e[4],e[5]);let d=qc.containsBox(ts);console.assert(d,"Leaf bounds does not fully contain primitives."),n=n&&d}if(h){wt(0,h.boundingData,ts);let d=ts.containsBox(qc);console.assert(d,"Parent bounds does not fully contain child."),n=n&&d}}),n}function kf(o){let t=[];return o.traverse((e,n,i,r,s)=>{let a={bounds:wt(0,i,new pt)};n?(a.count=s,a.offset=r):(a.left=null,a.right=null),t[e]=a;let l=t[e-1];l&&(l.left===null?l.left=a:l.right=a)}),t[0]}var R1=parseInt("188")>=166,Zi={Mesh:te.prototype.raycast,Line:vn.prototype.raycast,LineSegments:Si.prototype.raycast,LineLoop:Mi.prototype.raycast,Points:bi.prototype.raycast,BatchedMesh:mr.prototype.raycast},Zt=new te,na=[];function I1(o,t){if(this.isBatchedMesh)C1.call(this,o,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,o,t);else{let n;if(this instanceof te)n=Zi.Mesh;else if(this instanceof Si)n=Zi.LineSegments;else if(this instanceof Mi)n=Zi.LineLoop;else if(this instanceof vn)n=Zi.Line;else if(this instanceof bi)n=Zi.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,o,t)}}}function C1(o,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Zt.material=this.material,Zt.geometry=this.geometry;let s=Zt.geometry.boundsTree,a=Zt.geometry.drawRange;Zt.geometry.boundingSphere===null&&(Zt.geometry.boundingSphere=new Qt);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(Zt.geometry.boundsTree=e[h],this.getMatrixAt(l,Zt.matrixWorld).premultiply(r),!Zt.geometry.boundsTree){this.getBoundingBoxAt(h,Zt.geometry.boundingBox),this.getBoundingSphereAt(h,Zt.geometry.boundingSphere);let d=i[h];Zt.geometry.setDrawRange(d.start,d.count)}Zt.raycast(o,na);for(let d=0,m=na.length;d<m;d++){let g=na[d];g.object=this,g.batchId=l,t.push(g)}na.length=0}Zt.geometry.boundsTree=s,Zt.geometry.drawRange=a,Zt.material=null,Zt.geometry=null}else Zi.BatchedMesh.call(this,o,t)}function q1(o={}){let{type:t=Oe}=o;return this.boundsTree=new t(this,o),this.boundsTree}function P1(){this.boundsTree=null}function L1(o=-1,t={}){if(!R1)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};let e=this._drawRanges||this._geometryInfo,n=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(n).fill(null));let i=this.boundsTrees;for(;i.length<n;)i.push(null);if(o<0){for(let r=0;r<n;r++)t.range=e[r],i[r]=new Oe(this.geometry,t);return i}else return o<e.length&&(t.range=e[o],i[o]=new Oe(this.geometry,t)),i[o]||null}function N1(o=-1){o<0?this.boundsTrees.fill(null):o<this.boundsTrees.length&&(this.boundsTrees[o]=null)}function D1(o){switch(o){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function U1(o){switch(o){case 1:return Fl;case 2:return Ol;case 3:return Ye;case 4:return Ye}}function Gf(o){switch(o){case 1:return bo;case 2:return Dr;case 3:return Ur;case 4:return Ur}}var Ji=class extends Pe{constructor(){super(),this.minFilter=Le,this.magFilter=Le,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,n=t.itemSize,i=t.count;if(e!==null){if(n*i%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=i*n/e}let r=t.itemSize,s=t.count,a=t.normalized,l=t.array.constructor,c=l.BYTES_PER_ELEMENT,h=this._forcedType,d=r;if(h===null)switch(l){case Float32Array:h=ye;break;case Uint8Array:case Uint16Array:case Uint32Array:h=an;break;case Int8Array:case Int16Array:case Int32Array:h=qi;break}let m,g,x,y,S=D1(r);switch(h){case ye:x=1,g=U1(r),a&&c===1?(y=l,S+="8",l===Uint8Array?m=Nr:(m=Mo,S+="_SNORM")):(y=Float32Array,S+="32F",m=ye);break;case qi:S+=c*8+"I",x=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,g=Gf(r),c===1?(y=Int8Array,m=Mo):c===2?(y=Int16Array,m=Ul):(y=Int32Array,m=qi);break;case an:S+=c*8+"UI",x=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,g=Gf(r),c===1?(y=Uint8Array,m=Nr):c===2?(y=Uint16Array,m=Bl):(y=Uint32Array,m=an);break}d===3&&(g===Ye||g===Ur)&&(d=4);let w=Math.ceil(Math.sqrt(s))||1,v=d*w*w,p=new y(v),u=t.normalized;t.normalized=!1;for(let _=0;_<s;_++){let f=d*_;p[f]=t.getX(_)/x,r>=2&&(p[f+1]=t.getY(_)/x),r>=3&&(p[f+2]=t.getZ(_)/x,d===4&&(p[f+3]=1)),r>=4&&(p[f+3]=t.getW(_)/x)}t.normalized=u,this.internalFormat=S,this.format=g,this.type=m,this.image.width=w,this.image.height=w,this.image.data=p,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=i}},es=class extends Ji{constructor(){super(),this._forcedType=an}},Pc=class extends Ji{constructor(){super(),this._forcedType=qi}},ns=class extends Ji{constructor(){super(),this._forcedType=ye}};var Lc=class{constructor(){this.index=new es,this.position=new ns,this.bvhBounds=new Pe,this.bvhContents=new Pe,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(F1(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let i=ic(Or(e));this._cachedIndexAttr=new Mt(i,1,!1)}B1(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:n,bvhContents:i}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),i&&i.dispose()}};function B1(o,t,e){let n=e.array,i=o.index?o.index.array:null;for(let r=0,s=t.length;r<s;r++){let a=3*r,l=3*t[r];for(let c=0;c<3;c++)n[a+c]=i?i[l+c]:l+c}}function F1(o,t,e){let n=o._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let i=n[0],r=new Uint16Array(i),s=new Uint32Array(i),a=new Float32Array(i),l=i.byteLength/32,c=2*Math.ceil(Math.sqrt(l/2)),h=new Float32Array(4*c*c),d=Math.ceil(Math.sqrt(l)),m=new Uint32Array(2*d*d);for(let g=0;g<l;g++){let x=g*32/4,y=x*2,S=x;for(let w=0;w<3;w++)h[8*g+0+w]=a[S+0+w],h[8*g+4+w]=a[S+3+w];if(vt(y,r)){let w=Ct(y,r),v=Tt(x,s),p=-65536|w;m[g*2+0]=p,m[g*2+1]=v}else{let w=s[x+6],v=An(x,s);m[g*2+0]=v,m[g*2+1]=w}}t.image.data=h,t.image.width=c,t.image.height=c,t.format=Ye,t.type=ye,t.internalFormat="RGBA32F",t.minFilter=Le,t.magFilter=Le,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=m,e.image.width=d,e.image.height=d,e.format=Dr,e.type=an,e.internalFormat="RG32UI",e.minFilter=Le,e.magFilter=Le,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var Yn=new C,Zn=new C,Jn=new C,Hf=new Ht,ia=new C,Nc=new C,Wf=new Ht,Xf=new Ht,ra=new ot,Yf=new ot;function is(o,t){if(!o&&!t)return;let e=o.count===t.count,n=o.normalized===t.normalized,i=o.array.constructor===t.array.constructor,r=o.itemSize===t.itemSize;if(!e||!n||!i||!r)throw new Error}function rs(o,t=null){let e=o.array.constructor,n=o.normalized,i=o.itemSize,r=t===null?o.count:t;return new Mt(new e(i*r),i,n)}function Jf(o,t,e=0){if(o.isInterleavedBufferAttribute){let n=o.itemSize;for(let i=0,r=o.count;i<r;i++){let s=i+e;t.setX(s,o.getX(i)),n>=2&&t.setY(s,o.getY(i)),n>=3&&t.setZ(s,o.getZ(i)),n>=4&&t.setW(s,o.getW(i))}}else{let n=t.array,i=n.constructor,r=n.BYTES_PER_ELEMENT*o.itemSize*e;new i(n.buffer,r,o.array.length).set(o.array)}}function O1(o,t,e){let n=o.elements,i=t.elements;for(let r=0,s=i.length;r<s;r++)n[r]+=i[r]*e}function Zf(o,t,e){let n=o.skeleton,i=o.geometry,r=n.bones,s=n.boneInverses;Wf.fromBufferAttribute(i.attributes.skinIndex,t),Xf.fromBufferAttribute(i.attributes.skinWeight,t),ra.elements.fill(0);for(let a=0;a<4;a++){let l=Xf.getComponent(a);if(l!==0){let c=Wf.getComponent(a);Yf.multiplyMatrices(r[c].matrixWorld,s[c]),O1(ra,Yf,l)}}return ra.multiply(o.bindMatrix).premultiply(o.bindMatrixInverse),e.transformDirection(ra),e}function Dc(o,t,e,n,i){ia.set(0,0,0);for(let r=0,s=o.length;r<s;r++){let a=t[r],l=o[r];a!==0&&(Nc.fromBufferAttribute(l,n),e?ia.addScaledVector(Nc,a):ia.addScaledVector(Nc.sub(i),a))}i.add(ia)}function z1(o,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new bt){let n=o[0].index!==null,{useGroups:i=!1,updateIndex:r=!1,skipAttributes:s=[]}=t,a=new Set(Object.keys(o[0].attributes)),l={},c=0;e.clearGroups();for(let h=0;h<o.length;++h){let d=o[h],m=0;if(n!==(d.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let g in d.attributes){if(!a.has(g))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.');l[g]===void 0&&(l[g]=[]),l[g].push(d.attributes[g]),m++}if(m!==a.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(i){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(c,g,h),c+=g}}if(n){let h=!1;if(!e.index){let d=0;for(let m=0;m<o.length;++m)d+=o[m].index.count;e.setIndex(new Mt(new Uint32Array(d),1,!1)),h=!0}if(r||h){let d=e.index,m=0,g=0;for(let x=0;x<o.length;++x){let y=o[x],S=y.index;if(s[x]!==!0)for(let w=0;w<S.count;++w)d.setX(m,S.getX(w)+g),m++;g+=y.attributes.position.count}}}for(let h in l){let d=l[h];if(!(h in e.attributes)){let x=0;for(let y in d)x+=d[y].count;e.setAttribute(h,rs(l[h][0],x))}let m=e.attributes[h],g=0;for(let x=0,y=d.length;x<y;x++){let S=d[x];s[x]!==!0&&Jf(S,m,g),g+=S.count}}return e}function V1(o,t){if(o===null||t===null)return o===t;if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function k1(o){let{index:t,attributes:e}=o;if(t)for(let n=0,i=t.count;n<i;n+=3){let r=t.getX(n),s=t.getX(n+2);t.setX(n,s),t.setX(n+2,r)}else for(let n in e){let i=e[n],r=i.itemSize;for(let s=0,a=i.count;s<a;s+=3)for(let l=0;l<r;l++){let c=i.getComponent(s,l),h=i.getComponent(s+2,l);i.setComponent(s,l,h),i.setComponent(s+2,l,c)}}return o}var Uc=class{constructor(t){this.matrixWorld=new ot,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,n=t.skeleton,i=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=i,n){n.boneTexture||n.computeBoneTexture(),n.update();let r=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==r.length?this.boneMatrices=r.slice():this.boneMatrices.set(r)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,n=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&V1(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}},Bc=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(n=>{n.traverseVisible(i=>{i.isMesh&&e.push(i)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new bt),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new bt){let e=[],{meshes:n,useGroups:i,_intermediateGeometry:r,_diffMap:s}=this;for(let a=0,l=n.length;a<l;a++){let c=n[a],h=r[a],d=s.get(c);!d||d.didChange(c)?(this._convertToStaticGeometry(c,h),e.push(!1),d?d.update():s.set(c,new Uc(c))):e.push(!0)}if(r.length===0){t.setIndex(null);let a=t.attributes;for(let l in a)t.deleteAttribute(l);for(let l in this.attributes)t.setAttribute(this.attributes[l],new Mt(new Float32Array(0),4,!1))}else z1(r,{useGroups:i,skipAttributes:e},t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new bt){let n=t.geometry,i=this.applyWorldTransforms,r=this.attributes.includes("normal"),s=this.attributes.includes("tangent"),a=n.attributes,l=e.attributes;!e.index&&n.index&&(e.index=n.index.clone()),l.position||e.setAttribute("position",rs(a.position)),r&&!l.normal&&a.normal&&e.setAttribute("normal",rs(a.normal)),s&&!l.tangent&&a.tangent&&e.setAttribute("tangent",rs(a.tangent)),is(n.index,e.index),is(a.position,l.position),r&&is(a.normal,l.normal),s&&is(a.tangent,l.tangent);let c=a.position,h=r?a.normal:null,d=s?a.tangent:null,m=n.morphAttributes.position,g=n.morphAttributes.normal,x=n.morphAttributes.tangent,y=n.morphTargetsRelative,S=t.morphTargetInfluences,w=new ht;w.getNormalMatrix(t.matrixWorld),n.index&&e.index.array.set(n.index.array);for(let v=0,p=a.position.count;v<p;v++)Yn.fromBufferAttribute(c,v),h&&Zn.fromBufferAttribute(h,v),d&&(Hf.fromBufferAttribute(d,v),Jn.fromBufferAttribute(d,v)),S&&(m&&Dc(m,S,y,v,Yn),g&&Dc(g,S,y,v,Zn),x&&Dc(x,S,y,v,Jn)),t.isSkinnedMesh&&(t.applyBoneTransform(v,Yn),h&&Zf(t,v,Zn),d&&Zf(t,v,Jn)),i&&Yn.applyMatrix4(t.matrixWorld),l.position.setXYZ(v,Yn.x,Yn.y,Yn.z),h&&(i&&Zn.applyNormalMatrix(w),l.normal.setXYZ(v,Zn.x,Zn.y,Zn.z)),d&&(i&&Jn.transformDirection(t.matrixWorld),l.tangent.setXYZW(v,Jn.x,Jn.y,Jn.z,Hf.w));for(let v in this.attributes){let p=this.attributes[v];p==="position"||p==="tangent"||p==="normal"||!(p in a)||(l[p]||e.setAttribute(p,rs(a[p])),is(a[p],l[p]),Jf(a[p],l[p]))}return t.matrixWorld.determinant()<0&&k1(e),e}};var sa={};gu(sa,{bvh_distance_functions:()=>Oc,bvh_ray_functions:()=>zc,bvh_struct_definitions:()=>Vc,common_functions:()=>Fc});var Fc=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Oc=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var zc=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var Vc=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var G1=Vc,H1=Oc,W1=`
	${Fc}
	${zc}
`;var $f=Math.pow(10,-Math.log10(1e-6)),X1=5e-7*$f;function ze(o){return~~(o*$f+X1)}function Kf(o){return`${ze(o.x)},${ze(o.y)}`}function Gc(o){return`${ze(o.x)},${ze(o.y)},${ze(o.z)}`}function Qf(o){return`${ze(o.x)},${ze(o.y)},${ze(o.z)},${ze(o.w)}`}function jf(o,t,e){e.direction.subVectors(t,o).normalize();let n=o.dot(e.direction);return e.origin.copy(o).addScaledVector(e.direction,-n),e}function oa(){return typeof SharedArrayBuffer<"u"}function td(o){if(o.buffer instanceof SharedArrayBuffer)return o;let t=o.constructor,e=o.buffer,n=new SharedArrayBuffer(e.byteLength),i=new Uint8Array(e);return new Uint8Array(n).set(i,0),new t(n)}function Y1(o){return o.index?o.index.count:o.attributes.position.count}function $i(o){return Y1(o)/3}var Z1=1e-8,J1=new C;function nd(o){return~~(o/3)}function id(o){return o%3}function ed(o,t){return o.start-t.start}function Hc(o,t){return J1.subVectors(t,o.origin).dot(o.direction)}function rd(o,t,e,n=Z1){o.sort(ed),t.sort(ed);for(let a=0;a<o.length;a++){let l=o[a];for(let c=0;c<t.length;c++){let h=t[c];if(!(h.start>l.end)){if(l.end<h.start||h.end<l.start)continue;if(l.start<=h.start&&l.end>=h.end)r(h.end,l.end)||o.splice(a+1,0,{start:h.end,end:l.end,index:l.index}),l.end=h.start,h.start=0,h.end=0;else if(l.start>=h.start&&l.end<=h.end)r(l.end,h.end)||t.splice(c+1,0,{start:l.end,end:h.end,index:h.index}),h.end=l.start,l.start=0,l.end=0;else if(l.start<=h.start&&l.end<=h.end){let d=l.end;l.end=h.start,h.start=d}else if(l.start>=h.start&&l.end>=h.end){let d=h.end;h.end=l.start,l.start=d}else throw new Error}if(e.has(l.index)||e.set(l.index,[]),e.has(h.index)||e.set(h.index,[]),e.get(l.index).push(h.index),e.get(h.index).push(l.index),s(h)&&(t.splice(c,1),c--),s(l)){o.splice(a,1),a--;break}}}i(o),i(t);function i(a){for(let l=0;l<a.length;l++)s(a[l])&&(a.splice(l,1),l--)}function r(a,l){return Math.abs(l-a)<n}function s(a){return Math.abs(a.end-a.start)<n}}var aa=class{constructor(){this._rays=[]}addRay(t){this._rays.push(t)}findClosestRay(t){let e=this._rays,n=t.clone();n.direction.multiplyScalar(-1);let i=1/0,r=null;for(let l=0,c=e.length;l<c;l++){let h=e[l];if(s(h,t)&&s(h,n))continue;let d=a(h,t),m=a(h,n),g=Math.min(d,m);g<i&&(i=g,r=h)}return r;function s(l,c){let h=l.origin.distanceTo(c.origin)>1e-5;return l.direction.angleTo(c.direction)>1e-4||h}function a(l,c){let h=l.origin.distanceTo(c.origin),d=l.direction.angleTo(c.direction);return h/1e-5+d/1e-4}}};var Wc=new C,Xc=new C,la=new Wt;function sd(o,t,e){let n=o.attributes,i=o.index,r=n.position,s=new Map,a=new Map,l=Array.from(t),c=new aa;for(let h=0,d=l.length;h<d;h++){let m=l[h],g=nd(m),x=id(m),y=3*g+x,S=3*g+(x+1)%3;i&&(y=i.getX(y),S=i.getX(S)),Wc.fromBufferAttribute(r,y),Xc.fromBufferAttribute(r,S),jf(Wc,Xc,la);let w,v=c.findClosestRay(la);v===null&&(v=la.clone(),c.addRay(v)),a.has(v)||a.set(v,{forward:[],reverse:[],ray:v}),w=a.get(v);let p=Hc(v,Wc),u=Hc(v,Xc);p>u&&([p,u]=[u,p]),la.direction.dot(v.direction)<0?w.reverse.push({start:p,end:u,index:m}):w.forward.push({start:p,end:u,index:m})}return a.forEach(({forward:h,reverse:d},m)=>{rd(h,d,s,e),h.length===0&&d.length===0&&a.delete(m)}),{disjointConnectivityMap:s,fragmentMap:a}}var $1=new Y,Yc=new C,K1=new Ht,Zc=["","",""],ca=class{constructor(){this.data=null,this.disjointConnections=null,this.unmatchedDisjointEdges=null,this.unmatchedEdges=-1,this.matchedEdges=-1,this.useDrawRange=!0,this.useAllAttributes=!1,this.matchDisjointEdges=!1,this.degenerateEpsilon=1e-8}getSiblingTriangleIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:~~(n/3)}getSiblingEdgeIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:n%3}getDisjointSiblingTriangleIndices(t,e){let n=t*3+e,i=this.disjointConnections.get(n);return i?i.map(r=>~~(r/3)):[]}getDisjointSiblingEdgeIndices(t,e){let n=t*3+e,i=this.disjointConnections.get(n);return i?i.map(r=>r%3):[]}isFullyConnected(){return this.unmatchedEdges===0}updateFrom(t){let{useAllAttributes:e,useDrawRange:n,matchDisjointEdges:i,degenerateEpsilon:r}=this,s=e?p:v,a=new Map,{attributes:l}=t,c=e?Object.keys(l):null,h=t.index,d=l.position,m=$i(t),g=m,x=0;n&&(x=t.drawRange.start,t.drawRange.count!==1/0&&(m=~~(t.drawRange.count/3)));let y=this.data;(!y||y.length<3*g)&&(y=new Int32Array(3*g)),y.fill(-1);let S=0,w=new Set;for(let u=x,_=m*3+x;u<_;u+=3){let f=u;for(let I=0;I<3;I++){let T=f+I;h&&(T=h.getX(T)),Zc[I]=s(T)}for(let I=0;I<3;I++){let T=(I+1)%3,b=Zc[I],M=Zc[T],E=`${M}_${b}`;if(a.has(E)){let A=f+I,R=a.get(E);y[A]=R,y[R]=A,a.delete(E),S+=2,w.delete(R)}else{let A=`${b}_${M}`,R=f+I;a.set(A,R),w.add(R)}}}if(i){let{fragmentMap:u,disjointConnectivityMap:_}=sd(t,w,r);w.clear(),u.forEach(({forward:f,reverse:I})=>{f.forEach(({index:T})=>w.add(T)),I.forEach(({index:T})=>w.add(T))}),this.unmatchedDisjointEdges=u,this.disjointConnections=_,S=m*3-w.size}this.matchedEdges=S,this.unmatchedEdges=w.size,this.data=y;function v(u){return Yc.fromBufferAttribute(d,u),Gc(Yc)}function p(u){let _="";for(let f=0,I=c.length;f<I;f++){let T=l[c[f]],b;switch(T.itemSize){case 1:b=ze(T.getX(u));break;case 2:b=Kf($1.fromBufferAttribute(T,u));break;case 3:b=Gc(Yc.fromBufferAttribute(T,u));break;case 4:b=Qf(K1.fromBufferAttribute(T,u));break}_!==""&&(_+="|"),_+=b}return _}}};var qn=class extends te{constructor(...t){super(...t),this.isBrush=!0,this._previousMatrix=new ot,this._previousMatrix.elements.fill(0),this._halfEdges=null,this._boundsTree=null,this._groupIndices=null,this._hash=null}markUpdated(){this._previousMatrix.copy(this.matrix)}isDirty(){let{matrix:t,_previousMatrix:e}=this,n=t.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!0;return!1}prepareGeometry(){let t=this.geometry,e=t.attributes,n=oa(),i=t.index,r=t.attributes.position,s=i?`${i.uuid}_${i.count}_${i.version}`:"-1_-1_-1",a=`${r.uuid}_${r.count}_${r.version}`,l=`${t.uuid}_${s}_${a}`;if(this._hash===l)return;if(this._hash=l,n)for(let m in e){let g=e[m];if(g.isInterleavedBufferAttribute)throw new Error("Brush: InterleavedBufferAttributes are not supported.");g.array=td(g.array)}t.boundsTree=new Oe(t,{targetLeafSize:3,indirect:!0,useSharedArrayBuffer:n}),t.halfEdges||(t.halfEdges=new ca),t.halfEdges.updateFrom(t);let c=$i(t);(!t.groupIndices||t.groupIndices.length!==c)&&(t.groupIndices=new Uint16Array(c));let h=t.groupIndices,d=t.groups;for(let m=0,g=d.length;m<g;m++){let{start:x,count:y}=d[m];for(let S=x/3,w=(x+y)/3;S<w;S++)h[S]=m}}disposeCacheData(){let{geometry:t}=this;t.halfEdges=null,t.boundsTree=null,t.groupIndices=null}};var Q1=Object.getOwnPropertyNames,pe=(o,t)=>function(){return t||(0,o[Q1(o)[0]])((t={exports:{}}).exports,t),t.exports},ua=pe({"node_modules/binary-search-bounds/search-bounds.js"(o,t){"use strict";function e(l,c,h,d,m){for(var g=m+1;d<=m;){var x=d+m>>>1,y=l[x],S=h!==void 0?h(y,c):y-c;S>=0?(g=x,m=x-1):d=x+1}return g}function n(l,c,h,d,m){for(var g=m+1;d<=m;){var x=d+m>>>1,y=l[x],S=h!==void 0?h(y,c):y-c;S>0?(g=x,m=x-1):d=x+1}return g}function i(l,c,h,d,m){for(var g=d-1;d<=m;){var x=d+m>>>1,y=l[x],S=h!==void 0?h(y,c):y-c;S<0?(g=x,d=x+1):m=x-1}return g}function r(l,c,h,d,m){for(var g=d-1;d<=m;){var x=d+m>>>1,y=l[x],S=h!==void 0?h(y,c):y-c;S<=0?(g=x,d=x+1):m=x-1}return g}function s(l,c,h,d,m){for(;d<=m;){var g=d+m>>>1,x=l[g],y=h!==void 0?h(x,c):x-c;if(y===0)return g;y<=0?d=g+1:m=g-1}return-1}function a(l,c,h,d,m,g){return typeof h=="function"?g(l,c,h,d===void 0?0:d|0,m===void 0?l.length-1:m|0):g(l,c,void 0,h===void 0?0:h|0,d===void 0?l.length-1:d|0)}t.exports={ge:function(l,c,h,d,m){return a(l,c,h,d,m,e)},gt:function(l,c,h,d,m){return a(l,c,h,d,m,n)},lt:function(l,c,h,d,m){return a(l,c,h,d,m,i)},le:function(l,c,h,d,m){return a(l,c,h,d,m,r)},eq:function(l,c,h,d,m){return a(l,c,h,d,m,s)}}}}),Jc=pe({"node_modules/two-product/two-product.js"(o,t){"use strict";t.exports=n;var e=+(Math.pow(2,27)+1);function n(i,r,s){var a=i*r,l=e*i,c=l-i,h=l-c,d=i-h,m=e*r,g=m-r,x=m-g,y=r-x,S=a-h*x,w=S-d*x,v=w-h*y,p=d*y-v;return s?(s[0]=p,s[1]=a,s):[p,a]}}}),od=pe({"node_modules/robust-sum/robust-sum.js"(o,t){"use strict";t.exports=n;function e(i,r){var s=i+r,a=s-i,l=s-a,c=r-a,h=i-l,d=h+c;return d?[d,s]:[s]}function n(i,r){var s=i.length|0,a=r.length|0;if(s===1&&a===1)return e(i[0],r[0]);var l=s+a,c=new Array(l),h=0,d=0,m=0,g=Math.abs,x=i[d],y=g(x),S=r[m],w=g(S),v,p;y<w?(p=x,d+=1,d<s&&(x=i[d],y=g(x))):(p=S,m+=1,m<a&&(S=r[m],w=g(S))),d<s&&y<w||m>=a?(v=x,d+=1,d<s&&(x=i[d],y=g(x))):(v=S,m+=1,m<a&&(S=r[m],w=g(S)));for(var u=v+p,_=u-v,f=p-_,I=f,T=u,b,M,E,A,R;d<s&&m<a;)y<w?(v=x,d+=1,d<s&&(x=i[d],y=g(x))):(v=S,m+=1,m<a&&(S=r[m],w=g(S))),p=I,u=v+p,_=u-v,f=p-_,f&&(c[h++]=f),b=T+u,M=b-T,E=b-M,A=u-M,R=T-E,I=R+A,T=b;for(;d<s;)v=x,p=I,u=v+p,_=u-v,f=p-_,f&&(c[h++]=f),b=T+u,M=b-T,E=b-M,A=u-M,R=T-E,I=R+A,T=b,d+=1,d<s&&(x=i[d]);for(;m<a;)v=S,p=I,u=v+p,_=u-v,f=p-_,f&&(c[h++]=f),b=T+u,M=b-T,E=b-M,A=u-M,R=T-E,I=R+A,T=b,m+=1,m<a&&(S=r[m]);return I&&(c[h++]=I),T&&(c[h++]=T),h||(c[h++]=0),c.length=h,c}}}),j1=pe({"node_modules/two-sum/two-sum.js"(o,t){"use strict";t.exports=e;function e(n,i,r){var s=n+i,a=s-n,l=s-a,c=i-a,h=n-l;return r?(r[0]=h+c,r[1]=s,r):[h+c,s]}}}),ad=pe({"node_modules/robust-scale/robust-scale.js"(o,t){"use strict";var e=Jc(),n=j1();t.exports=i;function i(r,s){var a=r.length;if(a===1){var l=e(r[0],s);return l[0]?l:[l[1]]}var c=new Array(2*a),h=[.1,.1],d=[.1,.1],m=0;e(r[0],s,h),h[0]&&(c[m++]=h[0]);for(var g=1;g<a;++g){e(r[g],s,d);var x=h[1];n(x,d[0],h),h[0]&&(c[m++]=h[0]);var y=d[1],S=h[1],w=y+S,v=w-y,p=S-v;h[1]=w,p&&(c[m++]=p)}return h[1]&&(c[m++]=h[1]),m===0&&(c[m++]=0),c.length=m,c}}}),ld=pe({"node_modules/robust-subtract/robust-diff.js"(o,t){"use strict";t.exports=n;function e(i,r){var s=i+r,a=s-i,l=s-a,c=r-a,h=i-l,d=h+c;return d?[d,s]:[s]}function n(i,r){var s=i.length|0,a=r.length|0;if(s===1&&a===1)return e(i[0],-r[0]);var l=s+a,c=new Array(l),h=0,d=0,m=0,g=Math.abs,x=i[d],y=g(x),S=-r[m],w=g(S),v,p;y<w?(p=x,d+=1,d<s&&(x=i[d],y=g(x))):(p=S,m+=1,m<a&&(S=-r[m],w=g(S))),d<s&&y<w||m>=a?(v=x,d+=1,d<s&&(x=i[d],y=g(x))):(v=S,m+=1,m<a&&(S=-r[m],w=g(S)));for(var u=v+p,_=u-v,f=p-_,I=f,T=u,b,M,E,A,R;d<s&&m<a;)y<w?(v=x,d+=1,d<s&&(x=i[d],y=g(x))):(v=S,m+=1,m<a&&(S=-r[m],w=g(S))),p=I,u=v+p,_=u-v,f=p-_,f&&(c[h++]=f),b=T+u,M=b-T,E=b-M,A=u-M,R=T-E,I=R+A,T=b;for(;d<s;)v=x,p=I,u=v+p,_=u-v,f=p-_,f&&(c[h++]=f),b=T+u,M=b-T,E=b-M,A=u-M,R=T-E,I=R+A,T=b,d+=1,d<s&&(x=i[d]);for(;m<a;)v=S,p=I,u=v+p,_=u-v,f=p-_,f&&(c[h++]=f),b=T+u,M=b-T,E=b-M,A=u-M,R=T-E,I=R+A,T=b,m+=1,m<a&&(S=-r[m]);return I&&(c[h++]=I),T&&(c[h++]=T),h||(c[h++]=0),c.length=h,c}}}),t2=pe({"node_modules/robust-orientation/orientation.js"(o,t){"use strict";var e=Jc(),n=od(),i=ad(),r=ld(),s=5,a=11102230246251565e-32,l=(3+16*a)*a,c=(7+56*a)*a;function h(u,_,f,I){return function(b,M,E){var A=u(u(_(M[1],E[0]),_(-E[1],M[0])),u(_(b[1],M[0]),_(-M[1],b[0]))),R=u(_(b[1],E[0]),_(-E[1],b[0])),N=I(A,R);return N[N.length-1]}}function d(u,_,f,I){return function(b,M,E,A){var R=u(u(f(u(_(E[1],A[0]),_(-A[1],E[0])),M[2]),u(f(u(_(M[1],A[0]),_(-A[1],M[0])),-E[2]),f(u(_(M[1],E[0]),_(-E[1],M[0])),A[2]))),u(f(u(_(M[1],A[0]),_(-A[1],M[0])),b[2]),u(f(u(_(b[1],A[0]),_(-A[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),A[2])))),N=u(u(f(u(_(E[1],A[0]),_(-A[1],E[0])),b[2]),u(f(u(_(b[1],A[0]),_(-A[1],b[0])),-E[2]),f(u(_(b[1],E[0]),_(-E[1],b[0])),A[2]))),u(f(u(_(M[1],E[0]),_(-E[1],M[0])),b[2]),u(f(u(_(b[1],E[0]),_(-E[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),E[2])))),L=I(R,N);return L[L.length-1]}}function m(u,_,f,I){return function(b,M,E,A,R){var N=u(u(u(f(u(f(u(_(A[1],R[0]),_(-R[1],A[0])),E[2]),u(f(u(_(E[1],R[0]),_(-R[1],E[0])),-A[2]),f(u(_(E[1],A[0]),_(-A[1],E[0])),R[2]))),M[3]),u(f(u(f(u(_(A[1],R[0]),_(-R[1],A[0])),M[2]),u(f(u(_(M[1],R[0]),_(-R[1],M[0])),-A[2]),f(u(_(M[1],A[0]),_(-A[1],M[0])),R[2]))),-E[3]),f(u(f(u(_(E[1],R[0]),_(-R[1],E[0])),M[2]),u(f(u(_(M[1],R[0]),_(-R[1],M[0])),-E[2]),f(u(_(M[1],E[0]),_(-E[1],M[0])),R[2]))),A[3]))),u(f(u(f(u(_(E[1],A[0]),_(-A[1],E[0])),M[2]),u(f(u(_(M[1],A[0]),_(-A[1],M[0])),-E[2]),f(u(_(M[1],E[0]),_(-E[1],M[0])),A[2]))),-R[3]),u(f(u(f(u(_(A[1],R[0]),_(-R[1],A[0])),M[2]),u(f(u(_(M[1],R[0]),_(-R[1],M[0])),-A[2]),f(u(_(M[1],A[0]),_(-A[1],M[0])),R[2]))),b[3]),f(u(f(u(_(A[1],R[0]),_(-R[1],A[0])),b[2]),u(f(u(_(b[1],R[0]),_(-R[1],b[0])),-A[2]),f(u(_(b[1],A[0]),_(-A[1],b[0])),R[2]))),-M[3])))),u(u(f(u(f(u(_(M[1],R[0]),_(-R[1],M[0])),b[2]),u(f(u(_(b[1],R[0]),_(-R[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),R[2]))),A[3]),u(f(u(f(u(_(M[1],A[0]),_(-A[1],M[0])),b[2]),u(f(u(_(b[1],A[0]),_(-A[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),A[2]))),-R[3]),f(u(f(u(_(E[1],A[0]),_(-A[1],E[0])),M[2]),u(f(u(_(M[1],A[0]),_(-A[1],M[0])),-E[2]),f(u(_(M[1],E[0]),_(-E[1],M[0])),A[2]))),b[3]))),u(f(u(f(u(_(E[1],A[0]),_(-A[1],E[0])),b[2]),u(f(u(_(b[1],A[0]),_(-A[1],b[0])),-E[2]),f(u(_(b[1],E[0]),_(-E[1],b[0])),A[2]))),-M[3]),u(f(u(f(u(_(M[1],A[0]),_(-A[1],M[0])),b[2]),u(f(u(_(b[1],A[0]),_(-A[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),A[2]))),E[3]),f(u(f(u(_(M[1],E[0]),_(-E[1],M[0])),b[2]),u(f(u(_(b[1],E[0]),_(-E[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),E[2]))),-A[3]))))),L=u(u(u(f(u(f(u(_(A[1],R[0]),_(-R[1],A[0])),E[2]),u(f(u(_(E[1],R[0]),_(-R[1],E[0])),-A[2]),f(u(_(E[1],A[0]),_(-A[1],E[0])),R[2]))),b[3]),f(u(f(u(_(A[1],R[0]),_(-R[1],A[0])),b[2]),u(f(u(_(b[1],R[0]),_(-R[1],b[0])),-A[2]),f(u(_(b[1],A[0]),_(-A[1],b[0])),R[2]))),-E[3])),u(f(u(f(u(_(E[1],R[0]),_(-R[1],E[0])),b[2]),u(f(u(_(b[1],R[0]),_(-R[1],b[0])),-E[2]),f(u(_(b[1],E[0]),_(-E[1],b[0])),R[2]))),A[3]),f(u(f(u(_(E[1],A[0]),_(-A[1],E[0])),b[2]),u(f(u(_(b[1],A[0]),_(-A[1],b[0])),-E[2]),f(u(_(b[1],E[0]),_(-E[1],b[0])),A[2]))),-R[3]))),u(u(f(u(f(u(_(E[1],R[0]),_(-R[1],E[0])),M[2]),u(f(u(_(M[1],R[0]),_(-R[1],M[0])),-E[2]),f(u(_(M[1],E[0]),_(-E[1],M[0])),R[2]))),b[3]),f(u(f(u(_(E[1],R[0]),_(-R[1],E[0])),b[2]),u(f(u(_(b[1],R[0]),_(-R[1],b[0])),-E[2]),f(u(_(b[1],E[0]),_(-E[1],b[0])),R[2]))),-M[3])),u(f(u(f(u(_(M[1],R[0]),_(-R[1],M[0])),b[2]),u(f(u(_(b[1],R[0]),_(-R[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),R[2]))),E[3]),f(u(f(u(_(M[1],E[0]),_(-E[1],M[0])),b[2]),u(f(u(_(b[1],E[0]),_(-E[1],b[0])),-M[2]),f(u(_(b[1],M[0]),_(-M[1],b[0])),E[2]))),-R[3])))),H=I(N,L);return H[H.length-1]}}function g(u){var _=u===3?h:u===4?d:m;return _(n,e,i,r)}var x=g(3),y=g(4),S=[function(){return 0},function(){return 0},function(_,f){return f[0]-_[0]},function(_,f,I){var T=(_[1]-I[1])*(f[0]-I[0]),b=(_[0]-I[0])*(f[1]-I[1]),M=T-b,E;if(T>0){if(b<=0)return M;E=T+b}else if(T<0){if(b>=0)return M;E=-(T+b)}else return M;var A=l*E;return M>=A||M<=-A?M:x(_,f,I)},function(_,f,I,T){var b=_[0]-T[0],M=f[0]-T[0],E=I[0]-T[0],A=_[1]-T[1],R=f[1]-T[1],N=I[1]-T[1],L=_[2]-T[2],H=f[2]-T[2],X=I[2]-T[2],J=M*N,Z=E*R,st=E*A,Q=b*N,nt=b*R,at=M*A,q=L*(J-Z)+H*(st-Q)+X*(nt-at),P=(Math.abs(J)+Math.abs(Z))*Math.abs(L)+(Math.abs(st)+Math.abs(Q))*Math.abs(H)+(Math.abs(nt)+Math.abs(at))*Math.abs(X),D=c*P;return q>D||-q>D?q:y(_,f,I,T)}];function w(u){var _=S[u.length];return _||(_=S[u.length]=g(u.length)),_.apply(void 0,u)}function v(u,_,f,I,T,b,M){return function(A,R,N,L,H){switch(arguments.length){case 0:case 1:return 0;case 2:return I(A,R);case 3:return T(A,R,N);case 4:return b(A,R,N,L);case 5:return M(A,R,N,L,H)}for(var X=new Array(arguments.length),J=0;J<arguments.length;++J)X[J]=arguments[J];return u(X)}}function p(){for(;S.length<=s;)S.push(g(S.length));t.exports=v.apply(void 0,[w].concat(S));for(var u=0;u<=s;++u)t.exports[u]=S[u]}p()}}),e2=pe({"node_modules/cdt2d/lib/monotone.js"(o,t){"use strict";var e=ua(),n=t2()[3],i=0,r=1,s=2;t.exports=y;function a(S,w,v,p,u){this.a=S,this.b=w,this.idx=v,this.lowerIds=p,this.upperIds=u}function l(S,w,v,p){this.a=S,this.b=w,this.type=v,this.idx=p}function c(S,w){var v=S.a[0]-w.a[0]||S.a[1]-w.a[1]||S.type-w.type;return v||S.type!==i&&(v=n(S.a,S.b,w.b),v)?v:S.idx-w.idx}function h(S,w){return n(S.a,S.b,w)}function d(S,w,v,p,u){for(var _=e.lt(w,p,h),f=e.gt(w,p,h),I=_;I<f;++I){for(var T=w[I],b=T.lowerIds,E=b.length;E>1&&n(v[b[E-2]],v[b[E-1]],p)>0;)S.push([b[E-1],b[E-2],u]),E-=1;b.length=E,b.push(u);for(var M=T.upperIds,E=M.length;E>1&&n(v[M[E-2]],v[M[E-1]],p)<0;)S.push([M[E-2],M[E-1],u]),E-=1;M.length=E,M.push(u)}}function m(S,w){var v;return S.a[0]<w.a[0]?v=n(S.a,S.b,w.a):v=n(w.b,w.a,S.a),v||(w.b[0]<S.b[0]?v=n(S.a,S.b,w.b):v=n(w.b,w.a,S.b),v||S.idx-w.idx)}function g(S,w,v){var p=e.le(S,v,m),u=S[p],_=u.upperIds,f=_[_.length-1];u.upperIds=[f],S.splice(p+1,0,new a(v.a,v.b,v.idx,[f],_))}function x(S,w,v){var p=v.a;v.a=v.b,v.b=p;var u=e.eq(S,v,m),_=S[u],f=S[u-1];f.upperIds=_.upperIds,S.splice(u,1)}function y(S,w){for(var v=S.length,p=w.length,u=[],_=0;_<v;++_)u.push(new l(S[_],null,i,_));for(var _=0;_<p;++_){var f=w[_],I=S[f[0]],T=S[f[1]];I[0]<T[0]?u.push(new l(I,T,s,_),new l(T,I,r,_)):I[0]>T[0]&&u.push(new l(T,I,s,_),new l(I,T,r,_))}u.sort(c);for(var b=u[0].a[0]-(1+Math.abs(u[0].a[0]))*Math.pow(2,-52),M=[new a([b,1],[b,0],-1,[],[],[],[])],E=[],_=0,A=u.length;_<A;++_){var R=u[_],N=R.type;N===i?d(E,M,S,R.a,R.idx):N===s?g(M,S,R):x(M,S,R)}return E}}}),n2=pe({"node_modules/cdt2d/lib/triangulation.js"(o,t){"use strict";var e=ua();t.exports=s;function n(a,l){this.stars=a,this.edges=l}var i=n.prototype;function r(a,l,c){for(var h=1,d=a.length;h<d;h+=2)if(a[h-1]===l&&a[h]===c){a[h-1]=a[d-2],a[h]=a[d-1],a.length=d-2;return}}i.isConstraint=(function(){var a=[0,0];function l(c,h){return c[0]-h[0]||c[1]-h[1]}return function(c,h){return a[0]=Math.min(c,h),a[1]=Math.max(c,h),e.eq(this.edges,a,l)>=0}})(),i.removeTriangle=function(a,l,c){var h=this.stars;r(h[a],l,c),r(h[l],c,a),r(h[c],a,l)},i.addTriangle=function(a,l,c){var h=this.stars;h[a].push(l,c),h[l].push(c,a),h[c].push(a,l)},i.opposite=function(a,l){for(var c=this.stars[l],h=1,d=c.length;h<d;h+=2)if(c[h]===a)return c[h-1];return-1},i.flip=function(a,l){var c=this.opposite(a,l),h=this.opposite(l,a);this.removeTriangle(a,l,c),this.removeTriangle(l,a,h),this.addTriangle(a,h,c),this.addTriangle(l,c,h)},i.edges=function(){for(var a=this.stars,l=[],c=0,h=a.length;c<h;++c)for(var d=a[c],m=0,g=d.length;m<g;m+=2)l.push([d[m],d[m+1]]);return l},i.cells=function(){for(var a=this.stars,l=[],c=0,h=a.length;c<h;++c)for(var d=a[c],m=0,g=d.length;m<g;m+=2){var x=d[m],y=d[m+1];c<Math.min(x,y)&&l.push([c,x,y])}return l};function s(a,l){for(var c=new Array(a),h=0;h<a;++h)c[h]=[];return new n(c,l)}}}),i2=pe({"node_modules/robust-in-sphere/in-sphere.js"(o,t){"use strict";var e=Jc(),n=od(),i=ld(),r=ad(),s=6;function a(p){var u=p===3?d:p===4?m:p===5?g:x;return u(n,i,e,r)}function l(){return 0}function c(){return 0}function h(){return 0}function d(p,u,_,f){function I(T,b,M){var E=_(T[0],T[0]),A=f(E,b[0]),R=f(E,M[0]),N=_(b[0],b[0]),L=f(N,T[0]),H=f(N,M[0]),X=_(M[0],M[0]),J=f(X,T[0]),Z=f(X,b[0]),st=p(u(Z,H),u(L,A)),Q=u(J,R),nt=u(st,Q);return nt[nt.length-1]}return I}function m(p,u,_,f){function I(T,b,M,E){var A=p(_(T[0],T[0]),_(T[1],T[1])),R=f(A,b[0]),N=f(A,M[0]),L=f(A,E[0]),H=p(_(b[0],b[0]),_(b[1],b[1])),X=f(H,T[0]),J=f(H,M[0]),Z=f(H,E[0]),st=p(_(M[0],M[0]),_(M[1],M[1])),Q=f(st,T[0]),nt=f(st,b[0]),at=f(st,E[0]),q=p(_(E[0],E[0]),_(E[1],E[1])),P=f(q,T[0]),D=f(q,b[0]),V=f(q,M[0]),F=p(p(f(u(V,at),b[1]),p(f(u(D,Z),-M[1]),f(u(nt,J),E[1]))),p(f(u(D,Z),T[1]),p(f(u(P,L),-b[1]),f(u(X,R),E[1])))),O=p(p(f(u(V,at),T[1]),p(f(u(P,L),-M[1]),f(u(Q,N),E[1]))),p(f(u(nt,J),T[1]),p(f(u(Q,N),-b[1]),f(u(X,R),M[1])))),k=u(F,O);return k[k.length-1]}return I}function g(p,u,_,f){function I(T,b,M,E,A){var R=p(_(T[0],T[0]),p(_(T[1],T[1]),_(T[2],T[2]))),N=f(R,b[0]),L=f(R,M[0]),H=f(R,E[0]),X=f(R,A[0]),J=p(_(b[0],b[0]),p(_(b[1],b[1]),_(b[2],b[2]))),Z=f(J,T[0]),st=f(J,M[0]),Q=f(J,E[0]),nt=f(J,A[0]),at=p(_(M[0],M[0]),p(_(M[1],M[1]),_(M[2],M[2]))),q=f(at,T[0]),P=f(at,b[0]),D=f(at,E[0]),V=f(at,A[0]),F=p(_(E[0],E[0]),p(_(E[1],E[1]),_(E[2],E[2]))),O=f(F,T[0]),k=f(F,b[0]),K=f(F,M[0]),tt=f(F,A[0]),W=p(_(A[0],A[0]),p(_(A[1],A[1]),_(A[2],A[2]))),z=f(W,T[0]),U=f(W,b[0]),B=f(W,M[0]),G=f(W,E[0]),$=p(p(p(f(p(f(u(G,tt),M[1]),p(f(u(B,V),-E[1]),f(u(K,D),A[1]))),b[2]),p(f(p(f(u(G,tt),b[1]),p(f(u(U,nt),-E[1]),f(u(k,Q),A[1]))),-M[2]),f(p(f(u(B,V),b[1]),p(f(u(U,nt),-M[1]),f(u(P,st),A[1]))),E[2]))),p(f(p(f(u(K,D),b[1]),p(f(u(k,Q),-M[1]),f(u(P,st),E[1]))),-A[2]),p(f(p(f(u(G,tt),b[1]),p(f(u(U,nt),-E[1]),f(u(k,Q),A[1]))),T[2]),f(p(f(u(G,tt),T[1]),p(f(u(z,X),-E[1]),f(u(O,H),A[1]))),-b[2])))),p(p(f(p(f(u(U,nt),T[1]),p(f(u(z,X),-b[1]),f(u(Z,N),A[1]))),E[2]),p(f(p(f(u(k,Q),T[1]),p(f(u(O,H),-b[1]),f(u(Z,N),E[1]))),-A[2]),f(p(f(u(K,D),b[1]),p(f(u(k,Q),-M[1]),f(u(P,st),E[1]))),T[2]))),p(f(p(f(u(K,D),T[1]),p(f(u(O,H),-M[1]),f(u(q,L),E[1]))),-b[2]),p(f(p(f(u(k,Q),T[1]),p(f(u(O,H),-b[1]),f(u(Z,N),E[1]))),M[2]),f(p(f(u(P,st),T[1]),p(f(u(q,L),-b[1]),f(u(Z,N),M[1]))),-E[2]))))),et=p(p(p(f(p(f(u(G,tt),M[1]),p(f(u(B,V),-E[1]),f(u(K,D),A[1]))),T[2]),f(p(f(u(G,tt),T[1]),p(f(u(z,X),-E[1]),f(u(O,H),A[1]))),-M[2])),p(f(p(f(u(B,V),T[1]),p(f(u(z,X),-M[1]),f(u(q,L),A[1]))),E[2]),f(p(f(u(K,D),T[1]),p(f(u(O,H),-M[1]),f(u(q,L),E[1]))),-A[2]))),p(p(f(p(f(u(B,V),b[1]),p(f(u(U,nt),-M[1]),f(u(P,st),A[1]))),T[2]),f(p(f(u(B,V),T[1]),p(f(u(z,X),-M[1]),f(u(q,L),A[1]))),-b[2])),p(f(p(f(u(U,nt),T[1]),p(f(u(z,X),-b[1]),f(u(Z,N),A[1]))),M[2]),f(p(f(u(P,st),T[1]),p(f(u(q,L),-b[1]),f(u(Z,N),M[1]))),-A[2])))),j=u($,et);return j[j.length-1]}return I}function x(p,u,_,f){function I(T,b,M,E,A,R){var N=p(p(_(T[0],T[0]),_(T[1],T[1])),p(_(T[2],T[2]),_(T[3],T[3]))),L=f(N,b[0]),H=f(N,M[0]),X=f(N,E[0]),J=f(N,A[0]),Z=f(N,R[0]),st=p(p(_(b[0],b[0]),_(b[1],b[1])),p(_(b[2],b[2]),_(b[3],b[3]))),Q=f(st,T[0]),nt=f(st,M[0]),at=f(st,E[0]),q=f(st,A[0]),P=f(st,R[0]),D=p(p(_(M[0],M[0]),_(M[1],M[1])),p(_(M[2],M[2]),_(M[3],M[3]))),V=f(D,T[0]),F=f(D,b[0]),O=f(D,E[0]),k=f(D,A[0]),K=f(D,R[0]),tt=p(p(_(E[0],E[0]),_(E[1],E[1])),p(_(E[2],E[2]),_(E[3],E[3]))),W=f(tt,T[0]),z=f(tt,b[0]),U=f(tt,M[0]),B=f(tt,A[0]),G=f(tt,R[0]),$=p(p(_(A[0],A[0]),_(A[1],A[1])),p(_(A[2],A[2]),_(A[3],A[3]))),et=f($,T[0]),j=f($,b[0]),ct=f($,M[0]),lt=f($,E[0]),ut=f($,R[0]),Ft=p(p(_(R[0],R[0]),_(R[1],R[1])),p(_(R[2],R[2]),_(R[3],R[3]))),_t=f(Ft,T[0]),dt=f(Ft,b[0]),gt=f(Ft,M[0]),At=f(Ft,E[0]),qt=f(Ft,A[0]),Ea=p(p(p(f(p(p(f(p(f(u(qt,ut),E[1]),p(f(u(At,G),-A[1]),f(u(lt,B),R[1]))),M[2]),f(p(f(u(qt,ut),M[1]),p(f(u(gt,K),-A[1]),f(u(ct,k),R[1]))),-E[2])),p(f(p(f(u(At,G),M[1]),p(f(u(gt,K),-E[1]),f(u(U,O),R[1]))),A[2]),f(p(f(u(lt,B),M[1]),p(f(u(ct,k),-E[1]),f(u(U,O),A[1]))),-R[2]))),b[3]),p(f(p(p(f(p(f(u(qt,ut),E[1]),p(f(u(At,G),-A[1]),f(u(lt,B),R[1]))),b[2]),f(p(f(u(qt,ut),b[1]),p(f(u(dt,P),-A[1]),f(u(j,q),R[1]))),-E[2])),p(f(p(f(u(At,G),b[1]),p(f(u(dt,P),-E[1]),f(u(z,at),R[1]))),A[2]),f(p(f(u(lt,B),b[1]),p(f(u(j,q),-E[1]),f(u(z,at),A[1]))),-R[2]))),-M[3]),f(p(p(f(p(f(u(qt,ut),M[1]),p(f(u(gt,K),-A[1]),f(u(ct,k),R[1]))),b[2]),f(p(f(u(qt,ut),b[1]),p(f(u(dt,P),-A[1]),f(u(j,q),R[1]))),-M[2])),p(f(p(f(u(gt,K),b[1]),p(f(u(dt,P),-M[1]),f(u(F,nt),R[1]))),A[2]),f(p(f(u(ct,k),b[1]),p(f(u(j,q),-M[1]),f(u(F,nt),A[1]))),-R[2]))),E[3]))),p(p(f(p(p(f(p(f(u(At,G),M[1]),p(f(u(gt,K),-E[1]),f(u(U,O),R[1]))),b[2]),f(p(f(u(At,G),b[1]),p(f(u(dt,P),-E[1]),f(u(z,at),R[1]))),-M[2])),p(f(p(f(u(gt,K),b[1]),p(f(u(dt,P),-M[1]),f(u(F,nt),R[1]))),E[2]),f(p(f(u(U,O),b[1]),p(f(u(z,at),-M[1]),f(u(F,nt),E[1]))),-R[2]))),-A[3]),f(p(p(f(p(f(u(lt,B),M[1]),p(f(u(ct,k),-E[1]),f(u(U,O),A[1]))),b[2]),f(p(f(u(lt,B),b[1]),p(f(u(j,q),-E[1]),f(u(z,at),A[1]))),-M[2])),p(f(p(f(u(ct,k),b[1]),p(f(u(j,q),-M[1]),f(u(F,nt),A[1]))),E[2]),f(p(f(u(U,O),b[1]),p(f(u(z,at),-M[1]),f(u(F,nt),E[1]))),-A[2]))),R[3])),p(f(p(p(f(p(f(u(qt,ut),E[1]),p(f(u(At,G),-A[1]),f(u(lt,B),R[1]))),b[2]),f(p(f(u(qt,ut),b[1]),p(f(u(dt,P),-A[1]),f(u(j,q),R[1]))),-E[2])),p(f(p(f(u(At,G),b[1]),p(f(u(dt,P),-E[1]),f(u(z,at),R[1]))),A[2]),f(p(f(u(lt,B),b[1]),p(f(u(j,q),-E[1]),f(u(z,at),A[1]))),-R[2]))),T[3]),f(p(p(f(p(f(u(qt,ut),E[1]),p(f(u(At,G),-A[1]),f(u(lt,B),R[1]))),T[2]),f(p(f(u(qt,ut),T[1]),p(f(u(_t,Z),-A[1]),f(u(et,J),R[1]))),-E[2])),p(f(p(f(u(At,G),T[1]),p(f(u(_t,Z),-E[1]),f(u(W,X),R[1]))),A[2]),f(p(f(u(lt,B),T[1]),p(f(u(et,J),-E[1]),f(u(W,X),A[1]))),-R[2]))),-b[3])))),p(p(p(f(p(p(f(p(f(u(qt,ut),b[1]),p(f(u(dt,P),-A[1]),f(u(j,q),R[1]))),T[2]),f(p(f(u(qt,ut),T[1]),p(f(u(_t,Z),-A[1]),f(u(et,J),R[1]))),-b[2])),p(f(p(f(u(dt,P),T[1]),p(f(u(_t,Z),-b[1]),f(u(Q,L),R[1]))),A[2]),f(p(f(u(j,q),T[1]),p(f(u(et,J),-b[1]),f(u(Q,L),A[1]))),-R[2]))),E[3]),f(p(p(f(p(f(u(At,G),b[1]),p(f(u(dt,P),-E[1]),f(u(z,at),R[1]))),T[2]),f(p(f(u(At,G),T[1]),p(f(u(_t,Z),-E[1]),f(u(W,X),R[1]))),-b[2])),p(f(p(f(u(dt,P),T[1]),p(f(u(_t,Z),-b[1]),f(u(Q,L),R[1]))),E[2]),f(p(f(u(z,at),T[1]),p(f(u(W,X),-b[1]),f(u(Q,L),E[1]))),-R[2]))),-A[3])),p(f(p(p(f(p(f(u(lt,B),b[1]),p(f(u(j,q),-E[1]),f(u(z,at),A[1]))),T[2]),f(p(f(u(lt,B),T[1]),p(f(u(et,J),-E[1]),f(u(W,X),A[1]))),-b[2])),p(f(p(f(u(j,q),T[1]),p(f(u(et,J),-b[1]),f(u(Q,L),A[1]))),E[2]),f(p(f(u(z,at),T[1]),p(f(u(W,X),-b[1]),f(u(Q,L),E[1]))),-A[2]))),R[3]),f(p(p(f(p(f(u(At,G),M[1]),p(f(u(gt,K),-E[1]),f(u(U,O),R[1]))),b[2]),f(p(f(u(At,G),b[1]),p(f(u(dt,P),-E[1]),f(u(z,at),R[1]))),-M[2])),p(f(p(f(u(gt,K),b[1]),p(f(u(dt,P),-M[1]),f(u(F,nt),R[1]))),E[2]),f(p(f(u(U,O),b[1]),p(f(u(z,at),-M[1]),f(u(F,nt),E[1]))),-R[2]))),T[3]))),p(p(f(p(p(f(p(f(u(At,G),M[1]),p(f(u(gt,K),-E[1]),f(u(U,O),R[1]))),T[2]),f(p(f(u(At,G),T[1]),p(f(u(_t,Z),-E[1]),f(u(W,X),R[1]))),-M[2])),p(f(p(f(u(gt,K),T[1]),p(f(u(_t,Z),-M[1]),f(u(V,H),R[1]))),E[2]),f(p(f(u(U,O),T[1]),p(f(u(W,X),-M[1]),f(u(V,H),E[1]))),-R[2]))),-b[3]),f(p(p(f(p(f(u(At,G),b[1]),p(f(u(dt,P),-E[1]),f(u(z,at),R[1]))),T[2]),f(p(f(u(At,G),T[1]),p(f(u(_t,Z),-E[1]),f(u(W,X),R[1]))),-b[2])),p(f(p(f(u(dt,P),T[1]),p(f(u(_t,Z),-b[1]),f(u(Q,L),R[1]))),E[2]),f(p(f(u(z,at),T[1]),p(f(u(W,X),-b[1]),f(u(Q,L),E[1]))),-R[2]))),M[3])),p(f(p(p(f(p(f(u(gt,K),b[1]),p(f(u(dt,P),-M[1]),f(u(F,nt),R[1]))),T[2]),f(p(f(u(gt,K),T[1]),p(f(u(_t,Z),-M[1]),f(u(V,H),R[1]))),-b[2])),p(f(p(f(u(dt,P),T[1]),p(f(u(_t,Z),-b[1]),f(u(Q,L),R[1]))),M[2]),f(p(f(u(F,nt),T[1]),p(f(u(V,H),-b[1]),f(u(Q,L),M[1]))),-R[2]))),-E[3]),f(p(p(f(p(f(u(U,O),b[1]),p(f(u(z,at),-M[1]),f(u(F,nt),E[1]))),T[2]),f(p(f(u(U,O),T[1]),p(f(u(W,X),-M[1]),f(u(V,H),E[1]))),-b[2])),p(f(p(f(u(z,at),T[1]),p(f(u(W,X),-b[1]),f(u(Q,L),E[1]))),M[2]),f(p(f(u(F,nt),T[1]),p(f(u(V,H),-b[1]),f(u(Q,L),M[1]))),-E[2]))),R[3]))))),Ra=p(p(p(f(p(p(f(p(f(u(qt,ut),E[1]),p(f(u(At,G),-A[1]),f(u(lt,B),R[1]))),M[2]),f(p(f(u(qt,ut),M[1]),p(f(u(gt,K),-A[1]),f(u(ct,k),R[1]))),-E[2])),p(f(p(f(u(At,G),M[1]),p(f(u(gt,K),-E[1]),f(u(U,O),R[1]))),A[2]),f(p(f(u(lt,B),M[1]),p(f(u(ct,k),-E[1]),f(u(U,O),A[1]))),-R[2]))),T[3]),p(f(p(p(f(p(f(u(qt,ut),E[1]),p(f(u(At,G),-A[1]),f(u(lt,B),R[1]))),T[2]),f(p(f(u(qt,ut),T[1]),p(f(u(_t,Z),-A[1]),f(u(et,J),R[1]))),-E[2])),p(f(p(f(u(At,G),T[1]),p(f(u(_t,Z),-E[1]),f(u(W,X),R[1]))),A[2]),f(p(f(u(lt,B),T[1]),p(f(u(et,J),-E[1]),f(u(W,X),A[1]))),-R[2]))),-M[3]),f(p(p(f(p(f(u(qt,ut),M[1]),p(f(u(gt,K),-A[1]),f(u(ct,k),R[1]))),T[2]),f(p(f(u(qt,ut),T[1]),p(f(u(_t,Z),-A[1]),f(u(et,J),R[1]))),-M[2])),p(f(p(f(u(gt,K),T[1]),p(f(u(_t,Z),-M[1]),f(u(V,H),R[1]))),A[2]),f(p(f(u(ct,k),T[1]),p(f(u(et,J),-M[1]),f(u(V,H),A[1]))),-R[2]))),E[3]))),p(p(f(p(p(f(p(f(u(At,G),M[1]),p(f(u(gt,K),-E[1]),f(u(U,O),R[1]))),T[2]),f(p(f(u(At,G),T[1]),p(f(u(_t,Z),-E[1]),f(u(W,X),R[1]))),-M[2])),p(f(p(f(u(gt,K),T[1]),p(f(u(_t,Z),-M[1]),f(u(V,H),R[1]))),E[2]),f(p(f(u(U,O),T[1]),p(f(u(W,X),-M[1]),f(u(V,H),E[1]))),-R[2]))),-A[3]),f(p(p(f(p(f(u(lt,B),M[1]),p(f(u(ct,k),-E[1]),f(u(U,O),A[1]))),T[2]),f(p(f(u(lt,B),T[1]),p(f(u(et,J),-E[1]),f(u(W,X),A[1]))),-M[2])),p(f(p(f(u(ct,k),T[1]),p(f(u(et,J),-M[1]),f(u(V,H),A[1]))),E[2]),f(p(f(u(U,O),T[1]),p(f(u(W,X),-M[1]),f(u(V,H),E[1]))),-A[2]))),R[3])),p(f(p(p(f(p(f(u(qt,ut),M[1]),p(f(u(gt,K),-A[1]),f(u(ct,k),R[1]))),b[2]),f(p(f(u(qt,ut),b[1]),p(f(u(dt,P),-A[1]),f(u(j,q),R[1]))),-M[2])),p(f(p(f(u(gt,K),b[1]),p(f(u(dt,P),-M[1]),f(u(F,nt),R[1]))),A[2]),f(p(f(u(ct,k),b[1]),p(f(u(j,q),-M[1]),f(u(F,nt),A[1]))),-R[2]))),T[3]),f(p(p(f(p(f(u(qt,ut),M[1]),p(f(u(gt,K),-A[1]),f(u(ct,k),R[1]))),T[2]),f(p(f(u(qt,ut),T[1]),p(f(u(_t,Z),-A[1]),f(u(et,J),R[1]))),-M[2])),p(f(p(f(u(gt,K),T[1]),p(f(u(_t,Z),-M[1]),f(u(V,H),R[1]))),A[2]),f(p(f(u(ct,k),T[1]),p(f(u(et,J),-M[1]),f(u(V,H),A[1]))),-R[2]))),-b[3])))),p(p(p(f(p(p(f(p(f(u(qt,ut),b[1]),p(f(u(dt,P),-A[1]),f(u(j,q),R[1]))),T[2]),f(p(f(u(qt,ut),T[1]),p(f(u(_t,Z),-A[1]),f(u(et,J),R[1]))),-b[2])),p(f(p(f(u(dt,P),T[1]),p(f(u(_t,Z),-b[1]),f(u(Q,L),R[1]))),A[2]),f(p(f(u(j,q),T[1]),p(f(u(et,J),-b[1]),f(u(Q,L),A[1]))),-R[2]))),M[3]),f(p(p(f(p(f(u(gt,K),b[1]),p(f(u(dt,P),-M[1]),f(u(F,nt),R[1]))),T[2]),f(p(f(u(gt,K),T[1]),p(f(u(_t,Z),-M[1]),f(u(V,H),R[1]))),-b[2])),p(f(p(f(u(dt,P),T[1]),p(f(u(_t,Z),-b[1]),f(u(Q,L),R[1]))),M[2]),f(p(f(u(F,nt),T[1]),p(f(u(V,H),-b[1]),f(u(Q,L),M[1]))),-R[2]))),-A[3])),p(f(p(p(f(p(f(u(ct,k),b[1]),p(f(u(j,q),-M[1]),f(u(F,nt),A[1]))),T[2]),f(p(f(u(ct,k),T[1]),p(f(u(et,J),-M[1]),f(u(V,H),A[1]))),-b[2])),p(f(p(f(u(j,q),T[1]),p(f(u(et,J),-b[1]),f(u(Q,L),A[1]))),M[2]),f(p(f(u(F,nt),T[1]),p(f(u(V,H),-b[1]),f(u(Q,L),M[1]))),-A[2]))),R[3]),f(p(p(f(p(f(u(lt,B),M[1]),p(f(u(ct,k),-E[1]),f(u(U,O),A[1]))),b[2]),f(p(f(u(lt,B),b[1]),p(f(u(j,q),-E[1]),f(u(z,at),A[1]))),-M[2])),p(f(p(f(u(ct,k),b[1]),p(f(u(j,q),-M[1]),f(u(F,nt),A[1]))),E[2]),f(p(f(u(U,O),b[1]),p(f(u(z,at),-M[1]),f(u(F,nt),E[1]))),-A[2]))),T[3]))),p(p(f(p(p(f(p(f(u(lt,B),M[1]),p(f(u(ct,k),-E[1]),f(u(U,O),A[1]))),T[2]),f(p(f(u(lt,B),T[1]),p(f(u(et,J),-E[1]),f(u(W,X),A[1]))),-M[2])),p(f(p(f(u(ct,k),T[1]),p(f(u(et,J),-M[1]),f(u(V,H),A[1]))),E[2]),f(p(f(u(U,O),T[1]),p(f(u(W,X),-M[1]),f(u(V,H),E[1]))),-A[2]))),-b[3]),f(p(p(f(p(f(u(lt,B),b[1]),p(f(u(j,q),-E[1]),f(u(z,at),A[1]))),T[2]),f(p(f(u(lt,B),T[1]),p(f(u(et,J),-E[1]),f(u(W,X),A[1]))),-b[2])),p(f(p(f(u(j,q),T[1]),p(f(u(et,J),-b[1]),f(u(Q,L),A[1]))),E[2]),f(p(f(u(z,at),T[1]),p(f(u(W,X),-b[1]),f(u(Q,L),E[1]))),-A[2]))),M[3])),p(f(p(p(f(p(f(u(ct,k),b[1]),p(f(u(j,q),-M[1]),f(u(F,nt),A[1]))),T[2]),f(p(f(u(ct,k),T[1]),p(f(u(et,J),-M[1]),f(u(V,H),A[1]))),-b[2])),p(f(p(f(u(j,q),T[1]),p(f(u(et,J),-b[1]),f(u(Q,L),A[1]))),M[2]),f(p(f(u(F,nt),T[1]),p(f(u(V,H),-b[1]),f(u(Q,L),M[1]))),-A[2]))),-E[3]),f(p(p(f(p(f(u(U,O),b[1]),p(f(u(z,at),-M[1]),f(u(F,nt),E[1]))),T[2]),f(p(f(u(U,O),T[1]),p(f(u(W,X),-M[1]),f(u(V,H),E[1]))),-b[2])),p(f(p(f(u(z,at),T[1]),p(f(u(W,X),-b[1]),f(u(Q,L),E[1]))),M[2]),f(p(f(u(F,nt),T[1]),p(f(u(V,H),-b[1]),f(u(Q,L),M[1]))),-E[2]))),A[3]))))),ir=u(Ea,Ra);return ir[ir.length-1]}return I}var y=[l,c,h];function S(p){var u=y[p.length];return u||(u=y[p.length]=a(p.length)),u.apply(void 0,p)}function w(p,u,_,f,I,T,b,M){function E(A,R,N,L,H,X){switch(arguments.length){case 0:case 1:return 0;case 2:return f(A,R);case 3:return I(A,R,N);case 4:return T(A,R,N,L);case 5:return b(A,R,N,L,H);case 6:return M(A,R,N,L,H,X)}for(var J=new Array(arguments.length),Z=0;Z<arguments.length;++Z)J[Z]=arguments[Z];return p(J)}return E}function v(){for(;y.length<=s;)y.push(a(y.length));t.exports=w.apply(void 0,[S].concat(y));for(var p=0;p<=s;++p)t.exports[p]=y[p]}v()}}),r2=pe({"node_modules/cdt2d/lib/delaunay.js"(o,t){"use strict";var e=i2()[4],n=ua();t.exports=r;function i(s,a,l,c,h,d){var m=a.opposite(c,h);if(!(m<0)){if(h<c){var g=c;c=h,h=g,g=d,d=m,m=g}a.isConstraint(c,h)||e(s[c],s[h],s[d],s[m])<0&&l.push(c,h)}}function r(s,a){for(var l=[],c=s.length,h=a.stars,d=0;d<c;++d)for(var m=h[d],g=1;g<m.length;g+=2){var x=m[g];if(!(x<d)&&!a.isConstraint(d,x)){for(var y=m[g-1],S=-1,w=1;w<m.length;w+=2)if(m[w-1]===x){S=m[w];break}S<0||e(s[d],s[x],s[y],s[S])<0&&l.push(d,x)}}for(;l.length>0;){for(var x=l.pop(),d=l.pop(),y=-1,S=-1,m=h[d],v=1;v<m.length;v+=2){var p=m[v-1],u=m[v];p===x?S=u:u===x&&(y=p)}y<0||S<0||e(s[d],s[x],s[y],s[S])>=0||(a.flip(d,x),i(s,a,l,y,d,S),i(s,a,l,d,S,y),i(s,a,l,S,x,y),i(s,a,l,x,y,S))}}}}),s2=pe({"node_modules/cdt2d/lib/filter.js"(o,t){"use strict";var e=ua();t.exports=l;function n(c,h,d,m,g,x,y){this.cells=c,this.neighbor=h,this.flags=m,this.constraint=d,this.active=g,this.next=x,this.boundary=y}var i=n.prototype;function r(c,h){return c[0]-h[0]||c[1]-h[1]||c[2]-h[2]}i.locate=(function(){var c=[0,0,0];return function(h,d,m){var g=h,x=d,y=m;return d<m?d<h&&(g=d,x=m,y=h):m<h&&(g=m,x=h,y=d),g<0?-1:(c[0]=g,c[1]=x,c[2]=y,e.eq(this.cells,c,r))}})();function s(c,h){for(var d=c.cells(),m=d.length,g=0;g<m;++g){var x=d[g],y=x[0],S=x[1],w=x[2];S<w?S<y&&(x[0]=S,x[1]=w,x[2]=y):w<y&&(x[0]=w,x[1]=y,x[2]=S)}d.sort(r);for(var v=new Array(m),g=0;g<v.length;++g)v[g]=0;var p=[],u=[],_=new Array(3*m),f=new Array(3*m),I=null;h&&(I=[]);for(var T=new n(d,_,f,v,p,u,I),g=0;g<m;++g)for(var x=d[g],b=0;b<3;++b){var y=x[b],S=x[(b+1)%3],M=_[3*g+b]=T.locate(S,y,c.opposite(S,y)),E=f[3*g+b]=c.isConstraint(y,S);M<0&&(E?u.push(g):(p.push(g),v[g]=1),h&&I.push([S,y,-1]))}return T}function a(c,h,d){for(var m=0,g=0;g<c.length;++g)h[g]===d&&(c[m++]=c[g]);return c.length=m,c}function l(c,h,d){var m=s(c,d);if(h===0)return d?m.cells.concat(m.boundary):m.cells;for(var g=1,x=m.active,y=m.next,S=m.flags,w=m.cells,v=m.constraint,p=m.neighbor;x.length>0||y.length>0;){for(;x.length>0;){var u=x.pop();if(S[u]!==-g){S[u]=g;for(var _=w[u],f=0;f<3;++f){var I=p[3*u+f];I>=0&&S[I]===0&&(v[3*u+f]?y.push(I):(x.push(I),S[I]=g))}}}var T=y;y=x,x=T,y.length=0,g=-g}var b=a(w,S,h);return d?b.concat(m.boundary):b}}}),o2=pe({"node_modules/cdt2d/cdt2d.js"(o,t){var e=e2(),n=n2(),i=r2(),r=s2();t.exports=h;function s(d){return[Math.min(d[0],d[1]),Math.max(d[0],d[1])]}function a(d,m){return d[0]-m[0]||d[1]-m[1]}function l(d){return d.map(s).sort(a)}function c(d,m,g){return m in d?d[m]:g}function h(d,m,g){Array.isArray(m)?(g=g||{},m=m||[]):(g=m||{},m=[]);var x=!!c(g,"delaunay",!0),y=!!c(g,"interior",!0),S=!!c(g,"exterior",!0),w=!!c(g,"infinity",!1);if(!y&&!S||d.length===0)return[];var v=e(d,m);if(x||y!==S||w){for(var p=n(d.length,l(m)),u=0;u<v.length;++u){var _=v[u];p.addTriangle(_[0],_[1],_[2])}return x&&i(d,p),S?y?w?r(p,0,w):p.cells():r(p,1,w):r(p,-1)}else return v}}}),cd=o2();var me=class{constructor(t){this.createFn=t,this._pool=[],this._index=0}getInstance(){return this._index>=this._pool.length&&this._pool.push(this.createFn()),this._pool[this._index++]}clear(){this._index=0}reset(){this._pool.length=0,this._index=0}};var ud=1e-16,a2=1e-16,$n=new C,hd=new C,fd=new me(()=>({param:0,index:0})),l2=new me(()=>new C);function c2(o,t,e,n){fd.clear(),t.length=0,e.length=0;for(let c=0,h=o.length;c<h;c++){let d=o[c];l(d.start),l(d.end)}for(let c=0,h=o.length;c<h;c++){let d=o[c];for(let m=c+1;m<h;m++){let g=o[m];d.distanceSqToLine3(g,$n,hd)<ud*n&&l(hd)}}let i=[];for(let c=0,h=o.length;c<h;c++){i.length=0;let d=o[c];for(let m=0,g=t.length;m<g;m++){let x=t[m],y=d.closestPointToPointParameter(x,!0);if(d.at(y,$n),x.distanceToSquared($n)<ud*n){let S=fd.getInstance();S.param=y,S.index=m,i.push(S)}}i.sort(a);for(let m=0,g=i.length-1;m<g;m++){let x=i[m].index,y=i[m+1].index;x!==y&&e.push([x,y])}}let r=new Set,s=0;for(let c=0,h=e.length;c<h;c++){let d=e[c],m=Math.min(d[0],d[1]),g=Math.max(d[0],d[1]),x=m+","+g;r.has(x)||(r.add(x),e[s++]=d)}e.length=s;function a(c,h){return c.param-h.param}function l(c){for(let h=0;h<t.length;h++){let d=t[h];if(c===d||c.distanceToSquared(d)<a2*n)return h}return t.push(l2.getInstance().copy(c)),t.length-1}}var ss=class{constructor(){this.trianglePool=new me(()=>new Dt),this.linePool=new me(()=>new It),this.triangles=[],this.triangleIndices=[],this.constrainedEdges=[],this.triangleConnectivity=[],this.normal=new C,this.projOrigin=new C,this.projU=new C,this.projV=new C,this.baseTri=new Dt,this.baseIndices=new Array(3)}initialize(t,e=null,n=null,i=null){this.reset();let{normal:r,baseTri:s,projU:a,projV:l,projOrigin:c,constrainedEdges:h,linePool:d,baseIndices:m}=this;t.getNormal(r),s.copy(t),s.update(),m[0]=e,m[1]=n,m[2]=i,h.length=0;let g=d.getInstance();g.start.copy(s.a),g.end.copy(s.b);let x=d.getInstance();x.start.copy(s.b),x.end.copy(s.c);let y=d.getInstance();y.start.copy(s.c),y.end.copy(s.a),h.push(g,x,y),c.copy(s.a),a.subVectors(s.b,s.a).normalize(),l.crossVectors(r,a).normalize()}addConstraintEdge(t){let{constrainedEdges:e,linePool:n}=this,i=n.getInstance().copy(t);e.push(i)}_to2D(t,e){let{projOrigin:n,projU:i,projV:r}=this;return $n.subVectors(t,n),e.set($n.dot(i),$n.dot(r),0)}_from2D(t,e,n){let{projOrigin:i,projU:r,projV:s}=this;return n.copy(i).addScaledVector(r,t).addScaledVector(s,e),n}triangulate(){let{triangles:t,trianglePool:e,triangleConnectivity:n,triangleIndices:i,linePool:r,baseTri:s,constrainedEdges:a,baseIndices:l}=this;t.length=0,e.clear();let c=[];for(let w=0,v=a.length;w<v;w++){let p=a[w],u=r.getInstance();this._to2D(p.start,u.start),this._to2D(p.end,u.end),c.push(u)}let h=0;for(let w=0;w<3;w++){let v=this._to2D(s.points[w],$n);h=Math.max(h,Math.abs(v.x),Math.abs(v.y))}let d=[],m=[];c2(c,d,m,h);let g=[];for(let w=0,v=d.length;w<v;w++){let p=d[w];g.push([p.x,p.y])}let x=cd(g,m,{exterior:!1}),y=new Map;for(let w=0,v=m.length;w<v;w++){let p=m[w];y.set(`${p[0]}_${p[1]}`,-1),y.set(`${p[1]}_${p[0]}`,-1)}let S=`${l[0]}_${l[1]}_${l[2]}_`;for(let w=0,v=x.length;w<v;w++){let p=x[w],[u,_,f]=p,I=e.getInstance();this._from2D(g[u][0],g[u][1],I.a),this._from2D(g[_][0],g[_][1],I.b),this._from2D(g[f][0],g[f][1],I.c),t.push(I);let T=[];n.push(T);let b=[];i.push(b);for(let M=0;M<3;M++){let E=p[M];b.push(E<3?l[E]:S+E);let A=p[(M+1)%3],R=`${E}_${A}`;if(y.has(R)){let N=y.get(R);N!==-1&&(T.push(N),n[N].push(w))}else{let N=`${A}_${E}`;y.set(N,w)}}}}reset(){this.trianglePool.clear(),this.linePool.clear(),this.triangles.length=0,this.triangleIndices.length=0,this.triangleConnectivity.length=0,this.constrainedEdges.length=0}};var u2=1e-14,$c=new C,dd=new C,pd=new C;function Ve(o,t=u2){$c.subVectors(o.b,o.a),dd.subVectors(o.c,o.a),pd.subVectors(o.b,o.c);let e=$c.angleTo(dd),n=$c.angleTo(pd),i=Math.PI-e-n;return Math.abs(e)<t||Math.abs(n)<t||Math.abs(i)<t||o.a.distanceToSquared(o.b)<t||o.a.distanceToSquared(o.c)<t||o.b.distanceToSquared(o.c)<t}var Kc=1e-10,os=1e-10,hn=new It,kt=new It,fn=new C,md=new C,gd=new C,ha=new Xt,Qc=new Dt,as=class{constructor(){this.trianglePool=new me(()=>new St),this.triangles=[],this.normal=new C}initialize(t){this.reset();let{triangles:e,trianglePool:n,normal:i}=this;if(Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];if(r===0)a.getNormal(i);else if(Math.abs(1-a.getNormal(fn).dot(i))>Kc)throw new Error("Triangle Splitter: Cannot initialize with triangles that have different normals.");let l=n.getInstance();l.copy(a),e.push(l)}else{t.getNormal(i);let r=n.getInstance();r.copy(t),e.push(r)}}splitByTriangle(t,e){let{triangles:n}=this;if(e){for(let r=0,s=n.length;r<s;r++){let a=n[r];a.coplanarCount=0}let i=[t.a,t.b,t.c];for(let r=0;r<3;r++){let s=(r+1)%3,a=i[r],l=i[s];t.getNormal(md).normalize(),fn.subVectors(l,a).normalize(),gd.crossVectors(md,fn),ha.setFromNormalAndCoplanarPoint(gd,a),this.splitByPlane(ha,t)}}else t.getPlane(ha),this.splitByPlane(ha,t)}splitByPlane(t,e){let{triangles:n,trianglePool:i}=this;Qc.copy(e),Qc.needsUpdate=!0;for(let r=0,s=n.length;r<s;r++){let a=n[r];if(!Qc.intersectsTriangle(a,hn,!0))continue;let{a:l,b:c,c:h}=a,d=0,m=-1,g=!1,x=[],y=[],S=[l,c,h];for(let w=0;w<3;w++){let v=(w+1)%3;hn.start.copy(S[w]),hn.end.copy(S[v]);let p=t.distanceToPoint(hn.start),u=t.distanceToPoint(hn.end);if(Math.abs(p)<os&&Math.abs(u)<os){g=!0;break}if(p>0?x.push(w):y.push(w),Math.abs(p)<os)continue;let _=!!t.intersectLine(hn,fn);!_&&Math.abs(u)<os&&(fn.copy(hn.end),_=!0),_&&!(fn.distanceTo(hn.start)<Kc)&&(fn.distanceTo(hn.end)<Kc&&(m=w),d===0?kt.start.copy(fn):kt.end.copy(fn),d++)}if(!g&&d===2&&kt.distance()>os)if(m!==-1){m=(m+1)%3;let w=0;w===m&&(w=(w+1)%3);let v=w+1;v===m&&(v=(v+1)%3);let p=i.getInstance();p.a.copy(S[v]),p.b.copy(kt.end),p.c.copy(kt.start),Ve(p)||n.push(p),a.a.copy(S[w]),a.b.copy(kt.start),a.c.copy(kt.end),Ve(a)&&(n.splice(r,1),r--,s--)}else{let w=x.length>=2?y[0]:x[0];if(w===0){let f=kt.start;kt.start=kt.end,kt.end=f}let v=(w+1)%3,p=(w+2)%3,u=i.getInstance(),_=i.getInstance();S[v].distanceToSquared(kt.start)<S[p].distanceToSquared(kt.end)?(u.a.copy(S[v]),u.b.copy(kt.start),u.c.copy(kt.end),_.a.copy(S[v]),_.b.copy(S[p]),_.c.copy(kt.start)):(u.a.copy(S[p]),u.b.copy(kt.start),u.c.copy(kt.end),_.a.copy(S[v]),_.b.copy(S[p]),_.c.copy(kt.end)),a.a.copy(S[w]),a.b.copy(kt.end),a.c.copy(kt.start),Ve(u)||n.push(u),Ve(_)||n.push(_),Ve(a)&&(n.splice(r,1),r--,s--)}else d===3&&console.warn("TriangleClipper: Coplanar clip not handled")}}reset(){this.triangles.length=0,this.trianglePool.clear()}};var ls=class{constructor(){this.coplanarSet=new Map,this.intersectionSet=new Map,this.edgeSet=new Map,this.ids=[]}add(t,e,n=!1){let{intersectionSet:i,coplanarSet:r,ids:s}=this;i.has(t)||(i.set(t,[]),s.push(t)),i.get(t).push(e),n&&(r.has(t)||r.set(t,new Set),r.get(t).add(e))}addIntersectionEdge(t,e){let{edgeSet:n}=this;n.has(t)||n.set(t,new Set),n.get(t).add(e)}getIntersectionEdges(t){return this.edgeSet.get(t)||null}};var jc=1e-10,h2=1e-15,f2=1e-10,d2=1e-10,xd=new It,Ki=new It,_d=new C,yd=new C,vd=new C,tu=new Xt,Qi=new C,fa=new C;function Md(o,t){o.getNormal(Qi),t.getNormal(fa);let e=Qi.dot(fa);if(Math.abs(1-Math.abs(e))>=f2)return!1;let n=Qi.dot(o.a),i=Qi.dot(t.a);return Math.abs(n-i)<d2}function Sd(o,t,e,n){let i=0,r=1;o.delta(_d);let s=[t.a,t.b,t.c];for(let a=0;a<3;a++){let l=s[a],c=s[(a+1)%3];yd.subVectors(c,l),vd.crossVectors(e,yd),tu.setFromNormalAndCoplanarPoint(vd,l);let h=tu.distanceToPoint(o.start),d=tu.normal.dot(_d);if(Math.abs(d)<h2){if(h<-jc)return null;continue}let m=-h/d;if(d>0?i=Math.max(i,m):r=Math.min(r,m),i>r+jc)return null}return r-i<jc?null:(o.at(i,n.start),o.at(r,n.end),n)}function eu(o,t,e){let n=0;o.getNormal(Qi),t.getNormal(fa);let i=[t.a,t.b,t.c];for(let s=0;s<3;s++){Ki.start.copy(i[s]),Ki.end.copy(i[(s+1)%3]);let a=Sd(Ki,o,Qi,xd);a!==null&&(n>=e.length&&e.push(new It),e[n].copy(a),n++)}let r=[o.a,o.b,o.c];for(let s=0;s<3;s++){Ki.start.copy(r[s]),Ki.end.copy(r[(s+1)%3]);let a=Sd(Ki,t,fa,xd);a!==null&&(n>=e.length&&e.push(new It),e[n].copy(a),n++)}return n}var bd=!("REVISION"in kc),ji=new Wt,wd=new ot,da=new It,nu=[],pa=new me(()=>new It),tr=-1,er=1,cs=-2,us=2,nr=0,Kn=1,ga=2,ma=null;function ru(o){ma=o}function su(o,t,e=null){o.getMidpoint(ji.origin),o.getNormal(ji.direction),e&&(ji.origin.applyMatrix4(e),ji.direction.transformDirection(e));let n=t.raycastFirst(ji,Lr);return!!(n&&ji.direction.dot(n.face.normal)>0)?tr:er}function Ad(o,t){let e=new ls,n=new ls;return pa.clear(),wd.copy(o.matrixWorld).invert().multiply(t.matrixWorld),o.geometry.boundsTree.bvhcast(t.geometry.boundsTree,wd,{intersectsTriangles(i,r,s,a){if(!Ve(i)&&!Ve(r)){let c=(Md(i,r)?eu(i,r,nu):0)>2;if(c||i.intersectsTriangle(r,da,!0)){let d=bd?o.geometry.boundsTree.resolveTriangleIndex(s):s,m=bd?t.geometry.boundsTree.resolveTriangleIndex(a):a;if(e.add(d,m,c),n.add(m,d,c),c){let g=eu(i,r,nu);for(let x=0;x<g;x++){let y=pa.getInstance().copy(nu[x]);e.addIntersectionEdge(d,y),n.addIntersectionEdge(m,y)}}else{let g=pa.getInstance().copy(da),x=pa.getInstance().copy(da);e.addIntersectionEdge(d,g),n.addIntersectionEdge(m,x)}ma&&(ma.addEdge(da),ma.addIntersectingTriangles(s,i,a,r))}}return!1}}),{aIntersections:e,bIntersections:n}}function ou(o,t,e=!1){switch(o){case 0:if(t===er||t===us&&!e)return Kn;break;case 1:if(e){if(t===tr)return nr}else if(t===er||t===cs)return Kn;break;case 2:if(e){if(t===er||t===cs)return Kn}else if(t===tr)return nr;break;case 4:if(t===tr)return nr;if(t===er)return Kn;break;case 3:if(t===tr||t===us&&!e)return Kn;break;case 5:if(!e&&(t===er||t===cs))return Kn;break;case 6:if(!e&&(t===tr||t===us))return Kn;break;default:throw new Error(`Unrecognized CSG operation enum "${o}".`)}return ga}var au=class{constructor(t){this.triangle=new St().copy(t),this.intersects={}}addTriangle(t,e){this.intersects[t]=new St().copy(e)}getIntersectArray(){let t=[],{intersects:e}=this;for(let n in e)t.push(e[n]);return t}},xa=class{constructor(){this.data={}}addTriangleIntersection(t,e,n,i){let{data:r}=this;r[t]||(r[t]=new au(e)),r[t].addTriangle(n,i)}getTrianglesAsArray(t=null){let{data:e}=this,n=[];if(t!==null)t in e&&n.push(e[t].triangle);else for(let i in e)n.push(e[i].triangle);return n}getTriangleIndices(){return Object.keys(this.data).map(t=>parseInt(t))}getIntersectionIndices(t){let{data:e}=this;return e[t]?Object.keys(e[t].intersects).map(n=>parseInt(n)):[]}getIntersectionsAsArray(t=null,e=null){let{data:n}=this,i=new Set,r=[],s=a=>{if(n[a])if(e!==null)n[a].intersects[e]&&r.push(n[a].intersects[e]);else{let l=n[a].intersects;for(let c in l)i.has(c)||(i.add(c),r.push(l[c]))}};if(t!==null)s(t);else for(let a in n)s(a);return r}reset(){this.data={}}},_a=class{constructor(){this.enabled=!1,this.triangleIntersectsA=new xa,this.triangleIntersectsB=new xa,this.intersectionEdges=[]}addIntersectingTriangles(t,e,n,i){let{triangleIntersectsA:r,triangleIntersectsB:s}=this;r.addTriangleIntersection(t,e,n,i),s.addTriangleIntersection(n,i,t,e)}addEdge(t){this.intersectionEdges.push(t.clone())}reset(){this.triangleIntersectsA.reset(),this.triangleIntersectsB.reset(),this.intersectionEdges=[]}init(){this.enabled&&(this.reset(),ru(this))}complete(){this.enabled&&ru(null)}};var ge=new ot,Qn=new ot,oe=new ot,Ln=new ht,ke=new St,jn=new St,Ge=new St,Pn=new St,ti=[],Ke=[],ya=new Set,Ed=new C,Rd=new C,Id=new me(()=>new St),Cd=new C,va=[];function Ld(o,t,e,n,i,r={}){let{useGroups:s=!0}=r,{aIntersections:a,bIntersections:l}=Ad(o,t),c=[],h=null,d;return d=s?0:-1,Pd(o,t,a,e,!1,i,d),qd(o,t,a,e,!1,n,i,d),e.findIndex(g=>g!==6&&g!==5)!==-1&&(i.forEach(g=>g.clearIndexMap()),d=s?o.geometry.groups.length||1:-1,Pd(t,o,l,e,!0,i,d),qd(t,o,l,e,!0,n,i,d)),i.forEach(g=>g.clearIndexMap()),ti.length=0,{groups:c,materials:h}}function qd(o,t,e,n,i,r,s,a=0){ge.copy(t.matrixWorld).invert().multiply(o.matrixWorld),Qn.copy(ge).invert(),i?oe.copy(ge):oe.identity();let l=oe.determinant()<0;Ln.getNormalMatrix(oe).multiplyScalar(l?-1:1);let c=o.geometry.groupIndices,h=o.geometry.index,d=o.geometry.attributes.position,m=t.geometry.boundsTree,g=t.geometry.index,x=t.geometry.attributes.position,y=e.ids;for(let S=0,w=y.length;S<w;S++){let v=y[S],p=a===-1?0:c[v]+a,u=3*v,_=u+0,f=u+1,I=u+2;h&&(_=h.getX(_),f=h.getX(f),I=h.getX(I)),ke.a.fromBufferAttribute(d,_),ke.b.fromBufferAttribute(d,f),ke.c.fromBufferAttribute(d,I),i&&(ke.a.applyMatrix4(ge),ke.b.applyMatrix4(ge),ke.c.applyMatrix4(ge)),r.reset(),r.initialize(ke,_,f,I),va.length=0,Id.clear(),ke.getNormal(Rd);let T=e.coplanarSet.get(v);if(T)for(let A of T){let R=3*A,N=R+0,L=R+1,H=R+2;g&&(N=g.getX(N),L=g.getX(L),H=g.getX(H));let X=Id.getInstance();X.a.fromBufferAttribute(x,N),X.b.fromBufferAttribute(x,L),X.c.fromBufferAttribute(x,H),i||(X.a.applyMatrix4(Qn),X.b.applyMatrix4(Qn),X.c.applyMatrix4(Qn)),va.push(X)}if(r.addConstraintEdge){let A=e.getIntersectionEdges(v);if(A)for(let R of A)r.addConstraintEdge(R);r.triangulate()}else{let R=e.intersectionSet.get(v);for(let N=0,L=R.length;N<L;N++){let H=R[N],X=T&&T.has(H),J=3*H,Z=J+0,st=J+1,Q=J+2;g&&(Z=g.getX(Z),st=g.getX(st),Q=g.getX(Q)),jn.a.fromBufferAttribute(x,Z),jn.b.fromBufferAttribute(x,st),jn.c.fromBufferAttribute(x,Q),i||(jn.a.applyMatrix4(Qn),jn.b.applyMatrix4(Qn),jn.c.applyMatrix4(Qn)),r.splitByTriangle(jn,X)}}let{triangles:b,triangleIndices:M=[],triangleConnectivity:E=[]}=r;for(let A=0,R=s.length;A<R;A++)s[A].initInterpolatedAttributeData(o.geometry,oe,Ln,_,f,I);ya.clear();for(let A=0,R=b.length;A<R;A++){if(ya.has(A))continue;let N=b[A],L=i?null:ge,H=null;N.getMidpoint(Ed);for(let X=0,J=va.length;X<J;X++){let Z=va[X];if(Z.containsPoint(Ed)){Z.getNormal(Cd),H=Rd.dot(Cd)>0?us:cs;break}}H===null&&(H=su(N,m,L)),ti.length=0,Ke.length=0;for(let X=0,J=n.length;X<J;X++){let Z=ou(n[X],H,i);Z!==ga&&(ti.push(Z),Ke.push(s[X]))}if(Ke.length!==0){let X=[A];for(;X.length>0;){let J=X.pop();if(ya.has(J))continue;ya.add(J);let Z=M[J],st=null,Q=null,nt=null;Z&&(st=Z[0],Q=Z[1],nt=Z[2]);let at=b[J];ke.getBarycoord(at.a,Pn.a),ke.getBarycoord(at.b,Pn.b),ke.getBarycoord(at.c,Pn.c);for(let q=0,P=Ke.length;q<P;q++){let D=Ke[q],F=ti[q]===nr,O=l!==F;D.appendInterpolatedAttributeData(p,Pn.a,st,O),O?(D.appendInterpolatedAttributeData(p,Pn.c,nt,O),D.appendInterpolatedAttributeData(p,Pn.b,Q,O)):(D.appendInterpolatedAttributeData(p,Pn.b,Q,O),D.appendInterpolatedAttributeData(p,Pn.c,nt,O))}}}}}return y.length}function Pd(o,t,e,n,i,r,s=0){ge.copy(t.matrixWorld).invert().multiply(o.matrixWorld),i?oe.copy(ge):oe.identity();let a=oe.determinant()<0;Ln.getNormalMatrix(oe).multiplyScalar(a?-1:1);let l=t.geometry.boundsTree,c=o.geometry.groupIndices,h=o.geometry.index,m=o.geometry.attributes.position,g=[],x=o.geometry.halfEdges,y=new Set(e.ids),S=$i(o.geometry);for(let w=0;w<S&&y.size!==S;w++){if(y.has(w))continue;y.add(w),g.push(w);let v=3*w,p=v+0,u=v+1,_=v+2;h&&(p=h.getX(p),u=h.getX(u),_=h.getX(_)),Ge.a.fromBufferAttribute(m,p),Ge.b.fromBufferAttribute(m,u),Ge.c.fromBufferAttribute(m,_),i&&(Ge.a.applyMatrix4(ge),Ge.b.applyMatrix4(ge),Ge.c.applyMatrix4(ge));let f=su(Ge,l,i?null:ge);ti.length=0,Ke.length=0;for(let I=0,T=n.length;I<T;I++){let b=ou(n[I],f,i);b!==ga&&(ti.push(b),Ke.push(r[I]))}for(;g.length>0;){let I=g.pop();for(let T=0;T<3;T++){let b=x.getSiblingTriangleIndex(I,T);b!==-1&&!y.has(b)&&(g.push(b),y.add(b))}if(Ke.length!==0){let T=3*I,b=T+0,M=T+1,E=T+2;h&&(b=h.getX(b),M=h.getX(M),E=h.getX(E));let A=s===-1?0:c[I]+s;if(Ge.a.fromBufferAttribute(m,b),Ge.b.fromBufferAttribute(m,M),Ge.c.fromBufferAttribute(m,E),!Ve(Ge))for(let R=0,N=Ke.length;R<N;R++){let L=Ke[R],J=ti[R]===nr!==a;L.appendIndexFromGeometry(o.geometry,oe,Ln,A,b,J),J?(L.appendIndexFromGeometry(o.geometry,oe,Ln,A,E,J),L.appendIndexFromGeometry(o.geometry,oe,Ln,A,M,J)):(L.appendIndexFromGeometry(o.geometry,oe,Ln,A,M,J),L.appendIndexFromGeometry(o.geometry,oe,Ln,A,E,J))}}}}}function g2(o){return o=~~o,o+4-o%4}var Sa=class{constructor(t,e=500){this.expansionFactor=1.5,this.type=t,this.length=0,this.array=null,this.setSize(e)}setType(t){if(t===this.type)return;if(this.length!==0)throw new Error("TypeBackedArray: Cannot change the type while there is used data in the buffer.");let e=this.array.buffer;this.array=new t(e),this.type=t}setSize(t){if(this.array&&t===this.array.length)return;let e=this.type,n=oa()?SharedArrayBuffer:ArrayBuffer,i=new e(new n(g2(t*e.BYTES_PER_ELEMENT)));this.array&&i.set(this.array,0),this.array=i}expand(){let{array:t,expansionFactor:e}=this;this.setSize(t.length*e)}push(...t){let{array:e,length:n}=this;n+t.length>e.length&&(this.expand(),e=this.array);for(let i=0,r=t.length;i<r;i++)e[n+i]=t[i];this.length+=t.length}clear(){this.length=0}};var ae=new C,lu=new C,cu=new C,uu=new C,Ma=new Ht,x2=new Ht,_2=new Ht,y2=new Ht;function v2(o,t,e,n,i,r=!1,s=!1){return i.set(0,0,0,0).addScaledVector(o,n.x).addScaledVector(t,n.y).addScaledVector(e,n.z),r&&i.normalize(),s&&i.multiplyScalar(-1),i}function Nd(o,t,e){switch(t){case 1:e.push(o.x);break;case 2:e.push(o.x,o.y);break;case 3:e.push(o.x,o.y,o.z);break;case 4:e.push(o.x,o.y,o.z,o.w);break}}var hs=class extends Sa{get count(){return this.length/this.itemSize}constructor(...t){super(...t),this.itemSize=1,this.normalized=!1}},ba=class{constructor(){this.attributeData={},this.groupIndices=[],this.forwardIndexMap=new Map,this.invertedIndexMap=new Map,this.interpolatedFields={}}initFromGeometry(t,e){this.clear();let{attributeData:n}=this,i=t.attributes;for(let r=0,s=e.length;r<s;r++){let a=e[r],l=i[a],c=l.array.constructor;n[a]||(n[a]=new hs(c)),n[a].setType(c),n[a].itemSize=l.itemSize,n[a].normalized=l.normalized}for(let r in n)e.includes(r)||delete n[r]}initInterpolatedAttributeData(t,e,n,i,r,s){let{attributeData:a,interpolatedFields:l}=this,{attributes:c}=t;for(let h in a){let d=c[h];if(!d)throw new Error(`CSG Operations: Attribute ${h} not available on geometry.`);let m,g,x;if(h==="position"?(m=lu.fromBufferAttribute(d,i).applyMatrix4(e),g=cu.fromBufferAttribute(d,r).applyMatrix4(e),x=uu.fromBufferAttribute(d,s).applyMatrix4(e)):h==="normal"?(m=lu.fromBufferAttribute(d,i).applyNormalMatrix(n),g=cu.fromBufferAttribute(d,r).applyNormalMatrix(n),x=uu.fromBufferAttribute(d,s).applyNormalMatrix(n)):h==="tangent"?(m=lu.fromBufferAttribute(d,i).transformDirection(e),g=cu.fromBufferAttribute(d,r).transformDirection(e),x=uu.fromBufferAttribute(d,s).transformDirection(e)):(m=x2.fromBufferAttribute(d,i),g=_2.fromBufferAttribute(d,r),x=y2.fromBufferAttribute(d,s)),!l[h])l[h]=[m.clone(),g.clone(),x.clone()];else{let y=l[h];y[0].copy(m),y[1].copy(g),y[2].copy(x)}}}appendInterpolatedAttributeData(t,e,n=null,i=!1){let{groupIndices:r,attributeData:s,interpolatedFields:a,forwardIndexMap:l,invertedIndexMap:c}=this;for(;r.length<=t;)r.push(new hs(Uint32Array));let h=i?c:l,d=r[t];if(n!==null&&h.has(n))d.push(h.get(n));else{h.set(n,s.position.count),d.push(s.position.count);for(let m in a){let g=s[m],x=m==="normal"||m==="tangent",y=i&&x,S=g.itemSize,[w,v,p]=a[m];v2(w,v,p,e,Ma,x,y),Nd(Ma,S,g)}}}appendIndexFromGeometry(t,e,n,i,r,s=!1){let{groupIndices:a,attributeData:l,forwardIndexMap:c,invertedIndexMap:h}=this;for(;a.length<=i;)a.push(new hs(Uint32Array));let d=s?h:c,m=a[i];if(r!==null&&d.has(r))m.push(d.get(r));else{d.set(r,l.position.count),m.push(l.position.count);let{attributes:g}=t;for(let x in l){let y=l[x],S=g[x];if(!S)throw new Error(`CSG Operations: Attribute ${x} not available on geometry.`);let w=S.itemSize;x==="position"?(ae.fromBufferAttribute(S,r).applyMatrix4(e),y.push(ae.x,ae.y,ae.z)):x==="normal"?(ae.fromBufferAttribute(S,r).applyNormalMatrix(n),s&&ae.multiplyScalar(-1),y.push(ae.x,ae.y,ae.z)):x==="tangent"?(ae.fromBufferAttribute(S,r).transformDirection(e),s&&ae.multiplyScalar(-1),y.push(ae.x,ae.y,ae.z)):(Ma.fromBufferAttribute(S,r),Nd(Ma,w,y))}}}buildGeometry(t,e){let n=!1,{groupIndices:i,attributeData:r}=this,{attributes:s,index:a}=t;for(let h in r){let d=r[h],{type:m,itemSize:g,normalized:x,length:y,count:S}=d,w=d.array.buffer,v=s[h];(!v||v.count<S||v.array.type!==m)&&(v=new Mt(new m(y),g,x),t.setAttribute(h,v),n=!0),v.array.set(new m(w,0,y),0),v.needsUpdate=!0}let l=i.reduce((h,d)=>d.count+h,0);(!t.index||a.count<l||a.array.type!==Uint32Array)&&(t.setIndex(new Mt(new Uint32Array(l),1)),n=!0),t.clearGroups();let c=0;for(let h=0,d=Math.min(e.length,i.length);h<d;h++){let{index:m,materialIndex:g}=e[h],{count:x}=i[m],y=i[m].array.buffer;x!==0&&(t.index.array.set(new Uint32Array(y,0,x),c),t.addGroup(c,x,g),c+=x)}t.setDrawRange(0,c),t.boundsTree=null,t.boundingBox=null,t.boundingSphere=null,n&&t.dispose()}clearIndexMap(){this.forwardIndexMap.clear(),this.invertedIndexMap.clear()}clear(){let{groupIndices:t,attributeData:e}=this;this.interpolatedFields={};for(let n in e)e[n].clear();t.forEach(n=>{n.clear()}),this.clearIndexMap()}};function Dd(o,t){for(let e in o.attributes)t.includes(e)||(o.deleteAttribute(e),o.dispose());return o}function Ud(o,t){let e=[];for(let n=0,i=o.length;n<i;n++){let r=o[n],s=t[r.materialIndex];e.push({...r,materialIndex:t.indexOf(s)})}return e}function Bd(o,t){let e=[],n=new Map;for(let i=0,r=o.length;i<r;i++){let s=o[i];n.has(s.materialIndex)||(n.set(s.materialIndex,e.length),e.push(t[s.materialIndex])),s.materialIndex=n.get(s.materialIndex)}return e}function Fd(o){for(let t=0;t<o.length-1;t++){let e=o[t],n=o[t+1];if(e.materialIndex===n.materialIndex){let i=e.start,r=n.start+n.count;n.start=i,n.count=r-i,o.splice(t,1),t--}}}function hu(o,t){let e=t;return Array.isArray(t)||(e=[],o.forEach(n=>{e[n.materialIndex]=t})),e}var wa=class{get useCDTClipping(){return this.triangleSplitter instanceof ss}set useCDTClipping(t){t!==this.useCDTClipping&&(this.triangleSplitter=t?new ss:new as)}constructor(){this.triangleSplitter=new as,this.geometryBuilders=[],this.attributes=["position","uv","normal"],this.useGroups=!0,this.consolidateGroups=!0,this.removeUnusedMaterials=!0,this.debug=new _a}getGroupRanges(t){return!this.useGroups||t.groups.length===0?[{start:0,count:1/0,materialIndex:0}]:t.groups.map(n=>({...n}))}evaluate(t,e,n,i=new qn){let r=!0;if(Array.isArray(n)||(n=[n]),Array.isArray(i)||(i=[i],r=!1),i.length!==n.length)throw new Error("Evaluator: operations and target array passed as different sizes.");t.prepareGeometry(),e.prepareGeometry();let{triangleSplitter:s,geometryBuilders:a,attributes:l,useGroups:c,consolidateGroups:h,removeUnusedMaterials:d,debug:m}=this;for(;a.length<i.length;)a.push(new ba);i.forEach((p,u)=>{a[u].initFromGeometry(t.geometry,l),Dd(p.geometry,l)}),m.init(),Ld(t,e,n,s,a,{useGroups:c}),m.complete();let g=this.getGroupRanges(t.geometry),x=hu(g,t.material),y=this.getGroupRanges(e.geometry),S=hu(y,e.material);y.forEach(p=>p.materialIndex+=x.length);let w=[...x,...S],v=[...g,...y].map((p,u)=>({...p,index:u}));return c?c&&h&&(v=Ud(v,w),v.sort((p,u)=>p.materialIndex-u.materialIndex)):v=[{start:0,count:1/0,index:0,materialIndex:0}],i.forEach((p,u)=>{let _=p.geometry;a[u].buildGeometry(_,v),t.matrixWorld.decompose(p.position,p.quaternion,p.scale),p.updateMatrix(),p.matrixWorld.copy(t.matrixWorld),c?(p.material=w,h&&Fd(_.groups),d&&(p.material=Bd(_.groups,w))):p.material=w[0]}),r?i:i[0]}evaluateHierarchy(t,e=new qn){t.updateMatrixWorld(!0);let n=(r,s)=>{let a=r.children;for(let l=0,c=a.length;l<c;l++){let h=a[l];h.isOperationGroup?n(h,s):s(h)}},i=r=>{let s=r.children,a=!1;for(let c=0,h=s.length;c<h;c++){let d=s[c];a=i(d)||a}let l=r.isDirty();if(l&&r.markUpdated(),a&&!r.isOperationGroup){let c;return n(r,h=>{c?c=this.evaluate(c,h,h.operation):c=this.evaluate(r,h,h.operation)}),r._cachedGeometry=c.geometry,r._cachedMaterials=c.material,!0}else return a||l};return i(t),e.geometry=t._cachedGeometry,e.material=t._cachedMaterials,e}reset(){this.triangleSplitter.reset()}};var Vd=new Float64Array(1),Od=new Int32Array(Vd.buffer);function fs(o,t=1e-4){t=Math.max(t,Number.EPSILON);let e=o.getIndex(),n=Object.values(o.attributes),i=0;for(let f of n)i+=f.itemSize;let r=n.length>0?n[0].count:0,s=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*i),d=0;for(let f of n){let I=f.itemSize;for(let T=0;T<r;T++)for(let b=0;b<I;b++){let M=Math.trunc(f.getComponent(T,b)*l+c)+0;h[T*i+d+b]=M===M?M:.5}d+=I}let m=1;for(;m<r*2;)m<<=1;let g=m-1,x=new Uint32Array(m).fill(4294967295),y=new Uint32Array(r).fill(4294967295),S=new Uint32Array(r),w=new Uint32Array(s),v=0;for(let f=0;f<s;f++){let I=e?e.getX(f):f,T=y[I];if(T===4294967295){let b=I*i,M=-2128831035;for(let A=0;A<i;A++)Vd[0]=h[b+A],M^=Od[0]^Od[1],M=Math.imul(M,2654435761),M^=M>>>16;M=Math.imul(M,2246822507),M^=M>>>13,M=Math.imul(M,3266489909),M^=M>>>16;let E=M&g;for(;;){let A=x[E];if(A===4294967295){S[v]=I,T=v++,x[E]=I;break}let R=A*i,N=!0;for(let L=0;L<i;L++)if(h[R+L]!==h[b+L]){N=!1;break}if(N){T=y[A];break}E=E+1&g}y[I]=T}w[f]=T}let p=S.subarray(0,v),u=new Map,_=o.clone();for(let f in o.attributes)_.setAttribute(f,zd(o.attributes[f],p,u));for(let f in o.morphAttributes)_.morphAttributes[f]=o.morphAttributes[f].map(I=>zd(I,p,u));return _.setIndex(v>65535?new gi(w.buffer,1):new mi(w,1)),_}function kd(o,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=o.index?o.toNonIndexed():o,i=n.attributes.position,r=i.count,s;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)s=i.array;else{s=new Float64Array(r*3);for(let _=0;_<r;_++)s[3*_+0]=i.getX(_),s[3*_+1]=i.getY(_),s[3*_+2]=i.getZ(_)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let _=0;_<c;_++){let f=9*_,I=s[f+0],T=s[f+1],b=s[f+2],M=s[f+3],E=s[f+4],A=s[f+5],R=s[f+6],N=s[f+7],L=s[f+8],H=R-M,X=N-E,J=L-A,Z=I-M,st=T-E,Q=b-A,nt=X*Q-J*st,at=J*Z-H*Q,q=H*st-X*Z,P=1/(Math.sqrt(nt*nt+at*at+q*q)||1);h[3*_+0]=nt*P,h[3*_+1]=at*P,h[3*_+2]=q*P}let d=new Int32Array(r),m=new Float64Array(r*3),g=1;for(;g<r*2;)g<<=1;let x=g-1,y=new Int32Array(g),S=0;for(let _=0;_<r;_++){let f=3*_,I=Math.trunc(s[f+0]*l),T=Math.trunc(s[f+1]*l),b=Math.trunc(s[f+2]*l),M=(Math.imul(I,73856093)^Math.imul(T,19349663)^Math.imul(b,83492791))&x;for(;;){let E=y[M];if(E===0){let R=3*S;m[R+0]=I,m[R+1]=T,m[R+2]=b,y[M]=S+1,d[_]=S++;break}let A=3*(E-1);if(m[A+0]===I&&m[A+1]===T&&m[A+2]===b){d[_]=E-1;break}M=M+1&x}}let w=new Int32Array(S+1);for(let _=0;_<r;_++)w[d[_]+1]++;for(let _=0;_<S;_++)w[_+1]+=w[_];let v=new Int32Array(r),p=w.slice(0,S);for(let _=0;_<c;_++){let f=3*_;v[p[d[f+0]]++]=_,v[p[d[f+1]]++]=_,v[p[d[f+2]]++]=_}let u=new Float32Array(r*3);for(let _=0;_<c;_++){let f=3*_,I=h[f+0],T=h[f+1],b=h[f+2];for(let M=0;M<3;M++){let E=f+M,A=d[E],R=0,N=0,L=0;for(let X=w[A],J=w[A+1];X<J;X++){let Z=3*v[X],st=h[Z+0],Q=h[Z+1],nt=h[Z+2];I*st+T*Q+b*nt>a&&(R+=st,N+=Q,L+=nt)}let H=1/(Math.sqrt(R*R+N*N+L*L)||1);u[3*E+0]=R*H,u[3*E+1]=N*H,u[3*E+2]=L*H}}return n.setAttribute("normal",new Mt(u,3,!1)),n}function zd(o,t,e=new Map){let n=o.isInterleavedBufferAttribute,i=n?o.data:o,r=n?i.stride:o.itemSize,s=n?e.get(i):void 0;if(s===void 0){let l=new i.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[t[c]*r+h];s=n?new i.constructor(l,r,i.meshPerAttribute):new o.constructor(l,o.itemSize,o.normalized,o.meshPerAttribute),s.setUsage(i.usage),n&&e.set(i,s)}let a=n?new o.constructor(s,o.itemSize,o.offset,o.normalized):s;return a.name=o.name,n||(a.gpuType=o.gpuType),a}var ds=new C;function Ae(o,t,e,n,i,r){let s=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;ds.copy(t),ds[n]=0,ds.normalize();let c=.5*s/(s+a),h=1-ds.angleTo(o)/l;return Math.sign(ds[e])===1?h*c:a/(s+a)+c+c*(1-h)}var Ta=class o extends Sn{constructor(t=1,e=1,n=1,i=2,r=.1){let s=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,m=this.attributes.normal.array,g=this.attributes.uv.array,x=d.length/6,y=new C,S=.5/s;for(let w=0,v=0;w<d.length;w+=3,v+=2)switch(l.fromArray(d,w),c.copy(l),c.x-=Math.sign(c.x)*S,c.y-=Math.sign(c.y)*S,c.z-=Math.sign(c.z)*S,c.normalize(),d[w+0]=h.x*Math.sign(l.x)+c.x*r,d[w+1]=h.y*Math.sign(l.y)+c.y*r,d[w+2]=h.z*Math.sign(l.z)+c.z*r,m[w+0]=c.x,m[w+1]=c.y,m[w+2]=c.z,Math.floor(w/x)){case 0:y.set(1,0,0),g[v+0]=Ae(y,c,"z","y",r,n),g[v+1]=1-Ae(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),g[v+0]=1-Ae(y,c,"z","y",r,n),g[v+1]=1-Ae(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),g[v+0]=1-Ae(y,c,"x","z",r,t),g[v+1]=Ae(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),g[v+0]=1-Ae(y,c,"x","z",r,t),g[v+1]=1-Ae(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),g[v+0]=1-Ae(y,c,"x","y",r,t),g[v+1]=1-Ae(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),g[v+0]=Ae(y,c,"x","y",r,t),g[v+1]=1-Ae(y,c,"y","x",r,e);break}}static fromJSON(t){return new o(t.width,t.height,t.depth,t.segments,t.radius)}};var fu={" ":[200,""],"-":[474,"m 77 215 q 67 215 59 222 q 51 230 51 241 l 51 359 q 51 370 59 378 q 67 385 77 385 l 397 385 q 408 385 416 378 q 423 370 423 359 l 423 241 q 423 230 416 222 q 408 215 397 215"],\u05D0:[654,"m 444 0 q 426 0 418 8 q 409 17 406 22 l 50 537 q 46 542 46 549 q 46 558 52 564 q 58 571 67 571 l 207 571 q 225 571 233 562 q 241 553 245 548 l 607 34 q 611 30 611 27 q 611 24 611 22 q 611 13 604 6 q 598 0 590 0 m 71 0 q 60 0 52 8 q 45 17 45 28 l 45 144 q 45 204 56 247 q 66 290 92 324 q 117 359 164 392 l 255 261 q 235 245 226 224 q 217 203 215 183 q 213 163 213 147 l 213 28 q 213 15 206 8 q 198 0 187 0 m 467 198 l 373 327 q 399 340 410 358 q 420 375 422 393 q 425 411 425 426 l 425 543 q 425 556 432 564 q 440 571 451 571 l 575 571 q 586 571 594 562 q 601 554 601 543 l 601 422 q 601 382 590 343 q 579 304 550 268 q 521 231 467 198"],\u05D1:[586,"m 62 0 q 51 0 44 8 q 36 15 36 26 l 36 127 q 36 138 44 146 q 51 153 62 153 l 301 153 l 301 320 q 301 368 278 392 q 254 417 205 417 l 72 417 q 61 417 54 424 q 46 432 46 443 l 46 545 q 46 556 54 564 q 61 571 72 571 l 210 571 q 302 571 367 547 q 432 523 467 468 q 502 413 502 320 l 502 153 l 536 153 q 547 153 554 146 q 562 138 562 127 l 562 26 q 562 15 554 8 q 547 0 536 0"],\u05D2:[498,"m 300 0 q 289 0 282 8 q 274 15 274 26 l 214 323 q 207 357 198 378 q 189 398 173 408 q 157 418 129 418 l 94 418 q 83 418 76 426 q 68 433 68 444 l 68 553 q 68 564 76 572 q 83 579 94 579 l 133 579 q 223 579 278 554 q 334 529 366 474 q 397 419 414 329 l 475 26 q 477 15 468 8 q 459 0 448 0 m 212 49 q 171 26 138 12 q 105 -1 70 -8 q 60 -9 53 -6 q 46 -3 46 7 l 46 133 q 46 150 67 158 q 74 161 94 167 q 114 173 137 180 q 160 187 176 194 q 198 203 217 219 q 236 235 251 256 q 266 277 275 300 l 333 295 q 327 228 312 181 q 298 134 273 102 q 248 70 212 49"],\u05D3:[558,"m 270 0 q 248 0 248 22 l 248 307 q 248 373 262 408 q 275 442 308 442 l 495 442 q 470 442 454 400 q 439 357 439 295 l 439 22 q 439 12 429 6 q 419 0 409 0 m 52 418 q 41 418 34 426 q 26 433 26 444 l 26 545 q 26 556 34 564 q 41 571 52 571 l 504 571 q 515 571 522 564 q 530 556 530 545 l 530 444 q 530 434 524 426 q 517 418 504 418"],\u05D4:[657,"m 442 0 q 431 0 424 7 q 416 14 416 25 l 416 321 q 416 369 392 394 q 369 418 320 418 l 80 418 q 69 418 62 426 q 54 433 54 444 l 54 545 q 54 556 62 564 q 69 571 80 571 l 325 571 q 462 571 536 512 q 609 453 609 319 l 609 26 q 609 15 602 8 q 594 0 583 0 m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 305 q 54 316 62 324 q 69 331 80 331 l 221 331 q 231 331 239 324 q 247 316 247 305 l 247 26 q 247 15 239 8 q 231 0 221 0"],\u05D5:[309,"m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 545 q 54 556 62 564 q 69 571 80 571 l 229 571 q 239 571 247 564 q 255 556 255 545 l 255 26 q 255 15 247 8 q 239 0 229 0"],\u05D6:[424,"m 132 0 q 110 0 110 22 l 110 307 q 110 373 124 408 q 137 442 171 442 l 357 442 q 332 442 316 400 q 301 357 301 295 l 301 22 q 301 12 291 6 q 281 0 271 0 m 58 418 q 47 418 40 426 q 32 433 32 444 l 32 545 q 32 556 40 564 q 47 571 58 571 l 367 571 q 377 571 385 564 q 393 556 393 545 l 393 444 q 393 434 386 426 q 379 418 367 418"],\u05D7:[661,"m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 545 q 54 556 62 564 q 69 571 80 571 l 330 571 q 423 571 486 548 q 549 524 581 468 q 613 413 613 319 l 613 26 q 613 15 606 8 q 598 0 587 0 l 447 0 q 436 0 428 7 q 420 14 420 25 l 420 321 q 420 369 397 394 q 374 418 325 418 l 247 418 l 247 26 q 247 15 239 8 q 231 0 221 0"],\u05D8:[654,"m 335 -10 q 190 -10 119 58 q 48 125 48 240 l 48 545 q 48 556 56 564 q 63 571 74 571 l 198 571 q 208 571 216 564 q 224 556 224 545 l 224 245 q 224 195 255 173 q 286 151 334 151 q 381 151 407 174 q 433 196 433 243 q 433 254 433 265 q 433 276 433 288 q 433 300 433 310 q 433 357 419 386 q 405 414 377 414 q 365 414 351 410 q 337 407 328 403 q 316 399 306 405 q 297 411 297 425 l 297 520 q 297 530 302 541 q 306 552 318 558 q 330 565 352 570 q 373 574 412 574 q 490 574 535 548 q 580 522 600 469 q 620 416 620 339 q 620 329 620 308 q 620 288 620 268 q 621 248 620 238 q 616 162 586 106 q 555 51 494 20 q 432 -10 335 -10"],\u05D9:[302,"m 77 238 q 66 238 58 246 q 51 253 51 264 l 51 545 q 51 556 58 564 q 66 571 77 571 l 226 571 q 236 571 244 564 q 252 556 252 545 l 252 264 q 252 253 244 246 q 236 238 226 238"],\u05DA:[549,"m 308 321 q 308 369 284 394 q 261 418 212 418 l 50 418 q 39 418 32 426 q 24 433 24 444 l 24 545 q 24 556 32 564 q 39 571 50 571 l 218 571 q 310 571 373 548 q 436 526 468 472 q 501 419 501 327 l 501 -98 q 501 -109 494 -116 q 486 -124 475 -124 l 334 -124 q 324 -124 316 -117 q 308 -110 308 -99"],\u05DB:[542,"m 72 0 q 61 0 54 8 q 46 15 46 26 l 46 135 q 46 146 54 154 q 61 161 72 161 l 218 161 q 267 161 294 186 q 320 211 322 258 q 323 274 323 286 q 323 297 322 313 q 320 361 294 386 q 267 410 218 410 l 72 410 q 61 410 54 418 q 46 425 46 436 l 46 545 q 46 556 54 564 q 61 571 72 571 l 223 571 q 323 571 384 538 q 445 506 474 448 q 503 389 507 312 q 508 295 508 286 q 508 276 507 259 q 503 182 474 124 q 445 65 384 32 q 323 0 223 0"],\u05DC:[540,"m 192 -14 q 182 -16 174 -6 q 165 4 165 15 l 165 133 q 165 143 173 153 q 181 163 191 167 l 221 179 q 244 189 264 205 q 283 221 295 248 q 307 274 307 315 q 307 349 300 370 q 292 391 274 400 q 255 410 222 410 l 201 410 q 191 410 183 418 q 175 425 175 436 l 175 547 q 175 557 183 564 q 191 571 201 571 l 263 571 q 352 571 405 541 q 458 511 482 456 q 506 400 506 322 q 506 256 484 202 q 461 147 422 106 q 383 66 334 38 q 286 11 233 -3 m 242 410 l 52 410 q 41 410 34 418 q 26 425 26 436 l 26 684 q 26 695 34 702 q 41 710 52 710 l 180 710 q 191 710 198 702 q 206 695 206 684 l 206 571 l 243 571"],\u05DD:[641,"m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 545 q 54 556 62 564 q 69 571 80 571 l 318 571 q 407 571 468 548 q 530 525 562 472 q 593 418 593 326 l 593 27 q 593 17 585 8 q 577 0 566 0 m 225 153 l 409 153 l 409 321 q 409 369 386 394 q 362 418 313 418 l 225 418"],\u05DE:[698,"m 380 411 l 69 410 q 58 410 50 418 q 42 425 42 436 l 42 545 q 42 556 50 564 q 58 571 69 571 l 410 571 q 478 571 532 546 q 587 522 618 468 q 650 414 650 327 l 650 26 q 650 15 642 8 q 635 0 624 0 l 347 0 q 336 0 328 8 q 321 15 321 26 l 321 127 q 321 138 328 146 q 336 153 347 153 l 457 153 l 457 318 q 457 349 447 370 q 437 390 420 400 q 403 411 380 411 m 61 0 q 50 0 42 8 q 33 15 36 26 l 150 452 q 153 463 160 470 q 166 478 176 478 l 294 477 q 305 477 314 467 q 322 457 320 447 l 223 26 q 223 15 215 8 q 207 0 197 0"],\u05DF:[301,"m 80 -124 q 69 -124 62 -116 q 54 -109 54 -98 l 54 545 q 54 556 62 564 q 69 571 80 571 l 221 571 q 231 571 239 564 q 247 556 247 545 l 247 -98 q 247 -109 239 -116 q 231 -124 221 -124"],\u05E0:[455,"m 61 0 q 50 0 42 8 q 35 15 35 26 l 35 127 q 35 138 42 146 q 50 153 61 153 l 399 153 l 399 25 q 399 14 392 7 q 384 0 373 0 m 250 0 q 239 0 232 8 q 224 15 224 26 l 212 333 q 210 366 202 386 q 195 407 178 418 q 162 428 133 428 l 79 428 q 68 428 60 436 q 53 443 53 454 l 53 553 q 53 564 60 572 q 68 579 79 579 l 137 579 q 207 579 258 565 q 308 551 342 522 q 376 492 393 444 q 410 396 412 329 l 425 26 q 425 15 417 8 q 409 0 398 0"],\u05E1:[652,"m 327 -10 q 184 -10 116 58 q 48 126 48 241 l 48 545 q 48 556 56 564 q 63 571 74 571 l 334 571 q 438 571 498 541 q 559 511 586 456 q 613 402 617 328 q 618 318 618 300 q 618 283 618 266 q 618 248 617 238 q 613 162 585 106 q 557 51 495 20 q 433 -10 327 -10 m 326 151 q 388 151 410 172 q 431 193 433 243 q 434 253 434 268 q 434 283 434 298 q 434 313 433 323 q 431 371 408 394 q 386 418 329 418 l 224 418 l 224 245 q 224 195 252 173 q 279 151 326 151"],\u05E2:[653,"m 60 -57 q 49 -58 41 -50 q 33 -43 33 -32 l 33 71 q 33 82 40 89 q 47 96 57 99 l 280 147 q 335 159 364 178 q 392 197 402 227 q 412 257 412 300 l 412 546 q 412 557 420 564 q 427 571 438 571 l 579 571 q 590 571 598 564 q 605 556 605 545 l 605 243 q 605 174 572 123 q 540 72 478 40 q 416 7 327 -7 m 188 24 l 47 531 q 45 539 44 543 q 42 547 42 551 q 42 559 48 565 q 54 571 62 571 l 218 571 q 237 571 241 556 l 360 47"],\u05E3:[586,"m 193 411 l 193 382 q 193 365 196 350 q 200 335 212 331 l 237 322 q 245 318 250 310 q 254 301 254 291 l 255 224 q 255 211 243 204 q 231 197 219 198 l 164 205 q 130 209 102 233 q 73 257 56 298 q 38 340 38 397 l 38 545 q 38 557 46 564 q 54 571 64 571 l 273 571 q 363 571 420 538 q 477 506 506 448 q 534 389 538 312 l 538 -98 q 538 -109 530 -116 q 523 -124 512 -124 l 379 -124 q 368 -124 360 -116 q 353 -109 353 -98 l 353 313 q 351 361 326 386 q 302 412 254 411"],\u05E4:[591,"m 200 410 l 200 387 q 201 373 206 364 q 211 355 219 352 l 244 343 q 252 339 256 330 q 261 322 261 312 l 262 254 q 262 236 248 227 q 234 218 213 220 l 171 226 q 137 230 108 253 q 80 276 62 314 q 45 353 45 402 l 45 545 q 47 556 54 564 q 61 571 71 571 l 278 571 q 375 571 434 538 q 494 506 523 448 q 552 389 556 312 q 557 297 557 286 q 557 274 556 259 q 552 182 523 124 q 494 65 434 32 q 375 0 278 0 l 83 0 q 72 0 64 8 q 57 15 57 26 l 57 135 q 57 146 64 154 q 72 161 83 161 l 273 161 q 318 161 350 186 q 381 211 383 258 q 384 273 384 286 q 384 298 383 313 q 381 361 350 386 q 318 410 273 410"],\u05E5:[569,"m 296 -124 q 282 -124 274 -117 q 267 -110 263 -102 l 16 538 q 15 543 14 546 q 14 548 14 550 q 14 558 20 564 q 27 571 36 571 l 179 571 q 193 571 200 564 q 208 557 212 547 l 297 323 q 327 335 346 362 q 365 389 365 435 l 365 543 q 365 556 372 564 q 380 571 391 571 l 515 571 q 526 571 534 562 q 541 554 541 543 l 541 427 q 541 357 516 305 q 490 253 448 218 q 407 183 359 161 l 455 -90 q 459 -100 459 -103 q 459 -112 452 -118 q 446 -124 437 -124"],\u05E6:[607,"m 86 0 q 75 0 68 8 q 60 15 60 26 l 60 131 q 60 142 68 150 q 75 157 86 157 l 309 157 l 26 536 q 24 539 22 543 q 20 547 20 551 q 20 560 26 566 q 33 571 42 571 l 189 571 q 205 571 212 564 q 220 557 223 553 l 517 155 q 522 149 526 142 q 531 134 531 121 l 531 26 q 531 15 524 8 q 516 0 505 0 m 433 239 l 337 368 q 366 390 376 424 q 386 457 386 496 l 386 543 q 386 556 394 564 q 401 571 412 571 l 537 571 q 547 571 555 562 q 563 554 563 543 l 563 460 q 563 394 530 336 q 497 278 433 239"],\u05E7:[680,"m 80 -191 q 69 -191 62 -184 q 54 -176 54 -165 l 54 305 q 54 316 62 324 q 69 331 80 331 l 216 331 q 226 331 234 324 q 242 316 242 305 l 242 -165 q 242 -176 234 -184 q 226 -191 216 -191 m 337 -14 q 327 -16 318 -6 q 309 4 309 15 l 309 133 q 309 143 317 153 q 325 163 335 167 l 365 179 q 388 189 408 205 q 428 221 440 248 q 451 274 451 315 q 451 349 444 370 q 437 391 418 400 q 400 410 366 410 l 80 410 q 70 410 62 418 q 54 425 54 436 l 54 547 q 54 557 62 564 q 70 571 80 571 l 408 571 q 496 571 550 541 q 603 511 627 456 q 651 400 651 322 q 651 256 628 202 q 606 147 567 106 q 528 66 479 38 q 430 11 377 -3"],\u05E8:[557,"m 342 0 q 331 0 324 7 q 316 14 316 25 l 316 321 q 316 369 292 394 q 269 418 220 418 l 62 418 q 51 418 44 426 q 36 433 36 444 l 36 545 q 36 556 44 564 q 51 571 62 571 l 226 571 q 318 571 381 548 q 444 525 476 472 q 509 419 509 327 l 509 26 q 509 15 502 8 q 494 0 483 0"],\u05E9:[784,"m 390 143 q 438 143 477 163 q 516 183 538 217 q 561 251 561 293 l 561 546 q 561 557 568 564 q 576 571 587 571 l 712 571 q 722 571 730 564 q 738 556 738 545 l 738 288 q 738 219 714 164 q 689 109 646 70 q 603 32 547 12 q 491 -9 427 -9 l 325 -9 q 237 -9 176 23 q 115 55 84 108 q 52 160 52 221 l 52 545 q 52 556 60 564 q 67 571 78 571 l 202 571 q 213 571 220 564 q 228 557 228 546 l 229 316 q 229 233 269 188 q 309 143 368 143 m 214 190 l 214 317 q 249 318 270 334 q 291 350 300 382 q 308 413 308 460 l 308 543 q 308 556 316 564 q 324 571 334 571 l 458 571 q 469 571 476 562 q 484 554 484 543 l 484 459 q 484 370 452 310 q 419 251 358 220 q 298 190 214 190"],\u05EA:[730,"m 101 418 q 90 418 82 426 q 75 433 75 444 l 75 545 q 75 556 82 564 q 90 571 101 571 l 399 571 q 491 571 554 546 q 617 521 650 468 q 682 414 682 326 l 682 26 q 682 15 674 8 q 667 0 656 0 l 516 0 q 505 0 497 7 q 489 14 489 25 l 489 321 q 489 369 466 394 q 443 418 394 418 m 240 495 l 293 495 q 326 495 338 483 q 349 471 343 458 q 333 431 327 404 q 321 378 318 350 q 316 322 316 286 l 326 26 q 326 15 318 8 q 310 0 299 0 l 65 0 q 54 0 46 8 q 39 16 39 26 l 39 119 q 39 130 46 138 q 54 145 65 145 l 148 145 l 148 286 q 148 314 150 342 q 152 370 158 399 q 164 428 175 458 q 181 473 194 484 q 208 495 240 495"],"\u20AA":[1031,"m 324 0 q 314 0 306 8 q 298 15 298 26 l 298 345 q 298 355 306 363 q 314 371 324 371 l 465 371 q 476 371 484 363 q 491 355 491 345 l 491 153 l 691 153 q 740 153 764 178 q 787 203 787 250 l 787 546 q 787 557 794 564 q 802 571 813 571 l 953 571 q 964 571 972 564 q 979 556 979 545 l 979 252 q 979 158 947 102 q 915 47 852 24 q 789 0 696 0 m 83 0 q 72 0 64 8 q 57 15 57 26 l 57 545 q 57 556 64 564 q 72 571 83 571 l 454 571 q 547 571 610 548 q 673 524 706 468 q 738 413 738 319 l 738 227 q 738 216 730 208 q 722 201 711 201 l 571 201 q 560 201 552 208 q 545 215 545 226 l 545 321 q 545 369 522 394 q 498 418 449 418 l 249 418 l 249 26 q 249 15 242 8 q 234 0 223 0"],"!":[310,"m 83 245 q 72 245 64 252 q 57 260 57 271 l 57 674 q 57 685 64 692 q 72 700 83 700 l 227 700 q 238 700 246 692 q 254 685 254 674 l 254 271 q 254 260 246 252 q 238 245 227 245 m 81 0 q 70 0 62 8 q 55 15 55 26 l 55 175 q 55 185 62 193 q 70 201 81 201 l 229 201 q 240 201 248 193 q 256 185 256 175 l 256 26 q 256 15 248 8 q 240 0 229 0"],'"':[485,"m 324 427 q 307 427 300 436 q 294 445 292 456 l 267 677 q 266 693 273 702 q 280 710 293 710 l 425 710 q 438 710 445 702 q 452 693 450 677 l 426 456 q 425 445 418 436 q 412 427 394 427 m 92 427 q 75 427 68 436 q 62 445 60 456 l 35 677 q 33 693 40 702 q 48 710 61 710 l 193 710 q 206 710 213 702 q 220 693 218 677 l 193 456 q 192 445 186 436 q 180 427 162 427"],"#":[682,"m 135 39 q 126 39 119 46 q 112 52 113 61 l 126 146 l 67 146 q 57 146 50 154 q 42 161 42 171 l 42 269 q 42 280 50 287 q 57 294 67 294 l 148 294 l 164 400 l 93 400 q 83 400 76 408 q 68 415 68 425 l 68 523 q 68 534 76 541 q 83 548 93 548 l 186 548 l 199 634 q 201 642 207 648 q 213 655 223 655 l 320 655 q 329 655 336 648 q 342 642 342 633 l 329 548 l 413 548 l 426 634 q 428 642 434 648 q 440 655 450 655 l 547 655 q 556 655 562 648 q 569 642 569 633 l 556 548 l 615 548 q 626 548 632 541 q 639 534 639 523 l 639 425 q 639 415 632 408 q 626 400 615 400 l 534 400 l 518 294 l 589 294 q 600 294 606 287 q 613 280 613 269 l 613 171 q 613 161 606 154 q 600 146 589 146 l 496 146 l 484 60 q 481 39 459 39 l 362 39 q 353 39 346 46 q 340 52 340 61 l 353 146 l 269 146 l 257 60 q 254 39 232 39 m 291 294 l 375 294 l 391 400 l 307 400"],$:[689,"m 291 -100 q 281 -100 273 -92 q 265 -85 265 -74 l 265 -5 q 187 6 135 36 q 83 66 56 108 q 30 151 29 197 q 29 206 35 212 q 41 218 50 218 l 209 218 q 223 218 231 214 q 239 209 248 201 q 256 190 268 180 q 281 171 300 166 q 319 160 344 160 q 390 160 415 172 q 440 185 440 207 q 440 224 426 235 q 413 246 381 255 q 349 264 294 274 q 217 287 161 312 q 105 338 76 382 q 46 425 46 489 q 46 573 105 630 q 164 688 265 704 l 265 774 q 265 785 273 792 q 281 800 291 800 l 393 800 q 404 800 412 792 q 419 785 419 774 l 419 702 q 490 688 538 656 q 585 624 610 584 q 636 545 637 509 q 637 500 630 494 q 624 487 616 487 l 449 487 q 437 487 428 491 q 420 495 413 504 q 408 518 388 529 q 368 540 337 540 q 303 540 285 528 q 267 517 267 495 q 267 480 278 469 q 289 458 317 450 q 345 441 395 431 q 490 417 548 391 q 607 365 634 323 q 661 281 661 218 q 661 158 630 112 q 600 65 546 36 q 491 7 419 -4 l 419 -74 q 419 -85 412 -92 q 404 -100 393 -100"],"%":[826,"m 113 0 q 90 0 90 20 q 90 26 94 31 l 587 681 q 594 690 602 695 q 609 700 623 700 l 711 700 q 734 700 734 680 q 734 674 730 669 l 236 19 q 229 10 222 5 q 215 0 201 0 m 636 -5 q 567 -5 524 31 q 482 67 478 127 q 476 153 476 174 q 477 194 478 222 q 482 283 522 319 q 563 355 636 355 q 709 355 750 319 q 790 283 793 222 q 795 194 795 174 q 795 153 793 127 q 790 67 748 31 q 705 -5 636 -5 m 636 93 q 649 93 656 98 q 663 104 667 114 q 671 123 671 133 q 673 154 673 175 q 673 196 671 216 q 670 232 662 244 q 654 256 636 256 q 617 256 609 244 q 601 232 600 216 q 599 196 599 175 q 599 154 600 133 q 601 123 604 114 q 608 104 616 98 q 623 93 636 93 m 191 346 q 122 346 80 382 q 38 417 33 477 q 31 503 32 524 q 32 544 33 572 q 37 633 78 669 q 119 705 191 705 q 264 705 304 669 q 345 633 349 572 q 351 544 351 524 q 351 503 349 477 q 345 417 302 382 q 260 346 191 346 m 191 443 q 204 443 211 448 q 218 454 222 464 q 226 473 226 483 q 228 505 228 526 q 228 546 226 566 q 225 582 218 594 q 210 606 191 606 q 172 606 164 594 q 156 582 155 566 q 154 546 154 526 q 154 505 155 483 q 156 473 160 464 q 163 454 171 448 q 179 443 191 443"],"&":[763,"m 305 -10 q 224 -10 164 14 q 104 38 72 85 q 39 132 39 198 q 39 240 54 274 q 70 308 100 336 q 130 364 172 388 q 137 426 122 460 q 106 495 106 529 q 106 577 131 618 q 156 659 208 684 q 259 710 337 710 q 409 710 457 685 q 505 660 530 620 q 555 579 555 533 q 555 494 539 462 q 523 431 493 405 q 463 379 422 354 l 518 256 q 522 262 538 286 q 553 310 569 354 q 572 366 589 366 l 715 366 q 724 366 729 361 q 734 356 734 347 q 734 330 723 304 q 712 279 695 250 q 678 222 659 196 q 640 170 624 151 l 739 32 q 745 25 745 17 q 745 10 740 5 q 735 0 727 0 l 557 0 q 547 0 542 4 q 536 7 532 10 l 496 43 q 454 13 408 2 q 361 -10 305 -10 m 305 137 q 330 137 350 142 q 371 148 387 162 l 276 274 q 256 263 242 246 q 228 229 228 207 q 228 186 240 170 q 251 154 268 146 q 286 137 305 137 m 323 460 q 342 469 356 478 q 371 488 379 500 q 387 512 387 526 q 387 548 373 561 q 359 574 336 574 q 317 574 302 561 q 286 548 286 526 q 286 516 290 506 q 293 496 302 484 q 311 473 323 460"],"'":[253,"m 92 427 q 75 427 68 436 q 62 445 60 456 l 35 677 q 33 693 40 702 q 48 710 61 710 l 193 710 q 206 710 213 702 q 220 693 218 677 l 193 456 q 192 445 186 436 q 180 427 162 427"],"(":[404,"m 355 -159 q 285 -159 226 -133 q 168 -107 125 -51 q 82 5 59 94 q 36 183 36 309 q 36 436 59 525 q 82 614 125 669 q 168 724 226 750 q 285 776 355 776 q 366 776 374 768 q 381 761 381 750 l 381 644 q 381 634 374 626 q 366 619 355 618 q 315 615 288 592 q 261 568 246 526 q 231 485 224 430 q 218 375 218 309 q 218 243 224 188 q 231 132 246 91 q 261 50 288 26 q 315 2 355 -1 q 366 -2 374 -9 q 381 -16 381 -27 l 381 -133 q 381 -144 374 -152 q 366 -159 355 -159"],")":[404,"m 49 -159 q 38 -159 30 -152 q 23 -144 23 -133 l 23 -27 q 23 -16 30 -9 q 38 -2 48 -1 q 89 2 116 26 q 142 50 158 91 q 173 132 179 188 q 185 243 185 309 q 185 375 179 430 q 173 485 158 526 q 142 568 116 592 q 89 615 48 618 q 38 619 30 626 q 23 634 23 644 l 23 750 q 23 761 30 768 q 38 776 49 776 q 119 776 178 750 q 236 724 279 669 q 322 614 345 525 q 368 436 368 309 q 368 183 345 94 q 322 5 279 -51 q 236 -107 178 -133 q 119 -159 49 -159"],"*":[444,"m 158 374 l 74 437 q 67 442 66 451 q 65 460 69 467 q 69 468 74 473 l 136 523 l 57 527 q 54 528 52 528 q 51 529 50 529 q 42 531 38 540 q 33 548 35 557 l 68 657 q 70 665 79 669 q 88 673 95 671 q 97 671 103 667 l 169 625 l 149 700 q 148 703 148 705 q 148 707 148 708 q 148 716 154 723 q 161 730 170 730 l 275 730 q 284 730 290 723 q 297 716 297 708 q 297 707 297 705 q 297 703 296 700 l 275 624 l 341 667 q 347 671 349 671 q 357 673 366 669 q 374 665 376 657 l 409 557 q 411 548 407 540 q 403 531 395 529 q 394 529 392 528 q 391 528 387 527 l 308 523 l 370 473 q 375 468 375 467 q 380 460 379 451 q 378 442 370 437 l 286 374 q 278 370 269 372 q 260 373 255 380 q 254 382 253 384 q 252 385 250 386 l 222 460 l 194 386 q 193 385 192 384 q 191 382 189 380 q 185 373 176 372 q 166 370 158 374"],"+":[600,"m 250 33 q 239 33 232 40 q 224 48 224 59 l 224 231 l 57 231 q 46 231 38 238 q 31 246 31 257 l 31 348 q 31 359 38 366 q 46 374 57 374 l 224 374 l 224 541 q 224 552 232 560 q 239 567 250 567 l 352 567 q 363 567 370 560 q 378 552 378 541 l 378 374 l 543 374 q 554 374 562 366 q 569 359 569 348 l 569 257 q 569 246 562 238 q 554 231 543 231 l 378 231 l 378 59 q 378 48 370 40 q 363 33 352 33"],",":[291,"m 46 -75 q 37 -75 31 -68 q 25 -62 26 -53 l 59 166 q 61 180 70 192 q 80 203 99 203 l 237 203 q 246 203 252 196 q 258 190 258 182 q 258 177 257 173 l 171 -45 q 167 -55 158 -65 q 150 -75 131 -75"],".":[298,"m 74 0 q 63 0 56 8 q 48 15 48 26 l 48 176 q 48 187 56 195 q 63 203 74 203 l 224 203 q 235 203 243 195 q 251 187 251 176 l 251 26 q 251 15 243 8 q 235 0 224 0"],"/":[557,"m 44 -84 q 35 -84 28 -78 q 22 -71 22 -62 q 22 -58 24 -53 l 361 759 q 365 769 374 778 q 384 786 401 786 l 513 786 q 522 786 528 780 q 535 773 535 764 q 535 760 532 755 l 193 -57 q 190 -66 181 -75 q 172 -84 153 -84"],"0":[699,"m 349 -10 q 275 -10 220 10 q 165 30 128 65 q 92 100 72 148 q 52 195 49 250 q 47 277 46 314 q 46 351 46 388 q 47 426 49 454 q 52 509 72 556 q 93 602 131 636 q 169 671 223 690 q 277 710 349 710 q 420 710 474 690 q 529 671 566 636 q 604 602 624 556 q 645 509 649 454 q 651 426 651 388 q 651 351 651 314 q 651 277 649 250 q 645 195 626 148 q 606 100 569 65 q 532 30 477 10 q 422 -10 349 -10 m 349 161 q 389 161 407 187 q 425 213 426 255 q 428 284 428 318 q 428 352 428 386 q 428 421 426 448 q 425 488 408 514 q 390 541 349 542 q 308 541 291 514 q 274 488 272 448 q 271 421 270 386 q 270 352 270 318 q 271 284 272 255 q 274 213 292 187 q 309 161 349 161"],"1":[527,"m 278 0 q 267 0 260 8 q 252 15 252 26 l 252 466 l 127 370 q 117 364 108 366 q 98 368 90 378 l 17 473 q 12 482 14 493 q 15 504 25 510 l 261 693 q 266 697 271 698 q 276 700 283 700 l 440 700 q 451 700 459 692 q 467 685 467 674 l 467 26 q 467 15 459 8 q 451 0 440 0"],"2":[677,"m 64 0 q 53 0 46 8 q 38 15 38 26 l 38 113 q 38 120 42 136 q 45 152 63 165 l 121 220 q 213 289 274 336 q 335 383 366 418 q 396 453 396 483 q 396 507 384 524 q 373 542 339 542 q 314 542 299 531 q 284 520 276 504 q 269 488 265 474 q 261 460 251 456 q 241 451 228 451 l 72 451 q 62 451 56 457 q 50 463 50 472 q 51 525 72 568 q 94 612 132 645 q 170 678 222 696 q 275 713 338 713 q 426 713 489 686 q 552 659 586 610 q 620 561 620 493 q 620 441 596 396 q 572 352 528 311 q 484 270 424 227 l 375 179 l 609 179 q 620 179 628 171 q 635 163 635 152 l 635 26 q 635 15 628 8 q 620 0 609 0"],"3":[684,"m 336 -10 q 253 -10 194 10 q 136 30 100 60 q 63 91 46 126 q 29 161 28 191 q 28 200 34 206 q 40 213 49 213 l 215 213 q 228 213 235 208 q 242 204 248 195 q 255 183 267 174 q 279 166 296 162 q 313 159 337 159 q 380 159 402 178 q 424 198 424 230 q 424 262 402 276 q 380 291 339 291 l 221 291 q 210 291 202 299 q 195 307 195 317 l 195 386 q 195 400 200 410 q 206 419 213 423 l 364 530 l 94 530 q 83 530 76 538 q 68 546 68 556 l 68 674 q 68 685 76 692 q 83 700 94 700 l 580 700 q 591 700 598 692 q 606 685 606 674 l 606 568 q 606 555 601 546 q 596 537 589 532 l 454 422 l 458 420 q 511 410 554 386 q 597 363 622 321 q 647 279 647 215 q 647 147 606 96 q 566 46 496 18 q 427 -10 336 -10"],"4":[709,"m 384 0 q 373 0 366 8 q 358 15 358 26 l 358 125 l 53 125 q 42 125 34 132 q 27 140 27 151 l 27 270 q 27 281 30 288 q 34 296 38 301 l 325 683 q 339 700 362 700 l 539 700 q 550 700 558 692 q 565 685 565 674 l 565 301 l 653 301 q 665 301 672 294 q 679 286 679 275 l 679 151 q 679 140 672 132 q 664 125 653 125 l 565 125 l 565 26 q 565 15 558 8 q 550 0 539 0 m 227 292 l 364 292 l 364 482"],"5":[668,"m 332 -12 q 232 -12 165 18 q 98 49 64 98 q 30 148 28 205 q 28 214 34 220 q 41 227 50 227 l 217 227 q 232 227 240 221 q 248 215 251 209 q 261 192 272 180 q 283 169 298 164 q 313 158 333 158 q 355 158 374 168 q 393 177 404 196 q 416 214 416 241 q 416 264 406 282 q 395 299 376 310 q 358 321 333 321 q 313 321 300 316 q 288 312 280 306 q 272 300 266 296 q 259 291 251 291 l 86 291 q 77 291 70 298 q 64 304 64 313 l 102 668 q 104 684 114 692 q 125 700 138 700 l 562 700 q 573 700 580 692 q 588 685 588 674 l 588 556 q 588 546 580 538 q 573 530 562 530 l 271 530 l 261 430 q 286 447 314 456 q 343 464 394 464 q 441 464 484 448 q 528 431 562 400 q 597 370 617 328 q 637 286 637 235 q 637 167 602 111 q 567 55 499 22 q 431 -12 332 -12"],"6":[671,"m 340 -10 q 249 -10 178 21 q 108 52 68 110 q 27 167 27 245 q 27 276 37 308 q 47 340 62 368 q 77 397 92 420 q 107 442 117 455 l 287 680 q 291 685 300 692 q 309 700 324 700 l 491 700 q 500 700 506 694 q 513 687 513 678 q 513 674 512 670 q 510 667 508 665 l 378 490 q 382 490 388 490 q 393 491 396 491 q 437 489 481 472 q 525 454 562 424 q 600 393 624 349 q 647 305 647 249 q 647 177 608 118 q 570 59 501 24 q 432 -10 340 -10 m 338 160 q 362 160 382 170 q 403 179 416 198 q 428 218 428 246 q 428 273 416 292 q 403 311 383 321 q 363 331 338 331 q 314 331 293 321 q 272 311 260 292 q 248 273 248 246 q 248 218 260 198 q 273 179 294 170 q 314 160 338 160"],"7":[599,"m 138 0 q 129 0 122 6 q 116 13 116 22 q 116 27 118 31 l 342 522 l 54 522 q 43 522 36 530 q 28 537 28 548 l 28 674 q 28 685 36 692 q 43 700 54 700 l 547 700 q 559 700 566 692 q 573 685 573 674 l 573 564 q 573 548 570 536 q 566 525 561 515 l 337 23 q 333 18 324 9 q 316 0 298 0"],"8":[694,"m 346 -10 q 265 -10 207 8 q 149 27 112 58 q 75 90 58 130 q 41 170 41 214 q 41 267 67 308 q 93 348 132 371 q 100 394 83 428 q 66 462 66 505 q 66 559 94 606 q 122 653 184 682 q 246 710 346 710 q 447 710 508 682 q 569 653 597 607 q 625 561 625 507 q 625 463 609 429 q 593 395 560 371 q 603 350 628 308 q 654 265 654 212 q 654 154 622 104 q 590 53 522 22 q 454 -10 346 -10 m 346 138 q 372 138 393 147 q 414 156 426 173 q 438 190 438 213 q 438 237 426 254 q 414 271 393 280 q 372 289 346 289 q 321 289 300 280 q 279 271 267 254 q 255 237 255 213 q 255 190 267 173 q 279 156 300 147 q 321 138 346 138 m 346 427 q 371 428 390 436 q 408 445 418 460 q 429 475 429 494 q 429 514 418 529 q 408 544 390 552 q 371 561 346 561 q 322 561 304 552 q 285 544 275 529 q 265 514 265 494 q 265 475 275 460 q 285 445 304 436 q 322 427 346 427"],"9":[662,"m 166 0 q 157 0 150 6 q 144 13 144 22 q 144 27 146 30 q 148 33 149 35 l 285 219 q 275 217 266 218 q 226 221 184 238 q 141 255 105 284 q 69 314 47 357 q 25 400 25 455 q 25 504 44 550 q 63 596 101 632 q 139 668 196 689 q 252 710 326 710 q 401 710 458 692 q 516 673 555 640 q 594 606 614 561 q 635 516 635 463 q 635 416 617 374 q 599 333 572 295 q 545 257 517 218 l 371 20 q 367 15 358 8 q 350 0 333 0 m 329 371 q 354 371 372 381 q 391 391 402 410 q 413 429 413 455 q 413 482 402 501 q 391 520 372 530 q 353 540 329 540 q 304 540 285 530 q 266 520 255 501 q 244 482 244 455 q 244 429 255 410 q 266 391 285 381 q 304 371 329 371"],":":[307,"m 78 350 q 67 350 60 358 q 52 365 52 376 l 52 518 q 52 529 60 537 q 67 545 78 545 l 229 545 q 239 545 247 537 q 255 529 255 518 l 255 376 q 255 365 247 358 q 239 350 229 350 m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 168 q 52 179 60 187 q 67 195 78 195 l 229 195 q 239 195 247 187 q 255 179 255 168 l 255 26 q 255 15 247 8 q 239 0 229 0"],";":[313,"m 50 -75 q 41 -75 35 -68 q 29 -62 29 -53 l 63 166 q 65 180 74 192 q 84 203 103 203 l 241 203 q 250 203 256 196 q 262 190 262 182 q 262 177 260 173 l 175 -45 q 171 -55 162 -65 q 153 -75 135 -75 m 92 350 q 81 350 74 358 q 66 365 66 376 l 66 518 q 66 529 74 537 q 81 545 92 545 l 242 545 q 253 545 260 537 q 268 529 268 518 l 268 376 q 268 365 260 358 q 253 350 242 350"],"<":[527,"m 450 -1 q 448 -1 444 0 q 440 1 436 4 l 56 261 q 42 271 34 280 q 27 289 27 304 l 27 340 q 27 356 34 365 q 42 374 56 383 l 436 641 q 440 643 444 644 q 448 645 450 645 q 459 645 465 640 q 471 634 471 625 l 471 490 q 471 472 461 463 q 451 454 441 448 l 245 322 l 441 195 q 451 190 461 182 q 471 173 471 155 l 471 20 q 471 11 465 5 q 459 -1 450 -1"],"=":[565,"m 83 351 q 72 351 64 358 q 57 366 57 377 l 57 473 q 57 484 64 492 q 72 500 83 500 l 482 500 q 493 500 500 492 q 508 484 508 473 l 508 377 q 508 366 500 358 q 493 351 482 351 m 83 101 q 72 101 64 108 q 57 116 57 127 l 57 223 q 57 234 64 242 q 72 250 83 250 l 482 250 q 493 250 500 242 q 508 234 508 223 l 508 127 q 508 116 500 108 q 493 101 482 101"],">":[527,"m 77 -2 q 68 -2 62 4 q 56 10 56 19 l 56 154 q 56 172 66 180 q 77 189 86 195 l 283 322 l 86 448 q 77 453 66 462 q 56 472 56 489 l 56 624 q 56 633 62 639 q 68 645 77 645 q 80 645 84 644 q 87 642 91 640 l 472 382 q 486 373 494 364 q 501 355 501 340 l 501 303 q 501 288 494 279 q 486 270 472 261 l 91 3 q 87 1 84 0 q 80 -2 77 -2"],"?":[625,"m 230 232 q 222 232 216 238 q 210 244 210 251 q 210 255 210 259 q 210 263 211 267 q 219 298 236 324 q 254 351 276 374 q 299 397 320 416 q 342 436 356 454 q 370 473 371 490 q 371 506 364 518 q 356 529 344 535 q 331 541 315 541 q 280 541 263 526 q 246 510 238 485 q 234 474 227 467 q 220 460 204 460 l 50 460 q 41 460 34 468 q 26 476 26 489 q 27 528 46 567 q 65 606 102 638 q 140 671 196 690 q 253 710 330 710 q 411 710 463 691 q 515 672 544 642 q 574 613 586 581 q 598 549 597 523 q 597 489 586 461 q 574 433 556 410 q 538 386 518 364 q 498 343 480 322 q 462 302 449 280 q 447 275 444 270 q 442 266 440 260 q 432 246 426 239 q 419 232 407 232 m 236 0 q 225 0 218 8 q 210 15 210 26 l 210 162 q 210 173 218 181 q 225 189 236 189 l 392 189 q 402 189 410 181 q 418 173 418 162 l 418 26 q 418 15 410 8 q 402 0 392 0"],"@":[850,"m 436 -136 q 308 -136 224 -94 q 140 -51 97 22 q 54 95 45 185 q 44 199 44 222 q 43 246 43 272 q 43 298 44 320 q 44 343 45 356 q 51 418 76 476 q 101 533 148 579 q 194 625 262 652 q 330 680 420 680 q 529 680 602 655 q 675 630 720 586 q 764 541 786 482 q 807 424 812 356 q 814 338 814 315 q 814 292 814 270 q 813 248 812 232 q 809 183 786 148 q 762 114 726 96 q 691 79 652 79 q 619 79 594 87 q 568 95 551 106 q 534 117 525 127 q 518 115 505 102 q 492 88 466 78 q 440 69 395 69 q 320 69 278 125 q 235 181 235 273 q 235 366 276 422 q 317 478 391 478 q 429 478 452 466 q 475 454 490 433 l 490 444 q 490 455 498 462 q 506 470 516 470 l 578 470 q 589 470 596 462 q 604 455 604 444 l 604 246 q 604 218 616 203 q 629 188 652 188 q 670 188 680 196 q 691 205 696 218 q 700 231 700 246 q 700 270 700 297 q 701 324 699 351 q 696 427 669 476 q 642 524 582 548 q 523 571 420 571 q 334 571 279 542 q 224 514 196 464 q 167 415 159 351 q 157 334 156 303 q 156 272 156 240 q 157 209 159 190 q 171 89 236 31 q 301 -27 436 -27 q 495 -27 530 -21 q 565 -15 588 -4 q 611 7 630 22 q 640 29 646 32 q 653 36 663 36 l 747 36 q 758 36 766 29 q 774 22 773 9 q 773 5 771 2 q 769 -2 767 -6 q 738 -39 694 -69 q 649 -99 586 -118 q 522 -136 436 -136 m 419 178 q 454 178 472 200 q 490 221 490 273 q 490 325 472 347 q 454 369 419 369 q 386 369 367 347 q 348 325 348 273 q 348 240 356 218 q 365 197 381 188 q 397 178 419 178"],A:[735,"m 26 0 q 17 0 11 6 q 5 13 5 22 q 5 26 6 29 l 234 669 q 238 680 248 690 q 258 700 276 700 l 459 700 q 478 700 488 690 q 498 680 501 669 l 730 29 q 731 26 731 22 q 731 13 724 6 q 718 0 709 0 l 555 0 q 538 0 530 8 q 522 16 519 23 l 488 107 l 247 107 l 216 23 q 213 16 206 8 q 198 0 180 0 m 293 276 l 442 276 l 367 501"],B:[719,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 407 700 q 498 700 556 676 q 614 652 642 607 q 670 562 670 496 q 670 462 656 436 q 643 409 624 392 q 605 374 588 366 q 627 349 656 308 q 685 268 685 216 q 685 146 654 98 q 622 50 562 25 q 503 0 417 0 m 277 151 l 394 151 q 428 151 444 172 q 460 192 460 217 q 460 243 443 262 q 426 282 394 282 l 277 282 m 277 429 l 384 429 q 416 429 431 447 q 446 465 446 489 q 446 513 431 531 q 416 549 384 549 l 277 549"],C:[718,"m 364 -10 q 269 -10 198 20 q 127 49 86 109 q 46 169 42 261 q 41 302 41 349 q 41 396 42 439 q 46 529 88 590 q 129 650 200 680 q 272 710 364 710 q 430 710 488 694 q 545 679 590 648 q 635 616 661 570 q 687 524 688 462 q 688 453 682 446 q 675 440 666 440 l 497 440 q 482 440 475 446 q 468 452 463 467 q 450 510 425 525 q 400 540 364 540 q 320 540 294 516 q 268 493 266 434 q 263 352 266 266 q 268 207 294 184 q 320 160 364 160 q 400 160 426 176 q 451 192 463 233 q 467 249 474 254 q 482 260 497 260 l 666 260 q 675 260 682 254 q 688 248 688 239 q 687 177 661 130 q 635 84 590 52 q 545 21 488 6 q 430 -10 364 -10"],D:[728,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 362 700 q 459 700 530 668 q 601 637 642 576 q 683 515 686 426 q 688 383 688 350 q 688 317 686 275 q 682 181 644 120 q 605 59 535 30 q 465 0 367 0 m 277 170 l 362 170 q 395 170 418 181 q 441 192 454 216 q 467 239 468 276 q 469 305 470 328 q 470 351 470 374 q 469 397 468 425 q 466 480 436 505 q 407 530 357 530 l 277 530"],E:[653,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 578 700 q 589 700 597 692 q 605 685 605 674 l 605 556 q 605 546 597 538 q 589 530 578 530 l 269 530 l 269 431 l 556 431 q 567 431 575 424 q 583 416 583 405 l 583 297 q 583 286 575 278 q 567 271 556 271 l 269 271 l 269 170 l 586 170 q 597 170 605 162 q 613 154 613 143 l 613 26 q 613 15 605 8 q 597 0 586 0"],F:[632,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 570 700 q 581 700 589 692 q 597 685 597 674 l 597 547 q 597 537 589 529 q 581 521 570 521 l 273 521 l 273 411 l 550 411 q 561 411 569 404 q 577 396 577 385 l 577 259 q 577 248 569 240 q 561 233 550 233 l 273 233 l 273 26 q 273 15 266 8 q 258 0 247 0"],G:[736,"m 367 -10 q 268 -10 197 20 q 126 51 86 112 q 46 173 43 263 q 42 305 42 354 q 42 402 43 445 q 46 532 86 591 q 127 650 199 680 q 271 710 367 710 q 444 710 504 692 q 564 674 606 643 q 649 612 672 574 q 694 535 695 494 q 695 485 688 479 q 682 473 673 473 l 489 473 q 479 473 473 476 q 467 479 462 485 q 457 495 446 508 q 436 521 417 530 q 398 540 367 540 q 320 540 294 516 q 268 492 266 440 q 263 356 266 268 q 268 211 296 186 q 323 160 370 160 q 401 160 426 170 q 450 180 464 202 q 478 223 478 257 l 478 267 l 407 267 q 396 267 388 275 q 381 283 381 293 l 381 386 q 381 397 388 404 q 396 412 407 412 l 670 412 q 681 412 689 404 q 697 397 697 386 l 697 264 q 697 176 655 115 q 613 54 539 22 q 465 -10 367 -10"],H:[759,"m 88 0 q 78 0 70 7 q 62 14 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 251 700 q 262 700 270 692 q 277 685 277 674 l 277 448 l 481 448 l 481 674 q 481 685 489 692 q 497 700 507 700 l 670 700 q 681 700 688 692 q 696 685 696 674 l 696 26 q 696 15 688 8 q 681 0 670 0 l 507 0 q 497 0 489 8 q 481 15 481 26 l 481 258 l 277 258 l 277 26 q 277 15 270 8 q 262 0 251 0"],I:[346,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 258 700 q 269 700 276 692 q 284 685 284 674 l 284 26 q 284 15 276 8 q 269 0 258 0"],J:[686,"m 320 -10 q 260 -10 206 6 q 152 21 110 51 q 67 81 42 125 q 18 169 17 227 q 17 236 23 242 q 29 249 38 249 l 208 249 q 224 249 232 242 q 239 235 245 219 q 252 199 262 186 q 273 172 289 166 q 305 160 326 160 q 365 160 386 185 q 408 210 408 264 l 408 524 l 97 524 q 86 524 78 532 q 71 539 71 550 l 71 674 q 71 685 78 692 q 86 700 97 700 l 604 700 q 615 700 622 692 q 630 685 630 674 l 630 257 q 630 168 590 108 q 549 49 478 20 q 408 -10 320 -10"],K:[689,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 247 700 q 258 700 266 692 q 273 685 273 674 l 273 464 l 422 679 q 427 686 436 693 q 445 700 461 700 l 644 700 q 653 700 660 694 q 666 687 666 678 q 666 672 662 667 l 452 365 l 680 33 q 684 29 684 22 q 684 13 678 6 q 671 0 662 0 l 474 0 q 454 0 444 9 q 435 18 433 22 l 273 254 l 273 26 q 273 15 266 8 q 258 0 247 0"],L:[611,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 254 700 q 265 700 273 692 q 281 685 281 674 l 281 178 l 570 178 q 581 178 589 170 q 597 163 597 152 l 597 26 q 597 15 589 8 q 581 0 570 0"],M:[842,"m 89 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 89 700 l 222 700 q 240 700 249 690 q 258 680 261 676 l 421 398 l 581 676 q 584 680 593 690 q 602 700 620 700 l 753 700 q 764 700 772 692 q 779 685 779 674 l 779 26 q 779 15 772 8 q 764 0 753 0 l 603 0 q 592 0 584 8 q 577 15 577 26 l 577 350 l 487 192 q 482 184 474 176 q 466 168 451 168 l 390 168 q 376 168 368 176 q 360 184 355 192 l 265 350 l 265 26 q 265 15 258 8 q 250 0 239 0"],N:[730,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 221 700 q 239 700 247 692 q 255 684 258 679 l 464 348 l 464 674 q 464 685 472 692 q 480 700 491 700 l 641 700 q 652 700 660 692 q 667 685 667 674 l 667 26 q 667 15 660 8 q 652 0 641 0 l 509 0 q 491 0 482 8 q 474 17 471 21 l 265 334 l 265 26 q 265 15 258 8 q 250 0 239 0"],O:[727,"m 364 -10 q 268 -10 198 20 q 127 50 86 110 q 46 171 43 261 q 42 303 42 348 q 42 392 43 436 q 46 525 86 586 q 127 647 198 678 q 269 710 364 710 q 458 710 529 678 q 600 647 641 586 q 682 525 684 436 q 686 392 686 348 q 686 303 684 261 q 681 171 640 110 q 600 50 530 20 q 459 -10 364 -10 m 364 160 q 406 160 433 186 q 460 211 461 267 q 463 310 463 350 q 463 391 461 433 q 460 470 448 494 q 435 518 414 529 q 392 540 364 540 q 336 540 314 529 q 292 518 280 494 q 267 470 266 433 q 265 391 265 350 q 265 310 266 267 q 268 211 294 186 q 321 160 364 160"],P:[691,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 380 700 q 467 700 532 674 q 596 648 632 595 q 668 542 668 462 q 668 382 632 330 q 596 279 532 255 q 467 231 380 231 l 285 231 l 285 26 q 285 15 278 8 q 270 0 259 0 m 281 392 l 375 392 q 404 392 424 410 q 445 427 445 464 q 445 493 429 516 q 413 538 375 538 l 281 538"],Q:[727,"m 507 -65 q 490 -65 481 -56 q 472 -48 467 -42 l 436 -2 q 403 -10 363 -10 q 268 -10 197 20 q 126 50 86 110 q 46 171 42 261 q 41 303 41 348 q 41 392 42 436 q 46 525 86 586 q 126 647 197 678 q 268 710 363 710 q 457 710 528 678 q 599 647 640 586 q 681 525 684 436 q 686 392 686 348 q 686 303 684 261 q 678 143 611 75 l 688 -34 q 689 -35 690 -38 q 691 -41 691 -43 q 692 -52 686 -58 q 679 -65 671 -65 m 363 160 q 406 160 432 186 q 459 211 461 267 q 463 310 463 350 q 463 391 461 433 q 459 470 446 494 q 434 518 412 529 q 391 540 363 540 q 335 540 314 529 q 292 518 279 494 q 266 470 265 433 q 264 391 264 350 q 264 310 265 267 q 267 211 294 186 q 320 160 363 160"],R:[707,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 373 700 q 509 700 586 638 q 664 576 664 465 q 664 395 632 346 q 600 297 548 269 l 678 33 q 681 27 681 22 q 681 13 675 6 q 669 0 660 0 l 491 0 q 472 0 462 10 q 452 19 449 27 l 349 233 l 277 233 l 277 26 q 277 15 270 8 q 262 0 251 0 m 277 398 l 372 398 q 407 398 424 418 q 441 437 441 466 q 441 496 424 517 q 408 538 372 538 l 277 538"],S:[680,"m 339 -10 q 234 -10 164 20 q 95 49 60 96 q 26 144 24 197 q 24 206 30 212 q 36 218 45 218 l 204 218 q 218 218 226 214 q 234 209 243 201 q 252 190 264 180 q 276 171 295 166 q 314 160 339 160 q 385 160 410 172 q 435 185 435 207 q 435 224 422 235 q 408 246 376 255 q 344 264 289 274 q 212 287 156 312 q 100 338 70 382 q 41 425 41 489 q 41 554 78 604 q 114 654 180 682 q 245 710 332 710 q 404 710 460 691 q 515 672 553 642 q 591 611 611 576 q 631 541 632 509 q 632 500 626 494 q 619 487 611 487 l 444 487 q 432 487 424 491 q 416 495 408 504 q 403 518 383 529 q 363 540 332 540 q 298 540 280 528 q 262 517 262 495 q 262 480 273 469 q 284 458 312 450 q 340 441 390 431 q 485 417 544 391 q 602 365 629 323 q 656 281 656 218 q 656 147 615 96 q 574 45 502 18 q 431 -10 339 -10"],T:[652,"m 243 0 q 232 0 224 8 q 217 15 217 26 l 217 514 l 45 514 q 34 514 26 522 q 19 529 19 540 l 19 674 q 19 685 26 692 q 34 700 45 700 l 607 700 q 618 700 626 692 q 633 685 633 674 l 633 540 q 633 529 626 522 q 618 514 607 514 l 435 514 l 435 26 q 435 15 428 8 q 420 0 409 0"],U:[736,"m 369 -10 q 276 -10 206 19 q 135 48 96 110 q 56 171 56 265 l 56 674 q 56 685 64 692 q 72 700 82 700 l 245 700 q 256 700 264 692 q 271 685 271 674 l 271 268 q 271 217 296 191 q 321 165 368 165 q 415 165 440 191 q 464 217 464 268 l 464 674 q 464 685 472 692 q 480 700 491 700 l 653 700 q 664 700 672 692 q 679 685 679 674 l 679 265 q 679 171 640 110 q 601 48 531 19 q 461 -10 369 -10"],V:[710,"m 260 0 q 241 0 230 10 q 220 20 217 31 l 20 671 q 19 675 19 678 q 19 687 26 694 q 32 700 41 700 l 196 700 q 214 700 224 690 q 234 680 237 670 l 355 253 l 473 670 q 476 680 486 690 q 496 700 514 700 l 669 700 q 678 700 684 694 q 690 687 690 678 q 690 675 689 671 l 493 31 q 490 20 480 10 q 469 0 450 0"],W:[843,"m 172 0 q 153 0 142 11 q 132 22 129 35 l 29 674 q 29 675 29 676 q 29 677 29 678 q 29 687 35 694 q 41 700 50 700 l 205 700 q 236 700 239 675 l 288 339 l 345 517 q 347 525 354 535 q 361 545 378 545 l 465 545 q 482 545 489 535 q 496 525 499 517 l 555 340 l 605 675 q 608 700 638 700 l 793 700 q 802 700 808 694 q 815 687 815 678 q 815 677 815 676 q 815 675 814 674 l 714 35 q 713 22 702 11 q 690 0 671 0 l 552 0 q 534 0 525 10 q 516 19 513 26 l 422 272 l 330 26 q 328 19 318 10 q 309 0 291 0"],X:[715,"m 27 0 q 18 0 12 6 q 6 13 6 22 q 6 24 6 26 q 7 29 9 33 l 223 358 l 28 667 q 24 673 24 678 q 24 687 30 694 q 37 700 46 700 l 227 700 q 244 700 253 691 q 262 682 265 677 l 360 525 l 459 677 q 462 682 471 691 q 480 700 497 700 l 669 700 q 678 700 684 694 q 691 687 691 678 q 691 672 688 667 l 489 360 l 706 33 q 708 29 708 26 q 709 24 709 22 q 709 13 702 6 q 696 0 688 0 l 500 0 q 484 0 474 8 q 465 17 463 22 l 353 185 l 246 22 q 244 17 235 8 q 226 0 209 0"],Y:[695,"m 266 0 q 255 0 248 8 q 240 15 240 26 l 240 232 l 12 669 q 11 671 10 674 q 9 676 9 678 q 9 687 16 694 q 22 700 31 700 l 187 700 q 205 700 214 691 q 223 682 226 677 l 348 447 l 470 677 q 472 682 482 691 q 491 700 508 700 l 665 700 q 673 700 680 694 q 686 687 686 678 q 686 676 686 674 q 685 671 684 669 l 455 232 l 455 26 q 455 15 448 8 q 440 0 429 0"],Z:[672,"m 62 0 q 52 0 44 8 q 36 15 36 26 l 36 147 q 36 161 42 170 q 48 179 51 183 l 353 524 l 72 524 q 61 524 54 532 q 46 539 46 550 l 46 674 q 46 685 54 692 q 61 700 72 700 l 598 700 q 609 700 617 692 q 625 685 625 674 l 625 555 q 625 544 621 536 q 617 527 612 521 l 323 178 l 611 178 q 622 178 630 170 q 637 163 637 152 l 637 26 q 637 15 630 8 q 622 0 611 0"],"[":[407,"m 82 -159 q 71 -159 64 -152 q 56 -144 56 -133 l 56 750 q 56 761 64 768 q 71 776 82 776 l 357 776 q 367 776 375 768 q 383 761 383 750 l 383 643 q 383 632 375 624 q 367 616 357 616 l 239 616 l 239 15 l 357 15 q 367 15 375 8 q 383 0 383 -11 l 383 -133 q 383 -144 375 -152 q 367 -159 357 -159"],"\\":[556,"m 402 -84 q 384 -84 375 -75 q 366 -66 362 -57 l 23 755 q 21 760 21 764 q 21 773 28 780 q 34 786 43 786 l 155 786 q 172 786 182 778 q 191 769 195 759 l 531 -53 q 534 -58 534 -62 q 534 -71 528 -78 q 521 -84 512 -84"],"]":[407,"m 51 -159 q 40 -159 32 -152 q 25 -144 25 -133 l 25 -11 q 25 0 32 8 q 40 15 51 15 l 169 15 l 169 616 l 51 616 q 40 616 32 624 q 25 632 25 643 l 25 750 q 25 761 32 768 q 40 776 51 776 l 325 776 q 336 776 344 768 q 351 761 351 750 l 351 -133 q 351 -144 344 -152 q 336 -159 325 -159"],"^":[478,"m 55 591 q 40 591 40 606 q 40 614 46 621 l 153 736 q 164 747 172 750 q 179 754 189 754 l 289 754 q 299 754 307 750 q 315 747 325 736 l 432 621 q 438 614 438 606 q 438 591 423 591 l 366 591 q 357 591 348 592 q 339 594 329 598 l 239 644 l 149 598 q 140 594 130 592 q 121 591 112 591"],_:[730,"m 65 -85 q 55 -85 47 -78 q 39 -70 39 -59 l 39 59 q 39 70 47 78 q 55 85 65 85 l 665 85 q 676 85 684 78 q 691 70 691 59 l 691 -59 q 691 -70 684 -78 q 676 -85 665 -85"],"`":[424,"m 241 595 q 226 595 218 600 q 209 604 201 611 l 61 726 q 56 731 56 738 q 56 758 75 758 l 234 758 q 246 758 254 754 q 261 751 271 739 l 365 624 q 370 619 370 611 q 370 595 354 595"],a:[606,"m 213 -10 q 158 -10 114 11 q 71 32 46 68 q 22 103 22 147 q 22 219 80 260 q 139 302 237 318 l 353 336 l 353 343 q 353 374 343 390 q 333 405 303 405 q 282 405 269 397 q 256 389 245 374 q 235 363 219 363 l 78 363 q 68 363 62 369 q 55 375 56 385 q 57 403 71 428 q 85 452 114 476 q 144 499 191 514 q 238 530 304 530 q 371 530 419 515 q 467 500 498 473 q 529 446 544 408 q 559 369 559 322 l 559 26 q 559 15 552 8 q 544 0 533 0 l 388 0 q 377 0 369 8 q 361 15 361 26 l 361 58 q 348 38 326 23 q 305 8 276 -1 q 248 -10 213 -10 m 271 121 q 296 121 315 132 q 334 142 344 164 q 355 186 355 219 l 355 226 l 283 212 q 246 205 231 192 q 216 179 216 162 q 216 150 223 141 q 230 132 242 126 q 255 121 271 121"],b:[646,"m 397 -10 q 343 -10 306 8 q 270 25 245 54 l 245 26 q 245 15 238 8 q 230 0 219 0 l 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 232 710 q 242 710 250 702 q 258 695 258 684 l 258 477 q 282 501 316 516 q 351 530 397 530 q 444 530 482 514 q 520 499 548 470 q 576 441 592 398 q 608 354 610 298 q 611 277 611 261 q 611 245 610 223 q 607 164 591 120 q 575 76 547 47 q 519 18 482 4 q 444 -10 397 -10 m 329 146 q 355 146 370 156 q 384 167 390 186 q 397 204 399 228 q 402 260 399 292 q 397 316 390 334 q 384 353 370 364 q 355 374 329 374 q 304 374 289 364 q 274 354 266 338 q 259 322 258 301 q 257 281 257 264 q 257 248 258 226 q 259 204 266 186 q 272 168 288 157 q 303 146 329 146"],c:[606,"m 304 -10 q 229 -10 170 16 q 110 43 74 94 q 39 146 35 219 q 34 235 34 259 q 34 283 35 300 q 39 374 74 426 q 109 477 169 504 q 229 530 304 530 q 378 530 430 509 q 483 488 516 457 q 548 426 564 395 q 580 364 581 343 q 582 332 574 324 q 565 317 555 317 l 394 317 q 383 317 377 322 q 371 327 366 337 q 356 359 343 370 q 330 380 308 380 q 277 380 262 358 q 247 337 246 295 q 244 254 246 224 q 248 181 262 160 q 277 140 308 140 q 333 140 345 150 q 357 161 366 183 q 370 193 376 198 q 383 204 394 204 l 555 204 q 565 204 574 196 q 582 188 581 177 q 580 163 570 140 q 561 116 542 90 q 522 65 490 42 q 458 19 412 4 q 366 -10 304 -10"],d:[646,"m 249 -10 q 203 -10 165 4 q 127 18 99 47 q 71 76 55 120 q 39 164 36 223 q 35 245 35 261 q 35 277 36 298 q 38 354 54 398 q 70 441 98 470 q 126 499 164 514 q 203 530 249 530 q 294 530 329 516 q 364 501 388 477 l 388 684 q 388 695 396 702 q 404 710 414 710 l 568 710 q 579 710 586 702 q 594 695 594 684 l 594 26 q 594 15 586 8 q 579 0 568 0 l 427 0 q 416 0 408 8 q 400 15 400 26 l 400 54 q 376 25 340 8 q 303 -10 249 -10 m 317 146 q 343 146 358 157 q 374 168 380 186 q 387 204 388 226 q 390 248 390 264 q 390 281 388 301 q 387 322 380 338 q 372 354 357 364 q 342 374 317 374 q 292 374 277 364 q 262 353 256 334 q 249 316 247 292 q 244 260 247 228 q 249 204 256 186 q 262 167 277 156 q 292 146 317 146"],e:[609,"m 307 -10 q 182 -10 108 54 q 35 119 33 252 q 33 256 33 262 q 33 269 33 272 q 36 355 70 412 q 103 470 164 500 q 224 530 306 530 q 398 530 458 494 q 519 457 549 396 q 579 336 579 261 l 579 233 q 579 223 571 215 q 563 207 552 207 l 244 207 q 244 207 244 205 q 244 203 244 201 q 244 177 250 158 q 257 140 271 130 q 285 119 305 119 q 318 119 327 123 q 336 127 343 134 q 350 140 355 146 q 364 155 370 158 q 375 160 387 160 l 544 160 q 553 160 560 154 q 566 148 565 139 q 564 121 548 96 q 532 70 500 46 q 469 22 420 6 q 371 -10 307 -10 m 244 319 l 368 319 l 368 321 q 368 348 361 367 q 354 386 340 396 q 326 405 306 405 q 286 405 272 396 q 258 386 251 367 q 244 348 244 321"],f:[467,"m 141 0 q 130 0 122 8 q 115 15 115 26 l 115 367 l 42 367 q 31 367 24 374 q 16 382 16 393 l 16 494 q 16 505 24 512 q 31 520 42 520 l 115 520 l 115 545 q 115 620 146 662 q 176 705 230 722 q 284 740 354 740 l 439 740 q 450 740 458 732 q 466 725 466 714 l 466 613 q 466 602 458 594 q 450 587 439 587 l 364 587 q 336 587 324 574 q 312 562 312 540 l 312 520 l 429 520 q 440 520 448 512 q 456 505 456 494 l 456 393 q 456 382 448 374 q 440 367 429 367 l 312 367 l 312 26 q 312 15 304 8 q 297 0 286 0"],g:[650,"m 326 -220 q 245 -220 192 -200 q 138 -179 106 -150 q 74 -120 60 -92 q 47 -63 46 -47 q 45 -36 53 -28 q 61 -21 72 -21 l 233 -21 q 243 -21 250 -26 q 256 -31 260 -41 q 265 -50 272 -59 q 278 -68 290 -73 q 302 -78 321 -78 q 344 -78 358 -70 q 373 -62 380 -45 q 388 -28 388 0 l 388 67 q 364 44 330 30 q 295 17 248 17 q 199 17 160 30 q 122 44 96 72 q 69 100 54 143 q 38 186 36 246 q 35 272 36 298 q 38 354 53 398 q 68 441 95 470 q 122 499 160 514 q 199 530 248 530 q 300 530 338 510 q 376 491 400 460 l 400 494 q 400 505 408 512 q 415 520 426 520 l 571 520 q 582 520 590 512 q 597 505 597 494 l 598 16 q 598 -65 564 -117 q 529 -169 468 -194 q 407 -220 326 -220 m 317 169 q 341 169 356 179 q 371 189 378 206 q 386 222 388 243 q 389 252 389 272 q 389 292 388 300 q 386 321 378 338 q 371 354 356 364 q 341 374 317 374 q 291 374 276 364 q 261 353 254 334 q 248 316 246 292 q 244 271 246 251 q 248 227 254 208 q 261 190 276 180 q 291 169 317 169"],h:[667,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 240 710 q 250 710 258 702 q 266 695 266 684 l 266 465 q 292 495 332 512 q 371 530 421 530 q 475 530 520 505 q 566 480 594 430 q 621 380 621 304 l 621 26 q 621 15 613 8 q 605 0 595 0 l 432 0 q 421 0 414 8 q 406 15 406 26 l 406 297 q 406 334 388 354 q 370 374 337 374 q 304 374 285 354 q 266 334 266 297 l 266 26 q 266 15 258 8 q 250 0 240 0"],i:[304,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 226 520 q 237 520 245 512 q 253 505 253 494 l 253 26 q 253 15 245 8 q 237 0 226 0 m 80 585 q 69 585 62 592 q 54 600 54 611 l 54 716 q 54 727 62 735 q 69 743 80 743 l 224 743 q 235 743 243 735 q 251 727 251 716 l 251 611 q 251 600 243 592 q 235 585 224 585"],j:[324,"m -36 -190 q -46 -190 -54 -182 q -62 -175 -62 -164 l -62 -63 q -62 -52 -54 -44 q -46 -37 -36 -37 l 12 -37 q 32 -37 44 -30 q 55 -22 60 -8 q 64 7 64 24 l 64 494 q 64 505 72 512 q 79 520 90 520 l 246 520 q 257 520 264 512 q 272 505 272 494 l 272 19 q 272 -50 242 -96 q 213 -143 160 -166 q 107 -190 37 -190 m 92 585 q 81 585 74 592 q 66 600 66 611 l 66 716 q 66 727 74 735 q 81 743 92 743 l 244 743 q 255 743 262 735 q 270 727 270 716 l 270 611 q 270 600 262 592 q 255 585 244 585"],k:[614,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 223 710 q 234 710 242 702 q 249 695 249 684 l 249 354 l 363 503 q 367 508 374 514 q 381 520 394 520 l 562 520 q 572 520 578 514 q 585 507 585 497 q 585 493 584 488 q 582 483 579 481 l 420 286 l 604 38 q 609 30 609 23 q 609 13 602 6 q 596 0 586 0 l 412 0 q 397 0 390 6 q 384 13 379 17 l 249 197 l 249 26 q 249 15 242 8 q 234 0 223 0"],l:[305,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 227 710 q 237 710 245 702 q 253 695 253 684 l 253 26 q 253 15 245 8 q 237 0 227 0"],m:[927,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 215 520 q 226 520 234 512 q 241 505 241 494 l 241 461 q 260 485 296 506 q 332 528 381 530 q 498 533 539 446 q 562 482 604 506 q 647 530 695 530 q 747 530 788 506 q 830 483 855 434 q 880 386 880 308 l 880 26 q 880 15 872 8 q 865 0 854 0 l 708 0 q 697 0 690 8 q 682 15 682 26 l 682 302 q 682 328 674 344 q 666 359 654 366 q 641 374 624 374 q 608 374 595 366 q 582 359 574 344 q 567 328 567 302 l 567 26 q 567 15 560 8 q 552 0 541 0 l 395 0 q 384 0 376 8 q 369 15 369 26 l 369 302 q 369 328 361 344 q 353 359 340 366 q 328 374 311 374 q 295 374 282 366 q 269 358 261 343 q 253 328 253 302 l 253 26 q 253 15 246 8 q 238 0 227 0"],n:[658,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 223 520 q 234 520 242 512 q 249 505 249 494 l 249 458 q 275 488 318 509 q 361 530 416 530 q 470 530 514 505 q 558 480 585 430 q 612 380 612 304 l 612 26 q 612 15 604 8 q 596 0 585 0 l 427 0 q 416 0 408 8 q 401 15 401 26 l 401 297 q 401 334 383 354 q 365 374 332 374 q 299 374 280 354 q 261 334 261 297 l 261 26 q 261 15 254 8 q 246 0 235 0"],o:[626,"m 313 -10 q 225 -10 164 16 q 104 42 72 92 q 40 143 36 214 q 35 235 35 260 q 35 285 36 306 q 40 378 74 428 q 108 478 168 504 q 229 530 313 530 q 397 530 458 504 q 518 478 552 428 q 586 378 590 306 q 592 285 592 260 q 592 235 590 214 q 586 143 554 92 q 522 42 462 16 q 401 -10 313 -10 m 313 131 q 350 131 364 153 q 378 175 380 219 q 381 234 381 260 q 381 286 380 301 q 378 344 364 366 q 350 389 313 389 q 277 389 263 366 q 249 344 246 301 q 245 286 245 260 q 245 234 246 219 q 249 175 263 153 q 277 131 313 131"],p:[646,"m 78 -190 q 67 -190 60 -182 q 52 -175 52 -164 l 52 494 q 52 505 60 512 q 67 520 78 520 l 219 520 q 230 520 238 512 q 245 505 245 494 l 245 461 q 269 491 306 510 q 343 530 397 530 q 444 530 482 516 q 519 502 547 474 q 575 445 591 401 q 607 357 610 298 q 611 277 611 260 q 611 243 610 221 q 608 165 592 122 q 576 79 548 50 q 520 20 482 5 q 444 -10 397 -10 q 351 -10 316 6 q 281 21 258 54 l 258 -164 q 258 -175 250 -182 q 242 -190 232 -190 m 329 146 q 355 146 370 156 q 384 167 390 186 q 397 204 399 228 q 402 260 399 292 q 397 316 390 334 q 384 353 370 364 q 355 374 329 374 q 303 374 288 363 q 272 352 266 334 q 259 316 258 294 q 257 273 257 256 q 257 240 258 219 q 259 198 266 182 q 274 166 289 156 q 304 146 329 146"],q:[646,"m 415 -190 q 404 -190 396 -182 q 388 -175 388 -164 l 388 54 q 366 21 330 6 q 295 -10 249 -10 q 203 -10 164 5 q 126 20 98 50 q 70 79 54 122 q 39 165 37 221 q 36 243 36 260 q 36 277 37 298 q 39 357 55 401 q 71 445 99 474 q 127 502 165 516 q 203 530 249 530 q 303 530 340 510 q 378 491 401 461 l 401 494 q 401 505 408 512 q 416 520 427 520 l 568 520 q 579 520 586 512 q 594 505 594 494 l 594 -164 q 594 -175 586 -182 q 579 -190 568 -190 m 317 146 q 342 146 357 156 q 372 166 380 182 q 387 198 388 219 q 390 240 390 256 q 390 273 388 294 q 387 316 380 334 q 374 352 359 363 q 344 374 317 374 q 292 374 277 364 q 262 353 256 334 q 249 316 247 292 q 244 260 247 228 q 249 204 256 186 q 262 167 277 156 q 292 146 317 146"],r:[486,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 223 520 q 234 520 242 512 q 249 505 249 494 l 249 457 q 279 486 318 503 q 356 520 402 520 l 447 520 q 458 520 466 512 q 474 505 474 494 l 474 365 q 474 354 466 346 q 458 339 447 339 l 335 339 q 299 339 280 320 q 261 301 261 265 l 261 26 q 261 15 254 8 q 246 0 235 0"],s:[572,"m 281 -10 q 213 -10 165 4 q 117 19 86 41 q 56 63 42 86 q 28 110 27 128 q 26 139 34 146 q 41 154 50 154 l 195 154 q 196 154 198 154 q 200 153 202 151 q 215 147 226 138 q 238 129 252 122 q 267 115 287 115 q 304 115 318 122 q 331 130 331 144 q 331 156 324 165 q 316 174 292 182 q 268 191 215 201 q 166 211 126 230 q 85 250 62 283 q 38 316 38 364 q 38 405 65 443 q 92 481 146 506 q 199 530 277 530 q 336 530 382 516 q 427 502 458 481 q 490 460 506 436 q 523 412 524 393 q 525 382 518 374 q 511 367 502 367 l 371 367 q 368 367 364 368 q 361 368 359 370 q 345 373 334 382 q 322 390 309 398 q 296 405 276 405 q 259 405 248 397 q 238 389 238 376 q 238 365 245 356 q 252 347 277 339 q 302 331 356 322 q 426 311 468 286 q 510 260 528 226 q 546 192 546 158 q 546 107 516 69 q 485 31 426 10 q 366 -10 281 -10"],t:[500,"m 346 0 q 278 0 226 20 q 175 40 146 86 q 118 131 118 206 l 118 367 l 39 367 q 28 367 20 374 q 13 382 13 393 l 13 494 q 13 505 20 512 q 28 520 39 520 l 118 520 l 118 684 q 118 695 126 702 q 133 710 144 710 l 289 710 q 300 710 308 702 q 315 695 315 684 l 315 520 l 441 520 q 452 520 460 512 q 467 505 467 494 l 467 393 q 467 382 460 374 q 452 367 441 367 l 315 367 l 315 223 q 315 194 327 178 q 339 161 365 161 l 449 161 q 460 161 468 154 q 475 146 475 135 l 475 26 q 475 15 468 8 q 460 0 449 0"],u:[657,"m 242 -10 q 189 -10 144 15 q 100 40 74 90 q 47 140 47 216 l 47 494 q 47 505 54 512 q 62 520 73 520 l 231 520 q 242 520 250 512 q 257 505 257 494 l 257 223 q 257 146 326 146 q 359 146 378 166 q 396 186 396 223 l 396 494 q 396 505 404 512 q 411 520 422 520 l 580 520 q 590 520 598 512 q 606 505 606 494 l 606 26 q 606 15 598 8 q 590 0 580 0 l 434 0 q 423 0 416 8 q 408 15 408 26 l 408 62 q 383 25 340 8 q 297 -10 242 -10"],v:[612,"m 240 0 q 225 0 218 8 q 211 16 206 25 l 15 489 q 14 493 14 497 q 14 506 21 513 q 28 520 37 520 l 179 520 q 193 520 200 512 q 207 505 210 498 l 306 227 l 403 498 q 406 505 413 512 q 420 520 434 520 l 575 520 q 585 520 592 513 q 598 506 598 497 q 598 493 597 489 l 407 25 q 403 16 396 8 q 388 0 373 0"],w:[853,"m 200 0 q 185 0 178 8 q 170 15 167 25 l 22 488 q 21 493 21 497 q 21 506 28 513 q 34 520 44 520 l 173 520 q 187 520 195 512 q 203 505 204 498 l 277 251 l 354 497 q 356 504 364 512 q 372 520 387 520 l 466 520 q 481 520 489 512 q 497 504 499 497 l 576 251 l 649 498 q 651 505 659 512 q 667 520 681 520 l 810 520 q 819 520 826 513 q 833 506 833 497 q 833 493 832 488 l 687 25 q 683 15 676 8 q 669 0 654 0 l 542 0 q 527 0 520 8 q 512 15 508 25 l 427 263 l 345 25 q 342 15 334 8 q 327 0 312 0"],x:[609,"m 33 0 q 23 0 16 7 q 10 14 10 23 q 10 26 11 30 q 12 34 15 38 l 179 268 l 31 482 q 29 485 28 489 q 26 493 26 497 q 26 506 33 513 q 40 520 49 520 l 202 520 q 216 520 223 514 q 230 507 233 502 l 308 393 l 383 502 q 387 507 394 514 q 400 520 414 520 l 560 520 q 569 520 576 513 q 583 506 583 498 q 583 493 582 489 q 581 485 578 482 l 427 268 l 594 38 q 597 34 598 30 q 599 26 599 23 q 599 14 592 7 q 585 0 576 0 l 416 0 q 403 0 397 6 q 391 12 387 17 l 304 133 l 218 17 q 215 12 208 6 q 202 0 189 0"],y:[617,"m 152 -190 q 143 -190 136 -184 q 130 -178 130 -169 q 130 -167 130 -164 q 131 -161 132 -157 l 212 32 l 19 487 q 17 493 17 497 q 19 506 26 513 q 32 520 41 520 l 182 520 q 197 520 204 512 q 210 505 213 498 l 311 238 l 412 498 q 416 506 423 513 q 430 520 444 520 l 584 520 q 592 520 599 514 q 606 507 606 499 q 606 493 604 487 l 322 -168 q 318 -176 310 -183 q 303 -190 289 -190"],z:[571,"m 63 0 q 52 0 44 8 q 37 15 37 26 l 37 123 q 37 134 42 142 q 46 151 53 157 l 270 369 l 71 369 q 60 369 52 377 q 45 385 45 395 l 45 494 q 45 505 52 512 q 60 520 71 520 l 493 520 q 504 520 512 512 q 519 505 519 494 l 519 388 q 519 380 516 372 q 512 365 505 359 l 296 151 l 514 151 q 525 151 532 143 q 540 135 540 125 l 540 26 q 540 15 532 8 q 525 0 514 0"],"{":[450,"m 399 -158 q 341 -157 287 -140 q 233 -122 190 -86 q 148 -51 124 3 q 99 57 99 131 q 99 168 86 197 q 74 226 45 239 l 30 246 q 2 259 2 287 l 2 331 q 2 359 30 372 l 45 379 q 74 392 86 422 q 99 451 99 487 q 99 561 124 615 q 148 669 190 704 q 232 739 286 757 q 339 775 397 776 l 404 776 q 413 776 420 770 q 426 763 426 754 l 426 640 q 426 631 420 625 q 414 619 406 618 l 403 618 q 364 614 337 599 q 310 584 296 554 q 281 524 281 474 q 281 410 260 366 q 238 321 208 309 q 228 301 244 276 q 261 252 271 218 q 281 184 281 144 q 281 96 295 66 q 309 35 336 20 q 363 5 401 1 l 406 0 q 414 -1 420 -7 q 426 -13 426 -22 l 426 -136 q 426 -145 420 -152 q 413 -158 404 -158"],"|":[278,"m 83 -208 q 72 -208 64 -200 q 57 -193 57 -182 l 57 870 q 57 881 64 888 q 72 896 83 896 l 195 896 q 206 896 214 888 q 221 881 221 870 l 221 -182 q 221 -193 214 -200 q 206 -208 195 -208"],"}":[450,"m 51 776 q 110 775 164 758 q 217 740 260 704 q 302 669 326 615 q 350 561 350 487 q 350 450 363 421 q 376 392 405 378 l 420 372 q 448 359 448 331 l 448 287 q 448 259 420 246 l 405 239 q 376 226 363 196 q 350 167 350 131 q 350 57 326 3 q 302 -51 260 -86 q 218 -122 164 -140 q 111 -157 52 -158 l 46 -158 q 37 -158 30 -152 q 24 -145 24 -136 l 24 -22 q 24 -13 30 -7 q 36 -1 43 0 l 47 0 q 86 4 113 19 q 140 34 154 64 q 168 95 168 144 q 168 208 190 252 q 212 296 242 309 q 222 318 205 342 q 188 365 178 400 q 168 434 168 474 q 168 523 154 553 q 140 583 114 598 q 87 614 48 617 l 43 618 q 36 619 30 625 q 24 631 24 640 l 24 754 q 24 763 30 770 q 37 776 46 776"],"~":[552,"m 76 202 q 63 202 59 210 q 55 219 55 236 l 55 328 q 55 348 69 365 q 83 382 108 392 q 132 403 165 403 q 201 403 228 396 q 255 390 279 382 q 303 375 329 368 q 355 362 389 362 q 413 362 432 372 q 450 382 458 389 q 462 392 466 394 q 470 397 477 397 q 489 397 494 389 q 498 381 498 364 l 498 272 q 498 252 484 235 q 470 218 445 208 q 420 197 388 197 q 352 197 325 203 q 298 209 274 217 q 250 225 224 231 q 198 237 164 237 q 140 237 122 228 q 104 218 95 211 q 91 208 86 206 q 82 203 76 202"]};var pu=self.postMessage.bind(self),b2=new Set(["Object","Function","Array","Number","parseFloat","parseInt","Infinity","NaN","undefined","Boolean","String","Symbol","Date","Promise","RegExp","Error","AggregateError","EvalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError","globalThis","JSON","Math","Intl","ArrayBuffer","Uint8Array","Int8Array","Uint16Array","Int16Array","Uint32Array","Int32Array","Float32Array","Float64Array","Uint8ClampedArray","BigUint64Array","BigInt64Array","DataView","Map","BigInt","Set","WeakMap","WeakSet","WeakRef","Proxy","Reflect","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape","isFinite","isNaN","eval","Iterator","FinalizationRegistry","self","constructor","onmessage","onerror","console","performance","SharedArrayBuffer","Atomics","SuppressedError","DisposableStack","AsyncDisposableStack","Float16Array","Temporal"]);for(let o=self;o&&o!==Object.prototype;o=Object.getPrototypeOf(o))for(let t of Object.getOwnPropertyNames(o))if(!b2.has(t)){try{delete o[t]}catch{}if(t in self)try{Object.defineProperty(self,t,{value:void 0,configurable:!1,writable:!1})}catch{}}var du=6e4,it=(o,t)=>o==null?t:(()=>{let e=+o;if(!Number.isFinite(e))throw new Error("A size or position is not a number");return e})(),Aa=class extends Error{};function w2(o,t,e){let n=[],i=[],s=new ot().clone(),a="main",l=!1,c=0,h=n,d=new Set,m=q=>{!q.label||d.has(q.label)||(d.add(q.label),i.push(q))},g=(q,P)=>Object.hasOwn(t,q)?t[q]:P,x=(q,P)=>{q.index&&(q=q.toNonIndexed()),P&&(q=kd(q,P));for(let D of Object.keys(q.attributes))["position","normal"].includes(D)||q.deleteAttribute(D);if(c+=q.attributes.position.count/3,c>du*3)throw new Aa("Too many triangles. The limit is 60,000 per part");if(q.applyMatrix4(s),s.determinant()<0)for(let D of["position","normal"]){let V=q.attributes[D].array;for(let F=0;F<V.length;F+=9)for(let O=0;O<3;O++)[V[F+3+O],V[F+6+O]]=[V[F+6+O],V[F+3+O]]}q.computeBoundingBox(),h.push({geo:q,mat:a,soft:l,box:q.boundingBox.clone()})},y=(q,P,D)=>{let V=new bt;V.setAttribute("position",new mt(q,3)),V=fs(V,1e-5),V.computeVertexNormals(),S(D,()=>x(V,P||.001))},S=(q,P)=>{let D=s;s=s.clone().multiply(q);try{P()}finally{s=D}},w=q=>q*Math.PI/180,v=(q=0,P=0,D=0,V=0,F=0,O=0,k=1)=>new ot().compose(new C(it(q,0),it(P,0),it(D,0)),new ve().setFromEuler(new yn(w(it(F,0)),w(it(O,0)),w(it(V,0)),"ZXY")),new C().setScalar(it(k,1))),p={x:new ot().makeRotationY(Math.PI/2),y:new ot().makeRotationX(-Math.PI/2),z:new ot},u=new ot().makeRotationX(Math.PI/2),_=q=>{if(!Array.isArray(q)||q.length<3)throw new Error("A shape needs at least 3 points");return q.map(P=>new Y(it(P[0],0),it(P[1],0)))},f=q=>{let P=new sn,D=it(q.x,0),V=it(q.z,0),F=it(q.width,1),O=it(q.height,1);if(q.points)return P.setFromPoints(_(q.points).map(k=>k.add(new Y(D,V)))),P;if(q.radius){let k=it(q.sides,32),K=Array.from({length:k},(tt,W)=>{let z=W/k*Math.PI*2+w(it(q.turn,0));return new Y(D+Math.cos(z)*q.radius,V+Math.sin(z)*q.radius)});return P.setFromPoints(K),P}if(P.moveTo(D-F/2,V),P.lineTo(D+F/2,V),q.arch){let k=F/2;P.lineTo(D+k,V+Math.max(0,O-k)),P.absarc(D,V+Math.max(0,O-k),k,0,Math.PI,!1)}else P.lineTo(D+F/2,V+O),P.lineTo(D-F/2,V+O);return P.closePath(),P},I=(q,P,D=0)=>new Ii(q,{depth:Math.max(.001,P-D*2),bevelEnabled:D>0,bevelSize:D,bevelOffset:-D,bevelThickness:D,bevelSegments:2,curveSegments:14}).translate(0,0,D),T=q=>{let P=[],D=[];for(let{geo:O}of q)P.push(O.attributes.position.array),D.push(O.attributes.normal.array);let V=O=>{let k=new Float32Array(O.reduce((tt,W)=>tt+W.length,0)),K=0;for(let tt of O)k.set(tt,K),K+=tt.length;return k},F=new bt;return F.setAttribute("position",new Mt(V(P),3)),F.setAttribute("normal",new Mt(V(D),3)),F.setAttribute("uv",new Mt(new Float32Array(F.attributes.position.count*2),2)),F},b=q=>{let P=h,D=[];h=D;try{q()}finally{h=P}return D},M=q=>(P,D)=>{let V=b(P),F=b(D);if(!V.length)return;if(!F.length){h.push(...q===3?[]:V);return}let O=new wa;O.attributes=["position","normal","uv"],O.useGroups=!1;let k=F.map(K=>{let tt=new qn(T([K]));return tt.updateMatrixWorld(),tt});for(let K of V){let tt=new qn(T([K]));tt.updateMatrixWorld();for(let B of k)tt=O.evaluate(tt,B,q),tt.updateMatrixWorld();let W=tt.geometry.index?tt.geometry.toNonIndexed():tt.geometry;if(!W.attributes.position.count)continue;let z=Number.isFinite(W.drawRange.count)?W.drawRange.count:W.attributes.position.count,U=new bt;for(let B of["position","normal"])U.setAttribute(B,new Mt(W.attributes[B].array.slice(0,z*3),3));if(U.computeBoundingBox(),c+=z/3,c>du*3)throw new Aa("Too many triangles. The limit is 60,000 per part");h.push({...K,geo:U,box:U.boundingBox.clone()})}},E={param(q,P,D=0,V=P*3||10,F=.1){return m({kind:"number",label:q,value:P,min:D,max:V,step:F}),Math.min(V,Math.max(D,it(g(q,P),P)))},toggle(q,P=!0){return m({kind:"toggle",label:q,value:!!P}),!!g(q,P)},choice(q,P,D){m({kind:"choice",label:q,value:P,options:D});let V=g(q,P);return D.includes(V)?V:P},text(q,P=""){return m({kind:"text",label:q,value:P}),String(g(q,P)).slice(0,80)},color(q,P="#ffffff"){m({kind:"color",label:q,value:P});let D=String(g(q,P));return/^#[0-9a-f]{6}$/i.test(D)?D:P},use(q){a=String(q)},glow:q=>"glow:"+q,glass:q=>q?"glass:"+q:"glass",image:(q=1)=>"image:"+q,main:"main",images:e,soft(q){let P=l;l=!0;try{q()}finally{l=P}},box(q=1,P=q,D=q,V=0,F=0,O=0,k={}){q=it(q,1),P=it(P,q),D=it(D,q);let K=Math.min(it(k.bevel,0),q/2.01,P/2.01,D/2.01),tt=K?I(new on().setFromPoints(_([[-q/2,-P/2],[q/2,-P/2],[q/2,P/2],[-q/2,P/2]])),D,K):new Sn(q,P,D).translate(0,0,D/2);S(v(V,F,O,k.turn,k.tilt,k.roll),()=>x(tt,K?.6:0))},cylinder(q=.5,P=1,D=0,V=0,F=0,O={}){let k=new xr(it(O.top,q),it(q,.5),it(P,1),Math.max(3,Math.min(96,it(O.sides,28))),1,!!O.open).rotateX(Math.PI/2).translate(0,0,P/2);S(v(D,V,F,O.turn,O.tilt,O.roll).multiply(p[O.axis||"z"]),()=>x(k,it(O.sides,28)<9?0:.7))},sphere(q=.5,P=0,D=0,V=0,F={}){S(v(P,D,V).scale(new C(...F.stretch||[1,1,1])),()=>x(new Rr(it(q,.5),it(F.sides,28),Math.ceil(it(F.sides,28)/2)).rotateX(Math.PI/2)))},ring(q=1,P=.05,D=0,V=0,F=0,O={}){S(v(D,V,F,O.turn,O.tilt,O.roll).multiply(p[O.axis||"z"]),()=>x(new Ir(it(q,1),it(P,.05),10,it(O.sides,48),w(it(O.arc,360)))))},pipe(q,P=.05,D={}){let V=q.map(O=>new C(...O.map(k=>it(k,0))));if(V.length<2)throw new Error("A pipe needs at least 2 points");let F=D.smooth?new Ti(V,!!D.closed,"centripetal"):(()=>{let O=new Ei,k=D.closed?[...V,V[0]]:V;for(let K=1;K<k.length;K++)O.add(new Ai(k[K-1],k[K]));return O})();D.smooth?x(new Cr(F,Math.min(400,it(D.steps,V.length*8)),it(P,.05),it(D.sides,10),!!D.closed)):F.curves.forEach(O=>{let k=O.v2.clone().sub(O.v1),K=k.length();K<1e-5||S(new ot().compose(O.v1,new ve().setFromUnitVectors(new C(0,0,1),k.normalize()),new C(1,1,1)),()=>x(new gr(it(P,.05),K,4,it(D.sides,10)).rotateX(Math.PI/2).translate(0,0,K/2)))})},plate(q,P=.1,D={}){let V=new on().setFromPoints(_(q));for(let F of D.holes||[])V.holes.push(f({...F,z:F.y??F.z}));S(v(D.x,D.y,D.z,D.turn,D.tilt,D.roll),()=>x(I(V,it(P,.1),it(D.bevel,0)),.6))},wall(q={}){let P=it(q.width,4),D=it(q.height,3.2),V=it(q.depth,.23),F=new on;q.points?F.setFromPoints(_(q.points)):(F.moveTo(-P/2,0),F.lineTo(P/2,0),F.lineTo(P/2,D),F.lineTo(-P/2,D),F.closePath());for(let O of q.holes||[])F.holes.push(f(O));S(v(q.x,q.y,q.z,q.turn).multiply(u).multiply(new ot().makeTranslation(0,0,-V/2)),()=>x(I(F,V,it(q.bevel,0)),.6))},lathe(q,P={}){S(v(P.x,P.y,P.z),()=>x(new Er(_([...q]).map(D=>new Y(Math.max(0,D.x),D.y)),it(P.sides,36),0,w(it(P.arc,360))).rotateX(Math.PI/2),.7))},pad(q=1,P=q,D=q,V=0,F=0,O=0,k={}){let K=Math.min(it(k.radius,Math.min(q,P,D)*.3),q/2.01,P/2.01,D/2.01);S(v(V,F,O,k.turn,k.tilt,k.roll),()=>x(new Ta(it(q,1),it(P,q),it(D,q),it(k.steps,3),K).translate(0,0,D/2)))},rock(q=.5,P=0,D=0,V=0,F={}){let O=fs(new Ar(1,Math.min(5,it(F.detail,3))).deleteAttribute("uv").deleteAttribute("normal")),k=O.attributes.position,K=it(F.seed,1)*7.31,tt=it(F.rough,.3),W=new C;for(let z=0;z<k.count;z++){W.fromBufferAttribute(k,z);let U=Math.sin(W.x*2.1+K)*Math.cos(W.y*2.7-K*1.7)+.5*Math.sin(W.z*4.3+K*2.3+W.x*3)+.3*Math.sin(W.y*8.1+K*3.1)*Math.cos(W.x*7.7+W.z*5);W.multiplyScalar(q*(1+U*tt*.6)),k.setXYZ(z,W.x,W.y,W.z)}O.computeVertexNormals(),S(v(P,D,V,F.turn,F.tilt,F.roll).scale(new C(...F.stretch||[1,1,1])),()=>x(O,it(F.crease,.5)))},sweep(q,P,D={}){let V=_(q),F=P.map(B=>new C(...B.map(G=>it(G,0)))),O=F.length,k=[],K=[];if(O<2)throw new Error("A path needs at least 2 points");qe.area(V)<0&&V.reverse();let tt=(B,G)=>F[G].clone().sub(F[B]).setZ(0).normalize(),W=F.map((B,G)=>{let $=G>0||D.closed?tt((G+O-1)%O,G):tt(0,1),et=G<O-1||D.closed?tt(G,(G+1)%O):$,j=$.clone().add(et).normalize(),ct=new C(j.y,-j.x,0).divideScalar(Math.max(.25,j.dot($)));return V.map(lt=>B.clone().addScaledVector(ct,lt.x).add(new C(0,0,lt.y)))}),z=(...B)=>B.forEach(G=>k.push(G.x,G.y,G.z)),U=V.length;for(let B=0;B<(D.closed?O:O-1);B++){let G=W[B],$=W[(B+1)%O];for(let et=0;et<U;et++){let j=(et+1)%U;z(G[et],$[j],G[j]),z(G[et],$[et],$[j])}}if(!D.closed)for(let B of qe.triangulateShape(V,[]))z(...B.map(G=>W[0][G])),z(...B.map(G=>W[O-1][G]).reverse());y(k,it(D.crease,.6),v(D.x,D.y,D.z))},surface(q,P,D,V={}){let F=Math.min(80,Math.max(1,Math.round(it(V.steps,24)))),O=Math.min(80,Math.max(1,Math.round(it(V.rows,F)))),k=it(V.base,0),K=[],tt=[],W=(U,B,G)=>[q*(U/F-.5),P*(B/O-.5),G??K[B][U]];for(let U=0;U<=O;U++)K.push(Array.from({length:F+1},(B,G)=>it(D(q*(G/F-.5),P*(U/O-.5)),0)));let z=(U,B,G,$)=>tt.push(...U,...B,...G,...U,...G,...$);for(let U=0;U<O;U++)for(let B=0;B<F;B++)z(W(B,U),W(B+1,U),W(B+1,U+1),W(B,U+1));for(let U=0;U<F;U++)z(W(U,0,k),W(U+1,0,k),W(U+1,0),W(U,0)),z(W(U+1,O,k),W(U,O,k),W(U,O),W(U+1,O));for(let U=0;U<O;U++)z(W(0,U+1,k),W(0,U,k),W(0,U),W(0,U+1)),z(W(F,U,k),W(F,U+1,k),W(F,U+1),W(F,U));y(tt,it(V.crease,.5),v(V.x,V.y,V.z,V.turn))},mesh(q,P,D={}){let V=[];for(let F of P)for(let O=1;O<F.length-1;O++)for(let k of[F[0],F[O],F[O+1]]){if(!q[k])throw new Error("A face uses point "+k+", which does not exist");V.push(...q[k].map(K=>it(K,0)))}y(V,it(D.crease,0),v(D.x,D.y,D.z,D.turn))},loft(q,P={}){let D=Math.max(3,Math.min(64,it(P.sides,28))),V=[],F=q.map(k=>{let[K,tt,W=tt,z=0,U=0,B=it(P.round,1)]=k,G=.12+.88*B;return Array.from({length:D},($,et)=>{let j=(et+.5)/D*Math.PI*2,ct=Math.cos(j),lt=Math.sin(j);return[z+Math.sign(ct)*Math.abs(ct)**G*tt/2,U+Math.sign(lt)*Math.abs(lt)**G*W/2,K]})});for(let k=0;k<F.length-1;k++)for(let K=0;K<D;K++){let tt=(K+1)%D,W=F[k],z=F[k+1];V.push(...W[K],...W[tt],...z[tt],...W[K],...z[tt],...z[K])}let O=(k,K)=>{let tt=k.reduce((W,z)=>W.map((U,B)=>U+z[B]/D),[0,0,0]);for(let W=0;W<D;W++){let z=(W+1)%D;V.push(...tt,...K?k[W]:k[z],...K?k[z]:k[W])}};P.open||(O(F[0],!1),O(F.at(-1),!0)),y(V,it(P.crease,.7),v(P.x,P.y,P.z,P.turn,P.tilt,P.roll))},write(q,P={}){q=String(q),/[\u0590-\u05ff]/.test(q)&&(q=q.split(/([\u0590-\u05ff\s.,!?-]+)/).reverse().map(W=>/[\u0590-\u05ff]/.test(W)?[...W].reverse().join(""):W).join(""));let D=it(P.size,1),V=D/700,F=it(P.depth,.1),O=it(P.gap,0)*1e3,k=0,K=[];for(let W of q){let z=fu[W]||fu["?"],U=new Pr,B=z[1].split(" ");for(let G=0;G<B.length;){let $=et=>+B[G+et];switch(B[G]){case"m":U.moveTo(k+$(1),$(2)),G+=3;break;case"l":U.lineTo(k+$(1),$(2)),G+=3;break;case"q":U.quadraticCurveTo(k+$(1),$(2),k+$(3),$(4)),G+=5;break;case"b":U.bezierCurveTo(k+$(1),$(2),k+$(3),$(4),k+$(5),$(6)),G+=7;break;default:G++}}K.push(...U.toShapes()),k+=z[0]+O}if(!K.length)return 0;let tt=new Ii(K,{depth:F/V,bevelEnabled:!1,curveSegments:5}).translate(-(P.align==="left"?0:P.align==="right"?k:k/2),0,-F/V/2).scale(V,V,V);return S(v(P.x,P.y,P.z,P.turn,P.tilt).multiply(P.flat?new ot:u),()=>x(tt,.6)),k*V},at(q,P,D,V,F){if(typeof q=="object")return S(v(q.x,q.y,q.z,q.turn,q.tilt,q.roll,q.scale),P);F??=typeof V=="function"?V:D,S(v(q,P,typeof D=="number"?D:0,typeof V=="number"?V:0),F)},times(q,P){for(let D=0;D<Math.min(2e3,Math.floor(it(q,0)));D++)P(D,q)},around(q,P,D){for(let V=0;V<Math.min(720,Math.floor(it(q,0)));V++){let F=V/q*360;S(v(Math.cos(w(F))*P,Math.sin(w(F))*P,0,F),()=>D(V,F))}},mirror(q,P){P(),S(new ot().makeScale(q==="x"?-1:1,q==="y"?-1:1,q==="z"?-1:1),P)},carve:M(1),overlap:M(3),random(q=1){let P=it(q,1)*2654435761>>>0;return(D=0,V=1)=>{P=P+1831565813>>>0;let F=Math.imul(P^P>>>15,1|P);return F=F+Math.imul(F^F>>>7,61|F)^F,D+((F^F>>>14)>>>0)/4294967296*(V-D)}},sin:q=>Math.sin(w(q)),cos:q=>Math.cos(w(q))},A=Object.keys(E);if(new Function(...A,`"use strict";
`+o)(...A.map(q=>E[q])),!n.length)throw new Error("The code did not create any shape");let R=n.reduce((q,P)=>q+P.geo.attributes.position.count/3,0);if(R>du)throw new Error("Too many triangles. The limit is 60,000 per part");let N=new pt;n.forEach(q=>N.union(q.box));let L=N.getSize(new C);if(Math.max(L.x,L.y,L.z)>200)throw new Error("The part is larger than 200 meters");let H=new Map;for(let q of n)H.has(q.mat)||H.set(q.mat,[]),H.get(q.mat).push(q);let X=[];for(let[q,P]of H){let D=q.startsWith("image:"),V=[],F=[],O=[];for(let{geo:K,box:tt}of P){let W=K.attributes.position.array,z=K.attributes.normal.array,U=tt.getSize(new C);for(let B=0;B<W.length;B+=9){let G=[W[B+3]-W[B],W[B+4]-W[B+1],W[B+5]-W[B+2]],$=[W[B+6]-W[B],W[B+7]-W[B+1],W[B+8]-W[B+2]],et=[G[1]*$[2]-G[2]*$[1],G[2]*$[0]-G[0]*$[2],G[0]*$[1]-G[1]*$[0]],j=et.map(Math.abs);if(Math.hypot(...et)<1e-10)continue;let lt=j[2]>=j[0]&&j[2]>=j[1]?2:j[0]>j[1]?0:1;for(let ut=0;ut<9;ut+=3){let Ft=W[B+ut],_t=W[B+ut+1],dt=W[B+ut+2];V.push(Ft,_t,dt),F.push(z[B+ut],z[B+ut+1],z[B+ut+2]);let gt=lt===2?[Ft,_t,tt.min.x,tt.min.y,U.x,U.y,1]:lt===0?[_t,dt,tt.min.y,tt.min.z,U.y,U.z,Math.sign(et[0])||1]:[Ft,dt,tt.min.x,tt.min.z,U.x,U.z,-Math.sign(et[1])||1],At=D?(gt[0]-gt[2])/(gt[4]||1):gt[0]/2*gt[6];D&&gt[6]<0&&(At=1-At),O.push(At,D?1-(gt[1]-gt[3])/(gt[5]||1):-gt[1]/2)}}}let k=new bt;if(k.setAttribute("position",new mt(V,3)),k.setAttribute("normal",new mt(F,3)),k.setAttribute("uv",new mt(O,2)),k=fs(k,1e-4),k.attributes.position.count>65e3)throw new Error("Too many points in one material. Use fewer sides");k.index.count&&X.push({mat:q,position:k.attributes.position.array,normal:k.attributes.normal.array,uv:k.attributes.uv.array,index:new Uint16Array(k.index.array)})}let J=n.filter(q=>!q.soft),Z=J.reduce((q,P)=>q+P.geo.attributes.position.count/3,0),st=new bt,Q=[];for(let q of J)if(Z<=6e3)Q.push(...q.geo.attributes.position.array);else{let P=q.box.getSize(new C),D=q.box.getCenter(new C);Q.push(...new Sn(Math.max(.02,P.x),Math.max(.02,P.y),Math.max(.02,P.z)).translate(D.x,D.y,D.z).toNonIndexed().attributes.position.array)}st.setAttribute("position",new mt(Q,3)),Q.length&&(st=fs(st,.001));let nt=[];if(Q.length)for(let q=0,P=st.index.array;q<P.length;q+=3)P[q]!==P[q+1]&&P[q+1]!==P[q+2]&&P[q]!==P[q+2]&&nt.push(P[q],P[q+1],P[q+2]);let at=Q.length&&st.attributes.position.count<32767&&nt.length/3<32767;return{parts:X,solid:at?{position:new Float32Array(st.attributes.position.array),index:new Uint32Array(nt)}:null,fields:i,min:N.min.toArray(),max:N.max.toArray(),tris:Math.round(R)}}self.onmessage=o=>{let{id:t,code:e,values:n,images:i}=o.data;try{let r=w2(String(e),n||{},i||0),s=[...r.parts.flatMap(a=>[a.position.buffer,a.normal.buffer,a.uv.buffer,a.index.buffer])];pu({id:t,ok:r},[...new Set(s)])}catch(r){let s=String(r?.stack||"").match(/<anonymous>:(\d+):(\d+)/)||String(r?.stack||"").match(/Function:(\d+):(\d+)/);pu({id:t,error:String(r?.message||r),line:s?Math.max(1,s[1]-3):0,column:s?+s[2]:0,syntax:r instanceof SyntaxError})}};pu({ready:!0});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
