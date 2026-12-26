var Fd=Object.defineProperty;var hu=(o,t)=>{for(var e in t)Fd(o,e,{get:t[e],enumerable:!0})};var Qu=1;var ju=3,bn=0,Ii=1,qr=2;var th=1;var eh=100;var nh=204,ih=205;var Qa=0,ja=1,tl=2,Ws=3,el=4,nl=5,il=6,rl=7,Sl=0,rh=1,sh=2;var Ml=1,bl=2,Tl=3,wl=4,Al=5,El=6,Rl=7;var Il=300;var oh=302;var sl=1e3,lr=1001,ol=1002,qe=1003;var ah=1006;var lh=1008;var Pr=1009,xo=1010,Cl=1011,ql=1012,Ci=1013,sn=1014,ye=1015;var We=1023;var Pl=1028,_o=1029,Ll=1030,Lr=1031;var Dr=1033;var fr=2300,Xs=2301,ks=2302,al=2303,ll=2400,cl=2401,ul=2402;var Dl="",_e="srgb",hl="srgb-linear",fl="linear",Gs="srgb";var Hs=7680;var ch=519;var uh=35044;var pn=2e3,Ys=2001;function Od(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function fu(o,t){let e=o.length;for(o.push(t);e>0;){let n=e-1>>1;if(o[n]<=t)break;o[e]=o[n],e=n}o[e]=t}function du(o){let t=o[0],e=o.pop(),n=o.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&o[r+1]<o[r]&&r++,!(o[r]>=e));)o[i]=o[r],i=r;return o[i]=e,t}var zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zd.Float16Array=Float16Array);function Vd(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function dl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var pu={},Zs=null;function hh(o){let t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Bt(...o){o=hh(o);let t="THREE."+o.shift();if(Zs)Zs("warn",t,...o);else{let e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function Pt(...o){o=hh(o);let t="THREE."+o.shift();if(Zs)Zs("error",t,...o);else{let e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function mn(...o){let t=o.join(" ");t in pu||(pu[t]=!0,Bt(...o))}var kd={[Qa]:Qa,[tl]:il,[el]:el,[Ws]:nl,[ja]:ja,[il]:tl,[rl]:rl,[nl]:Ws},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var S2=Math.PI/180,Gd=180/Math.PI;function qi(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[o&255]+Jt[o>>8&255]+Jt[o>>16&255]+Jt[o>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[e&63|128]+Jt[e>>8&255]+"-"+Jt[e>>16&255]+Jt[e>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function dt(o,t,e){return Math.max(t,Math.min(e,o))}function Hd(o,t){return(o%t+t)%t}function ba(o,t,e){return(1-e)*o+e*t}function Nl(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/e,-1)}function Xd(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*e)}var X=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=dt(this.x,t.x,e.x),this.y=dt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=dt(this.x,t,e),this.y=dt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],p=r[s+0],g=r[s+1],x=r[s+2],y=r[s+3];if(d!==y||l!==p||c!==g||u!==x){let v=l*p+c*g+u*x+d*y;v<0&&(p=-p,g=-g,x=-x,y=-y,v=-v);let T=1-a;if(v<.9995){let M=Math.acos(v),m=Math.sin(M);T=Math.sin(T*M)/m,a=Math.sin(a*M)/m,l=l*T+p*a,c=c*T+g*a,u=u*T+x*a,d=d*T+y*a}else{l=l*T+p*a,c=c*T+g*a,u=u*T+x*a,d=d*T+y*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,s){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[s],p=r[s+1],g=r[s+2],x=r[s+3];return t[e]=a*x+u*d+l*g-c*p,t[e+1]=l*x+u*p+c*d-a*g,t[e+2]=c*x+u*g+a*p-l*d,t[e+3]=u*x-a*d-l*p-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),p=l(n/2),g=l(i/2),x=l(r/2);switch(s){case"XYZ":this._x=p*u*d+c*g*x,this._y=c*g*d-p*u*x,this._z=c*u*x+p*g*d,this._w=c*u*d-p*g*x;break;case"YXZ":this._x=p*u*d+c*g*x,this._y=c*g*d-p*u*x,this._z=c*u*x-p*g*d,this._w=c*u*d+p*g*x;break;case"ZXY":this._x=p*u*d-c*g*x,this._y=c*g*d+p*u*x,this._z=c*u*x+p*g*d,this._w=c*u*d-p*g*x;break;case"ZYX":this._x=p*u*d-c*g*x,this._y=c*g*d+p*u*x,this._z=c*u*x-p*g*d,this._w=c*u*d+p*g*x;break;case"YZX":this._x=p*u*d+c*g*x,this._y=c*g*d+p*u*x,this._z=c*u*x-p*g*d,this._w=c*u*d-p*g*x;break;case"XZY":this._x=p*u*d-c*g*x,this._y=c*g*d-p*u*x,this._z=c*u*x+p*g*d,this._w=c*u*d+p*g*x;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=n+a+d;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(s-i)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(u-l)/g,this._x=.25*g,this._y=(i+s)/g,this._z=(r+c)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-c)/g,this._x=(i+s)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(s-i)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+s*a+i*c-r*l,this._y=i*u+s*l+r*a-n*c,this._z=r*u+s*c+n*l-i*a,this._w=s*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,s=-s,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+s*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,l=t.w,c=2*(s*i-a*n),u=2*(a*e-r*i),d=2*(r*n-s*e);return this.x=e+l*c+s*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=dt(this.x,t.x,e.x),this.y=dt(this.y,t.y,e.y),this.z=dt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=dt(this.x,t,e),this.y=dt(this.y,t,e),this.z=dt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*s-n*l,this.z=n*a-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new C,mu=new ve,ft=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,l,c)}set(t,e,n,i,r,s,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],g=n[5],x=n[8],y=i[0],v=i[3],T=i[6],M=i[1],m=i[4],h=i[7],_=i[2],f=i[5],I=i[8];return r[0]=s*y+a*M+l*_,r[3]=s*v+a*m+l*f,r[6]=s*T+a*h+l*I,r[1]=c*y+u*M+d*_,r[4]=c*v+u*m+d*f,r[7]=c*T+u*h+d*I,r[2]=p*y+g*M+x*_,r[5]=p*v+g*m+x*f,r[8]=p*T+g*h+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*s*u-e*a*c-n*r*u+n*a*l+i*r*c-i*s*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*s-a*c,p=a*l-u*r,g=c*r-s*l,x=e*d+n*p+i*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(i*c-u*n)*y,t[2]=(a*n-i*s)*y,t[3]=p*y,t[4]=(u*e-i*l)*y,t[5]=(i*r-a*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(s*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*a)+s+t,-i*c,i*l,-i*(-c*s+l*a)+a+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wa.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wa.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wa=new ft,gu=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let o={enabled:!0,workingColorSpace:hl,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===Gs&&(i.r=en(i.r),i.g=en(i.g),i.b=en(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Gs&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dl?fl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[hl]:{primaries:t,whitePoint:n,transfer:fl,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),o}var ue=Yd();function en(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function fi(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var jn,Js=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jn===void 0&&(jn=dl("canvas")),jn.width=t.width,jn.height=t.height;let i=jn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=jn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=en(r[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(en(e[n]/255)*255):e[n]=en(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(Aa(i[s].image)):r.push(Aa(i[s]))}else r=Aa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Aa(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Js.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Jd=0,Ea=new C,Bn=class o extends xn{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=lr,i=lr,r=ah,s=lh,a=We,l=Pr,c=o.DEFAULT_ANISOTROPY,u=Dl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=qi(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sl:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sl:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Il;Bn.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=dt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],g=l[5],x=l[9],y=l[2],v=l[6],T=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-y)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+y)<.1&&Math.abs(x+v)<.1&&Math.abs(c+g+T-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(c+1)/2,h=(g+1)/2,_=(T+1)/2,f=(u+p)/4,I=(d+y)/4,E=(x+v)/4;return m>h&&m>_?m<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(m),i=f/n,r=I/n):h>_?h<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(h),n=f/i,r=E/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=I/r,i=E/r),this.set(n,i,r,e),this}let M=Math.sqrt((v-x)*(v-x)+(d-y)*(d-y)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(v-x)/M,this.y=(d-y)/M,this.z=(p-u)/M,this.w=Math.acos((c+g+T-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=dt(this.x,t.x,e.x),this.y=dt(this.y,t.y,e.y),this.z=dt(this.z,t.z,e.z),this.w=dt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=dt(this.x,t,e),this.y=dt(this.y,t,e),this.z=dt(this.z,t,e),this.w=dt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var rt=class o{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,s,a,l,c,u,d,p,g,x,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,a,l,c,u,d,p,g,x,y,v)}set(t,e,n,i,r,s,a,l,c,u,d,p,g,x,y,v){let T=this.elements;return T[0]=t,T[4]=e,T[8]=n,T[12]=i,T[1]=r,T[5]=s,T[9]=a,T[13]=l,T[2]=c,T[6]=u,T[10]=d,T[14]=p,T[3]=g,T[7]=x,T[11]=y,T[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ti.setFromMatrixColumn(t,0).length(),r=1/ti.setFromMatrixColumn(t,1).length(),s=1/ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=s*u,g=s*d,x=a*u,y=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=g+x*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=x+g*c,e[10]=s*l}else if(t.order==="YXZ"){let p=l*u,g=l*d,x=c*u,y=c*d;e[0]=p+y*a,e[4]=x*a-g,e[8]=s*c,e[1]=s*d,e[5]=s*u,e[9]=-a,e[2]=g*a-x,e[6]=y+p*a,e[10]=s*l}else if(t.order==="ZXY"){let p=l*u,g=l*d,x=c*u,y=c*d;e[0]=p-y*a,e[4]=-s*d,e[8]=x+g*a,e[1]=g+x*a,e[5]=s*u,e[9]=y-p*a,e[2]=-s*c,e[6]=a,e[10]=s*l}else if(t.order==="ZYX"){let p=s*u,g=s*d,x=a*u,y=a*d;e[0]=l*u,e[4]=x*c-g,e[8]=p*c+y,e[1]=l*d,e[5]=y*c+p,e[9]=g*c-x,e[2]=-c,e[6]=a*l,e[10]=s*l}else if(t.order==="YZX"){let p=s*l,g=s*c,x=a*l,y=a*c;e[0]=l*u,e[4]=y-p*d,e[8]=x*d+g,e[1]=d,e[5]=s*u,e[9]=-a*u,e[2]=-c*u,e[6]=g*d+x,e[10]=p-y*d}else if(t.order==="XZY"){let p=s*l,g=s*c,x=a*l,y=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+y,e[5]=s*u,e[9]=g*d-x,e[2]=x*d-g,e[6]=a*u,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Kd)}lookAt(t,e,n){let i=this.elements;return le.subVectors(t,e),le.lengthSq()===0&&(le.z=1),le.normalize(),hn.crossVectors(n,le),hn.lengthSq()===0&&(Math.abs(n.z)===1?le.x+=1e-4:le.z+=1e-4,le.normalize(),hn.crossVectors(n,le)),hn.normalize(),us.crossVectors(le,hn),i[0]=hn.x,i[4]=us.x,i[8]=le.x,i[1]=hn.y,i[5]=us.y,i[9]=le.y,i[2]=hn.z,i[6]=us.z,i[10]=le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],g=n[13],x=n[2],y=n[6],v=n[10],T=n[14],M=n[3],m=n[7],h=n[11],_=n[15],f=i[0],I=i[4],E=i[8],b=i[12],S=i[1],A=i[5],w=i[9],R=i[13],D=i[2],L=i[6],U=i[10],V=i[14],Z=i[3],H=i[7],j=i[11],J=i[15];return r[0]=s*f+a*S+l*D+c*Z,r[4]=s*I+a*A+l*L+c*H,r[8]=s*E+a*w+l*U+c*j,r[12]=s*b+a*R+l*V+c*J,r[1]=u*f+d*S+p*D+g*Z,r[5]=u*I+d*A+p*L+g*H,r[9]=u*E+d*w+p*U+g*j,r[13]=u*b+d*R+p*V+g*J,r[2]=x*f+y*S+v*D+T*Z,r[6]=x*I+y*A+v*L+T*H,r[10]=x*E+y*w+v*U+T*j,r[14]=x*b+y*R+v*V+T*J,r[3]=M*f+m*S+h*D+_*Z,r[7]=M*I+m*A+h*L+_*H,r[11]=M*E+m*w+h*U+_*j,r[15]=M*b+m*R+h*V+_*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],g=t[14],x=t[3],y=t[7],v=t[11],T=t[15],M=l*g-c*p,m=a*g-c*d,h=a*p-l*d,_=s*g-c*u,f=s*p-l*u,I=s*d-a*u;return e*(y*M-v*m+T*h)-n*(x*M-v*_+T*f)+i*(x*m-y*_+T*I)-r*(x*h-y*f+v*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],s=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(s*u-a*c)-n*(r*u-a*l)+i*(r*c-s*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],g=t[11],x=t[12],y=t[13],v=t[14],T=t[15],M=e*a-n*s,m=e*l-i*s,h=e*c-r*s,_=n*l-i*a,f=n*c-r*a,I=i*c-r*l,E=u*y-d*x,b=u*v-p*x,S=u*T-g*x,A=d*v-p*y,w=d*T-g*y,R=p*T-g*v,D=M*R-m*w+h*A+_*S-f*b+I*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(a*R-l*w+c*A)*L,t[1]=(i*w-n*R-r*A)*L,t[2]=(y*I-v*f+T*_)*L,t[3]=(p*f-d*I-g*_)*L,t[4]=(l*S-s*R-c*b)*L,t[5]=(e*R-i*S+r*b)*L,t[6]=(v*h-x*I-T*m)*L,t[7]=(u*I-p*h+g*m)*L,t[8]=(s*w-a*S+c*E)*L,t[9]=(n*S-e*w-r*E)*L,t[10]=(x*f-y*h+T*M)*L,t[11]=(d*h-u*f-g*M)*L,t[12]=(a*b-s*A-l*E)*L,t[13]=(e*A-n*b+i*E)*L,t[14]=(y*m-x*_-v*M)*L,t[15]=(u*_-d*m+p*M)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,l=t.z,c=r*s,u=r*a;return this.set(c*s+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*s,0,c*l-i*a,u*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,s=e._y,a=e._z,l=e._w,c=r+r,u=s+s,d=a+a,p=r*c,g=r*u,x=r*d,y=s*u,v=s*d,T=a*d,M=l*c,m=l*u,h=l*d,_=n.x,f=n.y,I=n.z;return i[0]=(1-(y+T))*_,i[1]=(g+h)*_,i[2]=(x-m)*_,i[3]=0,i[4]=(g-h)*f,i[5]=(1-(p+T))*f,i[6]=(v+M)*f,i[7]=0,i[8]=(x+m)*I,i[9]=(v-M)*I,i[10]=(1-(p+y))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let s=ti.set(i[0],i[1],i[2]).length(),a=ti.set(i[4],i[5],i[6]).length(),l=ti.set(i[8],i[9],i[10]).length();r<0&&(s=-s),Ae.copy(this);let c=1/s,u=1/a,d=1/l;return Ae.elements[0]*=c,Ae.elements[1]*=c,Ae.elements[2]*=c,Ae.elements[4]*=u,Ae.elements[5]*=u,Ae.elements[6]*=u,Ae.elements[8]*=d,Ae.elements[9]*=d,Ae.elements[10]*=d,e.setFromRotationMatrix(Ae),n.x=s,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,s,a=pn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),p=(e+t)/(e-t),g=(n+i)/(n-i),x,y;if(l)x=r/(s-r),y=s*r/(s-r);else if(a===pn)x=-(s+r)/(s-r),y=-2*s*r/(s-r);else if(a===Ys)x=-s/(s-r),y=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=pn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),p=-(e+t)/(e-t),g=-(n+i)/(n-i),x,y;if(l)x=1/(s-r),y=s/(s-r);else if(a===pn)x=-2/(s-r),y=-(s+r)/(s-r);else if(a===Ys)x=-1/(s-r),y=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ti=new C,Ae=new rt,$d=new C(0,0,0),Kd=new C(1,1,1),hn=new C,us=new C,le=new C,_u=new rt,yu=new ve,_n=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],s=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],p=i[6],g=i[10];switch(e){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qd=0,vu=new C,ei=new ve,$e=new rt,hs=new C,ir=new C,jd=new C,tp=new ve,Su=new C(1,0,0),Mu=new C(0,1,0),bu=new C(0,0,1),Tu={type:"added"},ep={type:"removed"},ni={type:"childadded",child:null},Ra={type:"childremoved",child:null},Ia=!0,Ca=!0,Pe=class o extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new C,e=new _n,n=new ve,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new ft}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Ia,this.matrixWorldAutoUpdate=Ca,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.multiply(ei),this}rotateOnWorldAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.premultiply(ei),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(bu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($e.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hs.copy(t):hs.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$e.lookAt(ir,hs,this.up):$e.lookAt(hs,ir,this.up),this.quaternion.setFromRotationMatrix($e),i&&($e.extractRotation(i.matrixWorld),ei.setFromRotationMatrix($e),this.quaternion.premultiply(ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),ni.child=t,this.dispatchEvent(ni),ni.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$e.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$e.multiply(t.parent.matrixWorld)),t.applyMatrix4($e),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),ni.child=t,this.dispatchEvent(ni),ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=s(t.geometries),l=s(t.materials),c=s(t.textures),u=s(t.images),d=s(t.shapes),p=s(t.skeletons),g=s(t.animations),x=s(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=i,n;function s(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ia}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ia=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ca}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ca=t}};Pe.DEFAULT_UP=new C(0,1,0);var dr=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ee={h:0,s:0,l:0},Pn={h:0,s:0,l:0};function qa(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=Hd(t,1),e=dt(e,0,1),n=dt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=qa(s,r,t+1/3),this.g=qa(s,r,t),this.b=qa(s,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}copyLinearToSRGB(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ue.workingToColorSpace($t.copy(this),t),Math.round(dt($t.r*255,0,255))*65536+Math.round(dt($t.g*255,0,255))*256+Math.round(dt($t.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace($t.copy(this),e);let n=$t.r,i=$t.g,r=$t.b,s=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+s)/2;if(a===s)l=0,c=0;else{let d=s-a;switch(c=u<=.5?d/(s+a):d/(2-s-a),s){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace($t.copy(this),e),t.r=$t.r,t.g=$t.g,t.b=$t.b,t}getStyle(t=_e){ue.workingToColorSpace($t.copy(this),t);let e=$t.r,n=$t.g,i=$t.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ee),this.setHSL(Ee.h+t,Ee.s+e,Ee.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ee),t.getHSL(Pn),Ee.s===0&&(Ee.h=Pn.h),Pn.s===0&&(Pn.h=Ee.h);let n=ba(Ee.h,Pn.h,e),i=ba(Ee.s,Pn.s,e),r=ba(Ee.l,Pn.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Dt;Dt.NAMES=fh;var Re=new C,Ke=new C,Pa=new C,Qe=new C,ii=new C,ri=new C,wu=new C,La=new C,Da=new C,Na=new C,Ua=new Ht,Ba=new Ht,Fa=new Ht,vt=class o{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Re.subVectors(t,e),i.cross(Re);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Re.subVectors(i,e),Ke.subVectors(n,e),Pa.subVectors(t,e);let s=Re.dot(Re),a=Re.dot(Ke),l=Re.dot(Pa),c=Ke.dot(Ke),u=Ke.dot(Pa),d=s*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,g=(c*l-a*u)*p,x=(s*u-a*l)*p;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qe)===null?!1:Qe.x>=0&&Qe.y>=0&&Qe.x+Qe.y<=1}static getInterpolation(t,e,n,i,r,s,a,l){return this.getBarycoord(t,e,n,i,Qe)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qe.x),l.addScaledVector(s,Qe.y),l.addScaledVector(a,Qe.z),l)}static getInterpolatedAttribute(t,e,n,i,r,s){return Ua.setScalar(0),Ba.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(t,e),Ba.fromBufferAttribute(t,n),Fa.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(Ua,r.x),s.addScaledVector(Ba,r.y),s.addScaledVector(Fa,r.z),s}static isFrontFacing(t,e,n,i){return Re.subVectors(n,e),Ke.subVectors(t,e),Re.cross(Ke).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Re.subVectors(this.c,this.b),Ke.subVectors(this.a,this.b),Re.cross(Ke).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,s,a;ii.subVectors(i,n),ri.subVectors(r,n),La.subVectors(t,n);let l=ii.dot(La),c=ri.dot(La);if(l<=0&&c<=0)return e.copy(n);Da.subVectors(t,i);let u=ii.dot(Da),d=ri.dot(Da);if(u>=0&&d<=u)return e.copy(i);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),e.copy(n).addScaledVector(ii,s);Na.subVectors(t,r);let g=ii.dot(Na),x=ri.dot(Na);if(x>=0&&g<=x)return e.copy(r);let y=g*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(ri,a);let v=u*x-g*d;if(v<=0&&d-u>=0&&g-x>=0)return wu.subVectors(r,i),a=(d-u)/(d-u+(g-x)),e.copy(i).addScaledVector(wu,a);let T=1/(v+y+p);return s=y*T,a=p*T,e.copy(n).addScaledVector(ii,s).addScaledVector(ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pt=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ie.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ie.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ie.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let s=0,a=r.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,Ie):Ie.fromBufferAttribute(r,s),Ie.applyMatrix4(t.matrixWorld),this.expandByPoint(Ie);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox)),fs.applyMatrix4(t.matrixWorld),this.union(fs)}let i=t.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ie),Ie.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rr),ds.subVectors(this.max,rr),si.subVectors(t.a,rr),oi.subVectors(t.b,rr),ai.subVectors(t.c,rr),!Oa(np,si,oi,ai,ds)))return!1;fn.subVectors(oi,si),dn.subVectors(ai,oi),Ln.subVectors(si,ai);let e=[0,-fn.z,fn.y,0,-dn.z,dn.y,0,-Ln.z,Ln.y,fn.z,0,-fn.x,dn.z,0,-dn.x,Ln.z,0,-Ln.x,-fn.y,fn.x,0,-dn.y,dn.x,0,-Ln.y,Ln.x,0];return Oa(e,si,oi,ai,ds)?(ps.crossVectors(fn,dn),e=[ps.x,ps.y,ps.z],Oa(e,si,oi,ai,ds)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ie).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ie).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},je=[new C,new C,new C,new C,new C,new C,new C,new C],Ie=new C,fs=new pt,si=new C,oi=new C,ai=new C,fn=new C,dn=new C,Ln=new C,rr=new C,ds=new C,ps=new C,Dn=new C,np=[1,0,0,0,1,0,0,0,1];function Oa(o,t,e,n,i){for(let r=0,s=o.length-3;r<=s;r+=3){Dn.fromArray(o,r);let a=i.x*Math.abs(Dn.x)+i.y*Math.abs(Dn.y)+i.z*Math.abs(Dn.z),l=t.dot(Dn),c=e.dot(Dn),u=n.dot(Dn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Gt=new C,ms=new X,ip=0,St=class extends xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=ye,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ms.fromBufferAttribute(this,e),ms.applyMatrix3(t),this.setXY(e,ms.x,ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.applyMatrix3(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.applyMatrix4(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.applyNormalMatrix(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gt.fromBufferAttribute(this,e),Gt.transformDirection(t),this.setXYZ(e,Gt.x,Gt.y,Gt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xd(t,this.array)}};var di=class extends St{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pi=class extends St{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yt=class extends St{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=new pt,sr=new C,za=new C,Qt=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,s=t.length;r<s;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(za)),this.expandByPoint(sr.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sp=0,xe=new rt,Va=new Pe,li=new C,ce=new pt,or=new pt,ke=new C,gs=new C,xs=new C,bt=class o extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?pi:di)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xe.makeRotationFromQuaternion(t),this.applyMatrix4(xe),this}rotateX(t){return xe.makeRotationX(t),this.applyMatrix4(xe),this}rotateY(t){return xe.makeRotationY(t),this.applyMatrix4(xe),this}rotateZ(t){return xe.makeRotationZ(t),this.applyMatrix4(xe),this}translate(t,e,n){return xe.makeTranslation(t,e,n),this.applyMatrix4(xe),this}scale(t,e,n){return xe.makeScale(t,e,n),this.applyMatrix4(xe),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(li).negate(),this.translate(li.x,li.y,li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ce.setFromBufferAttribute(r),this.morphTargetsRelative?(gs.addVectors(this.boundingBox.min,ce.min),xs.addVectors(this.boundingBox.max,ce.max),this.boundingBox.expandByPoint(gs),this.boundingBox.expandByPoint(xs)):(this.boundingBox.expandByPoint(ce.min),this.boundingBox.expandByPoint(ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(ce.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(gs.addVectors(ce.min,or.min),xs.addVectors(ce.max,or.max),ce.expandByPoint(gs),ce.expandByPoint(xs)):(ce.expandByPoint(or.min),ce.expandByPoint(or.max))}ce.getCenter(n);let i=0;for(let r=0,s=t.count;r<s;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,s=e.length;r<s;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ke.fromBufferAttribute(a,c),l&&(li.fromBufferAttribute(t,c),ke.add(li)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let a=[],l=[],c=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new C,l[b]=new C;let u=new C,d=new C,p=new C,g=new X,x=new X,y=new X,v=new C,T=new C;function M(b,S,A){c[b]=c[S]=c[A]=1,u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),p.fromBufferAttribute(n,A),g.fromBufferAttribute(r,b),x.fromBufferAttribute(r,S),y.fromBufferAttribute(r,A),d.sub(u),p.sub(u),x.sub(g),y.sub(g);let w=1/(x.x*y.y-y.x*x.y);isFinite(w)&&(v.copy(d).multiplyScalar(y.y).addScaledVector(p,-x.y).multiplyScalar(w),T.copy(p).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(w),a[b].add(v),a[S].add(v),a[A].add(v),l[b].add(T),l[S].add(T),l[A].add(T))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let b=0,S=m.length;b<S;++b){let A=m[b],w=A.start,R=A.count;for(let D=w,L=Math.min(t.count,w+R);D<L;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let h=new C,_=new C,f=new C,I=new C;function E(b){f.fromBufferAttribute(i,b),I.copy(f);let S=a[b];h.copy(S),h.sub(f.multiplyScalar(f.dot(S))).normalize(),h.lengthSq()===0&&(Math.abs(I.x)<.9?h.set(1,0,0):h.set(0,1,0),h.crossVectors(I,h).normalize()),_.crossVectors(I,S);let w=_.dot(l[b])<0?-1:1;s.setXYZW(b,h.x,h.y,h.z,w)}for(let b=0,S=n.count;b<S;++b)c[b]&&E(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new St(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let i=new C,r=new C,s=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(t)for(let p=0,g=t.count;p<g;p+=3){let x=t.getX(p+0),y=t.getX(p+1),v=t.getX(p+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),s.fromBufferAttribute(e,v),u.subVectors(s,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,v),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,g=e.count;p<g;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),s.fromBufferAttribute(e,p+2),u.subVectors(s,r),d.subVectors(i,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),g=0,x=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*u;for(let T=0;T<u;T++)p[x++]=c[g++]}return new St(p,u,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],g=t(p,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let g=c[d];u.push(g.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,g=d.length;p<g;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ka=new C,op=new C,ap=new ft,Xt=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ka.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ka),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(s<0||s>1)?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ap.getNormalMatrix(t),i=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lp=0,mi=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=th,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=eh,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let a in r){let l=r[a];delete l.metadata,s.push(l)}return s}if(e){let r=i(t.textures),s=i(t.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xt().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new X().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new X().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var tn=new C,Ga=new C,_s=new C,ys=new C,Wt=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ga.copy(t).add(e).multiplyScalar(.5),_s.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(Ga);let r=t.distanceTo(e)*.5,s=-this.direction.dot(_s),a=ys.dot(this.direction),l=-ys.dot(_s),c=ys.lengthSq(),u=Math.abs(1-s*s),d,p,g,x;if(u>0)if(d=s*l-a,p=s*a-l,x=r*u,d>=0)if(p>=-x)if(p<=x){let y=1/u;d*=y,p*=y,g=d*(d+s*p+2*a)+p*(s*d+p+2*l)+c}else p=r,d=Math.max(0,-(s*p+a)),g=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(s*p+a)),g=-d*d+p*(p+2*l)+c;else p<=-x?(d=Math.max(0,-(-s*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+p*(p+2*l)+c):p<=x?(d=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(d=Math.max(0,-(s*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+p*(p+2*l)+c);else p=s>0?-r:r,d=Math.max(0,-(s*p+a)),g=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ga).addScaledVector(_s,p),g}intersectSphere(t,e){if(t.radius<0)return null;tn.subVectors(t.center,this.origin);let n=tn.dot(this.direction),i=tn.dot(tn)-n*n,r=t.radius*t.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=n-s,l=n+s;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,s=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,s=(t.min.y-p.y)*u),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,n,i,r){let s=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-s.x,p=t.y-s.y,g=t.z-s.z,x=e.x-s.x,y=e.y-s.y,v=e.z-s.z,T=n.x-s.x,M=n.y-s.y,m=n.z-s.z,h=Math.abs(l),_=Math.abs(c),f=Math.abs(u),I,E,b,S,A,w,R,D,L,U,V,Z;if(h>=_&&h>=f?(b=l,w=d,L=x,Z=T,l>=0?(I=c,E=u,S=p,A=g,R=y,D=v,U=M,V=m):(I=u,E=c,S=g,A=p,R=v,D=y,U=m,V=M)):_>=f?(b=c,w=p,L=y,Z=M,c>=0?(I=u,E=l,S=g,A=d,R=v,D=x,U=m,V=T):(I=l,E=u,S=d,A=g,R=x,D=v,U=T,V=m)):(b=u,w=g,L=v,Z=m,u>=0?(I=l,E=c,S=d,A=p,R=x,D=y,U=T,V=M):(I=c,E=l,S=p,A=d,R=y,D=x,U=M,V=T)),b===0)return null;let H=I/b,j=E/b,J=1/b,K=S-H*w,q=A-j*w,P=R-H*L,N=D-j*L,W=U-H*Z,O=V-j*Z,Y=W*N-O*P,z=K*O-q*W,$=P*q-N*K;if(i){if(Y<0||z<0||$<0)return null}else if((Y<0||z<0||$<0)&&(Y>0||z>0||$>0))return null;let et=Y+z+$;if(et===0)return null;let st=J*(Y*w+z*L+$*Z);return(et>0?st<0:st>0)?null:this.at(st/et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Au=new rt,Nn=new Wt,vs=new Qt,Eu=new C,Ss=new C,Ms=new C,bs=new C,Ru=new C,Iu=new C,Cu=new C,Ts=new X,ws=new X,As=new X,Ha=new Ht,Es=new Ht,qu=new C,Rs=new C,te=class extends Pe{constructor(t=new bt,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],s=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){Es.setScalar(0);for(let c=0,u=s.length;c<u;c++){let d=l[c];d!==0&&(Ha.fromBufferAttribute(s[c],e),a?Es.addScaledVector(Ha,d):Es.addScaledVector(Ha.sub(n),d))}n.add(Es)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(r),Nn.copy(t.ray).recast(t.near),!(vs.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(vs,Eu)===null||Nn.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(Au.copy(r).invert(),Nn.copy(t.ray).applyMatrix4(Au),!(n.boundingBox!==null&&Nn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Nn)))}_computeIntersections(t,e,n){let i,r=this.geometry,s=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(s))for(let x=0,y=p.length;x<y;x++){let v=p[x],T=s[v.materialIndex],M=Math.max(v.start,g.start),m=Math.min(a.count,Math.min(v.start+v.count,g.start+g.count));for(let h=M,_=m;h<_;h+=3){let f=a.getX(h),I=a.getX(h+1),E=a.getX(h+2);i=Is(this,T,t,n,c,u,d,f,I,E),i&&(i.faceIndex=Math.floor(h/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let x=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let v=x,T=y;v<T;v+=3){let M=a.getX(v),m=a.getX(v+1),h=a.getX(v+2);i=Is(this,s,t,n,c,u,d,M,m,h),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,y=p.length;x<y;x++){let v=p[x],T=s[v.materialIndex],M=Math.max(v.start,g.start),m=Math.min(l.count,Math.min(v.start+v.count,g.start+g.count));for(let h=M,_=m;h<_;h+=3){let f=h,I=h+1,E=h+2;i=Is(this,T,t,n,c,u,d,f,I,E),i&&(i.faceIndex=Math.floor(h/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let x=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let v=x,T=y;v<T;v+=3){let M=v,m=v+1,h=v+2;i=Is(this,s,t,n,c,u,d,M,m,h),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}};function cp(o,t,e,n,i,r,s,a){let l;if(t.side===Ii?l=n.intersectTriangle(s,r,i,!0,a):l=n.intersectTriangle(i,r,s,t.side===bn,a),l===null)return null;Rs.copy(a),Rs.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(Rs);return c<e.near||c>e.far?null:{distance:c,point:Rs.clone(),object:o}}function Is(o,t,e,n,i,r,s,a,l,c){o.getVertexAttribute("position",a,Ss),o.getVertexAttribute("position",l,Ms),o.getVertexAttribute("position",c,bs);let u=cp(o,t,e,n,Ss,Ms,bs,qu);if(u){let d=new C;vt.getBarycoord(qu,Ss,Ms,bs,d),i&&(o.getVertexAttribute("uv",a,Ts),o.getVertexAttribute("uv",l,ws),o.getVertexAttribute("uv",c,As),u.uv=new X().addScaledVector(Ts,d.x).addScaledVector(ws,d.y).addScaledVector(As,d.z)),r&&(o.getVertexAttribute("uv1",a,Ts),o.getVertexAttribute("uv1",l,ws),o.getVertexAttribute("uv1",c,As),u.uv1=new X().addScaledVector(Ts,d.x).addScaledVector(ws,d.y).addScaledVector(As,d.z)),s&&(o.getVertexAttribute("normal",a,Ru),o.getVertexAttribute("normal",l,Iu),o.getVertexAttribute("normal",c,Cu),u.normal=new C().addScaledVector(Ru,d.x).addScaledVector(Iu,d.y).addScaledVector(Cu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new C,materialIndex:0};vt.getNormal(Ss,Ms,bs,p.normal),u.face=p,u.barycoord=d}return u}var Ce=class extends Bn{constructor(t=null,e=1,n=1,i,r,s,a,l,c=qe,u=qe,d,p){super(null,s,a,l,c,u,i,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=new Qt,up=new X(.5,.5),Cs=new C,xi=class{constructor(t=new Xt,e=new Xt,n=new Xt,i=new Xt,r=new Xt,s=new Xt){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn,n=!1){let i=this.planes,r=t.elements,s=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],g=r[7],x=r[8],y=r[9],v=r[10],T=r[11],M=r[12],m=r[13],h=r[14],_=r[15];if(i[0].setComponents(c-s,g-u,T-x,_-M).normalize(),i[1].setComponents(c+s,g+u,T+x,_+M).normalize(),i[2].setComponents(c+a,g+d,T+y,_+m).normalize(),i[3].setComponents(c-a,g-d,T-y,_-m).normalize(),n)i[4].setComponents(l,p,v,h).normalize(),i[5].setComponents(c-l,g-p,T-v,_-h).normalize();else if(i[4].setComponents(c-l,g-p,T-v,_-h).normalize(),e===pn)i[5].setComponents(c+l,g+p,T+v,_+h).normalize();else if(e===Ys)i[5].setComponents(l,p,v,h).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(t){Un.center.set(0,0,0);let e=up.distanceTo(t.center);return Un.radius=.7071067811865476+e,Un.applyMatrix4(t.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Cs.x=i.normal.x>0?t.max.x:t.min.x,Cs.y=i.normal.y>0?t.max.y:t.min.y,Cs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new rt,Qs=class o{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xi),n[i].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new xi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new o().copy(this)}};function hp(o,t){return o-t}function fp(o,t){return o.z-t.z}function dp(o,t){return t.z-o.z}var pl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];s.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},se=new rt,pp=new Dt(1,1,1),mp=new xi,gp=new Qs,qs=new pt,Ge=new Qt,Wa=new C,Lu=new C,Du=new C,xp=new C,Xa=new pl,Kt=new te,Ps=[];function _p(o,t,e=0){let n=t.itemSize;if(o.isInterleavedBufferAttribute||o.array.constructor!==t.array.constructor){let i=o.count;for(let r=0;r<i;r++)for(let s=0;s<n;s++)t.setComponent(r+e,s,o.getComponent(r,s))}else t.array.set(o.array,e*n);t.needsUpdate=!0}function He(o,t){if(o.constructor!==t.constructor){let e=Math.min(o.length,t.length);for(let n=0;n<e;n++)t[n]=o[n]}else{let e=Math.min(o.length,t.length);t.set(new o.constructor(o.buffer,0,e))}}var pr=class extends te{constructor(t,e,n=e*2,i){super(new bt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Ce(e,t,t,_o,sn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Ce(e,t,t,We,ye);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Ce(e,t,t,We,ye);n.colorSpace=ue.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let s=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=s,u=new a.constructor(n*l),d=new St(u,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new St(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pt);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,se),this.getBoundingBoxAt(r,qs).applyMatrix4(se),t.union(qs)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,se),this.getBoundingSphereAt(r,Ge).applyMatrix4(se),t.union(Ge)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=du(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;se.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let s=this._colorsTexture;return s&&(pp.toArray(s.image.data,i*4),s.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let s=t.getIndex();if(s!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?s.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=du(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),s=e.getIndex(),a=this._geometryInfo[t];if(i&&s.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let d=e.getAttribute(u),p=n.getAttribute(u);_p(d,p,l);let g=d.itemSize;for(let x=d.count,y=c;x<y;x++){let v=l+x;for(let T=0;T<g;T++)p.setComponent(v,T,0)}p.needsUpdate=!0,p.addUpdateRange(l*g,c*g)}if(i){let u=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let p=0;p<s.count;p++)r.setX(u+p,l+s.getX(p));for(let p=s.count,g=d;p<g;p++)r.setX(u+p,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,fu(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,fu(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((s,a)=>a).sort((s,a)=>n[s].vertexStart-n[a].vertexStart),r=this.geometry;for(let s=0,a=n.length;s<a;s++){let l=i[s],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:d,reservedIndexCount:p}=c,g=r.index,x=g.array,y=t-d;for(let v=u;v<u+p;v++)x[v]=x[v]+y;g.array.copyWithin(e,u,u+p),g.addUpdateRange(e,p),g.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:d}=c,p=r.attributes;for(let g in p){let x=p[g],{array:y,itemSize:v}=x;y.copyWithin(t*v,u*v,(u+d)*v),x.addUpdateRange(t*v,d*v),x.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new pt,s=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;s&&(u=s.getX(u)),r.expandByPoint(Wa.fromBufferAttribute(a,u))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Qt;this.getBoundingBoxAt(t,qs),qs.getCenter(r.center);let s=n.index,a=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let d=c;s&&(d=s.getX(d)),Wa.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(Wa))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(hp);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);He(this._multiDrawCounts,i),He(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let s=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);He(this._mergedDrawCounts,s),He(this._mergedDrawStarts,a),He(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=s,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,u=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),He(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),He(u.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),He(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new bt,this._initializeGeometry(r));let s=this.geometry;r.index&&He(r.index.array,s.index.array);for(let a in r.attributes)He(r.attributes[a].array,s.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,s=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ge.copy(this.boundingSphere),Ge.applyMatrix4(r),t.ray.intersectsSphere(Ge)!==!1){Kt.material=this.material,Kt.geometry.index=s.index,Kt.geometry.attributes=s.attributes,Kt.geometry.boundingBox===null&&(Kt.geometry.boundingBox=new pt),Kt.geometry.boundingSphere===null&&(Kt.geometry.boundingSphere=new Qt);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=i[c];Kt.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Kt.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Kt.geometry.boundingBox),this.getBoundingSphereAt(c,Kt.geometry.boundingSphere),Kt.raycast(t,Ps);for(let d=0,p=Ps.length;d<p;d++){let g=Ps[d];g.object=this,g.batchId=a,e.push(g)}Ps.length=0}Kt.material=null,Kt.geometry.index=null,Kt.geometry.attributes={},Kt.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let s=e.getIndex(),a=s===null?1:s.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,a=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,d=this._multiDrawCounts,p=this._mergedDrawStarts,g=this._mergedDrawCounts,x=this._mergedDrawInstanceCounts,y=this._geometryInfo,v=this.perObjectFrustumCulled,T=r.image.data,M=t.isArrayCamera?gp:mp;v&&(t.isArrayCamera?M.setFromArrayCamera(t):(se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(se,t.coordinateSystem,t.reversedDepth)));let m=0,h=0;if(this.sortObjects){se.copy(this.matrixWorld).invert(),Lu.setFromMatrixPosition(t.matrixWorld).applyMatrix4(se),Du.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(se);for(let I=0,E=c.length;I<E;I++)if(c[I].visible&&c[I].active){let b=c[I].geometryIndex;this.getMatrixAt(I,se),this.getBoundingSphereAt(b,Ge).applyMatrix4(se);let S=!1;if(v&&(S=!M.intersectsSphere(Ge)),!S){let A=y[b],w=xp.subVectors(Ge.center,Lu).dot(Du);Xa.push(A.start,A.count,w,I)}}let _=Xa.list,f=this.customSort;f===null?_.sort(n.transparent?dp:fp):f.call(this,_,t);for(let I=0,E=_.length;I<E;I++){let b=_[I],S=b.start*a*l,A=b.count*l;i==="merged"?h>0&&p[h-1]===S&&g[h-1]===A?x[h-1]++:(p[h]=S,g[h]=A,x[h]=1,h++):(u[m]=S,d[m]=A),T[m]=b.index,m++}Xa.reset()}else for(let _=0,f=c.length;_<f;_++)if(c[_].visible&&c[_].active){let I=c[_].geometryIndex,E=!1;if(v&&(this.getMatrixAt(_,se),this.getBoundingSphereAt(I,Ge).applyMatrix4(se),E=!M.intersectsSphere(Ge)),!E){let b=y[I],S=b.start*a*l,A=b.count*l;i==="merged"?h>0&&p[h-1]===S&&g[h-1]===A?x[h-1]++:(p[h]=S,g[h]=A,x[h]=1,h++):(u[m]=S,d[m]=A),T[m]=_,m++}}r.needsUpdate=!0,this._multiDrawCount=m,this._mergedDrawCount=h,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,s){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,s)}},_i=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},js=new C,to=new C,Nu=new rt,ar=new Wt,Ls=new Qt,Ya=new C,Uu=new C,yn=class extends Pe{constructor(t=new bt,e=new _i){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)js.fromBufferAttribute(e,i-1),to.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=js.distanceTo(to);t.setAttribute("lineDistance",new yt(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(i),Ls.radius+=r,t.ray.intersectsSphere(Ls)===!1)return;Nu.copy(i).invert(),ar.copy(t.ray).applyMatrix4(Nu);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let g=Math.max(0,s.start),x=Math.min(u.count,s.start+s.count);for(let y=g,v=x-1;y<v;y+=c){let T=u.getX(y),M=u.getX(y+1),m=Ds(this,t,ar,l,T,M,y);m&&e.push(m)}if(this.isLineLoop){let y=u.getX(x-1),v=u.getX(g),T=Ds(this,t,ar,l,y,v,x-1);T&&e.push(T)}}else{let g=Math.max(0,s.start),x=Math.min(p.count,s.start+s.count);for(let y=g,v=x-1;y<v;y+=c){let T=Ds(this,t,ar,l,y,y+1,y);T&&e.push(T)}if(this.isLineLoop){let y=Ds(this,t,ar,l,x-1,g,x-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ds(o,t,e,n,i,r,s){let a=o.geometry.attributes.position;if(js.fromBufferAttribute(a,i),to.fromBufferAttribute(a,r),e.distanceSqToSegment(js,to,Ya,Uu)>n)return;Ya.applyMatrix4(o.matrixWorld);let c=t.ray.origin.distanceTo(Ya);if(!(c<t.near||c>t.far))return{distance:c,point:Uu.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}var Bu=new C,Fu=new C,yi=class extends yn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Bu.fromBufferAttribute(e,i),Fu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bu.distanceTo(Fu);t.setAttribute("lineDistance",new yt(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vi=class extends yn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},eo=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new rt,ml=new Wt,Ns=new Qt,Us=new C,Si=class extends Pe{constructor(t=new bt,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(i),Ns.radius+=r,t.ray.intersectsSphere(Ns)===!1)return;Ou.copy(i).invert(),ml.copy(t.ray).applyMatrix4(Ou);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,s.start),g=Math.min(c.count,s.start+s.count);for(let x=p,y=g;x<y;x++){let v=c.getX(x);Us.fromBufferAttribute(d,v),zu(Us,v,l,i,t,e,this)}}else{let p=Math.max(0,s.start),g=Math.min(d.count,s.start+s.count);for(let x=p,y=g;x<y;x++)Us.fromBufferAttribute(d,x),zu(Us,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zu(o,t,e,n,i,r,s){let a=ml.distanceSqToPoint(o);if(a<e){let l=new C;ml.closestPointToPoint(o,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Mi=class o extends bt{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],u=[],d=[],p=0,g=0;x("z","y","x",-1,-1,n,e,t,s,r,0),x("z","y","x",1,-1,n,e,-t,s,r,1),x("x","z","y",1,1,t,n,e,i,s,2),x("x","z","y",1,-1,t,n,-e,i,s,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function x(y,v,T,M,m,h,_,f,I,E,b){let S=h/I,A=_/E,w=h/2,R=_/2,D=f/2,L=I+1,U=E+1,V=0,Z=0,H=new C;for(let j=0;j<U;j++){let J=j*A-R;for(let K=0;K<L;K++){let q=K*S-w;H[y]=q*M,H[v]=J*m,H[T]=D,c.push(H.x,H.y,H.z),H[y]=0,H[v]=0,H[T]=f>0?1:-1,u.push(H.x,H.y,H.z),d.push(K/I),d.push(1-j/E),V+=1}}for(let j=0;j<E;j++)for(let J=0;J<I;J++){let K=p+J+L*j,q=p+J+L*(j+1),P=p+(J+1)+L*(j+1),N=p+(J+1)+L*j;l.push(K,q,N),l.push(q,P,N),Z+=6}a.addGroup(g,Z,b),g+=Z,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mr=class o extends bt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let s=[],a=[],l=[],c=[],u=e/2,d=Math.PI/2*t,p=e,g=2*d+p,x=n*2+r,y=i+1,v=new C,T=new C;for(let M=0;M<=x;M++){let m=0,h=0,_=0,f=0;if(M<=n){let b=M/n,S=b*Math.PI/2;h=-u-t*Math.cos(S),_=t*Math.sin(S),f=-t*Math.cos(S),m=b*d}else if(M<=n+r){let b=(M-n)/r;h=-u+b*e,_=t,f=0,m=d+b*p}else{let b=(M-n-r)/n,S=b*Math.PI/2;h=u+t*Math.sin(S),_=t*Math.cos(S),f=t*Math.sin(S),m=d+p+b*d}let I=Math.max(0,Math.min(1,m/g)),E=0;M===0?E=-.5/i:M===x&&(E=.5/i);for(let b=0;b<=i;b++){let S=b/i,A=S*Math.PI*2,w=Math.sin(A),R=Math.cos(A);T.x=-_*R,T.y=h,T.z=_*w,a.push(T.x,T.y,T.z),v.set(-_*R,f,_*w),v.normalize(),l.push(v.x,v.y,v.z),c.push(S+E,I)}if(M>0){let b=(M-1)*y;for(let S=0;S<i;S++){let A=b+S,w=b+S+1,R=M*y+S,D=M*y+S+1;s.push(A,w,R),s.push(w,D,R)}}}this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var gr=class o extends bt{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],p=[],g=[],x=0,y=[],v=n/2,T=0;M(),s===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(g,2));function M(){let h=new C,_=new C,f=0,I=(e-t)/n;for(let E=0;E<=r;E++){let b=[],S=E/r,A=S*(e-t)+t;for(let w=0;w<=i;w++){let R=w/i,D=R*l+a,L=Math.sin(D),U=Math.cos(D);_.x=A*L,_.y=-S*n+v,_.z=A*U,d.push(_.x,_.y,_.z),h.set(L,I,U).normalize(),p.push(h.x,h.y,h.z),g.push(R,1-S),b.push(x++)}y.push(b)}for(let E=0;E<i;E++)for(let b=0;b<r;b++){let S=y[b][E],A=y[b+1][E],w=y[b+1][E+1],R=y[b][E+1];(t>0||b!==0)&&(u.push(S,A,R),f+=3),(e>0||b!==r-1)&&(u.push(A,w,R),f+=3)}c.addGroup(T,f,0),T+=f}function m(h){let _=x,f=new X,I=new C,E=0,b=h===!0?t:e,S=h===!0?1:-1;for(let w=1;w<=i;w++)d.push(0,v*S,0),p.push(0,S,0),g.push(.5,.5),x++;let A=x;for(let w=0;w<=i;w++){let D=w/i*l+a,L=Math.cos(D),U=Math.sin(D);I.x=b*U,I.y=v*S,I.z=b*L,d.push(I.x,I.y,I.z),p.push(0,S,0),f.x=L*.5+.5,f.y=U*.5*S+.5,g.push(f.x,f.y),x++}for(let w=0;w<i;w++){let R=_+w,D=A+w;h===!0?u.push(D,D+1,R):u.push(D+1,D,R),E+=3}c.addGroup(T,E,h===!0?1:2),T+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var he=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,s;e?s=e:s=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-s,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===s)return i/(r-1);let u=n[i],p=n[i+1]-u,g=(s-u)/p;return(i+g)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),a=this.getPoint(r),l=e||(s.isVector2?new X:new C);return l.copy(a).sub(s).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],r=[],s=[],a=new C,l=new rt;for(let g=0;g<=t;g++){let x=g/t;i[g]=this.getTangentAt(x,new C)}r[0]=new C,s[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),s[g]=s[g-1].clone(),a.crossVectors(i[g-1],i[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(dt(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,x))}s[g].crossVectors(i[g],r[g])}if(e===!0){let g=Math.acos(dt(r[0].dot(r[t]),-1,1));g/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],g*x)),s[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bi=class extends he{constructor(t=0,e=0,n=1,i=1,r=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new X){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,g=c-this.aY;l=p*u-g*d+this.aX,c=p*d+g*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},no=class extends bi{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let o=0,t=0,e=0,n=0;function i(r,s,a,l){o=r,t=a,e=-3*r+3*s-2*a-l,n=2*r-2*s+a+l}return{initCatmullRom:function(r,s,a,l,c){i(s,a,c*(a-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,a,l,c,u,d){let p=(s-r)/c-(a-r)/(c+u)+(a-s)/u,g=(a-s)/u-(l-s)/(u+d)+(l-a)/d;p*=u,g*=u,i(s,a,p,g)},calc:function(r){let s=r*r,a=s*r;return o+t*r+e*s+n*a}}}var Vu=new C,ku=new C,Za=new Ul,Ja=new Ul,$a=new Ul,Ti=class extends he{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(ku.subVectors(i[0],i[1]).add(i[0]),c=ku);let d=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Vu.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),g),y=Math.pow(d.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(u),g);y<1e-4&&(y=1),x<1e-4&&(x=y),v<1e-4&&(v=y),Za.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,x,y,v),Ja.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,x,y,v),$a.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,x,y,v)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),Ja.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),$a.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return n.set(Za.calc(l),Ja.calc(l),$a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(o,t,e,n,i){let r=(n-t)*.5,s=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+r+s)*l+(-3*e+3*n-2*r-s)*a+r*o+e}function yp(o,t){let e=1-o;return e*e*t}function vp(o,t){return 2*(1-o)*o*t}function Sp(o,t){return o*o*t}function ur(o,t,e,n){return yp(o,t)+vp(o,e)+Sp(o,n)}function Mp(o,t){let e=1-o;return e*e*e*t}function bp(o,t){let e=1-o;return 3*e*e*o*t}function Tp(o,t){return 3*(1-o)*o*o*t}function wp(o,t){return o*o*o*t}function hr(o,t,e,n,i){return Mp(o,t)+bp(o,e)+Tp(o,n)+wp(o,i)}var xr=class extends he{constructor(t=new X,e=new X,n=new X,i=new X){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new X){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(hr(t,i.x,r.x,s.x,a.x),hr(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends he{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(hr(t,i.x,r.x,s.x,a.x),hr(t,i.y,r.y,s.y,a.y),hr(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_r=class extends he{constructor(t=new X,e=new X){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wi=class extends he{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends he{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(ur(t,i.x,r.x,s.x),ur(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends he{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(ur(t,i.x,r.x,s.x),ur(t,i.y,r.y,s.y),ur(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends he{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new X){let n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,l=i[s===0?s:s-1],c=i[s],u=i[s>i.length-2?i.length-1:s+1],d=i[s>i.length-3?i.length-1:s+2];return n.set(Gu(a,l.x,c.x,u.x,d.x),Gu(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new X().fromArray(i))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:no,CatmullRomCurve3:Ti,CubicBezierCurve:xr,CubicBezierCurve3:io,EllipseCurve:bi,LineCurve:_r,LineCurve3:wi,QuadraticBezierCurve:yr,QuadraticBezierCurve3:vr,SplineCurve:Sr}),Ai=class extends he{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ro[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],a=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ro[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},nn=class extends Ai{constructor(t){super(),this.type="Path",this.currentPoint=new X,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _r(this.currentPoint.clone(),new X(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new yr(this.currentPoint.clone(),new X(t,e),new X(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){let a=new xr(this.currentPoint.clone(),new X(t,e),new X(n,i),new X(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,s,a,l),this}absellipse(t,e,n,i,r,s,a,l){let c=new bi(t,e,n,i,r,s,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rn=class extends nn{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new nn().fromJSON(i))}return this}};function Ap(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,r=dh(o,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let a,l,c;if(n&&(r=qp(o,t,r,e)),o.length>80*e){a=o[0],l=o[1];let u=a,d=l;for(let p=e;p<i;p+=e){let g=o[p],x=o[p+1];g<a&&(a=g),x<l&&(l=x),g>u&&(u=g),x>d&&(d=x)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Mr(r,s,e,a,l,c,0),s}function dh(o,t,e,n,i){let r;if(i===kp(o,t,e,n)>0)for(let s=t;s<e;s+=n)r=Hu(s/n|0,o[s],o[s+1],r);else for(let s=e-n;s>=t;s-=n)r=Hu(s/n|0,o[s],o[s+1],r);return r&&Ei(r,r.next)&&(Tr(r),r=r.next),r}function Fn(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Ei(e,e.next)||Ot(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(o,t,e,n,i,r,s){if(!o)return;!s&&r&&Up(o,n,i,r);let a=o;for(;o.prev!==o.next;){let l=o.prev,c=o.next;if(r?Rp(o,n,i,r):Ep(o)){t.push(l.i,o.i,c.i),Tr(o),o=c.next,a=c.next;continue}if(o=c,o===a){s?s===1?(o=Ip(Fn(o),t),Mr(o,t,e,n,i,r,2)):s===2&&Cp(o,t,e,n,i,r):Mr(Fn(o),t,e,n,i,r,1);break}}}function Ep(o){let t=o.prev,e=o,n=o.next;if(Ot(t,e,n)>=0)return!1;let i=t.x,r=e.x,s=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,r,s),d=Math.min(a,l,c),p=Math.max(i,r,s),g=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=p&&x.y>=d&&x.y<=g&&cr(i,a,r,l,s,c,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Rp(o,t,e,n){let i=o.prev,r=o,s=o.next;if(Ot(i,r,s)>=0)return!1;let a=i.x,l=r.x,c=s.x,u=i.y,d=r.y,p=s.y,g=Math.min(a,l,c),x=Math.min(u,d,p),y=Math.max(a,l,c),v=Math.max(u,d,p),T=gl(g,x,t,e,n),M=gl(y,v,t,e,n),m=o.prevZ,h=o.nextZ;for(;m&&m.z>=T&&h&&h.z<=M;){if(m.x>=g&&m.x<=y&&m.y>=x&&m.y<=v&&m!==i&&m!==s&&cr(a,u,l,d,c,p,m.x,m.y)&&Ot(m.prev,m,m.next)>=0||(m=m.prevZ,h.x>=g&&h.x<=y&&h.y>=x&&h.y<=v&&h!==i&&h!==s&&cr(a,u,l,d,c,p,h.x,h.y)&&Ot(h.prev,h,h.next)>=0))return!1;h=h.nextZ}for(;m&&m.z>=T;){if(m.x>=g&&m.x<=y&&m.y>=x&&m.y<=v&&m!==i&&m!==s&&cr(a,u,l,d,c,p,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;h&&h.z<=M;){if(h.x>=g&&h.x<=y&&h.y>=x&&h.y<=v&&h!==i&&h!==s&&cr(a,u,l,d,c,p,h.x,h.y)&&Ot(h.prev,h,h.next)>=0)return!1;h=h.nextZ}return!0}function Ip(o,t){let e=o;do{let n=e.prev,i=e.next.next;!Ei(n,i)&&mh(n,e,e.next,i)&&br(n,i)&&br(i,n)&&(t.push(n.i,e.i,i.i),Tr(e),Tr(e.next),e=o=i),e=e.next}while(e!==o);return Fn(e)}function Cp(o,t,e,n,i,r){let s=o;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&Op(s,a)){let l=gh(s,a);s=Fn(s,s.next),l=Fn(l,l.next),Mr(s,t,e,n,i,r,0),Mr(l,t,e,n,i,r,0);return}a=a.next}s=s.next}while(s!==o)}function qp(o,t,e,n){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r]*n,l=r<s-1?t[r+1]*n:o.length,c=dh(o,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Fp(c))}i.sort(Pp);for(let r=0;r<i.length;r++)e=Lp(i[r],e);return e}function Pp(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Lp(o,t){let e=Dp(o,t);if(!e)return t;let n=gh(e,o);return Fn(n,n.next),Fn(e,e.next)}function Dp(o,t){let e=t,n=o.x,i=o.y,r=-1/0,s;if(Ei(o,e))return e;do{if(Ei(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,s=e.x<e.next.x?e:e.next,d===n))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ph(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);br(e,o)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&Np(s,e)))&&(s=e,u=d)}e=e.next}while(e!==a);return s}function Np(o,t){return Ot(o.prev,o,t.prev)<0&&Ot(t.next,o,o.next)<0}function Up(o,t,e,n){let i=o;do i.z===0&&(i.z=gl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Bp(i)}function Bp(o){let t,e=1;do{let n=o,i;o=null;let r=null;for(t=0;n;){t++;let s=n,a=0;for(let c=0;c<e&&(a++,s=s.nextZ,!!s);c++);let l=e;for(;a>0||l>0&&s;)a!==0&&(l===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,a--):(i=s,s=s.nextZ,l--),r?r.nextZ=i:o=i,i.prevZ=r,r=i;n=s}r.nextZ=null,e*=2}while(t>1);return o}function gl(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Fp(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function ph(o,t,e,n,i,r,s,a){return(i-s)*(t-a)>=(o-s)*(r-a)&&(o-s)*(n-a)>=(e-s)*(t-a)&&(e-s)*(r-a)>=(i-s)*(n-a)}function cr(o,t,e,n,i,r,s,a){return!(o===s&&t===a)&&ph(o,t,e,n,i,r,s,a)}function Op(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!zp(o,t)&&(br(o,t)&&br(t,o)&&Vp(o,t)&&(Ot(o.prev,o,t.prev)||Ot(o,t.prev,t))||Ei(o,t)&&Ot(o.prev,o,o.next)>0&&Ot(t.prev,t,t.next)>0)}function Ot(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Ei(o,t){return o.x===t.x&&o.y===t.y}function mh(o,t,e,n){let i=Fs(Ot(o,t,e)),r=Fs(Ot(o,t,n)),s=Fs(Ot(e,n,o)),a=Fs(Ot(e,n,t));return!!(i!==r&&s!==a||i===0&&Bs(o,e,t)||r===0&&Bs(o,n,t)||s===0&&Bs(e,o,n)||a===0&&Bs(e,t,n))}function Bs(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Fs(o){return o>0?1:o<0?-1:0}function zp(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&mh(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function br(o,t){return Ot(o.prev,o,o.next)<0?Ot(o,t,o.next)>=0&&Ot(o,o.prev,t)>=0:Ot(o,t,o.prev)<0||Ot(o,o.next,t)<0}function Vp(o,t){let e=o,n=!1,i=(o.x+t.x)/2,r=(o.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function gh(o,t){let e=xl(o.i,o.x,o.y),n=xl(t.i,t.x,t.y),i=o.next,r=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hu(o,t,e,n){let i=xl(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Tr(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function xl(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kp(o,t,e,n){let i=0;for(let r=t,s=e-n;r<e;r+=n)i+=(o[s]-o[r])*(o[r+1]+o[s+1]),s=r;return i}var _l=class{static triangulate(t,e,n=2){return Ap(t,e,n)}},gn=class o{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Wu(t),Xu(n,t);let s=t.length;e.forEach(Wu);for(let l=0;l<e.length;l++)i.push(s),s+=e[l].length,Xu(n,e[l]);let a=_l.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wu(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Xu(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var Ri=class o extends bt{constructor(t=new rn([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];s(c)}this.setAttribute("position",new yt(i,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function s(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,T=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Gp,m,h=!1,_,f,I,E;if(T){m=T.getSpacedPoints(u),h=!0,p=!1;let B=T.isCatmullRomCurve3?T.closed:!1;_=T.computeFrenetFrames(u,B),f=new C,I=new C,E=new C}p||(v=0,g=0,x=0,y=0);let b=a.extractPoints(c),S=b.shape,A=b.holes;!gn.isClockWise(S)&&(S=S.reverse());for(let B=0,F=A.length;B<F;B++){let k=A[B];gn.isClockWise(k)&&(A[B]=k.reverse())}function R(B){let k=10000000000000001e-36,G=B[0];for(let tt=1;tt<=B.length;tt++){let it=tt%B.length,nt=B[it],lt=nt.x-G.x,ot=nt.y-G.y,ht=lt*lt+ot*ot,Ft=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(G.x),Math.abs(G.y)),gt=k*Ft*Ft;if(ht<=gt){B.splice(it,1),tt--;continue}G=nt}}R(S),A.forEach(R);let D=A.length,L=S;for(let B=0;B<D;B++){let F=A[B];S=S.concat(F)}function U(B,F,k){return F||Pt("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(F,k)}let V=S.length;function Z(B,F,k){let G,tt,it,nt=B.x-F.x,lt=B.y-F.y,ot=k.x-B.x,ht=k.y-B.y,Ft=nt*nt+lt*lt,gt=nt*ht-lt*ot;if(Math.abs(gt)>Number.EPSILON){let ut=Math.sqrt(Ft),wt=Math.sqrt(ot*ot+ht*ht),Ct=F.x-lt/ut,qt=F.y+nt/ut,Sa=k.x-ht/wt,Ma=k.y+ot/wt,nr=((Sa-Ct)*ht-(Ma-qt)*ot)/(nt*ht-lt*ot);G=Ct+nt*nr-B.x,tt=qt+lt*nr-B.y;let uu=G*G+tt*tt;if(uu<=2)return new X(G,tt);it=Math.sqrt(uu/2)}else{let ut=!1;nt>Number.EPSILON?ot>Number.EPSILON&&(ut=!0):nt<-Number.EPSILON?ot<-Number.EPSILON&&(ut=!0):Math.sign(lt)===Math.sign(ht)&&(ut=!0),ut?(G=-lt,tt=nt,it=Math.sqrt(Ft)):(G=nt,tt=lt,it=Math.sqrt(Ft/2))}return new X(G/it,tt/it)}let H=[];for(let B=0,F=L.length,k=F-1,G=B+1;B<F;B++,k++,G++)k===F&&(k=0),G===F&&(G=0),H[B]=Z(L[B],L[k],L[G]);let j=[],J,K=H.concat();for(let B=0,F=D;B<F;B++){let k=A[B];J=[];for(let G=0,tt=k.length,it=tt-1,nt=G+1;G<tt;G++,it++,nt++)it===tt&&(it=0),nt===tt&&(nt=0),J[G]=Z(k[G],k[it],k[nt]);j.push(J),K=K.concat(J)}let q;if(v===0)q=gn.triangulateShape(L,A);else{let B=[],F=[];for(let k=0;k<v;k++){let G=k/v,tt=g*Math.cos(G*Math.PI/2),it=x*Math.sin(G*Math.PI/2)+y;for(let nt=0,lt=L.length;nt<lt;nt++){let ot=U(L[nt],H[nt],it);z(ot.x,ot.y,-tt),G===0&&B.push(ot)}for(let nt=0,lt=D;nt<lt;nt++){let ot=A[nt];J=j[nt];let ht=[];for(let Ft=0,gt=ot.length;Ft<gt;Ft++){let ut=U(ot[Ft],J[Ft],it);z(ut.x,ut.y,-tt),G===0&&ht.push(ut)}G===0&&F.push(ht)}}q=gn.triangulateShape(B,F)}let P=q.length,N=x+y;for(let B=0;B<V;B++){let F=p?U(S[B],K[B],N):S[B];h?(I.copy(_.normals[0]).multiplyScalar(F.x),f.copy(_.binormals[0]).multiplyScalar(F.y),E.copy(m[0]).add(I).add(f),z(E.x,E.y,E.z)):z(F.x,F.y,0)}for(let B=1;B<=u;B++)for(let F=0;F<V;F++){let k=p?U(S[F],K[F],N):S[F];h?(I.copy(_.normals[B]).multiplyScalar(k.x),f.copy(_.binormals[B]).multiplyScalar(k.y),E.copy(m[B]).add(I).add(f),z(E.x,E.y,E.z)):z(k.x,k.y,d/u*B)}for(let B=v-1;B>=0;B--){let F=B/v,k=g*Math.cos(F*Math.PI/2),G=x*Math.sin(F*Math.PI/2)+y;for(let tt=0,it=L.length;tt<it;tt++){let nt=U(L[tt],H[tt],G);z(nt.x,nt.y,d+k)}for(let tt=0,it=A.length;tt<it;tt++){let nt=A[tt];J=j[tt];for(let lt=0,ot=nt.length;lt<ot;lt++){let ht=U(nt[lt],J[lt],G);h?z(ht.x,ht.y+m[u-1].y,m[u-1].x+k):z(ht.x,ht.y,d+k)}}}W(),O();function W(){let B=i.length/3;if(p){let F=0,k=V*F;for(let G=0;G<P;G++){let tt=q[G];$(tt[2]+k,tt[1]+k,tt[0]+k)}F=u+v*2,k=V*F;for(let G=0;G<P;G++){let tt=q[G];$(tt[0]+k,tt[1]+k,tt[2]+k)}}else{for(let F=0;F<P;F++){let k=q[F];$(k[2],k[1],k[0])}for(let F=0;F<P;F++){let k=q[F];$(k[0]+V*u,k[1]+V*u,k[2]+V*u)}}n.addGroup(B,i.length/3-B,0)}function O(){let B=i.length/3,F=0;Y(L,F),F+=L.length;for(let k=0,G=A.length;k<G;k++){let tt=A[k];Y(tt,F),F+=tt.length}n.addGroup(B,i.length/3-B,1)}function Y(B,F){let k=B.length;for(;--k>=0;){let G=k,tt=k-1;tt<0&&(tt=B.length-1);for(let it=0,nt=u+v*2;it<nt;it++){let lt=V*it,ot=V*(it+1),ht=F+G+lt,Ft=F+tt+lt,gt=F+tt+ot,ut=F+G+ot;et(ht,Ft,gt,ut)}}}function z(B,F,k){l.push(B),l.push(F),l.push(k)}function $(B,F,k){st(B),st(F),st(k);let G=i.length/3,tt=M.generateTopUV(n,i,G-3,G-2,G-1);at(tt[0]),at(tt[1]),at(tt[2])}function et(B,F,k,G){st(B),st(F),st(G),st(F),st(k),st(G);let tt=i.length/3,it=M.generateSideWallUV(n,i,tt-6,tt-3,tt-2,tt-1);at(it[0]),at(it[1]),at(it[3]),at(it[1]),at(it[2]),at(it[3])}function st(B){i.push(l[B*3+0]),i.push(l[B*3+1]),i.push(l[B*3+2])}function at(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ro[i.type]().fromJSON(i)),new o(n,t.options)}},Gp={generateTopUV:function(o,t,e,n,i){let r=t[e*3],s=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new X(r,s),new X(a,l),new X(c,u)]},generateSideWallUV:function(o,t,e,n,i,r){let s=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],p=t[i*3],g=t[i*3+1],x=t[i*3+2],y=t[r*3],v=t[r*3+1],T=t[r*3+2];return Math.abs(a-u)<Math.abs(s-c)?[new X(s,1-l),new X(c,1-d),new X(p,1-x),new X(y,1-T)]:[new X(a,1-l),new X(u,1-d),new X(g,1-x),new X(v,1-T)]}};function Hp(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let r=o[n];e.shapes.push(r.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wr=class o extends bt{constructor(t=[new X(0,-.5),new X(.5,0),new X(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=dt(i,0,Math.PI*2);let r=[],s=[],a=[],l=[],c=[],u=1/e,d=new C,p=new X,g=new C,x=new C,y=new C,v=0,T=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:v=t[M+1].x-t[M].x,T=t[M+1].y-t[M].y,g.x=T*1,g.y=-v,g.z=T*0,y.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=t[M+1].x-t[M].x,T=t[M+1].y-t[M].y,g.x=T*1,g.y=-v,g.z=T*0,x.copy(g),g.x+=y.x,g.y+=y.y,g.z+=y.z,g.normalize(),l.push(g.x,g.y,g.z),y.copy(x)}for(let M=0;M<=e;M++){let m=n+M*u*i,h=Math.sin(m),_=Math.cos(m);for(let f=0;f<=t.length-1;f++){d.x=t[f].x*h,d.y=t[f].y,d.z=t[f].x*_,s.push(d.x,d.y,d.z),p.x=M/e,p.y=f/(t.length-1),a.push(p.x,p.y);let I=l[3*f+0]*h,E=l[3*f+1],b=l[3*f+0]*_;c.push(I,E,b)}}for(let M=0;M<e;M++)for(let m=0;m<t.length-1;m++){let h=m+M*t.length,_=h,f=h+t.length,I=h+t.length+1,E=h+1;r.push(_,f,E),r.push(I,E,f)}this.setIndex(r),this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.points,t.segments,t.phiStart,t.phiLength)}};var Ar=class o extends bt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(s+a,Math.PI),c=0,u=[],d=new C,p=new C,g=[],x=[],y=[],v=[];for(let T=0;T<=n;T++){let M=[],m=T/n,h=s+m*a,_=t*Math.cos(h),f=Math.sqrt(t*t-_*_),I=0;T===0&&s===0?I=.5/e:T===n&&l===Math.PI&&(I=-.5/e);for(let E=0;E<=e;E++){let b=E/e,S=i+b*r;d.x=-f*Math.cos(S),d.y=_,d.z=f*Math.sin(S),x.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),v.push(b+I,1-m),M.push(c++)}u.push(M)}for(let T=0;T<n;T++)for(let M=0;M<e;M++){let m=u[T][M+1],h=u[T][M],_=u[T+1][M],f=u[T+1][M+1];(T!==0||s>0)&&g.push(m,h,f),(T!==n-1||l<Math.PI)&&g.push(h,_,f)}this.setIndex(g),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Er=class o extends bt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,s=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:s,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],p=new C,g=new C,x=new C;for(let y=0;y<=n;y++){let v=s+y/n*a;for(let T=0;T<=i;T++){let M=T/i*r;g.x=(t+e*Math.cos(v))*Math.cos(M),g.y=(t+e*Math.cos(v))*Math.sin(M),g.z=e*Math.sin(v),c.push(g.x,g.y,g.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),x.subVectors(g,p).normalize(),u.push(x.x,x.y,x.z),d.push(T/i),d.push(y/n)}}for(let y=1;y<=n;y++)for(let v=1;v<=i;v++){let T=(i+1)*y+v-1,M=(i+1)*(y-1)+v-1,m=(i+1)*(y-1)+v,h=(i+1)*y+v;l.push(T,M,h),l.push(M,m,h)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Rr=class o extends bt{constructor(t=new vr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new C,l=new C,c=new X,u=new C,d=[],p=[],g=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(g,2));function y(){for(let m=0;m<e;m++)v(m);v(r===!1?e:0),M(),T()}function v(m){u=t.getPointAt(m/e,u);let h=s.normals[m],_=s.binormals[m];for(let f=0;f<=i;f++){let I=f/i*Math.PI*2,E=Math.sin(I),b=-Math.cos(I);l.x=b*h.x+E*_.x,l.y=b*h.y+E*_.y,l.z=b*h.z+E*_.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function T(){for(let m=1;m<=e;m++)for(let h=1;h<=i;h++){let _=(i+1)*(m-1)+(h-1),f=(i+1)*m+(h-1),I=(i+1)*m+h,E=(i+1)*(m-1)+h;x.push(_,f,E),x.push(f,I,E)}}function M(){for(let m=0;m<=e;m++)for(let h=0;h<=i;h++)c.x=m/e,c.y=h/i,g.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new o(new ro[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xh(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];if(Yu(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Yu(i[0])){let r=[];for(let s=0,a=i.length;s<a;s++)r[s]=i[s].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ee(o){let t={};for(let e=0;e<o.length;e++){let n=xh(o[e]);for(let i in n)t[i]=n[i]}return t}function Yu(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function ci(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function Os(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}var vn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}s=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let a=n+s>>>1;t<e[a]?s=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends vn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,s=t+1,a=i[r],l=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case cl:r=t,a=2*e-n;break;case ul:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cl:s=t,l=2*n-e;break;case ul:s=1,l=n+i[1]-i[0];break;default:s=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-e)/(i-e),y=x*x,v=y*x,T=-p*v+2*p*y-p*x,M=(1+p)*v+(-1.5-2*p)*y+(-.5+p)*x+1,m=(-1-g)*v+(1.5+g)*y+.5*x,h=g*v-g*y;for(let _=0;_!==a;++_)r[_]=T*s[u+_]+M*s[c+_]+m*s[l+_]+h*s[d+_];return r}},oo=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let p=0;p!==a;++p)r[p]=s[c+p]*d+s[l+p]*u;return r}},ao=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},lo=class extends vn{interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-e)/(i-e),y=1-x;for(let v=0;v!==a;++v)r[v]=s[c+v]*y+s[l+v]*x;return r}let p=a*2,g=t-1;for(let x=0;x!==a;++x){let y=s[c+x],v=s[l+x],T=g*p+x*2,M=d[T],m=d[T+1],h=t*p+x*2,_=u[h],f=u[h+1],I=Xp(n,e,M,_,i);r[x]=_h(I,y,m,f,v)}return r}};function _h(o,t,e,n,i){let r=1-o;return r*r*r*t+3*r*r*o*e+3*r*o*o*n+o*o*o*i}function Wp(o,t,e,n,i){let r=1-o;return 3*r*r*(e-t)+6*r*o*(n-e)+3*o*o*(i-n)}function Xp(o,t,e,n,i){let r=(o-t)/(i-t);for(let s=0;s<8;s++){let a=_h(r,t,e,n,i)-o;if(Math.abs(a)<1e-10)break;let l=Wp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ci(e,this.TimeBufferType),this.values=ci(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ci(t.times,Array),values:ci(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Os(t.settings)&&(n.settings={inTangents:ci(t.settings.inTangents,Array),outTangents:ci(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case Xs:e=this.InterpolantFactoryMethodLinear;break;case ks:e=this.InterpolantFactoryMethodSmooth;break;case al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return ks;case this.InterpolantFactoryMethodBezier:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Os(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Os(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(s!==null&&s>l){Pt("KeyframeTrack: Out of order keys.",this,a,l,s),t=!1;break}s=l}if(i!==void 0&&Vd(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ks,r=t.length-1,s=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,p=d-n,g=d+n;for(let x=0;x!==n;++x){let y=e[d+x];if(y!==e[p+x]||y!==e[g+x]){l=!0;break}}}if(l){if(a!==s){t[s]=t[a];let d=a*n,p=s*n;for(let g=0;g!==n;++g)e[p+g]=e[d+g]}++s}}if(r>0){t[s]=t[r];for(let a=r*n,l=s*n,c=0;c!==n;++c)e[l+c]=e[a+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Os(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Zu(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]+=t}function Ju(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]*=t}fe.prototype.ValueTypeName="";fe.prototype.TimeBufferType=Float32Array;fe.prototype.ValueBufferType=Float32Array;fe.prototype.DefaultInterpolation=Xs;var Sn=class extends fe{constructor(t,e,n){super(t,e,n)}};Sn.prototype.ValueTypeName="bool";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=fr;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}};co.prototype.ValueTypeName="color";var uo=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}};uo.prototype.ValueTypeName="number";var ho=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)ve.slerpFlat(r,0,s,c-a,s,c,l);return r}},Ir=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends fe{constructor(t,e,n){super(t,e,n)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=fr;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}};fo.prototype.ValueTypeName="vector";var po=class{constructor(t,e,n){let i=this,r=!1,s=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,s,a),r=!0},this.itemEnd=function(u){s++,i.onProgress!==void 0&&i.onProgress(u,s,a),s===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let g=c[d],x=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new po,mo=class{constructor(t){this.manager=t!==void 0?t:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bl="\\[\\]\\.:\\/",Yp=new RegExp("["+Bl+"]","g"),Fl="[^"+Bl+"]",Zp="[^"+Bl.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Fl),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),Qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),jp=new RegExp("^"+Jp+$p+Kp+Qp+"$"),t0=["material","materials","bones","map"],zs=["__proto__","constructor","prototype"],yl=class{constructor(t,e,n){let i=n||Lt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Lt=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=jp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);t0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zs.includes(n)||zs.includes(e.objectIndex)||zs.includes(i)||zs.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(s[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=yl;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M2=new Float32Array(1);var vl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},$u=new X,go=class{constructor(t=new X(1/0,1/0),e=new X(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$u.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$u).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ku=new C,Vs=new C,ui=new C,hi=new C,Ka=new C,e0=new C,n0=new C,Rt=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ku.subVectors(t,this.start),Vs.subVectors(this.end,this.start);let n=Vs.dot(Vs);if(n===0)return 0;let r=Vs.dot(Ku)/n;return e&&(r=dt(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=e0,n=n0){let i=10000000000000001e-32,r,s,a=this.start,l=t.start,c=this.end,u=t.end;ui.subVectors(c,a),hi.subVectors(u,l),Ka.subVectors(a,l);let d=ui.dot(ui),p=hi.dot(hi),g=hi.dot(Ka);if(d<=i&&p<=i)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(d<=i)r=0,s=g/p,s=dt(s,0,1);else{let x=ui.dot(Ka);if(p<=i)s=0,r=dt(-x/d,0,1);else{let y=ui.dot(hi),v=d*p-y*y;v!==0?r=dt((y*g-x*p)/v,0,1):r=0,s=(y*r+g)/p,s<0?(s=0,r=dt(-x/d,0,1)):s>1&&(s=1,r=dt((y-x)/d,0,1))}}return e.copy(a).addScaledVector(ui,r),n.copy(l).addScaledVector(hi,s),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Cr=class{constructor(){this.type="ShapePath",this.color=new Dt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new nn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let u=!1,d=c.length;for(let p=0,g=d-1;p<d;g=p++){let x=c[p],y=c[g];x.y>l.y!=y.y>l.y&&l.x<(y.x-x.x)*(l.y-x.y)/(y.y-x.y)+x.x&&(u=!u)}return u}function e(l,c){let u=c.getCenter(new X);if(t(u,l))return u;let d=u.y,p=[],g=l.length;for(let x=0;x<g;x++){let y=l[x],v=l[(x+1)%g];if(y.y>d!=v.y>d){let T=y.x+(d-y.y)*(v.x-y.x)/(v.y-y.y);p.push(T)}}return p.length>1&&(p.sort((x,y)=>x-y),u.x=(p[0]+p[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Bt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=gn.area(c);if(u===0)continue;let d=new go;for(let p=0;p<c.length;p++)d.expandByPoint(c[p]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let p=r[d];if(p.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,p.points)){c.container=p.exclude?p.container:p,u=p.winding,c.winding+=u;break}}i(c.winding)===i(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let s=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new rn;c.curves=l.subPath.curves,s.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let u=new nn;u.curves=l.subPath.curves,c.holes.push(u)}return s}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,em=`#ifdef USE_ANISOTROPY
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,am=`uniform sampler2D dfgLUT;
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
}`,lm=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform float backgroundBlurriness;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:u0,alphahash_pars_fragment:h0,alphamap_fragment:f0,alphamap_pars_fragment:d0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:x0,batching_pars_vertex:_0,batching_vertex:y0,begin_vertex:v0,beginnormal_vertex:S0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:T0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:R0,color_fragment:I0,color_pars_fragment:C0,color_pars_vertex:q0,color_vertex:P0,common:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:B0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:z0,envmap_fragment:V0,envmap_common_pars_fragment:k0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:em,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:K0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:j0,lights_pars_begin:tm,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:rm,lights_phong_pars_fragment:sm,lights_physical_fragment:om,lights_physical_pars_fragment:am,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:um,lightprobes_pars_fragment:hm,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:xm,map_particle_fragment:_m,map_particle_pars_fragment:ym,metalnessmap_fragment:vm,metalnessmap_pars_fragment:Sm,morphinstance_vertex:Mm,morphcolor_vertex:bm,morphnormal_vertex:Tm,morphtarget_pars_vertex:wm,morphtarget_vertex:Am,normal_fragment_begin:Em,normal_fragment_maps:Rm,normal_pars_fragment:Im,normal_pars_vertex:Cm,normal_vertex:qm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Um,opaque_fragment:Bm,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:zm,dithering_fragment:Vm,dithering_pars_fragment:km,roughnessmap_fragment:Gm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:Ym,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:$m,skinning_vertex:Km,skinnormal_vertex:Qm,specularmap_fragment:jm,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:rg,uv_pars_fragment:sg,uv_pars_vertex:og,uv_vertex:ag,worldpos_vertex:lg,background_vert:cg,background_frag:ug,backgroundCube_vert:hg,backgroundCube_frag:fg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:xg,distance_frag:_g,equirect_vert:yg,equirect_frag:vg,linedashed_vert:Sg,linedashed_frag:Mg,meshbasic_vert:bg,meshbasic_frag:Tg,meshlambert_vert:wg,meshlambert_frag:Ag,meshmatcap_vert:Eg,meshmatcap_frag:Rg,meshnormal_vert:Ig,meshnormal_frag:Cg,meshphong_vert:qg,meshphong_frag:Pg,meshphysical_vert:Lg,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Ug,points_vert:Bg,points_frag:Fg,shadow_vert:Og,shadow_frag:zg,sprite_vert:Vg,sprite_frag:kg};var Q={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},vh={basic:{uniforms:ee([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:ee([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:ee([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:ee([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:ee([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Dt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:ee([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:ee([Q.points,Q.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:ee([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:ee([Q.common,Q.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:ee([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:ee([Q.sprite,Q.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:ee([Q.common,Q.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:ee([Q.lights,Q.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};vh.physical={uniforms:ee([vh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Gg=new ft;Gg.set(-1,0,0,0,1,0,0,0,1);var Uv={[Ml]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[Tl]:"CINEON_TONE_MAPPING",[wl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Rl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};var Bv=new Float32Array(16),Fv=new Float32Array(9),Ov=new Float32Array(4);var zv={[Ml]:"Linear",[bl]:"Reinhard",[Tl]:"Cineon",[wl]:"ACESFilmic",[El]:"AgX",[Rl]:"Neutral",[Al]:"Custom"};var Vv={[Qu]:"SHADOWMAP_TYPE_PCF",[ju]:"SHADOWMAP_TYPE_VSM"};var kv={[oh]:"ENVMAP_MODE_REFRACTION"};var Gv={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[sh]:"ENVMAP_BLENDING_ADD"};var Hg=new ft;Hg.set(-1,0,0,0,1,0,0,0,1);var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Uc={};hu(Uc,{AVERAGE:()=>zl,BVH:()=>On,BVHHelper:()=>Tc,BVHShaderGLSL:()=>ta,CENTER:()=>Ol,CONTAINED:()=>yo,ExtendedTriangle:()=>Nt,FloatVertexAttributeTexture:()=>ts,GeometryBVH:()=>Ue,INTERSECTED:()=>Le,IntVertexAttributeTexture:()=>Ac,LineBVH:()=>pc,LineLoopBVH:()=>Wo,LineSegmentsBVH:()=>Ho,MeshBVH:()=>Be,MeshBVHUniformStruct:()=>Ec,NOT_INTERSECTED:()=>ne,ObjectBVH:()=>$r,OrientedBox:()=>zt,PointsBVH:()=>gc,REVISION:()=>Io,SAH:()=>Vl,SKIP_GENERATION:()=>Xe,STOP_TRAVERSAL:()=>Sh,SkinnedMeshBVH:()=>Sc,StaticGeometryGenerator:()=>qc,UIntVertexAttributeTexture:()=>jr,VertexAttributeTexture:()=>Zi,acceleratedRaycast:()=>T1,computeBatchedBoundsTree:()=>R1,computeBoundsTree:()=>A1,disposeBatchedBoundsTree:()=>I1,disposeBoundsTree:()=>E1,estimateMemoryInBytes:()=>Nf,generateIndirectBuffer:()=>Ph,getBVHExtremes:()=>Df,getJSONStructure:()=>Bf,getTriangleHitPointInfo:()=>Hh,shaderDistanceFunction:()=>O1,shaderIntersectFunction:()=>z1,shaderStructs:()=>F1,validateBounds:()=>Uf});var Ol=0,zl=1,Vl=2,ne=0,Le=1,yo=2,Sh=3;var Pi=Math.pow(2,-24),Xe=Symbol("SKIP_GENERATION"),vo={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Xe]:!1};function Mt(o,t,e){return e.min.x=t[o],e.min.y=t[o+1],e.min.z=t[o+2],e.max.x=t[o+3],e.max.y=t[o+4],e.max.z=t[o+5],e}function Nr(o){let t=-1,e=-1/0;for(let n=0;n<3;n++){let i=o[n+3]-o[n];i>e&&(e=i,t=n)}return t}function kl(o,t,e){for(let n=0;n<3;n++){let i=t[o+2*n],r=t[o+2*n+1],s=i-r,a=i+r;s<e[n]&&(e[n]=s),a>e[n+3]&&(e[n+3]=a)}}function So(o){let t=o[3]-o[0],e=o[4]-o[1],n=o[5]-o[2];return 2*(t*e+e*n+n*t)}function _t(o,t){return t[o+15]===65535}function Tt(o,t){return t[o+6]}function It(o,t){return t[o+14]}function At(o){return o+8}function Et(o,t){let e=t[o+6];return o+e*8}function Tn(o,t){return t[o+7]}function Mo(o,t,e,n,i){let r=1/0,s=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,d=1/0,p=1/0,g=1/0,x=-1/0,y=-1/0,v=-1/0,T=o.offset||0;for(let M=(t-T)*6,m=(t+e-T)*6;M<m;M+=6){let h=o[M+0],_=o[M+1],f=h-_,I=h+_;f<r&&(r=f),I>l&&(l=I),h<d&&(d=h),h>x&&(x=h);let E=o[M+2],b=o[M+3],S=E-b,A=E+b;S<s&&(s=S),A>c&&(c=A),E<p&&(p=E),E>y&&(y=E);let w=o[M+4],R=o[M+5],D=w-R,L=w+R;D<a&&(a=D),L>u&&(u=L),w<g&&(g=w),w>v&&(v=w)}n[0]=r,n[1]=s,n[2]=a,n[3]=l,n[4]=c,n[5]=u,i[0]=d,i[1]=p,i[2]=g,i[3]=x,i[4]=y,i[5]=v}var Ze=8,Wl=8,Hl=new Int32Array(Ze),Ye=new Float32Array(Ze*6),Li=new Float32Array(Ze*6),De=new Float32Array(6),bo=new Float32Array(6),wn=new Int32Array(Wl),bh=new Float32Array(Wl*6);function Yg(o,t,e,n){for(let i=0;i<3;i++){let r=t[o+2*i],s=t[o+2*i+1],a=r-s,l=r+s;a<e[n+i]&&(e[n+i]=a),l>e[n+i+3]&&(e[n+i+3]=l)}}function Th(o,t){let e=o[t+3]-o[t],n=o[t+4]-o[t+1],i=o[t+5]-o[t+2];return 2*(e*n+n*i+i*e)}function wh(o,t,e,n,i,r){let s=-1,a=0;if(r===0)s=Nr(t),s!==-1&&(a=(t[s]+t[s+3])/2);else if(r===1)s=Nr(o),s!==-1&&(a=Zg(e,n,i,s));else if(r===2){let l=So(o),c=1.25*i,u=e.offset||0,d=(n-u)*6,p=(n+i-u)*6;for(let g=0;g<3;g++){let x=t[g],T=(t[g+3]-x)/Ze;if(i<Wl){for(let M=0;M<i;M++){let m=d+M*6,h=e[m+2*g],_=M;for(;_>0&&e[wn[_-1]+2*g]>h;)wn[_]=wn[_-1],_--;wn[_]=m}for(let M=0;M<3;M++)De[M]=1/0,De[M+3]=-1/0,bo[M]=1/0,bo[M+3]=-1/0;for(let M=i-1;M>=0;M--)kl(wn[M],e,bo),bh.set(bo,M*6);for(let M=0;M<i-1;M++){kl(wn[M],e,De);let m=e[wn[M+1]+2*g];if(e[wn[M]+2*g]===m)continue;let h=M+1,_=i-h,f=So(De)/l,I=Th(bh,h*6)/l,E=1+1.25*(f*h+I*_);E<c&&(s=g,c=E,a=m)}}else{for(let h=0;h<Ze;h++){Hl[h]=0;for(let _=0;_<3;_++)Ye[h*6+_]=1/0,Ye[h*6+_+3]=-1/0}for(let h=d;h<p;h+=6){let I=~~((e[h+2*g]-x)/T);I>=Ze&&(I=Ze-1),Hl[I]++,Yg(h,e,Ye,I*6)}let M=(Ze-1)*6;for(let h=0;h<6;h++)Li[M+h]=Ye[M+h];for(let h=Ze-2;h>=0;h--){let _=h*6,f=_+6;for(let I=0;I<3;I++)Li[_+I]=Math.min(Ye[_+I],Li[f+I]),Li[_+I+3]=Math.max(Ye[_+I+3],Li[f+I+3])}let m=0;for(let h=0;h<Ze-1;h++){let _=h*6,f=Hl[h];if(f!==0)for(let A=0;A<3;A++)m===0?(De[A]=Ye[_+A],De[A+3]=Ye[_+A+3]):(De[A]=Math.min(De[A],Ye[_+A]),De[A+3]=Math.max(De[A+3],Ye[_+A+3]));m+=f;let I=0,E=0;m!==0&&(I=So(De)/l);let b=i-m;b!==0&&(E=Th(Li,_+6)/l);let S=1+1.25*(I*m+E*b);S<c&&(s=g,c=S,a=x+T+h*T)}}}}else typeof r=="function"?{axis:s,pos:a}=r(o,t,e,n,i,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:s,pos:a}}function Zg(o,t,e,n){let i=0,r=o.offset;for(let s=t,a=t+e;s<a;s++)i+=o[(s-r)*6+n*2];return i/e}function Ah(o,t,e,n,i,r){let s=n,a=n+i-1,l=r.pos,c=r.axis*2,u=e.offset||0;for(;;){for(;s<=a&&e[(s-u)*6+c]<l;)s++;for(;s<=a&&e[(a-u)*6+c]>=l;)a--;if(s<a){for(let d=0;d<t;d++){let p=o[s*t+d];o[s*t+d]=o[a*t+d],o[a*t+d]=p}for(let d=0;d<6;d++){let p=s-u,g=a-u,x=e[p*6+d];e[p*6+d]=e[g*6+d],e[g*6+d]=x}s++,a--}else return s}}var Jg=Math.pow(2,32),Di=new Float32Array(6),To=new Float32Array(6);function $g(o,t,e,n,i,r){let{maxDepth:s,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:p=!1}=i,g=o.primitiveBuffer,x=o.primitiveBufferStride,y=p?SharedArrayBuffer:ArrayBuffer,v=new y(32*Math.max(1,2*Math.ceil(n)-1)),T=new Float32Array(v),M=new Uint32Array(v),m=new Uint16Array(v),h=0,_=!1;return Mo(t,e,n,Di,To),E(e,n,0),v.slice(0,h*32);function f(b){d&&d((b-r.offset)/r.count)}function I(b,S,A){let w=b*2;M[b+6]=S,m[w+14]=A,m[w+15]=65535,f(S+A)}function E(b,S,A){let w=h++,R=w*8;T.set(Di,R),!_&&A>=s&&(_=!0,a&&console.warn(`BVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`));let D=S>c;if(S<=l&&!D||A>=s){I(R,b,S);return}let L=wh(Di,To,t,b,S,u),U=L.axis===-1?-1:Ah(g,x,t,b,S,L);if(L.axis===-1||U===b||U===b+S){if(!D){I(R,b,S);return}L.axis=Math.max(0,Nr(Di)),U=b+Math.max(1,Math.floor(S/2))}M[R+7]=L.axis;let V=U-b;Mo(t,b,V,Di,To),E(b,V,A+1);let Z=h-w;if(Z>Jg)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");M[R+6]=Z;let H=S-V;Mo(t,U,H,Di,To),E(U,H,A+1)}}function Eh(o,t){let e=o.getRootRanges(t.range),n=e[0],i=e[e.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},s=new Float32Array(6*r.count);s.offset=r.offset,o.computePrimitiveBounds(r.offset,r.count,s),o._roots=e.map(a=>$g(o,s,a.offset,a.count,t,r))}var Me=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Xl=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},mt=new Xl;var An,Ui,Ni=[],wo=new Me(()=>new pt);function Rh(o,t,e,n,i,r){An=wo.getPrimitive(),Ui=wo.getPrimitive(),Ni.push(An,Ui),mt.setBuffer(o._roots[t]);let s=Yl(0,o.geometry,e,n,i,r);mt.clearBuffer(),wo.releasePrimitive(An),wo.releasePrimitive(Ui),Ni.pop(),Ni.pop();let a=Ni.length;return a>0&&(Ui=Ni[a-1],An=Ni[a-2]),s}function Yl(o,t,e,n,i=null,r=0,s=0){let{float32Array:a,uint16Array:l,uint32Array:c}=mt,u=o*2;if(_t(u,l)){let p=Tt(o,c),g=It(u,l);return Mt(o,a,An),n(p,g,!1,s,r+o/8,An)}else{let S=function(w){let{uint16Array:R,uint32Array:D}=mt,L=w*2;for(;!_t(L,R);)w=At(w),L=w*2;return Tt(w,D)},A=function(w){let{uint16Array:R,uint32Array:D}=mt,L=w*2;for(;!_t(L,R);)w=Et(w,D),L=w*2;return Tt(w,D)+It(L,R)},p=At(o),g=Et(o,c),x=p,y=g,v,T,M,m;if(i&&(M=An,m=Ui,Mt(x,a,M),Mt(y,a,m),v=i(M),T=i(m),T<v)){x=g,y=p;let w=v;v=T,T=w,M=m}M||(M=An,Mt(x,a,M));let h=_t(x*2,l),_=e(M,h,v,s+1,r+x/8),f;if(_===2){let w=S(x),D=A(x)-w;f=n(w,D,!0,s+1,r+x/8,M)}else f=_&&Yl(x,t,e,n,i,r,s+1);if(f)return!0;m=Ui,Mt(y,a,m);let I=_t(y*2,l),E=e(m,I,T,s+1,r+y/8),b;if(E===2){let w=S(y),D=A(y)-w;b=n(w,D,!0,s+1,r+y/8,m)}else b=E&&Yl(y,t,e,n,i,r,s+1);return!!b}}var Ur=new mt.constructor,Eo=new mt.constructor,En=new Me(()=>new pt),Bi=new pt,Fi=new pt,Zl=new pt,Jl=new pt,$l=!1;function Ih(o,t,e,n){if($l)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");$l=!0;let i=o._roots,r=t._roots,s,a=0,l=0,c=new rt().copy(e).invert();for(let u=0,d=i.length;u<d;u++){Ur.setBuffer(i[u]),l=0;let p=En.getPrimitive();Mt(0,Ur.float32Array,p),p.applyMatrix4(c);for(let g=0,x=r.length;g<x&&(Eo.setBuffer(r[g]),s=Ne(0,0,e,c,n,a,l,0,0,p),Eo.clearBuffer(),l+=r[g].byteLength/32,!s);g++);if(En.releasePrimitive(p),Ur.clearBuffer(),a+=i[u].byteLength/32,s)break}return $l=!1,s}function Ne(o,t,e,n,i,r=0,s=0,a=0,l=0,c=null,u=!1){let d,p;u?(d=Eo,p=Ur):(d=Ur,p=Eo);let g=d.float32Array,x=d.uint32Array,y=d.uint16Array,v=p.float32Array,T=p.uint32Array,M=p.uint16Array,m=o*2,h=t*2,_=_t(m,y),f=_t(h,M),I=!1;if(f&&_)u?I=i(Tt(t,T),It(t*2,M),Tt(o,x),It(o*2,y),l,s+t/8,a,r+o/8):I=i(Tt(o,x),It(o*2,y),Tt(t,T),It(t*2,M),a,r+o/8,l,s+t/8);else if(f){let E=En.getPrimitive();Mt(t,v,E),E.applyMatrix4(e);let b=At(o),S=Et(o,x);Mt(b,g,Bi),Mt(S,g,Fi);let A=E.intersectsBox(Bi),w=E.intersectsBox(Fi);I=A&&Ne(t,b,n,e,i,s,r,l,a+1,E,!u)||w&&Ne(t,S,n,e,i,s,r,l,a+1,E,!u),En.releasePrimitive(E)}else{let E=At(t),b=Et(t,T);Mt(E,v,Zl),Mt(b,v,Jl);let S=c.intersectsBox(Zl),A=c.intersectsBox(Jl);if(S&&A)I=Ne(o,E,e,n,i,r,s,a,l+1,c,u)||Ne(o,b,e,n,i,r,s,a,l+1,c,u);else if(S)if(_)I=Ne(o,E,e,n,i,r,s,a,l+1,c,u);else{let w=En.getPrimitive();w.copy(Zl).applyMatrix4(e);let R=At(o),D=Et(o,x);Mt(R,g,Bi),Mt(D,g,Fi);let L=w.intersectsBox(Bi),U=w.intersectsBox(Fi);I=L&&Ne(E,R,n,e,i,s,r,l,a+1,w,!u)||U&&Ne(E,D,n,e,i,s,r,l,a+1,w,!u),En.releasePrimitive(w)}else if(A)if(_)I=Ne(o,b,e,n,i,r,s,a,l+1,c,u);else{let w=En.getPrimitive();w.copy(Jl).applyMatrix4(e);let R=At(o),D=Et(o,x);Mt(R,g,Bi),Mt(D,g,Fi);let L=w.intersectsBox(Bi),U=w.intersectsBox(Fi);I=L&&Ne(b,R,n,e,i,s,r,l,a+1,w,!u)||U&&Ne(b,D,n,e,i,s,r,l,a+1,w,!u),En.releasePrimitive(w)}}return I}var Ro=new class{constructor(){let o=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,s)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=s,this.buffer=o=r._roots[s],this.uint16Array=e=new Uint16Array(o),this.uint32Array=t=new Uint32Array(o)},this.reset=()=>{this.root=null,this.buffer=o=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let s=r*2;for(;!_t(s,e);)r=At(r),s=r*2;return Tt(r,t)},this.getRangeEnd=r=>{let s=r*2;for(;!_t(s,e);)r=Et(r,t),s=r*2;return Tt(r,t)+It(s,e)};let i=(r,s,a)=>{let l=s*2,c=_t(l,e);if(!r(a,c,s)&&!c){let d=At(s),p=Et(s,t);i(r,d,a+1),i(r,p,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((s,a,l)=>{if(a){let c=l*2,u=t[l+6],d=e[c+14];return r(s,a,new Float32Array(o,l*4,6),u,d)}else{let c=Tn(l,t);return r(s,a,new Float32Array(o,l*4,6),c)}})}}};var Io="0.10.1";var Ch=new pt,Oi=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Io);var On=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...vo,...t},Eh(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let r=1/0,s=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let d=t,p=t+e;d<p;d++){this.writePrimitiveBounds(d,Oi,0);let[g,x,y,v,T,M]=Oi;g<r&&(r=g),v>l&&(l=v),x<s&&(s=x),T>c&&(c=T),y<a&&(a=y),M>u&&(u=M)}return n[i+0]=r,n[i+1]=s,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=u,n}computePrimitiveBounds(t,e,n){let i=n.offset||0;for(let r=t,s=t+e;r<s;r++){this.writePrimitiveBounds(r,Oi,0);let[a,l,c,u,d,p]=Oi,g=(a+u)/2,x=(l+d)/2,y=(c+p)/2,v=(u-a)/2,T=(d-l)/2,M=(p-c)/2,m=(r-i)*6;n[m+0]=g,n[m+1]=v+(Math.abs(g)+v)*Pi,n[m+2]=x,n[m+3]=T+(Math.abs(x)+T)*Pi,n[m+4]=y,n[m+5]=M+(Math.abs(y)+M)*Pi}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,i=e.length;n<i;n++)e[n]+=t}else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],s=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,d=2*u;_t(d,a)&&(s[u+6]+=t)}}}}traverse(t,e=0){Ro.setBVH(this,e),Ro.traverse(t),Ro.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let i=t[e],r=new Uint32Array(i),s=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,d=u*2;if(_t(d,s)){let g=Tt(u,r),x=It(d,s);this.writePrimitiveRangeBounds(g,x,Oi,0),a.set(Oi,u)}else{let g=At(u),x=Et(u,r);for(let y=0;y<3;y++){let v=a[g+y],T=a[g+y+3],M=a[x+y],m=a[x+y+3];a[u+y]=v<M?v:M,a[u+y+3]=T>m?T:m}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Mt(0,new Float32Array(n),Ch),t.union(Ch)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:s,iterate:a}=t;if(i&&r){let d=i;i=(p,g,x,y,v)=>d(p,g,x,y,v)?!0:a(p,g,this,r,x,y,s)}else i||(r?i=(d,p,g,x)=>a(d,p,this,r,g,x,s):i=(d,p,g)=>g);let l=!1,c=0,u=this._roots;for(let d=0,p=u.length;d<p;d++){let g=u[d];if(l=Rh(this,d,n,i,e,c),l)break;c+=g.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:i}=n;return Ih(this,t,e,i)}};function Co(){return typeof SharedArrayBuffer<"u"}function Br(o){return o.index?o.index.count:o.attributes.position.count}function Rn(o){return Br(o)/3}function Kl(o,t=ArrayBuffer){return o>65535?new Uint32Array(new t(4*o)):new Uint16Array(new t(2*o))}function qh(o,t){if(!o.index){let e=o.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Kl(e,n);o.setIndex(new St(i,1));for(let r=0;r<e;r++)i[r]=r}}function Ql(o,t,e){let n=Br(o)/e,i=t||o.drawRange,r=i.start/e,s=(i.start+i.count)/e,a=Math.max(0,r),l=Math.min(n,s)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function Kg(o,t){return o.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function jl(o,t,e){let n=Ql(o,t,e),i=Kg(o,e);if(!i.length)return[n];let r=[],s=n.offset,a=n.offset+n.count,l=Br(o)/e,c=[];for(let p of i){let{offset:g,count:x}=p,y=g,v=isFinite(x)?x:l-g,T=g+v;y<a&&T>s&&(c.push({pos:Math.max(s,y),isStart:!0}),c.push({pos:Math.min(a,T),isStart:!1}))}c.sort((p,g)=>p.pos!==g.pos?p.pos-g.pos:p.type==="end"?-1:1);let u=0,d=null;for(let p of c){let g=p.pos;u!==0&&g!==d&&r.push({offset:d,count:g-d}),u+=p.isStart?1:-1,d=g}return r}function Ph(o,t){let e=o[o.length-1],n=e.offset+e.count>2**16,i=o.reduce((c,u)=>c+u.count,0),r=n?4:2,s=t?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(s):new Uint16Array(s),l=0;for(let c=0;c<o.length;c++){let{offset:u,count:d}=o[c];for(let p=0;p<d;p++)a[l+p]=u+p;l+=d}return a}var Ue=class extends On{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Co())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...vo,...e},e[Xe]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let i=jl(e,t.range,n),r=Ph(i,t.useSharedArrayBuffer);this._indirectBuffer=r}else qh(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new pt))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:jl(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var de=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let r=0,s=t.length;r<s;r++){let l=t[r][e];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let r=0,s=e.length;r<s;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}};de.prototype.setFromBox=(function(){let o=new C;return function(e,n){let i=n.min,r=n.max,s=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){o.x=i.x*l+r.x*(1-l),o.y=i.y*c+r.y*(1-c),o.z=i.z*u+r.z*(1-u);let d=e.dot(o);s=Math.min(d,s),a=Math.max(d,a)}this.min=s,this.max=a}})();var Qg=(function(){let o=new C,t=new C,e=new C;return function(i,r,s){let a=i.start,l=o,c=r.start,u=t;e.subVectors(a,c),o.subVectors(i.end,i.start),t.subVectors(r.end,r.start);let d=e.dot(u),p=u.dot(l),g=u.dot(u),x=e.dot(l),v=l.dot(l)*g-p*p,T,M;v!==0?T=(d*p-x*g)/v:T=0,M=(d+T*p)/g,s.x=T,s.y=M}})(),Fr=(function(){let o=new X,t=new C,e=new C;return function(i,r,s,a){Qg(i,r,o);let l=o.x,c=o.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,s),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,s);return}else if(c>=0&&c<=1){l<0?i.at(0,s):i.at(1,s),r.closestPointToPoint(s,!0,a);return}else{let u;l<0?u=i.start:u=i.end;let d;c<0?d=r.start:d=r.end;let p=t,g=e;if(i.closestPointToPoint(d,!0,t),r.closestPointToPoint(u,!0,e),p.distanceToSquared(d)<=g.distanceToSquared(u)){s.copy(p),a.copy(d);return}else{s.copy(u),a.copy(g);return}}}})(),Lh=(function(){let o=new C,t=new C,e=new Xt,n=new Rt;return function(r,s){let{radius:a,center:l}=r,{a:c,b:u,c:d}=s;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,o).distanceTo(l)<=a||(n.start=c,n.end=d,n.closestPointToPoint(l,!0,o).distanceTo(l)<=a)||(n.start=u,n.end=d,n.closestPointToPoint(l,!0,o).distanceTo(l)<=a))return!0;let y=s.getPlane(e);if(Math.abs(y.distanceToPoint(l))<=a){let T=y.projectPoint(l,t);if(s.containsPoint(T))return!0}return!1}})();var jg=["x","y","z"],on=1e-15,Dh=on*on;function be(o){return Math.abs(o)<on}var Nt=class extends vt{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new de),this.points=[this.a,this.b,this.c],this.plane=new Xt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Rt,this.needsUpdate=!0}intersectsSphere(t){return Lh(t,this)}update(){let t=this.a,e=this.b,n=this.c,i=this.points,r=this.satAxes,s=this.satBounds,a=r[0],l=s[0];this.getNormal(a),l.setFromPoints(a,i);let c=r[1],u=s[1];c.subVectors(t,e),u.setFromPoints(c,i);let d=r[2],p=s[2];d.subVectors(e,n),p.setFromPoints(d,i);let g=r[3],x=s[3];g.subVectors(n,t),x.setFromPoints(g,i);let y=c.length(),v=d.length(),T=g.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<on?v<on||T<on?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):v<on?T<on?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):T<on&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Nt.prototype.closestPointToSegment=(function(){let o=new C,t=new C,e=new Rt;return function(i,r=null,s=null){this.needsUpdate&&this.update();let{start:a,end:l}=i,c=this.points,u,d=1/0,p=this.plane.distanceToPoint(a),g=this.plane.distanceToPoint(l);if(p*g<0&&this.plane.intersectLine(i,o)!==null&&this.containsPoint(o))return r&&r.copy(o),s&&s.copy(o),0;for(let x=0;x<3;x++){let y=(x+1)%3;e.start.copy(c[x]),e.end.copy(c[y]),Fr(e,i,o,t),u=o.distanceToSquared(t),u<d&&(d=u,r&&r.copy(o),s&&s.copy(t))}return this.closestPointToPoint(a,o),u=a.distanceToSquared(o),u<d&&(d=u,r&&r.copy(o),s&&s.copy(a)),this.closestPointToPoint(l,o),u=l.distanceToSquared(o),u<d&&(d=u,r&&r.copy(o),s&&s.copy(l)),Math.sqrt(d)}})();Nt.prototype.intersectsTriangle=(function(){let o=new Nt,t=new de,e=new de,n=new C,i=new C,r=new C,s=new C,a=new Rt,l=new Rt,c=new C,u=new X,d=new X;function p(m,h,_,f){let I=n;!m.isDegenerateIntoPoint&&!m.isDegenerateIntoSegment?I.copy(m.plane.normal):I.copy(h.plane.normal);let E=m.satBounds,b=m.satAxes;for(let w=1;w<4;w++){let R=E[w],D=b[w];if(t.setFromPoints(D,h.points),R.isSeparated(t)||(s.copy(I).cross(D),t.setFromPoints(s,m.points),e.setFromPoints(s,h.points),t.isSeparated(e)))return!1}let S=h.satBounds,A=h.satAxes;for(let w=1;w<4;w++){let R=S[w],D=A[w];if(t.setFromPoints(D,m.points),R.isSeparated(t)||(s.crossVectors(I,D),t.setFromPoints(s,m.points),e.setFromPoints(s,h.points),t.isSeparated(e)))return!1}return _&&(f||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),_.start.set(0,0,0),_.end.set(0,0,0)),!0}function g(m,h,_,f,I,E,b,S,A,w,R){let D=b/(b-S);w.x=f+(I-f)*D,R.start.subVectors(h,m).multiplyScalar(D).add(m),D=b/(b-A),w.y=f+(E-f)*D,R.end.subVectors(_,m).multiplyScalar(D).add(m)}function x(m,h,_,f,I,E,b,S,A,w,R){if(I>0)g(m.c,m.a,m.b,f,h,_,A,b,S,w,R);else if(E>0)g(m.b,m.a,m.c,_,h,f,S,b,A,w,R);else if(S*A>0||b!=0)g(m.a,m.b,m.c,h,_,f,b,S,A,w,R);else if(S!=0)g(m.b,m.a,m.c,_,h,f,S,b,A,w,R);else if(A!=0)g(m.c,m.a,m.b,f,h,_,A,b,S,w,R);else return!0;return!1}function y(m,h,_,f){let I=h.degenerateSegment,E=m.plane.distanceToPoint(I.start),b=m.plane.distanceToPoint(I.end);return be(E)?be(b)?p(m,h,_,f):(_&&(_.start.copy(I.start),_.end.copy(I.start)),m.containsPoint(I.start)):be(b)?(_&&(_.start.copy(I.end),_.end.copy(I.end)),m.containsPoint(I.end)):m.plane.intersectLine(I,n)!=null?(_&&(_.start.copy(n),_.end.copy(n)),m.containsPoint(n)):!1}function v(m,h,_){let f=h.a;return be(m.plane.distanceToPoint(f))&&m.containsPoint(f)?(_&&(_.start.copy(f),_.end.copy(f)),!0):!1}function T(m,h,_){let f=m.degenerateSegment,I=h.a;return f.closestPointToPoint(I,!0,n),I.distanceToSquared(n)<Dh?(_&&(_.start.copy(I),_.end.copy(I)),!0):!1}function M(m,h,_,f){if(m.isDegenerateIntoSegment)if(h.isDegenerateIntoSegment){let I=m.degenerateSegment,E=h.degenerateSegment,b=i,S=r;I.delta(b),E.delta(S);let A=n.subVectors(E.start,I.start),w=b.x*S.y-b.y*S.x;if(be(w))return!1;let R=(A.x*S.y-A.y*S.x)/w,D=-(b.x*A.y-b.y*A.x)/w;if(R<0||R>1||D<0||D>1)return!1;let L=I.start.z+b.z*R,U=E.start.z+S.z*D;return be(L-U)?(_&&(_.start.copy(I.start).addScaledVector(b,R),_.end.copy(I.start).addScaledVector(b,R)),!0):!1}else return h.isDegenerateIntoPoint?T(m,h,_):y(h,m,_,f);else{if(m.isDegenerateIntoPoint)return h.isDegenerateIntoPoint?h.a.distanceToSquared(m.a)<Dh?(_&&(_.start.copy(m.a),_.end.copy(m.a)),!0):!1:h.isDegenerateIntoSegment?T(h,m,_):v(h,m,_);if(h.isDegenerateIntoPoint)return v(m,h,_);if(h.isDegenerateIntoSegment)return y(m,h,_,f)}}return function(h,_=null,f=!1){this.needsUpdate&&this.update(),h.isExtendedTriangle?h.needsUpdate&&h.update():(o.copy(h),o.update(),h=o);let I=M(this,h,_,f);if(I!==void 0)return I;let E=this.plane,b=h.plane,S=b.distanceToPoint(this.a),A=b.distanceToPoint(this.b),w=b.distanceToPoint(this.c);be(S)&&(S=0),be(A)&&(A=0),be(w)&&(w=0);let R=S*A,D=S*w;if(R>0&&D>0)return!1;let L=E.distanceToPoint(h.a),U=E.distanceToPoint(h.b),V=E.distanceToPoint(h.c);be(L)&&(L=0),be(U)&&(U=0),be(V)&&(V=0);let Z=L*U,H=L*V;if(Z>0&&H>0)return!1;i.copy(E.normal),r.copy(b.normal);let j=i.cross(r),J=0,K=Math.abs(j.x),q=Math.abs(j.y);q>K&&(K=q,J=1),Math.abs(j.z)>K&&(J=2);let N=jg[J],W=this.a[N],O=this.b[N],Y=this.c[N],z=h.a[N],$=h.b[N],et=h.c[N];if(x(this,W,O,Y,R,D,S,A,w,u,a))return p(this,h,_,f);if(x(h,z,$,et,Z,H,L,U,V,d,l))return p(this,h,_,f);if(u.y<u.x){let st=u.y;u.y=u.x,u.x=st,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(d.y<d.x){let st=d.y;d.y=d.x,d.x=st,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<d.x||d.y<u.x?!1:(_&&(d.x>u.x?_.start.copy(l.start):_.start.copy(a.start),d.y<u.y?_.end.copy(l.end):_.end.copy(a.end)),!0)}})();Nt.prototype.distanceToPoint=(function(){let o=new C;return function(e){return this.closestPointToPoint(e,o),e.distanceTo(o)}})();Nt.prototype.distanceToTriangle=(function(){let o=new C,t=new C,e=["a","b","c"],n=new Rt,i=new Rt;return function(s,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(s,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let d=0;d<3;d++){let p,g=e[d],x=s[g];this.closestPointToPoint(x,o),p=x.distanceToSquared(o),p<u&&(u=p,a&&a.copy(o),l&&l.copy(x));let y=this[g];s.closestPointToPoint(y,o),p=y.distanceToSquared(o),p<u&&(u=p,a&&a.copy(y),l&&l.copy(o))}for(let d=0;d<3;d++){let p=e[d],g=e[(d+1)%3];n.set(this[p],this[g]);for(let x=0;x<3;x++){let y=e[x],v=e[(x+1)%3];i.set(s[y],s[v]),Fr(n,i,o,t);let T=o.distanceToSquared(t);T<u&&(u=T,a&&a.copy(o),l&&l.copy(t))}}return Math.sqrt(u)}})();var zt=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new rt,this.invMatrix=new rt,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new de),this.alignedSatBounds=new Array(3).fill().map(()=>new de),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};zt.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let d=0;d<=1;d++){let p=1*c|2*u|4*d,g=i[p];g.x=c?n.x:e.x,g.y=u?n.y:e.y,g.z=d?n.z:e.z,g.applyMatrix4(t)}let r=this.satBounds,s=this.satAxes,a=i[0];for(let c=0;c<3;c++){let u=s[c],d=r[c],p=1<<c,g=i[p];u.subVectors(a,g),d.setFromPoints(u,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();zt.prototype.intersectsBox=(function(){let o=new de;return function(e){this.needsUpdate&&this.update();let n=e.min,i=e.max,r=this.satBounds,s=this.satAxes,a=this.alignedSatBounds;if(o.min=n.x,o.max=i.x,a[0].isSeparated(o)||(o.min=n.y,o.max=i.y,a[1].isSeparated(o))||(o.min=n.z,o.max=i.z,a[2].isSeparated(o)))return!1;for(let l=0;l<3;l++){let c=s[l],u=r[l];if(o.setFromBox(c,e),u.isSeparated(o))return!1}return!0}})();zt.prototype.intersectsTriangle=(function(){let o=new Nt,t=new Array(3),e=new de,n=new de,i=new C;return function(s){this.needsUpdate&&this.update(),s.isExtendedTriangle?s.needsUpdate&&s.update():(o.copy(s),o.update(),s=o);let a=this.satBounds,l=this.satAxes;t[0]=s.a,t[1]=s.b,t[2]=s.c;for(let p=0;p<3;p++){let g=a[p],x=l[p];if(e.setFromPoints(x,t),g.isSeparated(e))return!1}let c=s.satBounds,u=s.satAxes,d=this.points;for(let p=0;p<3;p++){let g=c[p],x=u[p];if(e.setFromPoints(x,d),g.isSeparated(e))return!1}for(let p=0;p<3;p++){let g=l[p];for(let x=0;x<4;x++){let y=u[x];if(i.crossVectors(g,y),e.setFromPoints(i,t),n.setFromPoints(i,d),e.isSeparated(n))return!1}}return!0}})();zt.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();zt.prototype.distanceToPoint=(function(){let o=new C;return function(e){return this.closestPointToPoint(e,o),e.distanceTo(o)}})();zt.prototype.distanceToBox=(function(){let o=["x","y","z"],t=new Array(12).fill().map(()=>new Rt),e=new Array(12).fill().map(()=>new Rt),n=new C,i=new C;return function(s,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(s))return(l||c)&&(s.getCenter(i),this.closestPointToPoint(i,n),s.clampPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let u=a*a,d=s.min,p=s.max,g=this.points,x=1/0;for(let v=0;v<8;v++){let T=g[v];i.copy(T).clamp(d,p);let M=T.distanceToSquared(i);if(M<x&&(x=M,l&&l.copy(T),c&&c.copy(i),M<u))return Math.sqrt(M)}let y=0;for(let v=0;v<3;v++)for(let T=0;T<=1;T++)for(let M=0;M<=1;M++){let m=(v+1)%3,h=(v+2)%3,_=T<<m|M<<h,f=1<<v|T<<m|M<<h,I=g[_],E=g[f];t[y].set(I,E);let S=o[v],A=o[m],w=o[h],R=e[y],D=R.start,L=R.end;D[S]=d[S],D[A]=T?d[A]:p[A],D[w]=M?d[w]:p[w],L[S]=p[S],L[A]=T?d[A]:p[A],L[w]=M?d[w]:p[w],y++}for(let v=0;v<=1;v++)for(let T=0;T<=1;T++)for(let M=0;M<=1;M++){i.x=v?p.x:d.x,i.y=T?p.y:d.y,i.z=M?p.z:d.z,this.closestPointToPoint(i,n);let m=i.distanceToSquared(n);if(m<x&&(x=m,l&&l.copy(n),c&&c.copy(i),m<u))return Math.sqrt(m)}for(let v=0;v<12;v++){let T=t[v];for(let M=0;M<12;M++){let m=e[M];Fr(T,m,n,i);let h=n.distanceToSquared(i);if(h<x&&(x=h,l&&l.copy(n),c&&c.copy(i),h<u))return Math.sqrt(h)}}return Math.sqrt(x)}})();var tc=class extends Me{constructor(){super(()=>new Nt)}},re=new tc;var Or=new C,ec=new C;function Nh(o,t,e={},n=0,i=1/0){let r=n*n,s=i*i,a=1/0,l=null;if(o.shapecast({boundsTraverseOrder:u=>(Or.copy(t).clamp(u.min,u.max),Or.distanceToSquared(t)),intersectsBounds:(u,d,p)=>p<a&&p<s,intersectsTriangle:(u,d)=>{u.closestPointToPoint(t,Or);let p=t.distanceToSquared(Or);return p<a&&(ec.copy(Or),a=p,l=d),p<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(ec):e.point=ec.clone(),e.distance=c,e.faceIndex=l,e}var qo=parseInt("188")>=169,t1=parseInt("188")<=161,zn=new C,Vn=new C,kn=new C,Po=new X,Lo=new X,Do=new X,Uh=new C,Bh=new C,Fh=new C,zr=new C;function e1(o,t,e,n,i,r,s,a){let l;if(r===Ii?l=o.intersectTriangle(n,e,t,!0,i):l=o.intersectTriangle(t,e,n,r!==qr,i),l===null)return null;let c=o.origin.distanceTo(i);return c<s||c>a?null:{distance:c,point:i.clone()}}function Oh(o,t,e,n,i,r,s,a,l,c,u){zn.fromBufferAttribute(t,r),Vn.fromBufferAttribute(t,s),kn.fromBufferAttribute(t,a);let d=e1(o,zn,Vn,kn,zr,l,c,u);if(d){if(n){Po.fromBufferAttribute(n,r),Lo.fromBufferAttribute(n,s),Do.fromBufferAttribute(n,a),d.uv=new X;let g=vt.getInterpolation(zr,zn,Vn,kn,Po,Lo,Do,d.uv);qo||(d.uv=g)}if(i){Po.fromBufferAttribute(i,r),Lo.fromBufferAttribute(i,s),Do.fromBufferAttribute(i,a),d.uv1=new X;let g=vt.getInterpolation(zr,zn,Vn,kn,Po,Lo,Do,d.uv1);qo||(d.uv1=g),t1&&(d.uv2=d.uv1)}if(e){Uh.fromBufferAttribute(e,r),Bh.fromBufferAttribute(e,s),Fh.fromBufferAttribute(e,a),d.normal=new C;let g=vt.getInterpolation(zr,zn,Vn,kn,Uh,Bh,Fh,d.normal);d.normal.dot(o.direction)>0&&d.normal.multiplyScalar(-1),qo||(d.normal=g)}let p={a:r,b:s,c:a,normal:new C,materialIndex:0};if(vt.getNormal(zn,Vn,kn,p.normal),d.face=p,d.faceIndex=r,qo){let g=new C;vt.getBarycoord(zr,zn,Vn,kn,g),d.barycoord=g}}return d}function zh(o){return o&&o.isMaterial?o.side:o}function zi(o,t,e,n,i,r,s){let a=n*3,l=a+0,c=a+1,u=a+2,{index:d,groups:p}=o;o.index&&(l=d.getX(l),c=d.getX(c),u=d.getX(u));let{position:g,normal:x,uv:y,uv1:v}=o.attributes;if(Array.isArray(t)){let T=n*3;for(let M=0,m=p.length;M<m;M++){let{start:h,count:_,materialIndex:f}=p[M];if(T>=h&&T<h+_){let I=zh(t[f]),E=Oh(e,g,x,y,v,l,c,u,I,r,s);if(E)if(E.faceIndex=n,E.face.materialIndex=f,i)i.push(E);else return E}}}else{let T=zh(t),M=Oh(e,g,x,y,v,l,c,u,T,r,s);if(M)if(M.faceIndex=n,M.face.materialIndex=0,i)i.push(M);else return M}return null}function Ut(o,t,e,n){let i=o.a,r=o.b,s=o.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c)}var Vr=new C,kr=new C,Gr=new C,Vh=new X,kh=new X,Gh=new X;function Hh(o,t,e,n){let i=t.getIndex().array,r=t.getAttribute("position"),s=t.getAttribute("uv"),a=i[e*3],l=i[e*3+1],c=i[e*3+2];Vr.fromBufferAttribute(r,a),kr.fromBufferAttribute(r,l),Gr.fromBufferAttribute(r,c);let u=0,d=t.groups,p=e*3;for(let y=0,v=d.length;y<v;y++){let T=d[y],{start:M,count:m}=T;if(p>=M&&p<M+m){u=T.materialIndex;break}}let g=n&&n.barycoord?n.barycoord:new C;vt.getBarycoord(o,Vr,kr,Gr,g);let x=null;return s&&(Vh.fromBufferAttribute(s,a),kh.fromBufferAttribute(s,l),Gh.fromBufferAttribute(s,c),n&&n.uv?x=n.uv:x=new X,vt.getInterpolation(o,Vr,kr,Gr,Vh,kh,Gh,x)),n?(n.face||(n.face={}),n.face.a=a,n.face.b=l,n.face.c=c,n.face.materialIndex=u,n.face.normal||(n.face.normal=new C),vt.getNormal(Vr,kr,Gr,n.face.normal),x&&(n.uv=x),n.barycoord=g,n):{face:{a,b:l,c,materialIndex:u,normal:vt.getNormal(Vr,kr,Gr,new C)},uv:x,barycoord:g}}function Wh(o,t,e,n,i,r,s,a){let{geometry:l,_indirectBuffer:c}=o;for(let u=n,d=n+i;u<d;u++)zi(l,t,e,u,r,s,a)}function Xh(o,t,e,n,i,r,s){let{geometry:a,_indirectBuffer:l}=o,c=1/0,u=null;for(let d=n,p=n+i;d<p;d++){let g;g=zi(a,t,e,d,null,r,s),g&&g.distance<c&&(u=g,c=g.distance)}return u}function Yh(o,t,e,n,i,r,s){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=o,d=t+o;u<d;u++){let p;if(p=u,Ut(s,p*3,l,c),s.needsUpdate=!0,n(s,p,i,r))return!0}return!1}function Zh(o,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=o.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,s,a,l,c=0,u=o._roots;for(let p=0,g=u.length;p<g;p++)r=u[p],s=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(p,g,x=!1){let y=p*2;if(_t(y,a)){let v=Tt(p,s),T=It(y,a),M=1/0,m=1/0,h=1/0,_=-1/0,f=-1/0,I=-1/0;for(let E=3*v,b=3*(v+T);E<b;E++){let S=n[E],A=i.getX(S),w=i.getY(S),R=i.getZ(S);A<M&&(M=A),A>_&&(_=A),w<m&&(m=w),w>f&&(f=w),R<h&&(h=R),R>I&&(I=R)}return l[p+0]!==M||l[p+1]!==m||l[p+2]!==h||l[p+3]!==_||l[p+4]!==f||l[p+5]!==I?(l[p+0]=M,l[p+1]=m,l[p+2]=h,l[p+3]=_,l[p+4]=f,l[p+5]=I,!0):!1}else{let v=At(p),T=Et(p,s),M=x,m=!1,h=!1;if(t){if(!M){let S=v/8+g/32,A=T/8+g/32;m=t.has(S),h=t.has(A),M=!m&&!h}}else m=!0,h=!0;let _=M||m,f=M||h,I=!1;_&&(I=d(v,g,M));let E=!1;f&&(E=d(T,g,M));let b=I||E;if(b)for(let S=0;S<3;S++){let A=v+S,w=T+S,R=l[A],D=l[A+3],L=l[w],U=l[w+3];l[p+S]=R<L?R:L,l[p+S+3]=D>U?D:U}return b}}}function jt(o,t,e,n,i){let r,s,a,l,c,u,d=1/e.direction.x,p=1/e.direction.y,g=1/e.direction.z,x=e.origin.x,y=e.origin.y,v=e.origin.z,T=t[o],M=t[o+3],m=t[o+1],h=t[o+3+1],_=t[o+2],f=t[o+3+2];return d>=0?(r=(T-x)*d,s=(M-x)*d):(r=(M-x)*d,s=(T-x)*d),p>=0?(a=(m-y)*p,l=(h-y)*p):(a=(h-y)*p,l=(m-y)*p),r>l||a>s||((a>r||isNaN(r))&&(r=a),(l<s||isNaN(s))&&(s=l),g>=0?(c=(_-v)*g,u=(f-v)*g):(c=(f-v)*g,u=(_-v)*g),r>u||c>s)?!1:((c>r||r!==r)&&(r=c),(u<s||s!==s)&&(s=u),r<=i&&s>=n)}function Jh(o,t,e,n,i,r,s,a){let{geometry:l,_indirectBuffer:c}=o;for(let u=n,d=n+i;u<d;u++){let p=c?c[u]:u;zi(l,t,e,p,r,s,a)}}function $h(o,t,e,n,i,r,s){let{geometry:a,_indirectBuffer:l}=o,c=1/0,u=null;for(let d=n,p=n+i;d<p;d++){let g;g=zi(a,t,e,l?l[d]:d,null,r,s),g&&g.distance<c&&(u=g,c=g.distance)}return u}function Kh(o,t,e,n,i,r,s){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=o,d=t+o;u<d;u++){let p;if(p=e.resolveTriangleIndex(u),Ut(s,p*3,l,c),s.needsUpdate=!0,n(s,p,i,r))return!0}return!1}function Qh(o,t,e,n,i,r,s){mt.setBuffer(o._roots[t]),jt(0,mt.float32Array,n,r,s)&&nc(0,o,e,n,i,r,s),mt.clearBuffer()}function nc(o,t,e,n,i,r,s){let{float32Array:a,uint16Array:l,uint32Array:c}=mt,u=o*2;if(_t(u,l)){let p=Tt(o,c),g=It(u,l);Wh(t,e,n,p,g,i,r,s)}else{let p=At(o);jt(p,a,n,r,s)&&nc(p,t,e,n,i,r,s);let g=Et(o,c);jt(g,a,n,r,s)&&nc(g,t,e,n,i,r,s)}}var n1=["x","y","z"];function jh(o,t,e,n,i,r){mt.setBuffer(o._roots[t]);let s=null;return jt(0,mt.float32Array,n,i,r)&&(s=ic(0,o,e,n,i,r)),mt.clearBuffer(),s}function ic(o,t,e,n,i,r){let{float32Array:s,uint16Array:a,uint32Array:l}=mt,c=o*2;if(_t(c,a)){let d=Tt(o,l),p=It(c,a);return Xh(t,e,n,d,p,i,r)}else{let d=Tn(o,l),p=n1[d],x=n.direction[p]>=0,y,v;x?(y=At(o),v=Et(o,l)):(y=Et(o,l),v=At(o));let M=jt(y,s,n,i,r)?ic(y,t,e,n,i,r):null;if(M){let _=M.point[p];if(x?_<=s[v+d]:_>=s[v+d+3])return M}let h=jt(v,s,n,i,r)?ic(v,t,e,n,i,r):null;return M&&h?M.distance<=h.distance?M:h:M||h||null}}var No=new pt,Vi=new Nt,ki=new Nt,Hr=new rt,tf=new zt,Uo=new zt;function ef(o,t,e,n){mt.setBuffer(o._roots[t]);let i=rc(0,o,e,n);return mt.clearBuffer(),i}function rc(o,t,e,n,i=null){let{float32Array:r,uint16Array:s,uint32Array:a}=mt,l=o*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),tf.set(e.boundingBox.min,e.boundingBox.max,n),i=tf),_t(l,s)){let u=t.geometry,d=u.index,p=u.attributes.position,g=e.index,x=e.attributes.position,y=Tt(o,a),v=It(l,s);if(Hr.copy(n).invert(),e.boundsTree)return Mt(o,r,Uo),Uo.matrix.copy(Hr),Uo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:M=>Uo.intersectsBox(M),intersectsTriangle:M=>{M.a.applyMatrix4(n),M.b.applyMatrix4(n),M.c.applyMatrix4(n),M.needsUpdate=!0;for(let m=y*3,h=(v+y)*3;m<h;m+=3)if(Ut(ki,m,d,p),ki.needsUpdate=!0,M.intersectsTriangle(ki))return!0;return!1}});{let T=Rn(e);for(let M=y*3,m=(v+y)*3;M<m;M+=3){Ut(Vi,M,d,p),Vi.a.applyMatrix4(Hr),Vi.b.applyMatrix4(Hr),Vi.c.applyMatrix4(Hr),Vi.needsUpdate=!0;for(let h=0,_=T*3;h<_;h+=3)if(Ut(ki,h,g,x),ki.needsUpdate=!0,Vi.intersectsTriangle(ki))return!0}}}else{let u=At(o),d=Et(o,a);return Mt(u,r,No),!!(i.intersectsBox(No)&&rc(u,t,e,n,i)||(Mt(d,r,No),i.intersectsBox(No)&&rc(d,t,e,n,i)))}}var Bo=new rt,sc=new zt,Wr=new zt,i1=new C,r1=new C,s1=new C,o1=new C;function nf(o,t,e,n={},i={},r=0,s=1/0){t.boundingBox||t.computeBoundingBox(),sc.set(t.boundingBox.min,t.boundingBox.max,e),sc.needsUpdate=!0;let a=o.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,d=t.index,p=re.getPrimitive(),g=re.getPrimitive(),x=i1,y=r1,v=null,T=null;i&&(v=s1,T=o1);let M=1/0,m=null,h=null;return Bo.copy(e).invert(),Wr.matrix.copy(Bo),o.shapecast({boundsTraverseOrder:_=>sc.distanceToBox(_),intersectsBounds:(_,f,I)=>I<M&&I<s?(f&&(Wr.min.copy(_.min),Wr.max.copy(_.max),Wr.needsUpdate=!0),!0):!1,intersectsRange:(_,f)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>Wr.distanceToBox(E),intersectsBounds:(E,b,S)=>S<M&&S<s,intersectsRange:(E,b)=>{for(let S=E,A=E+b;S<A;S++){Ut(g,3*S,d,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let w=_,R=_+f;w<R;w++){Ut(p,3*w,c,l),p.needsUpdate=!0;let D=p.distanceToTriangle(g,x,v);if(D<M&&(y.copy(x),T&&T.copy(v),M=D,m=w,h=S),D<r)return!0}}}});{let I=Rn(t);for(let E=0,b=I;E<b;E++){Ut(g,3*E,d,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let S=_,A=_+f;S<A;S++){Ut(p,3*S,c,l),p.needsUpdate=!0;let w=p.distanceToTriangle(g,x,v);if(w<M&&(y.copy(x),T&&T.copy(v),M=w,m=S,h=E),w<r)return!0}}}}}),re.releasePrimitive(p),re.releasePrimitive(g),M===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=M,n.faceIndex=m,i&&(i.point?i.point.copy(T):i.point=T.clone(),i.point.applyMatrix4(Bo),y.applyMatrix4(Bo),i.distance=y.sub(i.point).length(),i.faceIndex=h),n)}function rf(o,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=o.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,s,a,l,c=0,u=o._roots;for(let p=0,g=u.length;p<g;p++)r=u[p],s=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(p,g,x=!1){let y=p*2;if(_t(y,a)){let v=Tt(p,s),T=It(y,a),M=1/0,m=1/0,h=1/0,_=-1/0,f=-1/0,I=-1/0;for(let E=v,b=v+T;E<b;E++){let S=3*o.resolveTriangleIndex(E);for(let A=0;A<3;A++){let w=S+A;w=n?n[w]:w;let R=i.getX(w),D=i.getY(w),L=i.getZ(w);R<M&&(M=R),R>_&&(_=R),D<m&&(m=D),D>f&&(f=D),L<h&&(h=L),L>I&&(I=L)}}return l[p+0]!==M||l[p+1]!==m||l[p+2]!==h||l[p+3]!==_||l[p+4]!==f||l[p+5]!==I?(l[p+0]=M,l[p+1]=m,l[p+2]=h,l[p+3]=_,l[p+4]=f,l[p+5]=I,!0):!1}else{let v=At(p),T=Et(p,s),M=x,m=!1,h=!1;if(t){if(!M){let S=v/8+g/32,A=T/8+g/32;m=t.has(S),h=t.has(A),M=!m&&!h}}else m=!0,h=!0;let _=M||m,f=M||h,I=!1;_&&(I=d(v,g,M));let E=!1;f&&(E=d(T,g,M));let b=I||E;if(b)for(let S=0;S<3;S++){let A=v+S,w=T+S,R=l[A],D=l[A+3],L=l[w],U=l[w+3];l[p+S]=R<L?R:L,l[p+S+3]=D>U?D:U}return b}}}function sf(o,t,e,n,i,r,s){mt.setBuffer(o._roots[t]),jt(0,mt.float32Array,n,r,s)&&oc(0,o,e,n,i,r,s),mt.clearBuffer()}function oc(o,t,e,n,i,r,s){let{float32Array:a,uint16Array:l,uint32Array:c}=mt,u=o*2;if(_t(u,l)){let p=Tt(o,c),g=It(u,l);Jh(t,e,n,p,g,i,r,s)}else{let p=At(o);jt(p,a,n,r,s)&&oc(p,t,e,n,i,r,s);let g=Et(o,c);jt(g,a,n,r,s)&&oc(g,t,e,n,i,r,s)}}var a1=["x","y","z"];function of(o,t,e,n,i,r){mt.setBuffer(o._roots[t]);let s=null;return jt(0,mt.float32Array,n,i,r)&&(s=ac(0,o,e,n,i,r)),mt.clearBuffer(),s}function ac(o,t,e,n,i,r){let{float32Array:s,uint16Array:a,uint32Array:l}=mt,c=o*2;if(_t(c,a)){let d=Tt(o,l),p=It(c,a);return $h(t,e,n,d,p,i,r)}else{let d=Tn(o,l),p=a1[d],x=n.direction[p]>=0,y,v;x?(y=At(o),v=Et(o,l)):(y=Et(o,l),v=At(o));let M=jt(y,s,n,i,r)?ac(y,t,e,n,i,r):null;if(M){let _=M.point[p];if(x?_<=s[v+d]:_>=s[v+d+3])return M}let h=jt(v,s,n,i,r)?ac(v,t,e,n,i,r):null;return M&&h?M.distance<=h.distance?M:h:M||h||null}}var Fo=new pt,Gi=new Nt,Hi=new Nt,Xr=new rt,af=new zt,Oo=new zt;function lf(o,t,e,n){mt.setBuffer(o._roots[t]);let i=lc(0,o,e,n);return mt.clearBuffer(),i}function lc(o,t,e,n,i=null){let{float32Array:r,uint16Array:s,uint32Array:a}=mt,l=o*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),af.set(e.boundingBox.min,e.boundingBox.max,n),i=af),_t(l,s)){let u=t.geometry,d=u.index,p=u.attributes.position,g=e.index,x=e.attributes.position,y=Tt(o,a),v=It(l,s);if(Xr.copy(n).invert(),e.boundsTree)return Mt(o,r,Oo),Oo.matrix.copy(Xr),Oo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:M=>Oo.intersectsBox(M),intersectsTriangle:M=>{M.a.applyMatrix4(n),M.b.applyMatrix4(n),M.c.applyMatrix4(n),M.needsUpdate=!0;for(let m=y,h=v+y;m<h;m++)if(Ut(Hi,3*t.resolveTriangleIndex(m),d,p),Hi.needsUpdate=!0,M.intersectsTriangle(Hi))return!0;return!1}});{let T=Rn(e);for(let M=y,m=v+y;M<m;M++){let h=t.resolveTriangleIndex(M);Ut(Gi,3*h,d,p),Gi.a.applyMatrix4(Xr),Gi.b.applyMatrix4(Xr),Gi.c.applyMatrix4(Xr),Gi.needsUpdate=!0;for(let _=0,f=T*3;_<f;_+=3)if(Ut(Hi,_,g,x),Hi.needsUpdate=!0,Gi.intersectsTriangle(Hi))return!0}}}else{let u=At(o),d=Et(o,a);return Mt(u,r,Fo),!!(i.intersectsBox(Fo)&&lc(u,t,e,n,i)||(Mt(d,r,Fo),i.intersectsBox(Fo)&&lc(d,t,e,n,i)))}}var zo=new rt,cc=new zt,Yr=new zt,l1=new C,c1=new C,u1=new C,h1=new C;function cf(o,t,e,n={},i={},r=0,s=1/0){t.boundingBox||t.computeBoundingBox(),cc.set(t.boundingBox.min,t.boundingBox.max,e),cc.needsUpdate=!0;let a=o.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,d=t.index,p=re.getPrimitive(),g=re.getPrimitive(),x=l1,y=c1,v=null,T=null;i&&(v=u1,T=h1);let M=1/0,m=null,h=null;return zo.copy(e).invert(),Yr.matrix.copy(zo),o.shapecast({boundsTraverseOrder:_=>cc.distanceToBox(_),intersectsBounds:(_,f,I)=>I<M&&I<s?(f&&(Yr.min.copy(_.min),Yr.max.copy(_.max),Yr.needsUpdate=!0),!0):!1,intersectsRange:(_,f)=>{if(t.boundsTree){let I=t.boundsTree;return I.shapecast({boundsTraverseOrder:E=>Yr.distanceToBox(E),intersectsBounds:(E,b,S)=>S<M&&S<s,intersectsRange:(E,b)=>{for(let S=E,A=E+b;S<A;S++){let w=I.resolveTriangleIndex(S);Ut(g,3*w,d,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let R=_,D=_+f;R<D;R++){let L=o.resolveTriangleIndex(R);Ut(p,3*L,c,l),p.needsUpdate=!0;let U=p.distanceToTriangle(g,x,v);if(U<M&&(y.copy(x),T&&T.copy(v),M=U,m=R,h=S),U<r)return!0}}}})}else{let I=Rn(t);for(let E=0,b=I;E<b;E++){Ut(g,3*E,d,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let S=_,A=_+f;S<A;S++){let w=o.resolveTriangleIndex(S);Ut(p,3*w,c,l),p.needsUpdate=!0;let R=p.distanceToTriangle(g,x,v);if(R<M&&(y.copy(x),T&&T.copy(v),M=R,m=S,h=E),R<r)return!0}}}}}),re.releasePrimitive(p),re.releasePrimitive(g),M===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=M,n.faceIndex=m,i&&(i.point?i.point.copy(T):i.point=T.clone(),i.point.applyMatrix4(zo),y.applyMatrix4(zo),i.distance=y.sub(i.point).length(),i.faceIndex=h),n)}function uc(o,t,e){return o===null?null:(o.point.applyMatrix4(t.matrixWorld),o.distance=o.point.distanceTo(e.ray.origin),o.object=t,o)}var Vo=new zt,ko=new Wt,uf=new C,hf=new rt,ff=new C,hc=["getX","getY","getZ"],Be=class o extends Ue{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,i=t._roots,r=t._indirectBuffer,s=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=s?s.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=s?s.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:s}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new o(e,{...n,[Xe]:!0});if(a._roots=r,a._indirectBuffer=s||null,n.setIndex){let c=e.getIndex();if(c===null){let u=new St(t.index,1,!1);e.setIndex(u)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){let d=c[u],p=new Uint32Array(d),g=new Uint16Array(d);for(let x=0,y=d.byteLength/32;x<y;x++){let v=8*x,T=2*v;_t(T,g)||(p[v+6]=p[v+6]/8-x)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let i=this.geometry,r=this._indirectBuffer,s=i.attributes.position,a=i.index?i.index.array:null,c=(r?r[t]:t)*3,u=c+0,d=c+1,p=c+2;a&&(u=a[u],d=a[d],p=a[p]);for(let g=0;g<3;g++){let x=s[hc[g]](u),y=s[hc[g]](d),v=s[hc[g]](p),T=x;y<T&&(T=y),v<T&&(T=v);let M=x;y>M&&(M=y),v>M&&(M=v),e[n+g]=T,e[n+g+3]=M}return e}computePrimitiveBounds(t,e,n){let i=this.geometry,r=this._indirectBuffer,s=i.attributes.position,a=i.index?i.index.array:null,l=s.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=s.array,u=s.offset||0,d=3;s.isInterleavedBufferAttribute&&(d=s.data.stride);let p=["getX","getY","getZ"],g=n.offset;for(let x=t,y=t+e;x<y;x++){let T=(r?r[x]:x)*3,M=(x-g)*6,m=T+0,h=T+1,_=T+2;a&&(m=a[m],h=a[h],_=a[_]),l||(m=m*d+u,h=h*d+u,_=_*d+u);for(let f=0;f<3;f++){let I,E,b;l?(I=s[p[f]](m),E=s[p[f]](h),b=s[p[f]](_)):(I=c[m+f],E=c[h+f],b=c[_+f]);let S=I;E<S&&(S=E),b<S&&(S=b);let A=I;E>A&&(A=E),b>A&&(A=b);let w=(A-S)/2,R=f*2;n[M+R+0]=S+w,n[M+R+1]=w+(Math.abs(S)+w)*Pi}}return n}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;hf.copy(t.matrixWorld).invert(),ko.copy(e.ray).applyMatrix4(hf),ff.setFromMatrixScale(t.matrixWorld),uf.copy(ko.direction).multiply(ff);let r=uf.length(),s=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(ko,i,s,a);l=uc(l,t,e),l&&n.push(l)}else{let l=this.raycast(ko,i,s,a);for(let c=0,u=l.length;c<u;c++){let d=uc(l[c],t,e);d&&n.push(d)}}return n}refit(t=null){return(this.indirect?rf:Zh)(this,t)}raycast(t,e=bn,n=0,i=1/0){let r=this._roots,s=[],a=this.indirect?sf:Qh;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,s,n,i);return s}raycastFirst(t,e=bn,n=0,i=1/0){let r=this._roots,s=null,a=this.indirect?of:jh;for(let l=0,c=r.length;l<c;l++){let u=a(this,l,e,t,n,i);u!=null&&(s==null||u.distance<s.distance)&&(s=u)}return s}intersectsGeometry(t,e){let n=!1,i=this._roots,r=this.indirect?lf:ef;for(let s=0,a=i.length;s<a&&(n=r(this,s,t,e),!n);s++);return n}shapecast(t){let e=re.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Kh:Yh});return re.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:r}=n,s=re.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=re.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(r){if(!(t instanceof o))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let p=(g,x,y,v,T,M,m,h)=>{for(let _=y,f=y+v;_<f;_++){let I=t.resolveTriangleIndex(_);Ut(c,I*3,u,d),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let E=g,b=g+x;E<b;E++){let S=this.resolveTriangleIndex(E);if(Ut(s,S*3,a,l),s.needsUpdate=!0,r(s,c,S,I,T,M,m,h))return!0}}return!1};if(i){let g=i;i=function(x,y,v,T,M,m,h,_){return g(x,y,v,T,M,m,h,_)?!0:p(x,y,v,T,M,m,h,_)}}else i=p}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return Vo.set(t.min,t.max,e),Vo.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Vo.intersectsBox(n),intersectsTriangle:n=>Vo.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},r=0,s=1/0){return(this.indirect?cf:nf)(this,t,e,n,i,r,s)}closestPointToPoint(t,e={},n=0,i=1/0){return Nh(this,t,e,n,i)}};var f1=parseInt("188")>=188,df=new rt,Wi=new Wt,pf=new Me(()=>new Rt),fc=new C,mf=new C,Go=new pt,dc=new C,gf=["getX","getY","getZ"],Ho=class extends Ue{get primitiveStride(){return 2}writePrimitiveBounds(t,e,n){let i=this._indirectBuffer,{geometry:r,primitiveStride:s}=this,a=r.attributes.position,l=r.index,u=(i?i[t]:t)*s,d=xf(this,u);l&&(u=l.getX(u),d=l.getX(d));for(let p=0;p<3;p++){let g=a[gf[p]](u),x=a[gf[p]](d),y=g<x?g:x,v=g>x?g:x;e[n+p]=y,e[n+p+3]=v}return e}shapecast(t){let e=pf.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:d1});return pf.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{matrixWorld:i}=t,{firstHitOnly:r}=e;df.copy(i).invert(),Wi.copy(e.ray).applyMatrix4(df);let s=e.params.Line.threshold,a=f1?i.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,l=s/a,c=l*l,u=null,d=1/0;return this.shapecast({boundsTraverseOrder:p=>p.distanceToPoint(Wi.origin),intersectsBounds:p=>{if(Go.copy(p).expandByScalar(l),r){if(!Wi.intersectBox(Go,dc))return 0;let g;return Go.containsPoint(Wi.origin)?g=0:(dc.applyMatrix4(i),g=e.ray.origin.distanceTo(dc)),g<d?1:0}else return Wi.intersectsBox(Go)?1:0},intersectsLine:(p,g)=>{if(Wi.distanceSqToSegment(p.start,p.end,fc,mf)>c)return;fc.applyMatrix4(t.matrixWorld);let y=e.ray.origin.distanceTo(fc);y<e.near||y>e.far||r&&y>=d||(d=y,g=this.resolvePrimitiveIndex(g),u={distance:y,point:mf.clone().applyMatrix4(i),index:g*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},r||n.push(u))}}),r&&u&&n.push(u),n}},Wo=class extends Ho{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}init(t){let{offset:e,count:n}=Ql(this.geometry,t.range,1);this._loopStart=e,this._loopEnd=e+n,super.init(t)}},pc=class extends Wo{getRootRanges(...t){let e=super.getRootRanges(...t);return e.forEach(n=>n.count=Math.max(n.count-1,0)),e}};function d1(o,t,e,n,i,r,s){let{geometry:a,primitiveStride:l}=e,{index:c}=a,u=a.attributes.position;for(let d=o,p=t+o;d<p;d++){let x=e.resolvePrimitiveIndex(d)*l,y=xf(e,x);if(c&&(x=c.getX(x),y=c.getX(y)),s.start.fromBufferAttribute(u,x),s.end.fromBufferAttribute(u,y),n(s,d,i,r))return!0}return!1}function xf(o,t){let e=t+1;return e===o._loopEnd?o._loopStart:e}var p1=parseInt("188")>=188,_f=new rt,Gn=new Wt,yf=new Me(()=>new C),Xo=new pt,mc=new C,gc=class extends Ue{get primitiveStride(){return 1}writePrimitiveBounds(t,e,n){let i=this._indirectBuffer,{geometry:r}=this,s=r.attributes.position,a=r.index,l=i?i[t]:t;a&&(l=a.getX(l));let c=s.getX(l),u=s.getY(l),d=s.getZ(l);return e[n+0]=c,e[n+1]=u,e[n+2]=d,e[n+3]=c,e[n+4]=u,e[n+5]=d,e}shapecast(t){let e=yf.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:m1});return yf.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{geometry:i}=this,{matrixWorld:r}=t,{firstHitOnly:s}=e;_f.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(_f);let a=e.params.Points.threshold,l=p1?r.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,c=a/l,u=c*c,d=null,p=1/0;return this.shapecast({boundsTraverseOrder:g=>g.distanceToPoint(Gn.origin),intersectsBounds:g=>{if(Xo.copy(g).expandByScalar(c),s){if(!Gn.intersectBox(Xo,mc))return 0;let x;return Xo.containsPoint(Gn.origin)?x=0:(mc.applyMatrix4(r),x=e.ray.origin.distanceTo(mc)),x<p?1:0}else return Gn.intersectsBox(Xo)?1:0},intersectsPoint:(g,x)=>{let y=Gn.distanceSqToPoint(g);if(y<u){let v=new C;Gn.closestPointToPoint(g,v),v.applyMatrix4(r);let T=e.ray.origin.distanceTo(v);if(T<e.near||T>e.far||s&&T>=p)return;p=T,x=this.resolvePrimitiveIndex(x),d={distance:T,distanceToRay:Math.sqrt(y),point:v,index:i.index?i.index.getX(x):x,face:null,faceIndex:null,barycoord:null,object:t},s||n.push(d)}}}),s&&d&&n.push(d),n}};function m1(o,t,e,n,i,r,s){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=o,d=t+o;u<d;u++){let p=e.resolvePrimitiveIndex(u),g=l?l.array[p]:p;if(s.fromBufferAttribute(c,g),n(s,u,i,r))return!0}return!1}function vf(o,t){if(o.isInstancedMesh)for(let e=0,n=o.count;e<n;e++)t(e);else if(o.isBatchedMesh){let{instanceCount:e,maxInstanceCount:n}=o,i=0;for(let r=0;r<n&&i<e;r++)g1(o,r)&&(t(r),i++)}else t(0)}function g1(o,t){try{return o.getVisibleAt(t),!0}catch{return!1}}var Te=new bt,Yt=new rt,Zr=new rt,Sf=new pt,Xi=new Qt,an=new C,Jr=new Wt,we=new te,Mf={},$r=class extends On{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new rt:t.matrixWorld,targetLeafSize:1,...e},super();let n=new Set;Tf(t,n);let i=Array.from(n),r=Math.ceil(Math.log2(i.length)),s=(1<<r)-1;this.objects=i,this.idBits=r,this.idMask=s,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){let{idMask:e,objects:n}=this,i=_c(t,e);return n[i]}getInstanceFromId(t){let{idMask:e,idBits:n}=this;return yc(t,n,e)}init(t){let{objects:e,idBits:n,matrixWorld:i}=this;Zr.copy(i).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,n,this.primitiveBuffer),super.init(t)}refit(...t){Zr.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,n){let{primitiveBuffer:i}=this;this._getPrimitiveBoundingBox(i[t],Zr,Sf);let{min:r,max:s}=Sf;e[n+0]=r.x,e[n+1]=r.y,e[n+2]=r.z,e[n+3]=s.x,e[n+4]=s.y,e[n+5]=s.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:x1})}raycast(t,e=[]){let{matrixWorld:n,includeInstances:i}=this,{firstHitOnly:r}=t,s=[];Zr.copy(n).invert(),Jr.copy(t.ray).applyMatrix4(Zr);let a=1/0,l=null;return this.shapecast({boundsTraverseOrder:c=>c.distanceToPoint(Jr.origin),intersectsBounds:c=>{if(r){if(!Jr.intersectBox(c,an))return 0;let u;return c.containsPoint(Jr.origin)?u=0:(an.applyMatrix4(n),u=t.ray.origin.distanceTo(an)),u<a?1:0}else return Jr.intersectsBox(c)?1:0},intersectsObject(c,u){if(c.visible){if(s.length=0,c.isInstancedMesh&&i)we.geometry=c.geometry,we.material=c.material,c.getMatrixAt(u,we.matrixWorld),we.matrixWorld.premultiply(c.matrixWorld),we.raycast(t,s),s.forEach(d=>{d.object=c,d.instanceId=u}),we.material=null;else if(c.isBatchedMesh&&i){if(!c.getVisibleAt(u))return;let d=c.getGeometryIdAt(u),p=c.getGeometryRangeAt(d,Mf);Te.index=c.geometry.index,Te.attributes=c.geometry.attributes,Te.setDrawRange(p.start,p.count),we.geometry=Te,we.material=c.material,c.getMatrixAt(u,we.matrixWorld),we.matrixWorld.premultiply(c.matrixWorld),we.raycast(t,s),s.forEach(g=>{g.object=c,g.batchId=u}),we.material=null,Te.index=null,Te.attributes=null,Te.setDrawRange(0,1/0)}else c.raycast(t,s);r?s.forEach(d=>{d.distance<a&&(a=d.distance,l=d)}):e.push(...s)}}}),r&&l&&e.push(l),e}_getPrimitiveBoundingBox(t,e,n){let{objects:i,idMask:r,idBits:s,precise:a,includeInstances:l}=this,c=_c(t,r),u=yc(t,s,r),d=i[c];if(!l&&(d.isInstancedMesh||d.isBatchedMesh))d.boundingBox||d.computeBoundingBox(),d.boundingSphere||d.computeBoundingSphere(),Yt.copy(d.matrixWorld).premultiply(e),Xi.copy(d.boundingSphere).applyMatrix4(Yt),n.copy(d.boundingBox).applyMatrix4(Yt),xc(n,Xi);else if(a)if(d.isInstancedMesh)d.getMatrixAt(u,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),bf(d.geometry,Yt,n);else if(d.isBatchedMesh){let p=d.getGeometryIdAt(u),g=d.getGeometryRangeAt(p,Mf);Te.index=d.geometry.index,Te.attributes=d.geometry.attributes,Te.setDrawRange(g.start,g.count),d.getMatrixAt(u,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),bf(Te,Yt,n),Te.attributes=null}else Yt.copy(d.matrixWorld).premultiply(e),n.setFromObject(d,!0).applyMatrix4(e);else if(d.isInstancedMesh)d.geometry.boundingBox||d.geometry.computeBoundingBox(),d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),d.getMatrixAt(u,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),Xi.copy(d.geometry.boundingSphere).applyMatrix4(Yt),n.copy(d.geometry.boundingBox).applyMatrix4(Yt),xc(n,Xi);else if(d.isBatchedMesh){let p=d.getGeometryIdAt(u);d.getMatrixAt(u,Yt),Yt.premultiply(d.matrixWorld).premultiply(e),d.getBoundingSphereAt(p,Xi).applyMatrix4(Yt),d.getBoundingBoxAt(p,n).applyMatrix4(Yt),xc(n,Xi)}else n.setFromObject(d,!1).applyMatrix4(e)}_countPrimitives(t){let{includeInstances:e}=this,n=0;return t.forEach(i=>{if(i.isInstancedMesh&&e)n+=i.count;else if(i.isBatchedMesh&&e){if(!("instanceCount"in i))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");n+=i.instanceCount}else n++}),n}_fillPrimitiveBuffer(t,e,n){let{includeInstances:i}=this,r=0;t.forEach((s,a)=>{i?vf(s,l=>{n[r]=l<<e|a,r++}):(n[r]=a,r++)})}};function _c(o,t){return o&t}function yc(o,t,e){return(o&~e)>>>t}function Tf(o,t=new Set){Array.isArray(o)?o.forEach(e=>Tf(e,t)):o.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function bf(o,t,e){e.makeEmpty();let n=o.drawRange,i=o.index,r=o.attributes.position,s=n.start,a=i?i.count:r.count,l=Math.min(a-s,n.count);for(let c=s,u=s+l;c<u;c++){let d=c;i&&(d=i.getX(d)),an.fromBufferAttribute(r,d).applyMatrix4(t),e.expandByPoint(an)}return e}function x1(o,t,e,n,i,r){let{primitiveBuffer:s,objects:a,idMask:l,idBits:c}=e;for(let u=o,d=t+o;u<d;u++){let p=s[u],g=_c(p,l),x=yc(p,c,l),y=a[g];if(n(y,x,i,r))return!0}return!1}function xc(o,t){an.copy(t.center).addScalar(-t.radius),o.min.max(an),an.copy(t.center).addScalar(t.radius),o.max.min(an)}var wf=new C,Af=new C,Ef=new C,ln=new Wt,Rf=new rt,Hn=new C,vc=new C,_1=["x","y","z"],Yo=parseInt("188")>=169,y1=parseInt("188")<=161,Zo=new X,Jo=new X,$o=new X,If=new C,Cf=new C,qf=new C,Sc=class extends Ue{get primitiveStride(){return 3}constructor(t,e={}){if(!t.isMesh)throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");super(t.geometry,{...e,[Xe]:!0}),this.mesh=t,e[Xe]||this.init(e)}writePrimitiveBounds(t,e,n){let{mesh:i,geometry:r}=this,s=this._indirectBuffer,a=r.index?r.index.array:null,c=(s?s[t]:t)*3,u=c+0,d=c+1,p=c+2;a&&(u=a[u],d=a[d],p=a[p]),i.getVertexPosition(u,wf),i.getVertexPosition(d,Af),i.getVertexPosition(p,Ef);for(let g=0;g<3;g++){let x=_1[g],y=wf[x],v=Af[x],T=Ef[x],M=y;v<M&&(M=v),T<M&&(M=T);let m=y;v>m&&(m=v),T>m&&(m=T),e[n+g]=M,e[n+g+3]=m}return e}shapecast(t){let e=new Nt;return super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:v1})}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;let{matrixWorld:r}=t,{firstHitOnly:s}=e;Rf.copy(r).invert(),ln.copy(e.ray).applyMatrix4(Rf);let a=null,l=1/0;return this.shapecast({boundsTraverseOrder:c=>c.distanceToPoint(ln.origin),intersectsBounds:c=>{if(s){if(!ln.intersectBox(c,vc))return 0;let u;return c.containsPoint(ln.origin)?u=0:(vc.applyMatrix4(r),u=e.ray.origin.distanceTo(vc)),u<l?1:0}else return ln.intersectsBox(c)?1:0},intersectsTriangle:(c,u)=>{let d=null;if(i.side===bn?d=ln.intersectTriangle(c.a,c.b,c.c,!0,Hn):i.side===Ii?d=ln.intersectTriangle(c.c,c.b,c.a,!0,Hn):d=ln.intersectTriangle(c.a,c.b,c.c,!1,Hn),!d)return;d=d.clone().applyMatrix4(r);let p=e.ray.origin.distanceTo(d);if(p>=e.near&&p<=e.far){if(s&&p>=l)return;let{geometry:g}=this,{index:x}=g,y=this.resolvePrimitiveIndex(u),v=y*3,T=v+0,M=v+1,m=v+2;x&&(T=x.array[T],M=x.array[M],m=x.array[m]);let h={distance:p,point:d.clone(),object:t,uv:null,uv1:null,normal:null,face:{a:T,b:M,c:m,normal:vt.getNormal(c.a,c.b,c.c,new C),materialIndex:0},faceIndex:y};if(Yo){let E=new C;vt.getBarycoord(Hn,c.a,c.b,c.c,E),h.barycoord=E}let _=g.attributes.uv,f=g.attributes.uv1,I=g.attributes.normal;if(_){Zo.fromBufferAttribute(_,T),Jo.fromBufferAttribute(_,M),$o.fromBufferAttribute(_,m),h.uv=new X;let E=vt.getInterpolation(Hn,c.a,c.b,c.c,Zo,Jo,$o,h.uv);Yo||(h.uv=E)}if(f){Zo.fromBufferAttribute(f,T),Jo.fromBufferAttribute(f,M),$o.fromBufferAttribute(f,m),h.uv1=new X;let E=vt.getInterpolation(Hn,c.a,c.b,c.c,Zo,Jo,$o,h.uv1);Yo||(h.uv1=E),y1&&(h.uv2=h.uv1)}if(I){If.fromBufferAttribute(I,T),Cf.fromBufferAttribute(I,M),qf.fromBufferAttribute(I,m),h.normal=new C;let E=vt.getInterpolation(Hn,c.a,c.b,c.c,If,Cf,qf,h.normal);h.normal.dot(ln.direction)>0&&h.normal.multiplyScalar(-1),Yo||(h.normal=E)}l=h.distance,a=h,s||n.push(h)}}}),s&&a&&n.push(a),n}};function v1(o,t,e,n,i,r,s){let{mesh:a,geometry:l}=e,c=l.index?l.index.array:null;for(let u=o,d=t+o;u<d;u++){let p=e.resolvePrimitiveIndex(u),g=3*p+0,x=3*p+1,y=3*p+2;if(c&&(g=c[g],x=c[x],y=c[y]),a.getVertexPosition(g,s.a),a.getVertexPosition(x,s.b),a.getVertexPosition(y,s.c),s.needsUpdate=!0,n(s,u,i,r))return!0}return!1}var Kr=new pt,Pf=new rt,Mc=new C,bc=class extends Pe{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return te.prototype.getVertexPosition.call(this,...t)}constructor(t,e,n=10,i=0){super(),this.material=e,this.geometry=new bt,this.name="BVHRootHelper",this.depth=n,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=i}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){let t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){let e=this._group,n=null;if(e!==-1)n=this.getBVHBoundPositions(t,e);else{let s=t._roots.map((c,u)=>this.getBVHBoundPositions(t,u)),a=s.reduce((c,u)=>c+u.length,0);n=new Float32Array(a);let l=0;s.forEach(c=>{n.set(c,l),l+=c.length})}let i=this.getBVHBoundIndices(n),r=new bt;return r.setIndex(new St(i,1,!1)),r.setAttribute("position",new St(n,3,!1)),r}getBVHBoundIndices(t){let e=t.length/24,n,i;this.displayEdges?i=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):i=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?n=new Uint32Array(i.length*e):n=new Uint16Array(i.length*e);let r=i.length;for(let s=0;s<e;s++){let a=s*8,l=s*r;for(let c=0;c<r;c++)n[l+c]=a+i[c]}return n}getBVHBoundPositions(t,e=0,n=null){let i=this.depth-1,r=this.displayParents,s=0;t.traverse((c,u,d)=>{if(Mt(0,d,Kr),Kr.isEmpty())return!0;if(c>=i||u)return s++,!0;r&&s++},e);let a=0,l=new Float32Array(24*s);return t.traverse((c,u,d)=>{if(Mt(0,d,Kr),Kr.isEmpty())return!0;let p=c>=i||u;if(p||r){let{min:g,max:x}=Kr;for(let y=-1;y<=1;y+=2){let v=y<0?g.x:x.x;for(let T=-1;T<=1;T+=2){let M=T<0?g.y:x.y;for(let m=-1;m<=1;m+=2){let h=m<0?g.z:x.z;Mc.set(v,M,h),n&&Mc.applyMatrix4(n),Mc.toArray(l,a),a+=3}}}return p}},e),l}},Tc=class o extends dr{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,n=10){t instanceof Be&&(n=e||10,e=t,t=null),typeof e=="number"&&(n=e,e=null),super(),this.name="BVHHelper",this.depth=n,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this.displayChildBVHs=!1,this._roots=[],this._childHelpers=[];let i=new _i({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),r=new gi({color:65416,transparent:!0,opacity:.3,depthWrite:!1});r.color=i.color,this.edgeMaterial=i,this.meshMaterial=r,this.update()}update(){let t=this.mesh,e=this.instanceId,n=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!n&&e>=0){let l=(t._drawInfo||t._instanceInfo)[e];l&&(n=t.boundsTrees[l.geometryIndex]||n)}let i=n?n._roots.length:0;for(;this._roots.length>i;){let l=this._roots.pop();l.geometry.dispose(),this.remove(l)}for(let l=0;l<i;l++){let{depth:c,edgeMaterial:u,meshMaterial:d,displayParents:p,displayEdges:g}=this;if(l>=this._roots.length){let y=new bc(n,u,c,l);this.add(y),this._roots.push(y)}let x=this._roots[l];x.bvh=n,x.depth=c,x.displayParents=p,x.displayEdges=g,x.material=g?u:d,x.update()}let r=this._childHelpers,s=this.displayChildBVHs&&n instanceof $r?n.primitiveBuffer:[],a=s.length;for(;r.length>a;){let l=r.pop();l._disposeGeometry(),this.remove(l)}for(let l=0;l<a;l++){let c=n.getObjectFromId(s[l]);if(l>=r.length){let d=new o(c,this.depth);d.edgeMaterial.dispose(),d.meshMaterial.dispose(),d.edgeMaterial=this.edgeMaterial,d.meshMaterial=this.meshMaterial,this.add(d),r.push(d)}let u=r[l];u.mesh=c,u.instanceId=n.getInstanceFromId(s[l]),u.depth=this.depth,u.displayParents=this.displayParents,u.displayEdges=this.displayEdges,u.update()}}updateMatrixWorld(...t){let e=this.mesh,n=this.parent,i=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&i>=0&&(e.getMatrixAt(i,Pf),this.matrix.multiply(Pf)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new o().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose(),this._disposeGeometry()}_disposeGeometry(){this._roots.forEach(t=>t.geometry.dispose()),this._childHelpers.forEach(t=>t._disposeGeometry())}};var wc=new pt,Qr=new pt;function Lf(o){switch(typeof o){case"number":return 8;case"string":return o.length*2;case"boolean":return 4;default:return 0}}function S1(o){return/(Uint|Int|Float)(8|16|32)Array/.test(o.constructor.name)}function M1(o,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return o.traverse((n,i,r,s,a)=>{let l=r[3]-r[0],c=r[4]-r[1],u=r[5]-r[2],d=2*(l*c+c*u+u*l);e.nodeCount++,i?(e.leafNodeCount++,e.depth.min=Math.min(n,e.depth.min),e.depth.max=Math.max(n,e.depth.max),e.primitives.min=Math.min(a,e.primitives.min),e.primitives.max=Math.max(a,e.primitives.max),e.surfaceAreaScore+=d*1.25*a):(e.splits[s]++,e.surfaceAreaScore+=d*1)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function Df(o){return o._roots.map((t,e)=>M1(o,e))}function Nf(o){let t=new Set,e=[o],n=0;for(;e.length;){let i=e.pop();if(!t.has(i)){t.add(i);for(let r in i){if(!Object.hasOwn(i,r))continue;n+=Lf(r);let s=i[r];s&&(typeof s=="object"||typeof s=="function")?S1(s)||Co()&&s instanceof SharedArrayBuffer||s instanceof ArrayBuffer?n+=s.byteLength:e.push(s):n+=Lf(s)}}}return n}function Uf(o){let t=[],e=new Float32Array(6),n=!0;return o.traverse((i,r,s,a,l)=>{let c={depth:i,isLeaf:r,boundingData:s,offset:a,count:l};t[i]=c,Mt(0,s,wc);let u=t[i-1];if(r){o.writePrimitiveRangeBounds(a,l,e,0),Qr.min.set(e[0],e[1],e[2]),Qr.max.set(e[3],e[4],e[5]);let d=wc.containsBox(Qr);console.assert(d,"Leaf bounds does not fully contain primitives."),n=n&&d}if(u){Mt(0,u.boundingData,Qr);let d=Qr.containsBox(wc);console.assert(d,"Parent bounds does not fully contain child."),n=n&&d}}),n}function Bf(o){let t=[];return o.traverse((e,n,i,r,s)=>{let a={bounds:Mt(0,i,new pt)};n?(a.count=s,a.offset=r):(a.left=null,a.right=null),t[e]=a;let l=t[e-1];l&&(l.left===null?l.left=a:l.right=a)}),t[0]}var b1=parseInt("188")>=166,Yi={Mesh:te.prototype.raycast,Line:yn.prototype.raycast,LineSegments:yi.prototype.raycast,LineLoop:vi.prototype.raycast,Points:Si.prototype.raycast,BatchedMesh:pr.prototype.raycast},Zt=new te,Ko=[];function T1(o,t){if(this.isBatchedMesh)w1.call(this,o,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,o,t);else{let n;if(this instanceof te)n=Yi.Mesh;else if(this instanceof yi)n=Yi.LineSegments;else if(this instanceof vi)n=Yi.LineLoop;else if(this instanceof yn)n=Yi.Line;else if(this instanceof Si)n=Yi.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,o,t)}}}function w1(o,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Zt.material=this.material,Zt.geometry=this.geometry;let s=Zt.geometry.boundsTree,a=Zt.geometry.drawRange;Zt.geometry.boundingSphere===null&&(Zt.geometry.boundingSphere=new Qt);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(Zt.geometry.boundsTree=e[u],this.getMatrixAt(l,Zt.matrixWorld).premultiply(r),!Zt.geometry.boundsTree){this.getBoundingBoxAt(u,Zt.geometry.boundingBox),this.getBoundingSphereAt(u,Zt.geometry.boundingSphere);let d=i[u];Zt.geometry.setDrawRange(d.start,d.count)}Zt.raycast(o,Ko);for(let d=0,p=Ko.length;d<p;d++){let g=Ko[d];g.object=this,g.batchId=l,t.push(g)}Ko.length=0}Zt.geometry.boundsTree=s,Zt.geometry.drawRange=a,Zt.material=null,Zt.geometry=null}else Yi.BatchedMesh.call(this,o,t)}function A1(o={}){let{type:t=Be}=o;return this.boundsTree=new t(this,o),this.boundsTree}function E1(){this.boundsTree=null}function R1(o=-1,t={}){if(!b1)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};let e=this._drawRanges||this._geometryInfo,n=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(n).fill(null));let i=this.boundsTrees;for(;i.length<n;)i.push(null);if(o<0){for(let r=0;r<n;r++)t.range=e[r],i[r]=new Be(this.geometry,t);return i}else return o<e.length&&(t.range=e[o],i[o]=new Be(this.geometry,t)),i[o]||null}function I1(o=-1){o<0?this.boundsTrees.fill(null):o<this.boundsTrees.length&&(this.boundsTrees[o]=null)}function C1(o){switch(o){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function q1(o){switch(o){case 1:return Pl;case 2:return Ll;case 3:return We;case 4:return We}}function Ff(o){switch(o){case 1:return _o;case 2:return Lr;case 3:return Dr;case 4:return Dr}}var Zi=class extends Ce{constructor(){super(),this.minFilter=qe,this.magFilter=qe,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,n=t.itemSize,i=t.count;if(e!==null){if(n*i%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=i*n/e}let r=t.itemSize,s=t.count,a=t.normalized,l=t.array.constructor,c=l.BYTES_PER_ELEMENT,u=this._forcedType,d=r;if(u===null)switch(l){case Float32Array:u=ye;break;case Uint8Array:case Uint16Array:case Uint32Array:u=sn;break;case Int8Array:case Int16Array:case Int32Array:u=Ci;break}let p,g,x,y,v=C1(r);switch(u){case ye:x=1,g=q1(r),a&&c===1?(y=l,v+="8",l===Uint8Array?p=Pr:(p=xo,v+="_SNORM")):(y=Float32Array,v+="32F",p=ye);break;case Ci:v+=c*8+"I",x=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,g=Ff(r),c===1?(y=Int8Array,p=xo):c===2?(y=Int16Array,p=Cl):(y=Int32Array,p=Ci);break;case sn:v+=c*8+"UI",x=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,g=Ff(r),c===1?(y=Uint8Array,p=Pr):c===2?(y=Uint16Array,p=ql):(y=Uint32Array,p=sn);break}d===3&&(g===We||g===Dr)&&(d=4);let T=Math.ceil(Math.sqrt(s))||1,M=d*T*T,m=new y(M),h=t.normalized;t.normalized=!1;for(let _=0;_<s;_++){let f=d*_;m[f]=t.getX(_)/x,r>=2&&(m[f+1]=t.getY(_)/x),r>=3&&(m[f+2]=t.getZ(_)/x,d===4&&(m[f+3]=1)),r>=4&&(m[f+3]=t.getW(_)/x)}t.normalized=h,this.internalFormat=v,this.format=g,this.type=p,this.image.width=T,this.image.height=T,this.image.data=m,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=i}},jr=class extends Zi{constructor(){super(),this._forcedType=sn}},Ac=class extends Zi{constructor(){super(),this._forcedType=Ci}},ts=class extends Zi{constructor(){super(),this._forcedType=ye}};var Ec=class{constructor(){this.index=new jr,this.position=new ts,this.bvhBounds=new Ce,this.bvhContents=new Ce,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(L1(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let i=Kl(Br(e));this._cachedIndexAttr=new St(i,1,!1)}P1(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:n,bvhContents:i}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),i&&i.dispose()}};function P1(o,t,e){let n=e.array,i=o.index?o.index.array:null;for(let r=0,s=t.length;r<s;r++){let a=3*r,l=3*t[r];for(let c=0;c<3;c++)n[a+c]=i?i[l+c]:l+c}}function L1(o,t,e){let n=o._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let i=n[0],r=new Uint16Array(i),s=new Uint32Array(i),a=new Float32Array(i),l=i.byteLength/32,c=2*Math.ceil(Math.sqrt(l/2)),u=new Float32Array(4*c*c),d=Math.ceil(Math.sqrt(l)),p=new Uint32Array(2*d*d);for(let g=0;g<l;g++){let x=g*32/4,y=x*2,v=x;for(let T=0;T<3;T++)u[8*g+0+T]=a[v+0+T],u[8*g+4+T]=a[v+3+T];if(_t(y,r)){let T=It(y,r),M=Tt(x,s),m=-65536|T;p[g*2+0]=m,p[g*2+1]=M}else{let T=s[x+6],M=Tn(x,s);p[g*2+0]=M,p[g*2+1]=T}}t.image.data=u,t.image.width=c,t.image.height=c,t.format=We,t.type=ye,t.internalFormat="RGBA32F",t.minFilter=qe,t.magFilter=qe,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=p,e.image.width=d,e.image.height=d,e.format=Lr,e.type=sn,e.internalFormat="RG32UI",e.minFilter=qe,e.magFilter=qe,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var Wn=new C,Xn=new C,Yn=new C,Of=new Ht,Qo=new C,Rc=new C,zf=new Ht,Vf=new Ht,jo=new rt,kf=new rt;function es(o,t){if(!o&&!t)return;let e=o.count===t.count,n=o.normalized===t.normalized,i=o.array.constructor===t.array.constructor,r=o.itemSize===t.itemSize;if(!e||!n||!i||!r)throw new Error}function ns(o,t=null){let e=o.array.constructor,n=o.normalized,i=o.itemSize,r=t===null?o.count:t;return new St(new e(i*r),i,n)}function Hf(o,t,e=0){if(o.isInterleavedBufferAttribute){let n=o.itemSize;for(let i=0,r=o.count;i<r;i++){let s=i+e;t.setX(s,o.getX(i)),n>=2&&t.setY(s,o.getY(i)),n>=3&&t.setZ(s,o.getZ(i)),n>=4&&t.setW(s,o.getW(i))}}else{let n=t.array,i=n.constructor,r=n.BYTES_PER_ELEMENT*o.itemSize*e;new i(n.buffer,r,o.array.length).set(o.array)}}function D1(o,t,e){let n=o.elements,i=t.elements;for(let r=0,s=i.length;r<s;r++)n[r]+=i[r]*e}function Gf(o,t,e){let n=o.skeleton,i=o.geometry,r=n.bones,s=n.boneInverses;zf.fromBufferAttribute(i.attributes.skinIndex,t),Vf.fromBufferAttribute(i.attributes.skinWeight,t),jo.elements.fill(0);for(let a=0;a<4;a++){let l=Vf.getComponent(a);if(l!==0){let c=zf.getComponent(a);kf.multiplyMatrices(r[c].matrixWorld,s[c]),D1(jo,kf,l)}}return jo.multiply(o.bindMatrix).premultiply(o.bindMatrixInverse),e.transformDirection(jo),e}function Ic(o,t,e,n,i){Qo.set(0,0,0);for(let r=0,s=o.length;r<s;r++){let a=t[r],l=o[r];a!==0&&(Rc.fromBufferAttribute(l,n),e?Qo.addScaledVector(Rc,a):Qo.addScaledVector(Rc.sub(i),a))}i.add(Qo)}function N1(o,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new bt){let n=o[0].index!==null,{useGroups:i=!1,updateIndex:r=!1,skipAttributes:s=[]}=t,a=new Set(Object.keys(o[0].attributes)),l={},c=0;e.clearGroups();for(let u=0;u<o.length;++u){let d=o[u],p=0;if(n!==(d.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let g in d.attributes){if(!a.has(g))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.');l[g]===void 0&&(l[g]=[]),l[g].push(d.attributes[g]),p++}if(p!==a.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(i){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(c,g,u),c+=g}}if(n){let u=!1;if(!e.index){let d=0;for(let p=0;p<o.length;++p)d+=o[p].index.count;e.setIndex(new St(new Uint32Array(d),1,!1)),u=!0}if(r||u){let d=e.index,p=0,g=0;for(let x=0;x<o.length;++x){let y=o[x],v=y.index;if(s[x]!==!0)for(let T=0;T<v.count;++T)d.setX(p,v.getX(T)+g),p++;g+=y.attributes.position.count}}}for(let u in l){let d=l[u];if(!(u in e.attributes)){let x=0;for(let y in d)x+=d[y].count;e.setAttribute(u,ns(l[u][0],x))}let p=e.attributes[u],g=0;for(let x=0,y=d.length;x<y;x++){let v=d[x];s[x]!==!0&&Hf(v,p,g),g+=v.count}}return e}function U1(o,t){if(o===null||t===null)return o===t;if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function B1(o){let{index:t,attributes:e}=o;if(t)for(let n=0,i=t.count;n<i;n+=3){let r=t.getX(n),s=t.getX(n+2);t.setX(n,s),t.setX(n+2,r)}else for(let n in e){let i=e[n],r=i.itemSize;for(let s=0,a=i.count;s<a;s+=3)for(let l=0;l<r;l++){let c=i.getComponent(s,l),u=i.getComponent(s+2,l);i.setComponent(s,l,u),i.setComponent(s+2,l,c)}}return o}var Cc=class{constructor(t){this.matrixWorld=new rt,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,n=t.skeleton,i=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=i,n){n.boneTexture||n.computeBoneTexture(),n.update();let r=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==r.length?this.boneMatrices=r.slice():this.boneMatrices.set(r)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,n=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&U1(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}},qc=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(n=>{n.traverseVisible(i=>{i.isMesh&&e.push(i)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new bt),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new bt){let e=[],{meshes:n,useGroups:i,_intermediateGeometry:r,_diffMap:s}=this;for(let a=0,l=n.length;a<l;a++){let c=n[a],u=r[a],d=s.get(c);!d||d.didChange(c)?(this._convertToStaticGeometry(c,u),e.push(!1),d?d.update():s.set(c,new Cc(c))):e.push(!0)}if(r.length===0){t.setIndex(null);let a=t.attributes;for(let l in a)t.deleteAttribute(l);for(let l in this.attributes)t.setAttribute(this.attributes[l],new St(new Float32Array(0),4,!1))}else N1(r,{useGroups:i,skipAttributes:e},t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new bt){let n=t.geometry,i=this.applyWorldTransforms,r=this.attributes.includes("normal"),s=this.attributes.includes("tangent"),a=n.attributes,l=e.attributes;!e.index&&n.index&&(e.index=n.index.clone()),l.position||e.setAttribute("position",ns(a.position)),r&&!l.normal&&a.normal&&e.setAttribute("normal",ns(a.normal)),s&&!l.tangent&&a.tangent&&e.setAttribute("tangent",ns(a.tangent)),es(n.index,e.index),es(a.position,l.position),r&&es(a.normal,l.normal),s&&es(a.tangent,l.tangent);let c=a.position,u=r?a.normal:null,d=s?a.tangent:null,p=n.morphAttributes.position,g=n.morphAttributes.normal,x=n.morphAttributes.tangent,y=n.morphTargetsRelative,v=t.morphTargetInfluences,T=new ft;T.getNormalMatrix(t.matrixWorld),n.index&&e.index.array.set(n.index.array);for(let M=0,m=a.position.count;M<m;M++)Wn.fromBufferAttribute(c,M),u&&Xn.fromBufferAttribute(u,M),d&&(Of.fromBufferAttribute(d,M),Yn.fromBufferAttribute(d,M)),v&&(p&&Ic(p,v,y,M,Wn),g&&Ic(g,v,y,M,Xn),x&&Ic(x,v,y,M,Yn)),t.isSkinnedMesh&&(t.applyBoneTransform(M,Wn),u&&Gf(t,M,Xn),d&&Gf(t,M,Yn)),i&&Wn.applyMatrix4(t.matrixWorld),l.position.setXYZ(M,Wn.x,Wn.y,Wn.z),u&&(i&&Xn.applyNormalMatrix(T),l.normal.setXYZ(M,Xn.x,Xn.y,Xn.z)),d&&(i&&Yn.transformDirection(t.matrixWorld),l.tangent.setXYZW(M,Yn.x,Yn.y,Yn.z,Of.w));for(let M in this.attributes){let m=this.attributes[M];m==="position"||m==="tangent"||m==="normal"||!(m in a)||(l[m]||e.setAttribute(m,ns(a[m])),es(a[m],l[m]),Hf(a[m],l[m]))}return t.matrixWorld.determinant()<0&&B1(e),e}};var ta={};hu(ta,{bvh_distance_functions:()=>Lc,bvh_ray_functions:()=>Dc,bvh_struct_definitions:()=>Nc,common_functions:()=>Pc});var Pc=`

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
`;var Lc=`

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
`;var Dc=`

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
`;var Nc=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var F1=Nc,O1=Lc,z1=`
	${Pc}
	${Dc}
`;var Wf=Math.pow(10,-Math.log10(1e-6)),V1=5e-7*Wf;function Fe(o){return~~(o*Wf+V1)}function Xf(o){return`${Fe(o.x)},${Fe(o.y)}`}function Bc(o){return`${Fe(o.x)},${Fe(o.y)},${Fe(o.z)}`}function Yf(o){return`${Fe(o.x)},${Fe(o.y)},${Fe(o.z)},${Fe(o.w)}`}function Zf(o,t,e){e.direction.subVectors(t,o).normalize();let n=o.dot(e.direction);return e.origin.copy(o).addScaledVector(e.direction,-n),e}function ea(){return typeof SharedArrayBuffer<"u"}function Jf(o){if(o.buffer instanceof SharedArrayBuffer)return o;let t=o.constructor,e=o.buffer,n=new SharedArrayBuffer(e.byteLength),i=new Uint8Array(e);return new Uint8Array(n).set(i,0),new t(n)}function k1(o){return o.index?o.index.count:o.attributes.position.count}function Ji(o){return k1(o)/3}var G1=1e-8,H1=new C;function Kf(o){return~~(o/3)}function Qf(o){return o%3}function $f(o,t){return o.start-t.start}function Fc(o,t){return H1.subVectors(t,o.origin).dot(o.direction)}function jf(o,t,e,n=G1){o.sort($f),t.sort($f);for(let a=0;a<o.length;a++){let l=o[a];for(let c=0;c<t.length;c++){let u=t[c];if(!(u.start>l.end)){if(l.end<u.start||u.end<l.start)continue;if(l.start<=u.start&&l.end>=u.end)r(u.end,l.end)||o.splice(a+1,0,{start:u.end,end:l.end,index:l.index}),l.end=u.start,u.start=0,u.end=0;else if(l.start>=u.start&&l.end<=u.end)r(l.end,u.end)||t.splice(c+1,0,{start:l.end,end:u.end,index:u.index}),u.end=l.start,l.start=0,l.end=0;else if(l.start<=u.start&&l.end<=u.end){let d=l.end;l.end=u.start,u.start=d}else if(l.start>=u.start&&l.end>=u.end){let d=u.end;u.end=l.start,l.start=d}else throw new Error}if(e.has(l.index)||e.set(l.index,[]),e.has(u.index)||e.set(u.index,[]),e.get(l.index).push(u.index),e.get(u.index).push(l.index),s(u)&&(t.splice(c,1),c--),s(l)){o.splice(a,1),a--;break}}}i(o),i(t);function i(a){for(let l=0;l<a.length;l++)s(a[l])&&(a.splice(l,1),l--)}function r(a,l){return Math.abs(l-a)<n}function s(a){return Math.abs(a.end-a.start)<n}}var na=class{constructor(){this._rays=[]}addRay(t){this._rays.push(t)}findClosestRay(t){let e=this._rays,n=t.clone();n.direction.multiplyScalar(-1);let i=1/0,r=null;for(let l=0,c=e.length;l<c;l++){let u=e[l];if(s(u,t)&&s(u,n))continue;let d=a(u,t),p=a(u,n),g=Math.min(d,p);g<i&&(i=g,r=u)}return r;function s(l,c){let u=l.origin.distanceTo(c.origin)>1e-5;return l.direction.angleTo(c.direction)>1e-4||u}function a(l,c){let u=l.origin.distanceTo(c.origin),d=l.direction.angleTo(c.direction);return u/1e-5+d/1e-4}}};var Oc=new C,zc=new C,ia=new Wt;function td(o,t,e){let n=o.attributes,i=o.index,r=n.position,s=new Map,a=new Map,l=Array.from(t),c=new na;for(let u=0,d=l.length;u<d;u++){let p=l[u],g=Kf(p),x=Qf(p),y=3*g+x,v=3*g+(x+1)%3;i&&(y=i.getX(y),v=i.getX(v)),Oc.fromBufferAttribute(r,y),zc.fromBufferAttribute(r,v),Zf(Oc,zc,ia);let T,M=c.findClosestRay(ia);M===null&&(M=ia.clone(),c.addRay(M)),a.has(M)||a.set(M,{forward:[],reverse:[],ray:M}),T=a.get(M);let m=Fc(M,Oc),h=Fc(M,zc);m>h&&([m,h]=[h,m]),ia.direction.dot(M.direction)<0?T.reverse.push({start:m,end:h,index:p}):T.forward.push({start:m,end:h,index:p})}return a.forEach(({forward:u,reverse:d},p)=>{jf(u,d,s,e),u.length===0&&d.length===0&&a.delete(p)}),{disjointConnectivityMap:s,fragmentMap:a}}var W1=new X,Vc=new C,X1=new Ht,kc=["","",""],ra=class{constructor(){this.data=null,this.disjointConnections=null,this.unmatchedDisjointEdges=null,this.unmatchedEdges=-1,this.matchedEdges=-1,this.useDrawRange=!0,this.useAllAttributes=!1,this.matchDisjointEdges=!1,this.degenerateEpsilon=1e-8}getSiblingTriangleIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:~~(n/3)}getSiblingEdgeIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:n%3}getDisjointSiblingTriangleIndices(t,e){let n=t*3+e,i=this.disjointConnections.get(n);return i?i.map(r=>~~(r/3)):[]}getDisjointSiblingEdgeIndices(t,e){let n=t*3+e,i=this.disjointConnections.get(n);return i?i.map(r=>r%3):[]}isFullyConnected(){return this.unmatchedEdges===0}updateFrom(t){let{useAllAttributes:e,useDrawRange:n,matchDisjointEdges:i,degenerateEpsilon:r}=this,s=e?m:M,a=new Map,{attributes:l}=t,c=e?Object.keys(l):null,u=t.index,d=l.position,p=Ji(t),g=p,x=0;n&&(x=t.drawRange.start,t.drawRange.count!==1/0&&(p=~~(t.drawRange.count/3)));let y=this.data;(!y||y.length<3*g)&&(y=new Int32Array(3*g)),y.fill(-1);let v=0,T=new Set;for(let h=x,_=p*3+x;h<_;h+=3){let f=h;for(let I=0;I<3;I++){let E=f+I;u&&(E=u.getX(E)),kc[I]=s(E)}for(let I=0;I<3;I++){let E=(I+1)%3,b=kc[I],S=kc[E],A=`${S}_${b}`;if(a.has(A)){let w=f+I,R=a.get(A);y[w]=R,y[R]=w,a.delete(A),v+=2,T.delete(R)}else{let w=`${b}_${S}`,R=f+I;a.set(w,R),T.add(R)}}}if(i){let{fragmentMap:h,disjointConnectivityMap:_}=td(t,T,r);T.clear(),h.forEach(({forward:f,reverse:I})=>{f.forEach(({index:E})=>T.add(E)),I.forEach(({index:E})=>T.add(E))}),this.unmatchedDisjointEdges=h,this.disjointConnections=_,v=p*3-T.size}this.matchedEdges=v,this.unmatchedEdges=T.size,this.data=y;function M(h){return Vc.fromBufferAttribute(d,h),Bc(Vc)}function m(h){let _="";for(let f=0,I=c.length;f<I;f++){let E=l[c[f]],b;switch(E.itemSize){case 1:b=Fe(E.getX(h));break;case 2:b=Xf(W1.fromBufferAttribute(E,h));break;case 3:b=Bc(Vc.fromBufferAttribute(E,h));break;case 4:b=Yf(X1.fromBufferAttribute(E,h));break}_!==""&&(_+="|"),_+=b}return _}}};var In=class extends te{constructor(...t){super(...t),this.isBrush=!0,this._previousMatrix=new rt,this._previousMatrix.elements.fill(0),this._halfEdges=null,this._boundsTree=null,this._groupIndices=null,this._hash=null}markUpdated(){this._previousMatrix.copy(this.matrix)}isDirty(){let{matrix:t,_previousMatrix:e}=this,n=t.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!0;return!1}prepareGeometry(){let t=this.geometry,e=t.attributes,n=ea(),i=t.index,r=t.attributes.position,s=i?`${i.uuid}_${i.count}_${i.version}`:"-1_-1_-1",a=`${r.uuid}_${r.count}_${r.version}`,l=`${t.uuid}_${s}_${a}`;if(this._hash===l)return;if(this._hash=l,n)for(let p in e){let g=e[p];if(g.isInterleavedBufferAttribute)throw new Error("Brush: InterleavedBufferAttributes are not supported.");g.array=Jf(g.array)}t.boundsTree=new Be(t,{targetLeafSize:3,indirect:!0,useSharedArrayBuffer:n}),t.halfEdges||(t.halfEdges=new ra),t.halfEdges.updateFrom(t);let c=Ji(t);(!t.groupIndices||t.groupIndices.length!==c)&&(t.groupIndices=new Uint16Array(c));let u=t.groupIndices,d=t.groups;for(let p=0,g=d.length;p<g;p++){let{start:x,count:y}=d[p];for(let v=x/3,T=(x+y)/3;v<T;v++)u[v]=p}}disposeCacheData(){let{geometry:t}=this;t.halfEdges=null,t.boundsTree=null,t.groupIndices=null}};var Y1=Object.getOwnPropertyNames,pe=(o,t)=>function(){return t||(0,o[Y1(o)[0]])((t={exports:{}}).exports,t),t.exports},sa=pe({"node_modules/binary-search-bounds/search-bounds.js"(o,t){"use strict";function e(l,c,u,d,p){for(var g=p+1;d<=p;){var x=d+p>>>1,y=l[x],v=u!==void 0?u(y,c):y-c;v>=0?(g=x,p=x-1):d=x+1}return g}function n(l,c,u,d,p){for(var g=p+1;d<=p;){var x=d+p>>>1,y=l[x],v=u!==void 0?u(y,c):y-c;v>0?(g=x,p=x-1):d=x+1}return g}function i(l,c,u,d,p){for(var g=d-1;d<=p;){var x=d+p>>>1,y=l[x],v=u!==void 0?u(y,c):y-c;v<0?(g=x,d=x+1):p=x-1}return g}function r(l,c,u,d,p){for(var g=d-1;d<=p;){var x=d+p>>>1,y=l[x],v=u!==void 0?u(y,c):y-c;v<=0?(g=x,d=x+1):p=x-1}return g}function s(l,c,u,d,p){for(;d<=p;){var g=d+p>>>1,x=l[g],y=u!==void 0?u(x,c):x-c;if(y===0)return g;y<=0?d=g+1:p=g-1}return-1}function a(l,c,u,d,p,g){return typeof u=="function"?g(l,c,u,d===void 0?0:d|0,p===void 0?l.length-1:p|0):g(l,c,void 0,u===void 0?0:u|0,d===void 0?l.length-1:d|0)}t.exports={ge:function(l,c,u,d,p){return a(l,c,u,d,p,e)},gt:function(l,c,u,d,p){return a(l,c,u,d,p,n)},lt:function(l,c,u,d,p){return a(l,c,u,d,p,i)},le:function(l,c,u,d,p){return a(l,c,u,d,p,r)},eq:function(l,c,u,d,p){return a(l,c,u,d,p,s)}}}}),Gc=pe({"node_modules/two-product/two-product.js"(o,t){"use strict";t.exports=n;var e=+(Math.pow(2,27)+1);function n(i,r,s){var a=i*r,l=e*i,c=l-i,u=l-c,d=i-u,p=e*r,g=p-r,x=p-g,y=r-x,v=a-u*x,T=v-d*x,M=T-u*y,m=d*y-M;return s?(s[0]=m,s[1]=a,s):[m,a]}}}),ed=pe({"node_modules/robust-sum/robust-sum.js"(o,t){"use strict";t.exports=n;function e(i,r){var s=i+r,a=s-i,l=s-a,c=r-a,u=i-l,d=u+c;return d?[d,s]:[s]}function n(i,r){var s=i.length|0,a=r.length|0;if(s===1&&a===1)return e(i[0],r[0]);var l=s+a,c=new Array(l),u=0,d=0,p=0,g=Math.abs,x=i[d],y=g(x),v=r[p],T=g(v),M,m;y<T?(m=x,d+=1,d<s&&(x=i[d],y=g(x))):(m=v,p+=1,p<a&&(v=r[p],T=g(v))),d<s&&y<T||p>=a?(M=x,d+=1,d<s&&(x=i[d],y=g(x))):(M=v,p+=1,p<a&&(v=r[p],T=g(v)));for(var h=M+m,_=h-M,f=m-_,I=f,E=h,b,S,A,w,R;d<s&&p<a;)y<T?(M=x,d+=1,d<s&&(x=i[d],y=g(x))):(M=v,p+=1,p<a&&(v=r[p],T=g(v))),m=I,h=M+m,_=h-M,f=m-_,f&&(c[u++]=f),b=E+h,S=b-E,A=b-S,w=h-S,R=E-A,I=R+w,E=b;for(;d<s;)M=x,m=I,h=M+m,_=h-M,f=m-_,f&&(c[u++]=f),b=E+h,S=b-E,A=b-S,w=h-S,R=E-A,I=R+w,E=b,d+=1,d<s&&(x=i[d]);for(;p<a;)M=v,m=I,h=M+m,_=h-M,f=m-_,f&&(c[u++]=f),b=E+h,S=b-E,A=b-S,w=h-S,R=E-A,I=R+w,E=b,p+=1,p<a&&(v=r[p]);return I&&(c[u++]=I),E&&(c[u++]=E),u||(c[u++]=0),c.length=u,c}}}),Z1=pe({"node_modules/two-sum/two-sum.js"(o,t){"use strict";t.exports=e;function e(n,i,r){var s=n+i,a=s-n,l=s-a,c=i-a,u=n-l;return r?(r[0]=u+c,r[1]=s,r):[u+c,s]}}}),nd=pe({"node_modules/robust-scale/robust-scale.js"(o,t){"use strict";var e=Gc(),n=Z1();t.exports=i;function i(r,s){var a=r.length;if(a===1){var l=e(r[0],s);return l[0]?l:[l[1]]}var c=new Array(2*a),u=[.1,.1],d=[.1,.1],p=0;e(r[0],s,u),u[0]&&(c[p++]=u[0]);for(var g=1;g<a;++g){e(r[g],s,d);var x=u[1];n(x,d[0],u),u[0]&&(c[p++]=u[0]);var y=d[1],v=u[1],T=y+v,M=T-y,m=v-M;u[1]=T,m&&(c[p++]=m)}return u[1]&&(c[p++]=u[1]),p===0&&(c[p++]=0),c.length=p,c}}}),id=pe({"node_modules/robust-subtract/robust-diff.js"(o,t){"use strict";t.exports=n;function e(i,r){var s=i+r,a=s-i,l=s-a,c=r-a,u=i-l,d=u+c;return d?[d,s]:[s]}function n(i,r){var s=i.length|0,a=r.length|0;if(s===1&&a===1)return e(i[0],-r[0]);var l=s+a,c=new Array(l),u=0,d=0,p=0,g=Math.abs,x=i[d],y=g(x),v=-r[p],T=g(v),M,m;y<T?(m=x,d+=1,d<s&&(x=i[d],y=g(x))):(m=v,p+=1,p<a&&(v=-r[p],T=g(v))),d<s&&y<T||p>=a?(M=x,d+=1,d<s&&(x=i[d],y=g(x))):(M=v,p+=1,p<a&&(v=-r[p],T=g(v)));for(var h=M+m,_=h-M,f=m-_,I=f,E=h,b,S,A,w,R;d<s&&p<a;)y<T?(M=x,d+=1,d<s&&(x=i[d],y=g(x))):(M=v,p+=1,p<a&&(v=-r[p],T=g(v))),m=I,h=M+m,_=h-M,f=m-_,f&&(c[u++]=f),b=E+h,S=b-E,A=b-S,w=h-S,R=E-A,I=R+w,E=b;for(;d<s;)M=x,m=I,h=M+m,_=h-M,f=m-_,f&&(c[u++]=f),b=E+h,S=b-E,A=b-S,w=h-S,R=E-A,I=R+w,E=b,d+=1,d<s&&(x=i[d]);for(;p<a;)M=v,m=I,h=M+m,_=h-M,f=m-_,f&&(c[u++]=f),b=E+h,S=b-E,A=b-S,w=h-S,R=E-A,I=R+w,E=b,p+=1,p<a&&(v=-r[p]);return I&&(c[u++]=I),E&&(c[u++]=E),u||(c[u++]=0),c.length=u,c}}}),J1=pe({"node_modules/robust-orientation/orientation.js"(o,t){"use strict";var e=Gc(),n=ed(),i=nd(),r=id(),s=5,a=11102230246251565e-32,l=(3+16*a)*a,c=(7+56*a)*a;function u(h,_,f,I){return function(b,S,A){var w=h(h(_(S[1],A[0]),_(-A[1],S[0])),h(_(b[1],S[0]),_(-S[1],b[0]))),R=h(_(b[1],A[0]),_(-A[1],b[0])),D=I(w,R);return D[D.length-1]}}function d(h,_,f,I){return function(b,S,A,w){var R=h(h(f(h(_(A[1],w[0]),_(-w[1],A[0])),S[2]),h(f(h(_(S[1],w[0]),_(-w[1],S[0])),-A[2]),f(h(_(S[1],A[0]),_(-A[1],S[0])),w[2]))),h(f(h(_(S[1],w[0]),_(-w[1],S[0])),b[2]),h(f(h(_(b[1],w[0]),_(-w[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),w[2])))),D=h(h(f(h(_(A[1],w[0]),_(-w[1],A[0])),b[2]),h(f(h(_(b[1],w[0]),_(-w[1],b[0])),-A[2]),f(h(_(b[1],A[0]),_(-A[1],b[0])),w[2]))),h(f(h(_(S[1],A[0]),_(-A[1],S[0])),b[2]),h(f(h(_(b[1],A[0]),_(-A[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),A[2])))),L=I(R,D);return L[L.length-1]}}function p(h,_,f,I){return function(b,S,A,w,R){var D=h(h(h(f(h(f(h(_(w[1],R[0]),_(-R[1],w[0])),A[2]),h(f(h(_(A[1],R[0]),_(-R[1],A[0])),-w[2]),f(h(_(A[1],w[0]),_(-w[1],A[0])),R[2]))),S[3]),h(f(h(f(h(_(w[1],R[0]),_(-R[1],w[0])),S[2]),h(f(h(_(S[1],R[0]),_(-R[1],S[0])),-w[2]),f(h(_(S[1],w[0]),_(-w[1],S[0])),R[2]))),-A[3]),f(h(f(h(_(A[1],R[0]),_(-R[1],A[0])),S[2]),h(f(h(_(S[1],R[0]),_(-R[1],S[0])),-A[2]),f(h(_(S[1],A[0]),_(-A[1],S[0])),R[2]))),w[3]))),h(f(h(f(h(_(A[1],w[0]),_(-w[1],A[0])),S[2]),h(f(h(_(S[1],w[0]),_(-w[1],S[0])),-A[2]),f(h(_(S[1],A[0]),_(-A[1],S[0])),w[2]))),-R[3]),h(f(h(f(h(_(w[1],R[0]),_(-R[1],w[0])),S[2]),h(f(h(_(S[1],R[0]),_(-R[1],S[0])),-w[2]),f(h(_(S[1],w[0]),_(-w[1],S[0])),R[2]))),b[3]),f(h(f(h(_(w[1],R[0]),_(-R[1],w[0])),b[2]),h(f(h(_(b[1],R[0]),_(-R[1],b[0])),-w[2]),f(h(_(b[1],w[0]),_(-w[1],b[0])),R[2]))),-S[3])))),h(h(f(h(f(h(_(S[1],R[0]),_(-R[1],S[0])),b[2]),h(f(h(_(b[1],R[0]),_(-R[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),R[2]))),w[3]),h(f(h(f(h(_(S[1],w[0]),_(-w[1],S[0])),b[2]),h(f(h(_(b[1],w[0]),_(-w[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),w[2]))),-R[3]),f(h(f(h(_(A[1],w[0]),_(-w[1],A[0])),S[2]),h(f(h(_(S[1],w[0]),_(-w[1],S[0])),-A[2]),f(h(_(S[1],A[0]),_(-A[1],S[0])),w[2]))),b[3]))),h(f(h(f(h(_(A[1],w[0]),_(-w[1],A[0])),b[2]),h(f(h(_(b[1],w[0]),_(-w[1],b[0])),-A[2]),f(h(_(b[1],A[0]),_(-A[1],b[0])),w[2]))),-S[3]),h(f(h(f(h(_(S[1],w[0]),_(-w[1],S[0])),b[2]),h(f(h(_(b[1],w[0]),_(-w[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),w[2]))),A[3]),f(h(f(h(_(S[1],A[0]),_(-A[1],S[0])),b[2]),h(f(h(_(b[1],A[0]),_(-A[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),A[2]))),-w[3]))))),L=h(h(h(f(h(f(h(_(w[1],R[0]),_(-R[1],w[0])),A[2]),h(f(h(_(A[1],R[0]),_(-R[1],A[0])),-w[2]),f(h(_(A[1],w[0]),_(-w[1],A[0])),R[2]))),b[3]),f(h(f(h(_(w[1],R[0]),_(-R[1],w[0])),b[2]),h(f(h(_(b[1],R[0]),_(-R[1],b[0])),-w[2]),f(h(_(b[1],w[0]),_(-w[1],b[0])),R[2]))),-A[3])),h(f(h(f(h(_(A[1],R[0]),_(-R[1],A[0])),b[2]),h(f(h(_(b[1],R[0]),_(-R[1],b[0])),-A[2]),f(h(_(b[1],A[0]),_(-A[1],b[0])),R[2]))),w[3]),f(h(f(h(_(A[1],w[0]),_(-w[1],A[0])),b[2]),h(f(h(_(b[1],w[0]),_(-w[1],b[0])),-A[2]),f(h(_(b[1],A[0]),_(-A[1],b[0])),w[2]))),-R[3]))),h(h(f(h(f(h(_(A[1],R[0]),_(-R[1],A[0])),S[2]),h(f(h(_(S[1],R[0]),_(-R[1],S[0])),-A[2]),f(h(_(S[1],A[0]),_(-A[1],S[0])),R[2]))),b[3]),f(h(f(h(_(A[1],R[0]),_(-R[1],A[0])),b[2]),h(f(h(_(b[1],R[0]),_(-R[1],b[0])),-A[2]),f(h(_(b[1],A[0]),_(-A[1],b[0])),R[2]))),-S[3])),h(f(h(f(h(_(S[1],R[0]),_(-R[1],S[0])),b[2]),h(f(h(_(b[1],R[0]),_(-R[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),R[2]))),A[3]),f(h(f(h(_(S[1],A[0]),_(-A[1],S[0])),b[2]),h(f(h(_(b[1],A[0]),_(-A[1],b[0])),-S[2]),f(h(_(b[1],S[0]),_(-S[1],b[0])),A[2]))),-R[3])))),U=I(D,L);return U[U.length-1]}}function g(h){var _=h===3?u:h===4?d:p;return _(n,e,i,r)}var x=g(3),y=g(4),v=[function(){return 0},function(){return 0},function(_,f){return f[0]-_[0]},function(_,f,I){var E=(_[1]-I[1])*(f[0]-I[0]),b=(_[0]-I[0])*(f[1]-I[1]),S=E-b,A;if(E>0){if(b<=0)return S;A=E+b}else if(E<0){if(b>=0)return S;A=-(E+b)}else return S;var w=l*A;return S>=w||S<=-w?S:x(_,f,I)},function(_,f,I,E){var b=_[0]-E[0],S=f[0]-E[0],A=I[0]-E[0],w=_[1]-E[1],R=f[1]-E[1],D=I[1]-E[1],L=_[2]-E[2],U=f[2]-E[2],V=I[2]-E[2],Z=S*D,H=A*R,j=A*w,J=b*D,K=b*R,q=S*w,P=L*(Z-H)+U*(j-J)+V*(K-q),N=(Math.abs(Z)+Math.abs(H))*Math.abs(L)+(Math.abs(j)+Math.abs(J))*Math.abs(U)+(Math.abs(K)+Math.abs(q))*Math.abs(V),W=c*N;return P>W||-P>W?P:y(_,f,I,E)}];function T(h){var _=v[h.length];return _||(_=v[h.length]=g(h.length)),_.apply(void 0,h)}function M(h,_,f,I,E,b,S){return function(w,R,D,L,U){switch(arguments.length){case 0:case 1:return 0;case 2:return I(w,R);case 3:return E(w,R,D);case 4:return b(w,R,D,L);case 5:return S(w,R,D,L,U)}for(var V=new Array(arguments.length),Z=0;Z<arguments.length;++Z)V[Z]=arguments[Z];return h(V)}}function m(){for(;v.length<=s;)v.push(g(v.length));t.exports=M.apply(void 0,[T].concat(v));for(var h=0;h<=s;++h)t.exports[h]=v[h]}m()}}),$1=pe({"node_modules/cdt2d/lib/monotone.js"(o,t){"use strict";var e=sa(),n=J1()[3],i=0,r=1,s=2;t.exports=y;function a(v,T,M,m,h){this.a=v,this.b=T,this.idx=M,this.lowerIds=m,this.upperIds=h}function l(v,T,M,m){this.a=v,this.b=T,this.type=M,this.idx=m}function c(v,T){var M=v.a[0]-T.a[0]||v.a[1]-T.a[1]||v.type-T.type;return M||v.type!==i&&(M=n(v.a,v.b,T.b),M)?M:v.idx-T.idx}function u(v,T){return n(v.a,v.b,T)}function d(v,T,M,m,h){for(var _=e.lt(T,m,u),f=e.gt(T,m,u),I=_;I<f;++I){for(var E=T[I],b=E.lowerIds,A=b.length;A>1&&n(M[b[A-2]],M[b[A-1]],m)>0;)v.push([b[A-1],b[A-2],h]),A-=1;b.length=A,b.push(h);for(var S=E.upperIds,A=S.length;A>1&&n(M[S[A-2]],M[S[A-1]],m)<0;)v.push([S[A-2],S[A-1],h]),A-=1;S.length=A,S.push(h)}}function p(v,T){var M;return v.a[0]<T.a[0]?M=n(v.a,v.b,T.a):M=n(T.b,T.a,v.a),M||(T.b[0]<v.b[0]?M=n(v.a,v.b,T.b):M=n(T.b,T.a,v.b),M||v.idx-T.idx)}function g(v,T,M){var m=e.le(v,M,p),h=v[m],_=h.upperIds,f=_[_.length-1];h.upperIds=[f],v.splice(m+1,0,new a(M.a,M.b,M.idx,[f],_))}function x(v,T,M){var m=M.a;M.a=M.b,M.b=m;var h=e.eq(v,M,p),_=v[h],f=v[h-1];f.upperIds=_.upperIds,v.splice(h,1)}function y(v,T){for(var M=v.length,m=T.length,h=[],_=0;_<M;++_)h.push(new l(v[_],null,i,_));for(var _=0;_<m;++_){var f=T[_],I=v[f[0]],E=v[f[1]];I[0]<E[0]?h.push(new l(I,E,s,_),new l(E,I,r,_)):I[0]>E[0]&&h.push(new l(E,I,s,_),new l(I,E,r,_))}h.sort(c);for(var b=h[0].a[0]-(1+Math.abs(h[0].a[0]))*Math.pow(2,-52),S=[new a([b,1],[b,0],-1,[],[],[],[])],A=[],_=0,w=h.length;_<w;++_){var R=h[_],D=R.type;D===i?d(A,S,v,R.a,R.idx):D===s?g(S,v,R):x(S,v,R)}return A}}}),K1=pe({"node_modules/cdt2d/lib/triangulation.js"(o,t){"use strict";var e=sa();t.exports=s;function n(a,l){this.stars=a,this.edges=l}var i=n.prototype;function r(a,l,c){for(var u=1,d=a.length;u<d;u+=2)if(a[u-1]===l&&a[u]===c){a[u-1]=a[d-2],a[u]=a[d-1],a.length=d-2;return}}i.isConstraint=(function(){var a=[0,0];function l(c,u){return c[0]-u[0]||c[1]-u[1]}return function(c,u){return a[0]=Math.min(c,u),a[1]=Math.max(c,u),e.eq(this.edges,a,l)>=0}})(),i.removeTriangle=function(a,l,c){var u=this.stars;r(u[a],l,c),r(u[l],c,a),r(u[c],a,l)},i.addTriangle=function(a,l,c){var u=this.stars;u[a].push(l,c),u[l].push(c,a),u[c].push(a,l)},i.opposite=function(a,l){for(var c=this.stars[l],u=1,d=c.length;u<d;u+=2)if(c[u]===a)return c[u-1];return-1},i.flip=function(a,l){var c=this.opposite(a,l),u=this.opposite(l,a);this.removeTriangle(a,l,c),this.removeTriangle(l,a,u),this.addTriangle(a,u,c),this.addTriangle(l,c,u)},i.edges=function(){for(var a=this.stars,l=[],c=0,u=a.length;c<u;++c)for(var d=a[c],p=0,g=d.length;p<g;p+=2)l.push([d[p],d[p+1]]);return l},i.cells=function(){for(var a=this.stars,l=[],c=0,u=a.length;c<u;++c)for(var d=a[c],p=0,g=d.length;p<g;p+=2){var x=d[p],y=d[p+1];c<Math.min(x,y)&&l.push([c,x,y])}return l};function s(a,l){for(var c=new Array(a),u=0;u<a;++u)c[u]=[];return new n(c,l)}}}),Q1=pe({"node_modules/robust-in-sphere/in-sphere.js"(o,t){"use strict";var e=Gc(),n=ed(),i=id(),r=nd(),s=6;function a(m){var h=m===3?d:m===4?p:m===5?g:x;return h(n,i,e,r)}function l(){return 0}function c(){return 0}function u(){return 0}function d(m,h,_,f){function I(E,b,S){var A=_(E[0],E[0]),w=f(A,b[0]),R=f(A,S[0]),D=_(b[0],b[0]),L=f(D,E[0]),U=f(D,S[0]),V=_(S[0],S[0]),Z=f(V,E[0]),H=f(V,b[0]),j=m(h(H,U),h(L,w)),J=h(Z,R),K=h(j,J);return K[K.length-1]}return I}function p(m,h,_,f){function I(E,b,S,A){var w=m(_(E[0],E[0]),_(E[1],E[1])),R=f(w,b[0]),D=f(w,S[0]),L=f(w,A[0]),U=m(_(b[0],b[0]),_(b[1],b[1])),V=f(U,E[0]),Z=f(U,S[0]),H=f(U,A[0]),j=m(_(S[0],S[0]),_(S[1],S[1])),J=f(j,E[0]),K=f(j,b[0]),q=f(j,A[0]),P=m(_(A[0],A[0]),_(A[1],A[1])),N=f(P,E[0]),W=f(P,b[0]),O=f(P,S[0]),Y=m(m(f(h(O,q),b[1]),m(f(h(W,H),-S[1]),f(h(K,Z),A[1]))),m(f(h(W,H),E[1]),m(f(h(N,L),-b[1]),f(h(V,R),A[1])))),z=m(m(f(h(O,q),E[1]),m(f(h(N,L),-S[1]),f(h(J,D),A[1]))),m(f(h(K,Z),E[1]),m(f(h(J,D),-b[1]),f(h(V,R),S[1])))),$=h(Y,z);return $[$.length-1]}return I}function g(m,h,_,f){function I(E,b,S,A,w){var R=m(_(E[0],E[0]),m(_(E[1],E[1]),_(E[2],E[2]))),D=f(R,b[0]),L=f(R,S[0]),U=f(R,A[0]),V=f(R,w[0]),Z=m(_(b[0],b[0]),m(_(b[1],b[1]),_(b[2],b[2]))),H=f(Z,E[0]),j=f(Z,S[0]),J=f(Z,A[0]),K=f(Z,w[0]),q=m(_(S[0],S[0]),m(_(S[1],S[1]),_(S[2],S[2]))),P=f(q,E[0]),N=f(q,b[0]),W=f(q,A[0]),O=f(q,w[0]),Y=m(_(A[0],A[0]),m(_(A[1],A[1]),_(A[2],A[2]))),z=f(Y,E[0]),$=f(Y,b[0]),et=f(Y,S[0]),st=f(Y,w[0]),at=m(_(w[0],w[0]),m(_(w[1],w[1]),_(w[2],w[2]))),B=f(at,E[0]),F=f(at,b[0]),k=f(at,S[0]),G=f(at,A[0]),tt=m(m(m(f(m(f(h(G,st),S[1]),m(f(h(k,O),-A[1]),f(h(et,W),w[1]))),b[2]),m(f(m(f(h(G,st),b[1]),m(f(h(F,K),-A[1]),f(h($,J),w[1]))),-S[2]),f(m(f(h(k,O),b[1]),m(f(h(F,K),-S[1]),f(h(N,j),w[1]))),A[2]))),m(f(m(f(h(et,W),b[1]),m(f(h($,J),-S[1]),f(h(N,j),A[1]))),-w[2]),m(f(m(f(h(G,st),b[1]),m(f(h(F,K),-A[1]),f(h($,J),w[1]))),E[2]),f(m(f(h(G,st),E[1]),m(f(h(B,V),-A[1]),f(h(z,U),w[1]))),-b[2])))),m(m(f(m(f(h(F,K),E[1]),m(f(h(B,V),-b[1]),f(h(H,D),w[1]))),A[2]),m(f(m(f(h($,J),E[1]),m(f(h(z,U),-b[1]),f(h(H,D),A[1]))),-w[2]),f(m(f(h(et,W),b[1]),m(f(h($,J),-S[1]),f(h(N,j),A[1]))),E[2]))),m(f(m(f(h(et,W),E[1]),m(f(h(z,U),-S[1]),f(h(P,L),A[1]))),-b[2]),m(f(m(f(h($,J),E[1]),m(f(h(z,U),-b[1]),f(h(H,D),A[1]))),S[2]),f(m(f(h(N,j),E[1]),m(f(h(P,L),-b[1]),f(h(H,D),S[1]))),-A[2]))))),it=m(m(m(f(m(f(h(G,st),S[1]),m(f(h(k,O),-A[1]),f(h(et,W),w[1]))),E[2]),f(m(f(h(G,st),E[1]),m(f(h(B,V),-A[1]),f(h(z,U),w[1]))),-S[2])),m(f(m(f(h(k,O),E[1]),m(f(h(B,V),-S[1]),f(h(P,L),w[1]))),A[2]),f(m(f(h(et,W),E[1]),m(f(h(z,U),-S[1]),f(h(P,L),A[1]))),-w[2]))),m(m(f(m(f(h(k,O),b[1]),m(f(h(F,K),-S[1]),f(h(N,j),w[1]))),E[2]),f(m(f(h(k,O),E[1]),m(f(h(B,V),-S[1]),f(h(P,L),w[1]))),-b[2])),m(f(m(f(h(F,K),E[1]),m(f(h(B,V),-b[1]),f(h(H,D),w[1]))),S[2]),f(m(f(h(N,j),E[1]),m(f(h(P,L),-b[1]),f(h(H,D),S[1]))),-w[2])))),nt=h(tt,it);return nt[nt.length-1]}return I}function x(m,h,_,f){function I(E,b,S,A,w,R){var D=m(m(_(E[0],E[0]),_(E[1],E[1])),m(_(E[2],E[2]),_(E[3],E[3]))),L=f(D,b[0]),U=f(D,S[0]),V=f(D,A[0]),Z=f(D,w[0]),H=f(D,R[0]),j=m(m(_(b[0],b[0]),_(b[1],b[1])),m(_(b[2],b[2]),_(b[3],b[3]))),J=f(j,E[0]),K=f(j,S[0]),q=f(j,A[0]),P=f(j,w[0]),N=f(j,R[0]),W=m(m(_(S[0],S[0]),_(S[1],S[1])),m(_(S[2],S[2]),_(S[3],S[3]))),O=f(W,E[0]),Y=f(W,b[0]),z=f(W,A[0]),$=f(W,w[0]),et=f(W,R[0]),st=m(m(_(A[0],A[0]),_(A[1],A[1])),m(_(A[2],A[2]),_(A[3],A[3]))),at=f(st,E[0]),B=f(st,b[0]),F=f(st,S[0]),k=f(st,w[0]),G=f(st,R[0]),tt=m(m(_(w[0],w[0]),_(w[1],w[1])),m(_(w[2],w[2]),_(w[3],w[3]))),it=f(tt,E[0]),nt=f(tt,b[0]),lt=f(tt,S[0]),ot=f(tt,A[0]),ht=f(tt,R[0]),Ft=m(m(_(R[0],R[0]),_(R[1],R[1])),m(_(R[2],R[2]),_(R[3],R[3]))),gt=f(Ft,E[0]),ut=f(Ft,b[0]),wt=f(Ft,S[0]),Ct=f(Ft,A[0]),qt=f(Ft,w[0]),Sa=m(m(m(f(m(m(f(m(f(h(qt,ht),A[1]),m(f(h(Ct,G),-w[1]),f(h(ot,k),R[1]))),S[2]),f(m(f(h(qt,ht),S[1]),m(f(h(wt,et),-w[1]),f(h(lt,$),R[1]))),-A[2])),m(f(m(f(h(Ct,G),S[1]),m(f(h(wt,et),-A[1]),f(h(F,z),R[1]))),w[2]),f(m(f(h(ot,k),S[1]),m(f(h(lt,$),-A[1]),f(h(F,z),w[1]))),-R[2]))),b[3]),m(f(m(m(f(m(f(h(qt,ht),A[1]),m(f(h(Ct,G),-w[1]),f(h(ot,k),R[1]))),b[2]),f(m(f(h(qt,ht),b[1]),m(f(h(ut,N),-w[1]),f(h(nt,P),R[1]))),-A[2])),m(f(m(f(h(Ct,G),b[1]),m(f(h(ut,N),-A[1]),f(h(B,q),R[1]))),w[2]),f(m(f(h(ot,k),b[1]),m(f(h(nt,P),-A[1]),f(h(B,q),w[1]))),-R[2]))),-S[3]),f(m(m(f(m(f(h(qt,ht),S[1]),m(f(h(wt,et),-w[1]),f(h(lt,$),R[1]))),b[2]),f(m(f(h(qt,ht),b[1]),m(f(h(ut,N),-w[1]),f(h(nt,P),R[1]))),-S[2])),m(f(m(f(h(wt,et),b[1]),m(f(h(ut,N),-S[1]),f(h(Y,K),R[1]))),w[2]),f(m(f(h(lt,$),b[1]),m(f(h(nt,P),-S[1]),f(h(Y,K),w[1]))),-R[2]))),A[3]))),m(m(f(m(m(f(m(f(h(Ct,G),S[1]),m(f(h(wt,et),-A[1]),f(h(F,z),R[1]))),b[2]),f(m(f(h(Ct,G),b[1]),m(f(h(ut,N),-A[1]),f(h(B,q),R[1]))),-S[2])),m(f(m(f(h(wt,et),b[1]),m(f(h(ut,N),-S[1]),f(h(Y,K),R[1]))),A[2]),f(m(f(h(F,z),b[1]),m(f(h(B,q),-S[1]),f(h(Y,K),A[1]))),-R[2]))),-w[3]),f(m(m(f(m(f(h(ot,k),S[1]),m(f(h(lt,$),-A[1]),f(h(F,z),w[1]))),b[2]),f(m(f(h(ot,k),b[1]),m(f(h(nt,P),-A[1]),f(h(B,q),w[1]))),-S[2])),m(f(m(f(h(lt,$),b[1]),m(f(h(nt,P),-S[1]),f(h(Y,K),w[1]))),A[2]),f(m(f(h(F,z),b[1]),m(f(h(B,q),-S[1]),f(h(Y,K),A[1]))),-w[2]))),R[3])),m(f(m(m(f(m(f(h(qt,ht),A[1]),m(f(h(Ct,G),-w[1]),f(h(ot,k),R[1]))),b[2]),f(m(f(h(qt,ht),b[1]),m(f(h(ut,N),-w[1]),f(h(nt,P),R[1]))),-A[2])),m(f(m(f(h(Ct,G),b[1]),m(f(h(ut,N),-A[1]),f(h(B,q),R[1]))),w[2]),f(m(f(h(ot,k),b[1]),m(f(h(nt,P),-A[1]),f(h(B,q),w[1]))),-R[2]))),E[3]),f(m(m(f(m(f(h(qt,ht),A[1]),m(f(h(Ct,G),-w[1]),f(h(ot,k),R[1]))),E[2]),f(m(f(h(qt,ht),E[1]),m(f(h(gt,H),-w[1]),f(h(it,Z),R[1]))),-A[2])),m(f(m(f(h(Ct,G),E[1]),m(f(h(gt,H),-A[1]),f(h(at,V),R[1]))),w[2]),f(m(f(h(ot,k),E[1]),m(f(h(it,Z),-A[1]),f(h(at,V),w[1]))),-R[2]))),-b[3])))),m(m(m(f(m(m(f(m(f(h(qt,ht),b[1]),m(f(h(ut,N),-w[1]),f(h(nt,P),R[1]))),E[2]),f(m(f(h(qt,ht),E[1]),m(f(h(gt,H),-w[1]),f(h(it,Z),R[1]))),-b[2])),m(f(m(f(h(ut,N),E[1]),m(f(h(gt,H),-b[1]),f(h(J,L),R[1]))),w[2]),f(m(f(h(nt,P),E[1]),m(f(h(it,Z),-b[1]),f(h(J,L),w[1]))),-R[2]))),A[3]),f(m(m(f(m(f(h(Ct,G),b[1]),m(f(h(ut,N),-A[1]),f(h(B,q),R[1]))),E[2]),f(m(f(h(Ct,G),E[1]),m(f(h(gt,H),-A[1]),f(h(at,V),R[1]))),-b[2])),m(f(m(f(h(ut,N),E[1]),m(f(h(gt,H),-b[1]),f(h(J,L),R[1]))),A[2]),f(m(f(h(B,q),E[1]),m(f(h(at,V),-b[1]),f(h(J,L),A[1]))),-R[2]))),-w[3])),m(f(m(m(f(m(f(h(ot,k),b[1]),m(f(h(nt,P),-A[1]),f(h(B,q),w[1]))),E[2]),f(m(f(h(ot,k),E[1]),m(f(h(it,Z),-A[1]),f(h(at,V),w[1]))),-b[2])),m(f(m(f(h(nt,P),E[1]),m(f(h(it,Z),-b[1]),f(h(J,L),w[1]))),A[2]),f(m(f(h(B,q),E[1]),m(f(h(at,V),-b[1]),f(h(J,L),A[1]))),-w[2]))),R[3]),f(m(m(f(m(f(h(Ct,G),S[1]),m(f(h(wt,et),-A[1]),f(h(F,z),R[1]))),b[2]),f(m(f(h(Ct,G),b[1]),m(f(h(ut,N),-A[1]),f(h(B,q),R[1]))),-S[2])),m(f(m(f(h(wt,et),b[1]),m(f(h(ut,N),-S[1]),f(h(Y,K),R[1]))),A[2]),f(m(f(h(F,z),b[1]),m(f(h(B,q),-S[1]),f(h(Y,K),A[1]))),-R[2]))),E[3]))),m(m(f(m(m(f(m(f(h(Ct,G),S[1]),m(f(h(wt,et),-A[1]),f(h(F,z),R[1]))),E[2]),f(m(f(h(Ct,G),E[1]),m(f(h(gt,H),-A[1]),f(h(at,V),R[1]))),-S[2])),m(f(m(f(h(wt,et),E[1]),m(f(h(gt,H),-S[1]),f(h(O,U),R[1]))),A[2]),f(m(f(h(F,z),E[1]),m(f(h(at,V),-S[1]),f(h(O,U),A[1]))),-R[2]))),-b[3]),f(m(m(f(m(f(h(Ct,G),b[1]),m(f(h(ut,N),-A[1]),f(h(B,q),R[1]))),E[2]),f(m(f(h(Ct,G),E[1]),m(f(h(gt,H),-A[1]),f(h(at,V),R[1]))),-b[2])),m(f(m(f(h(ut,N),E[1]),m(f(h(gt,H),-b[1]),f(h(J,L),R[1]))),A[2]),f(m(f(h(B,q),E[1]),m(f(h(at,V),-b[1]),f(h(J,L),A[1]))),-R[2]))),S[3])),m(f(m(m(f(m(f(h(wt,et),b[1]),m(f(h(ut,N),-S[1]),f(h(Y,K),R[1]))),E[2]),f(m(f(h(wt,et),E[1]),m(f(h(gt,H),-S[1]),f(h(O,U),R[1]))),-b[2])),m(f(m(f(h(ut,N),E[1]),m(f(h(gt,H),-b[1]),f(h(J,L),R[1]))),S[2]),f(m(f(h(Y,K),E[1]),m(f(h(O,U),-b[1]),f(h(J,L),S[1]))),-R[2]))),-A[3]),f(m(m(f(m(f(h(F,z),b[1]),m(f(h(B,q),-S[1]),f(h(Y,K),A[1]))),E[2]),f(m(f(h(F,z),E[1]),m(f(h(at,V),-S[1]),f(h(O,U),A[1]))),-b[2])),m(f(m(f(h(B,q),E[1]),m(f(h(at,V),-b[1]),f(h(J,L),A[1]))),S[2]),f(m(f(h(Y,K),E[1]),m(f(h(O,U),-b[1]),f(h(J,L),S[1]))),-A[2]))),R[3]))))),Ma=m(m(m(f(m(m(f(m(f(h(qt,ht),A[1]),m(f(h(Ct,G),-w[1]),f(h(ot,k),R[1]))),S[2]),f(m(f(h(qt,ht),S[1]),m(f(h(wt,et),-w[1]),f(h(lt,$),R[1]))),-A[2])),m(f(m(f(h(Ct,G),S[1]),m(f(h(wt,et),-A[1]),f(h(F,z),R[1]))),w[2]),f(m(f(h(ot,k),S[1]),m(f(h(lt,$),-A[1]),f(h(F,z),w[1]))),-R[2]))),E[3]),m(f(m(m(f(m(f(h(qt,ht),A[1]),m(f(h(Ct,G),-w[1]),f(h(ot,k),R[1]))),E[2]),f(m(f(h(qt,ht),E[1]),m(f(h(gt,H),-w[1]),f(h(it,Z),R[1]))),-A[2])),m(f(m(f(h(Ct,G),E[1]),m(f(h(gt,H),-A[1]),f(h(at,V),R[1]))),w[2]),f(m(f(h(ot,k),E[1]),m(f(h(it,Z),-A[1]),f(h(at,V),w[1]))),-R[2]))),-S[3]),f(m(m(f(m(f(h(qt,ht),S[1]),m(f(h(wt,et),-w[1]),f(h(lt,$),R[1]))),E[2]),f(m(f(h(qt,ht),E[1]),m(f(h(gt,H),-w[1]),f(h(it,Z),R[1]))),-S[2])),m(f(m(f(h(wt,et),E[1]),m(f(h(gt,H),-S[1]),f(h(O,U),R[1]))),w[2]),f(m(f(h(lt,$),E[1]),m(f(h(it,Z),-S[1]),f(h(O,U),w[1]))),-R[2]))),A[3]))),m(m(f(m(m(f(m(f(h(Ct,G),S[1]),m(f(h(wt,et),-A[1]),f(h(F,z),R[1]))),E[2]),f(m(f(h(Ct,G),E[1]),m(f(h(gt,H),-A[1]),f(h(at,V),R[1]))),-S[2])),m(f(m(f(h(wt,et),E[1]),m(f(h(gt,H),-S[1]),f(h(O,U),R[1]))),A[2]),f(m(f(h(F,z),E[1]),m(f(h(at,V),-S[1]),f(h(O,U),A[1]))),-R[2]))),-w[3]),f(m(m(f(m(f(h(ot,k),S[1]),m(f(h(lt,$),-A[1]),f(h(F,z),w[1]))),E[2]),f(m(f(h(ot,k),E[1]),m(f(h(it,Z),-A[1]),f(h(at,V),w[1]))),-S[2])),m(f(m(f(h(lt,$),E[1]),m(f(h(it,Z),-S[1]),f(h(O,U),w[1]))),A[2]),f(m(f(h(F,z),E[1]),m(f(h(at,V),-S[1]),f(h(O,U),A[1]))),-w[2]))),R[3])),m(f(m(m(f(m(f(h(qt,ht),S[1]),m(f(h(wt,et),-w[1]),f(h(lt,$),R[1]))),b[2]),f(m(f(h(qt,ht),b[1]),m(f(h(ut,N),-w[1]),f(h(nt,P),R[1]))),-S[2])),m(f(m(f(h(wt,et),b[1]),m(f(h(ut,N),-S[1]),f(h(Y,K),R[1]))),w[2]),f(m(f(h(lt,$),b[1]),m(f(h(nt,P),-S[1]),f(h(Y,K),w[1]))),-R[2]))),E[3]),f(m(m(f(m(f(h(qt,ht),S[1]),m(f(h(wt,et),-w[1]),f(h(lt,$),R[1]))),E[2]),f(m(f(h(qt,ht),E[1]),m(f(h(gt,H),-w[1]),f(h(it,Z),R[1]))),-S[2])),m(f(m(f(h(wt,et),E[1]),m(f(h(gt,H),-S[1]),f(h(O,U),R[1]))),w[2]),f(m(f(h(lt,$),E[1]),m(f(h(it,Z),-S[1]),f(h(O,U),w[1]))),-R[2]))),-b[3])))),m(m(m(f(m(m(f(m(f(h(qt,ht),b[1]),m(f(h(ut,N),-w[1]),f(h(nt,P),R[1]))),E[2]),f(m(f(h(qt,ht),E[1]),m(f(h(gt,H),-w[1]),f(h(it,Z),R[1]))),-b[2])),m(f(m(f(h(ut,N),E[1]),m(f(h(gt,H),-b[1]),f(h(J,L),R[1]))),w[2]),f(m(f(h(nt,P),E[1]),m(f(h(it,Z),-b[1]),f(h(J,L),w[1]))),-R[2]))),S[3]),f(m(m(f(m(f(h(wt,et),b[1]),m(f(h(ut,N),-S[1]),f(h(Y,K),R[1]))),E[2]),f(m(f(h(wt,et),E[1]),m(f(h(gt,H),-S[1]),f(h(O,U),R[1]))),-b[2])),m(f(m(f(h(ut,N),E[1]),m(f(h(gt,H),-b[1]),f(h(J,L),R[1]))),S[2]),f(m(f(h(Y,K),E[1]),m(f(h(O,U),-b[1]),f(h(J,L),S[1]))),-R[2]))),-w[3])),m(f(m(m(f(m(f(h(lt,$),b[1]),m(f(h(nt,P),-S[1]),f(h(Y,K),w[1]))),E[2]),f(m(f(h(lt,$),E[1]),m(f(h(it,Z),-S[1]),f(h(O,U),w[1]))),-b[2])),m(f(m(f(h(nt,P),E[1]),m(f(h(it,Z),-b[1]),f(h(J,L),w[1]))),S[2]),f(m(f(h(Y,K),E[1]),m(f(h(O,U),-b[1]),f(h(J,L),S[1]))),-w[2]))),R[3]),f(m(m(f(m(f(h(ot,k),S[1]),m(f(h(lt,$),-A[1]),f(h(F,z),w[1]))),b[2]),f(m(f(h(ot,k),b[1]),m(f(h(nt,P),-A[1]),f(h(B,q),w[1]))),-S[2])),m(f(m(f(h(lt,$),b[1]),m(f(h(nt,P),-S[1]),f(h(Y,K),w[1]))),A[2]),f(m(f(h(F,z),b[1]),m(f(h(B,q),-S[1]),f(h(Y,K),A[1]))),-w[2]))),E[3]))),m(m(f(m(m(f(m(f(h(ot,k),S[1]),m(f(h(lt,$),-A[1]),f(h(F,z),w[1]))),E[2]),f(m(f(h(ot,k),E[1]),m(f(h(it,Z),-A[1]),f(h(at,V),w[1]))),-S[2])),m(f(m(f(h(lt,$),E[1]),m(f(h(it,Z),-S[1]),f(h(O,U),w[1]))),A[2]),f(m(f(h(F,z),E[1]),m(f(h(at,V),-S[1]),f(h(O,U),A[1]))),-w[2]))),-b[3]),f(m(m(f(m(f(h(ot,k),b[1]),m(f(h(nt,P),-A[1]),f(h(B,q),w[1]))),E[2]),f(m(f(h(ot,k),E[1]),m(f(h(it,Z),-A[1]),f(h(at,V),w[1]))),-b[2])),m(f(m(f(h(nt,P),E[1]),m(f(h(it,Z),-b[1]),f(h(J,L),w[1]))),A[2]),f(m(f(h(B,q),E[1]),m(f(h(at,V),-b[1]),f(h(J,L),A[1]))),-w[2]))),S[3])),m(f(m(m(f(m(f(h(lt,$),b[1]),m(f(h(nt,P),-S[1]),f(h(Y,K),w[1]))),E[2]),f(m(f(h(lt,$),E[1]),m(f(h(it,Z),-S[1]),f(h(O,U),w[1]))),-b[2])),m(f(m(f(h(nt,P),E[1]),m(f(h(it,Z),-b[1]),f(h(J,L),w[1]))),S[2]),f(m(f(h(Y,K),E[1]),m(f(h(O,U),-b[1]),f(h(J,L),S[1]))),-w[2]))),-A[3]),f(m(m(f(m(f(h(F,z),b[1]),m(f(h(B,q),-S[1]),f(h(Y,K),A[1]))),E[2]),f(m(f(h(F,z),E[1]),m(f(h(at,V),-S[1]),f(h(O,U),A[1]))),-b[2])),m(f(m(f(h(B,q),E[1]),m(f(h(at,V),-b[1]),f(h(J,L),A[1]))),S[2]),f(m(f(h(Y,K),E[1]),m(f(h(O,U),-b[1]),f(h(J,L),S[1]))),-A[2]))),w[3]))))),nr=h(Sa,Ma);return nr[nr.length-1]}return I}var y=[l,c,u];function v(m){var h=y[m.length];return h||(h=y[m.length]=a(m.length)),h.apply(void 0,m)}function T(m,h,_,f,I,E,b,S){function A(w,R,D,L,U,V){switch(arguments.length){case 0:case 1:return 0;case 2:return f(w,R);case 3:return I(w,R,D);case 4:return E(w,R,D,L);case 5:return b(w,R,D,L,U);case 6:return S(w,R,D,L,U,V)}for(var Z=new Array(arguments.length),H=0;H<arguments.length;++H)Z[H]=arguments[H];return m(Z)}return A}function M(){for(;y.length<=s;)y.push(a(y.length));t.exports=T.apply(void 0,[v].concat(y));for(var m=0;m<=s;++m)t.exports[m]=y[m]}M()}}),j1=pe({"node_modules/cdt2d/lib/delaunay.js"(o,t){"use strict";var e=Q1()[4],n=sa();t.exports=r;function i(s,a,l,c,u,d){var p=a.opposite(c,u);if(!(p<0)){if(u<c){var g=c;c=u,u=g,g=d,d=p,p=g}a.isConstraint(c,u)||e(s[c],s[u],s[d],s[p])<0&&l.push(c,u)}}function r(s,a){for(var l=[],c=s.length,u=a.stars,d=0;d<c;++d)for(var p=u[d],g=1;g<p.length;g+=2){var x=p[g];if(!(x<d)&&!a.isConstraint(d,x)){for(var y=p[g-1],v=-1,T=1;T<p.length;T+=2)if(p[T-1]===x){v=p[T];break}v<0||e(s[d],s[x],s[y],s[v])<0&&l.push(d,x)}}for(;l.length>0;){for(var x=l.pop(),d=l.pop(),y=-1,v=-1,p=u[d],M=1;M<p.length;M+=2){var m=p[M-1],h=p[M];m===x?v=h:h===x&&(y=m)}y<0||v<0||e(s[d],s[x],s[y],s[v])>=0||(a.flip(d,x),i(s,a,l,y,d,v),i(s,a,l,d,v,y),i(s,a,l,v,x,y),i(s,a,l,x,y,v))}}}}),t2=pe({"node_modules/cdt2d/lib/filter.js"(o,t){"use strict";var e=sa();t.exports=l;function n(c,u,d,p,g,x,y){this.cells=c,this.neighbor=u,this.flags=p,this.constraint=d,this.active=g,this.next=x,this.boundary=y}var i=n.prototype;function r(c,u){return c[0]-u[0]||c[1]-u[1]||c[2]-u[2]}i.locate=(function(){var c=[0,0,0];return function(u,d,p){var g=u,x=d,y=p;return d<p?d<u&&(g=d,x=p,y=u):p<u&&(g=p,x=u,y=d),g<0?-1:(c[0]=g,c[1]=x,c[2]=y,e.eq(this.cells,c,r))}})();function s(c,u){for(var d=c.cells(),p=d.length,g=0;g<p;++g){var x=d[g],y=x[0],v=x[1],T=x[2];v<T?v<y&&(x[0]=v,x[1]=T,x[2]=y):T<y&&(x[0]=T,x[1]=y,x[2]=v)}d.sort(r);for(var M=new Array(p),g=0;g<M.length;++g)M[g]=0;var m=[],h=[],_=new Array(3*p),f=new Array(3*p),I=null;u&&(I=[]);for(var E=new n(d,_,f,M,m,h,I),g=0;g<p;++g)for(var x=d[g],b=0;b<3;++b){var y=x[b],v=x[(b+1)%3],S=_[3*g+b]=E.locate(v,y,c.opposite(v,y)),A=f[3*g+b]=c.isConstraint(y,v);S<0&&(A?h.push(g):(m.push(g),M[g]=1),u&&I.push([v,y,-1]))}return E}function a(c,u,d){for(var p=0,g=0;g<c.length;++g)u[g]===d&&(c[p++]=c[g]);return c.length=p,c}function l(c,u,d){var p=s(c,d);if(u===0)return d?p.cells.concat(p.boundary):p.cells;for(var g=1,x=p.active,y=p.next,v=p.flags,T=p.cells,M=p.constraint,m=p.neighbor;x.length>0||y.length>0;){for(;x.length>0;){var h=x.pop();if(v[h]!==-g){v[h]=g;for(var _=T[h],f=0;f<3;++f){var I=m[3*h+f];I>=0&&v[I]===0&&(M[3*h+f]?y.push(I):(x.push(I),v[I]=g))}}}var E=y;y=x,x=E,y.length=0,g=-g}var b=a(T,v,u);return d?b.concat(p.boundary):b}}}),e2=pe({"node_modules/cdt2d/cdt2d.js"(o,t){var e=$1(),n=K1(),i=j1(),r=t2();t.exports=u;function s(d){return[Math.min(d[0],d[1]),Math.max(d[0],d[1])]}function a(d,p){return d[0]-p[0]||d[1]-p[1]}function l(d){return d.map(s).sort(a)}function c(d,p,g){return p in d?d[p]:g}function u(d,p,g){Array.isArray(p)?(g=g||{},p=p||[]):(g=p||{},p=[]);var x=!!c(g,"delaunay",!0),y=!!c(g,"interior",!0),v=!!c(g,"exterior",!0),T=!!c(g,"infinity",!1);if(!y&&!v||d.length===0)return[];var M=e(d,p);if(x||y!==v||T){for(var m=n(d.length,l(p)),h=0;h<M.length;++h){var _=M[h];m.addTriangle(_[0],_[1],_[2])}return x&&i(d,m),v?y?T?r(m,0,T):m.cells():r(m,1,T):r(m,-1)}else return M}}}),rd=e2();var me=class{constructor(t){this.createFn=t,this._pool=[],this._index=0}getInstance(){return this._index>=this._pool.length&&this._pool.push(this.createFn()),this._pool[this._index++]}clear(){this._index=0}reset(){this._pool.length=0,this._index=0}};var sd=1e-16,n2=1e-16,Zn=new C,od=new C,ad=new me(()=>({param:0,index:0})),i2=new me(()=>new C);function r2(o,t,e,n){ad.clear(),t.length=0,e.length=0;for(let c=0,u=o.length;c<u;c++){let d=o[c];l(d.start),l(d.end)}for(let c=0,u=o.length;c<u;c++){let d=o[c];for(let p=c+1;p<u;p++){let g=o[p];d.distanceSqToLine3(g,Zn,od)<sd*n&&l(od)}}let i=[];for(let c=0,u=o.length;c<u;c++){i.length=0;let d=o[c];for(let p=0,g=t.length;p<g;p++){let x=t[p],y=d.closestPointToPointParameter(x,!0);if(d.at(y,Zn),x.distanceToSquared(Zn)<sd*n){let v=ad.getInstance();v.param=y,v.index=p,i.push(v)}}i.sort(a);for(let p=0,g=i.length-1;p<g;p++){let x=i[p].index,y=i[p+1].index;x!==y&&e.push([x,y])}}let r=new Set,s=0;for(let c=0,u=e.length;c<u;c++){let d=e[c],p=Math.min(d[0],d[1]),g=Math.max(d[0],d[1]),x=p+","+g;r.has(x)||(r.add(x),e[s++]=d)}e.length=s;function a(c,u){return c.param-u.param}function l(c){for(let u=0;u<t.length;u++){let d=t[u];if(c===d||c.distanceToSquared(d)<n2*n)return u}return t.push(i2.getInstance().copy(c)),t.length-1}}var is=class{constructor(){this.trianglePool=new me(()=>new Nt),this.linePool=new me(()=>new Rt),this.triangles=[],this.triangleIndices=[],this.constrainedEdges=[],this.triangleConnectivity=[],this.normal=new C,this.projOrigin=new C,this.projU=new C,this.projV=new C,this.baseTri=new Nt,this.baseIndices=new Array(3)}initialize(t,e=null,n=null,i=null){this.reset();let{normal:r,baseTri:s,projU:a,projV:l,projOrigin:c,constrainedEdges:u,linePool:d,baseIndices:p}=this;t.getNormal(r),s.copy(t),s.update(),p[0]=e,p[1]=n,p[2]=i,u.length=0;let g=d.getInstance();g.start.copy(s.a),g.end.copy(s.b);let x=d.getInstance();x.start.copy(s.b),x.end.copy(s.c);let y=d.getInstance();y.start.copy(s.c),y.end.copy(s.a),u.push(g,x,y),c.copy(s.a),a.subVectors(s.b,s.a).normalize(),l.crossVectors(r,a).normalize()}addConstraintEdge(t){let{constrainedEdges:e,linePool:n}=this,i=n.getInstance().copy(t);e.push(i)}_to2D(t,e){let{projOrigin:n,projU:i,projV:r}=this;return Zn.subVectors(t,n),e.set(Zn.dot(i),Zn.dot(r),0)}_from2D(t,e,n){let{projOrigin:i,projU:r,projV:s}=this;return n.copy(i).addScaledVector(r,t).addScaledVector(s,e),n}triangulate(){let{triangles:t,trianglePool:e,triangleConnectivity:n,triangleIndices:i,linePool:r,baseTri:s,constrainedEdges:a,baseIndices:l}=this;t.length=0,e.clear();let c=[];for(let T=0,M=a.length;T<M;T++){let m=a[T],h=r.getInstance();this._to2D(m.start,h.start),this._to2D(m.end,h.end),c.push(h)}let u=0;for(let T=0;T<3;T++){let M=this._to2D(s.points[T],Zn);u=Math.max(u,Math.abs(M.x),Math.abs(M.y))}let d=[],p=[];r2(c,d,p,u);let g=[];for(let T=0,M=d.length;T<M;T++){let m=d[T];g.push([m.x,m.y])}let x=rd(g,p,{exterior:!1}),y=new Map;for(let T=0,M=p.length;T<M;T++){let m=p[T];y.set(`${m[0]}_${m[1]}`,-1),y.set(`${m[1]}_${m[0]}`,-1)}let v=`${l[0]}_${l[1]}_${l[2]}_`;for(let T=0,M=x.length;T<M;T++){let m=x[T],[h,_,f]=m,I=e.getInstance();this._from2D(g[h][0],g[h][1],I.a),this._from2D(g[_][0],g[_][1],I.b),this._from2D(g[f][0],g[f][1],I.c),t.push(I);let E=[];n.push(E);let b=[];i.push(b);for(let S=0;S<3;S++){let A=m[S];b.push(A<3?l[A]:v+A);let w=m[(S+1)%3],R=`${A}_${w}`;if(y.has(R)){let D=y.get(R);D!==-1&&(E.push(D),n[D].push(T))}else{let D=`${w}_${A}`;y.set(D,T)}}}}reset(){this.trianglePool.clear(),this.linePool.clear(),this.triangles.length=0,this.triangleIndices.length=0,this.triangleConnectivity.length=0,this.constrainedEdges.length=0}};var s2=1e-14,Hc=new C,ld=new C,cd=new C;function Oe(o,t=s2){Hc.subVectors(o.b,o.a),ld.subVectors(o.c,o.a),cd.subVectors(o.b,o.c);let e=Hc.angleTo(ld),n=Hc.angleTo(cd),i=Math.PI-e-n;return Math.abs(e)<t||Math.abs(n)<t||Math.abs(i)<t||o.a.distanceToSquared(o.b)<t||o.a.distanceToSquared(o.c)<t||o.b.distanceToSquared(o.c)<t}var Wc=1e-10,rs=1e-10,cn=new Rt,kt=new Rt,un=new C,ud=new C,hd=new C,oa=new Xt,Xc=new Nt,ss=class{constructor(){this.trianglePool=new me(()=>new vt),this.triangles=[],this.normal=new C}initialize(t){this.reset();let{triangles:e,trianglePool:n,normal:i}=this;if(Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];if(r===0)a.getNormal(i);else if(Math.abs(1-a.getNormal(un).dot(i))>Wc)throw new Error("Triangle Splitter: Cannot initialize with triangles that have different normals.");let l=n.getInstance();l.copy(a),e.push(l)}else{t.getNormal(i);let r=n.getInstance();r.copy(t),e.push(r)}}splitByTriangle(t,e){let{triangles:n}=this;if(e){for(let r=0,s=n.length;r<s;r++){let a=n[r];a.coplanarCount=0}let i=[t.a,t.b,t.c];for(let r=0;r<3;r++){let s=(r+1)%3,a=i[r],l=i[s];t.getNormal(ud).normalize(),un.subVectors(l,a).normalize(),hd.crossVectors(ud,un),oa.setFromNormalAndCoplanarPoint(hd,a),this.splitByPlane(oa,t)}}else t.getPlane(oa),this.splitByPlane(oa,t)}splitByPlane(t,e){let{triangles:n,trianglePool:i}=this;Xc.copy(e),Xc.needsUpdate=!0;for(let r=0,s=n.length;r<s;r++){let a=n[r];if(!Xc.intersectsTriangle(a,cn,!0))continue;let{a:l,b:c,c:u}=a,d=0,p=-1,g=!1,x=[],y=[],v=[l,c,u];for(let T=0;T<3;T++){let M=(T+1)%3;cn.start.copy(v[T]),cn.end.copy(v[M]);let m=t.distanceToPoint(cn.start),h=t.distanceToPoint(cn.end);if(Math.abs(m)<rs&&Math.abs(h)<rs){g=!0;break}if(m>0?x.push(T):y.push(T),Math.abs(m)<rs)continue;let _=!!t.intersectLine(cn,un);!_&&Math.abs(h)<rs&&(un.copy(cn.end),_=!0),_&&!(un.distanceTo(cn.start)<Wc)&&(un.distanceTo(cn.end)<Wc&&(p=T),d===0?kt.start.copy(un):kt.end.copy(un),d++)}if(!g&&d===2&&kt.distance()>rs)if(p!==-1){p=(p+1)%3;let T=0;T===p&&(T=(T+1)%3);let M=T+1;M===p&&(M=(M+1)%3);let m=i.getInstance();m.a.copy(v[M]),m.b.copy(kt.end),m.c.copy(kt.start),Oe(m)||n.push(m),a.a.copy(v[T]),a.b.copy(kt.start),a.c.copy(kt.end),Oe(a)&&(n.splice(r,1),r--,s--)}else{let T=x.length>=2?y[0]:x[0];if(T===0){let f=kt.start;kt.start=kt.end,kt.end=f}let M=(T+1)%3,m=(T+2)%3,h=i.getInstance(),_=i.getInstance();v[M].distanceToSquared(kt.start)<v[m].distanceToSquared(kt.end)?(h.a.copy(v[M]),h.b.copy(kt.start),h.c.copy(kt.end),_.a.copy(v[M]),_.b.copy(v[m]),_.c.copy(kt.start)):(h.a.copy(v[m]),h.b.copy(kt.start),h.c.copy(kt.end),_.a.copy(v[M]),_.b.copy(v[m]),_.c.copy(kt.end)),a.a.copy(v[T]),a.b.copy(kt.end),a.c.copy(kt.start),Oe(h)||n.push(h),Oe(_)||n.push(_),Oe(a)&&(n.splice(r,1),r--,s--)}else d===3&&console.warn("TriangleClipper: Coplanar clip not handled")}}reset(){this.triangles.length=0,this.trianglePool.clear()}};var os=class{constructor(){this.coplanarSet=new Map,this.intersectionSet=new Map,this.edgeSet=new Map,this.ids=[]}add(t,e,n=!1){let{intersectionSet:i,coplanarSet:r,ids:s}=this;i.has(t)||(i.set(t,[]),s.push(t)),i.get(t).push(e),n&&(r.has(t)||r.set(t,new Set),r.get(t).add(e))}addIntersectionEdge(t,e){let{edgeSet:n}=this;n.has(t)||n.set(t,new Set),n.get(t).add(e)}getIntersectionEdges(t){return this.edgeSet.get(t)||null}};var Yc=1e-10,o2=1e-15,a2=1e-10,l2=1e-10,fd=new Rt,$i=new Rt,dd=new C,pd=new C,md=new C,Zc=new Xt,Ki=new C,aa=new C;function xd(o,t){o.getNormal(Ki),t.getNormal(aa);let e=Ki.dot(aa);if(Math.abs(1-Math.abs(e))>=a2)return!1;let n=Ki.dot(o.a),i=Ki.dot(t.a);return Math.abs(n-i)<l2}function gd(o,t,e,n){let i=0,r=1;o.delta(dd);let s=[t.a,t.b,t.c];for(let a=0;a<3;a++){let l=s[a],c=s[(a+1)%3];pd.subVectors(c,l),md.crossVectors(e,pd),Zc.setFromNormalAndCoplanarPoint(md,l);let u=Zc.distanceToPoint(o.start),d=Zc.normal.dot(dd);if(Math.abs(d)<o2){if(u<-Yc)return null;continue}let p=-u/d;if(d>0?i=Math.max(i,p):r=Math.min(r,p),i>r+Yc)return null}return r-i<Yc?null:(o.at(i,n.start),o.at(r,n.end),n)}function Jc(o,t,e){let n=0;o.getNormal(Ki),t.getNormal(aa);let i=[t.a,t.b,t.c];for(let s=0;s<3;s++){$i.start.copy(i[s]),$i.end.copy(i[(s+1)%3]);let a=gd($i,o,Ki,fd);a!==null&&(n>=e.length&&e.push(new Rt),e[n].copy(a),n++)}let r=[o.a,o.b,o.c];for(let s=0;s<3;s++){$i.start.copy(r[s]),$i.end.copy(r[(s+1)%3]);let a=gd($i,t,aa,fd);a!==null&&(n>=e.length&&e.push(new Rt),e[n].copy(a),n++)}return n}var _d=!("REVISION"in Uc),Qi=new Wt,yd=new rt,la=new Rt,$c=[],ca=new me(()=>new Rt),ji=-1,tr=1,as=-2,ls=2,er=0,Jn=1,ha=2,ua=null;function Qc(o){ua=o}function jc(o,t,e=null){o.getMidpoint(Qi.origin),o.getNormal(Qi.direction),e&&(Qi.origin.applyMatrix4(e),Qi.direction.transformDirection(e));let n=t.raycastFirst(Qi,qr);return!!(n&&Qi.direction.dot(n.face.normal)>0)?ji:tr}function Sd(o,t){let e=new os,n=new os;return ca.clear(),yd.copy(o.matrixWorld).invert().multiply(t.matrixWorld),o.geometry.boundsTree.bvhcast(t.geometry.boundsTree,yd,{intersectsTriangles(i,r,s,a){if(!Oe(i)&&!Oe(r)){let c=(xd(i,r)?Jc(i,r,$c):0)>2;if(c||i.intersectsTriangle(r,la,!0)){let d=_d?o.geometry.boundsTree.resolveTriangleIndex(s):s,p=_d?t.geometry.boundsTree.resolveTriangleIndex(a):a;if(e.add(d,p,c),n.add(p,d,c),c){let g=Jc(i,r,$c);for(let x=0;x<g;x++){let y=ca.getInstance().copy($c[x]);e.addIntersectionEdge(d,y),n.addIntersectionEdge(p,y)}}else{let g=ca.getInstance().copy(la),x=ca.getInstance().copy(la);e.addIntersectionEdge(d,g),n.addIntersectionEdge(p,x)}ua&&(ua.addEdge(la),ua.addIntersectingTriangles(s,i,a,r))}}return!1}}),{aIntersections:e,bIntersections:n}}function tu(o,t,e=!1){switch(o){case 0:if(t===tr||t===ls&&!e)return Jn;break;case 1:if(e){if(t===ji)return er}else if(t===tr||t===as)return Jn;break;case 2:if(e){if(t===tr||t===as)return Jn}else if(t===ji)return er;break;case 4:if(t===ji)return er;if(t===tr)return Jn;break;case 3:if(t===ji||t===ls&&!e)return Jn;break;case 5:if(!e&&(t===tr||t===as))return Jn;break;case 6:if(!e&&(t===ji||t===ls))return Jn;break;default:throw new Error(`Unrecognized CSG operation enum "${o}".`)}return ha}var eu=class{constructor(t){this.triangle=new vt().copy(t),this.intersects={}}addTriangle(t,e){this.intersects[t]=new vt().copy(e)}getIntersectArray(){let t=[],{intersects:e}=this;for(let n in e)t.push(e[n]);return t}},fa=class{constructor(){this.data={}}addTriangleIntersection(t,e,n,i){let{data:r}=this;r[t]||(r[t]=new eu(e)),r[t].addTriangle(n,i)}getTrianglesAsArray(t=null){let{data:e}=this,n=[];if(t!==null)t in e&&n.push(e[t].triangle);else for(let i in e)n.push(e[i].triangle);return n}getTriangleIndices(){return Object.keys(this.data).map(t=>parseInt(t))}getIntersectionIndices(t){let{data:e}=this;return e[t]?Object.keys(e[t].intersects).map(n=>parseInt(n)):[]}getIntersectionsAsArray(t=null,e=null){let{data:n}=this,i=new Set,r=[],s=a=>{if(n[a])if(e!==null)n[a].intersects[e]&&r.push(n[a].intersects[e]);else{let l=n[a].intersects;for(let c in l)i.has(c)||(i.add(c),r.push(l[c]))}};if(t!==null)s(t);else for(let a in n)s(a);return r}reset(){this.data={}}},da=class{constructor(){this.enabled=!1,this.triangleIntersectsA=new fa,this.triangleIntersectsB=new fa,this.intersectionEdges=[]}addIntersectingTriangles(t,e,n,i){let{triangleIntersectsA:r,triangleIntersectsB:s}=this;r.addTriangleIntersection(t,e,n,i),s.addTriangleIntersection(n,i,t,e)}addEdge(t){this.intersectionEdges.push(t.clone())}reset(){this.triangleIntersectsA.reset(),this.triangleIntersectsB.reset(),this.intersectionEdges=[]}init(){this.enabled&&(this.reset(),Qc(this))}complete(){this.enabled&&Qc(null)}};var ge=new rt,$n=new rt,oe=new rt,qn=new ft,ze=new vt,Kn=new vt,Ve=new vt,Cn=new vt,Qn=[],Je=[],pa=new Set,Md=new C,bd=new C,Td=new me(()=>new vt),wd=new C,ma=[];function Rd(o,t,e,n,i,r={}){let{useGroups:s=!0}=r,{aIntersections:a,bIntersections:l}=Sd(o,t),c=[],u=null,d;return d=s?0:-1,Ed(o,t,a,e,!1,i,d),Ad(o,t,a,e,!1,n,i,d),e.findIndex(g=>g!==6&&g!==5)!==-1&&(i.forEach(g=>g.clearIndexMap()),d=s?o.geometry.groups.length||1:-1,Ed(t,o,l,e,!0,i,d),Ad(t,o,l,e,!0,n,i,d)),i.forEach(g=>g.clearIndexMap()),Qn.length=0,{groups:c,materials:u}}function Ad(o,t,e,n,i,r,s,a=0){ge.copy(t.matrixWorld).invert().multiply(o.matrixWorld),$n.copy(ge).invert(),i?oe.copy(ge):oe.identity();let l=oe.determinant()<0;qn.getNormalMatrix(oe).multiplyScalar(l?-1:1);let c=o.geometry.groupIndices,u=o.geometry.index,d=o.geometry.attributes.position,p=t.geometry.boundsTree,g=t.geometry.index,x=t.geometry.attributes.position,y=e.ids;for(let v=0,T=y.length;v<T;v++){let M=y[v],m=a===-1?0:c[M]+a,h=3*M,_=h+0,f=h+1,I=h+2;u&&(_=u.getX(_),f=u.getX(f),I=u.getX(I)),ze.a.fromBufferAttribute(d,_),ze.b.fromBufferAttribute(d,f),ze.c.fromBufferAttribute(d,I),i&&(ze.a.applyMatrix4(ge),ze.b.applyMatrix4(ge),ze.c.applyMatrix4(ge)),r.reset(),r.initialize(ze,_,f,I),ma.length=0,Td.clear(),ze.getNormal(bd);let E=e.coplanarSet.get(M);if(E)for(let w of E){let R=3*w,D=R+0,L=R+1,U=R+2;g&&(D=g.getX(D),L=g.getX(L),U=g.getX(U));let V=Td.getInstance();V.a.fromBufferAttribute(x,D),V.b.fromBufferAttribute(x,L),V.c.fromBufferAttribute(x,U),i||(V.a.applyMatrix4($n),V.b.applyMatrix4($n),V.c.applyMatrix4($n)),ma.push(V)}if(r.addConstraintEdge){let w=e.getIntersectionEdges(M);if(w)for(let R of w)r.addConstraintEdge(R);r.triangulate()}else{let R=e.intersectionSet.get(M);for(let D=0,L=R.length;D<L;D++){let U=R[D],V=E&&E.has(U),Z=3*U,H=Z+0,j=Z+1,J=Z+2;g&&(H=g.getX(H),j=g.getX(j),J=g.getX(J)),Kn.a.fromBufferAttribute(x,H),Kn.b.fromBufferAttribute(x,j),Kn.c.fromBufferAttribute(x,J),i||(Kn.a.applyMatrix4($n),Kn.b.applyMatrix4($n),Kn.c.applyMatrix4($n)),r.splitByTriangle(Kn,V)}}let{triangles:b,triangleIndices:S=[],triangleConnectivity:A=[]}=r;for(let w=0,R=s.length;w<R;w++)s[w].initInterpolatedAttributeData(o.geometry,oe,qn,_,f,I);pa.clear();for(let w=0,R=b.length;w<R;w++){if(pa.has(w))continue;let D=b[w],L=i?null:ge,U=null;D.getMidpoint(Md);for(let V=0,Z=ma.length;V<Z;V++){let H=ma[V];if(H.containsPoint(Md)){H.getNormal(wd),U=bd.dot(wd)>0?ls:as;break}}U===null&&(U=jc(D,p,L)),Qn.length=0,Je.length=0;for(let V=0,Z=n.length;V<Z;V++){let H=tu(n[V],U,i);H!==ha&&(Qn.push(H),Je.push(s[V]))}if(Je.length!==0){let V=[w];for(;V.length>0;){let Z=V.pop();if(pa.has(Z))continue;pa.add(Z);let H=S[Z],j=null,J=null,K=null;H&&(j=H[0],J=H[1],K=H[2]);let q=b[Z];ze.getBarycoord(q.a,Cn.a),ze.getBarycoord(q.b,Cn.b),ze.getBarycoord(q.c,Cn.c);for(let P=0,N=Je.length;P<N;P++){let W=Je[P],Y=Qn[P]===er,z=l!==Y;W.appendInterpolatedAttributeData(m,Cn.a,j,z),z?(W.appendInterpolatedAttributeData(m,Cn.c,K,z),W.appendInterpolatedAttributeData(m,Cn.b,J,z)):(W.appendInterpolatedAttributeData(m,Cn.b,J,z),W.appendInterpolatedAttributeData(m,Cn.c,K,z))}}}}}return y.length}function Ed(o,t,e,n,i,r,s=0){ge.copy(t.matrixWorld).invert().multiply(o.matrixWorld),i?oe.copy(ge):oe.identity();let a=oe.determinant()<0;qn.getNormalMatrix(oe).multiplyScalar(a?-1:1);let l=t.geometry.boundsTree,c=o.geometry.groupIndices,u=o.geometry.index,p=o.geometry.attributes.position,g=[],x=o.geometry.halfEdges,y=new Set(e.ids),v=Ji(o.geometry);for(let T=0;T<v&&y.size!==v;T++){if(y.has(T))continue;y.add(T),g.push(T);let M=3*T,m=M+0,h=M+1,_=M+2;u&&(m=u.getX(m),h=u.getX(h),_=u.getX(_)),Ve.a.fromBufferAttribute(p,m),Ve.b.fromBufferAttribute(p,h),Ve.c.fromBufferAttribute(p,_),i&&(Ve.a.applyMatrix4(ge),Ve.b.applyMatrix4(ge),Ve.c.applyMatrix4(ge));let f=jc(Ve,l,i?null:ge);Qn.length=0,Je.length=0;for(let I=0,E=n.length;I<E;I++){let b=tu(n[I],f,i);b!==ha&&(Qn.push(b),Je.push(r[I]))}for(;g.length>0;){let I=g.pop();for(let E=0;E<3;E++){let b=x.getSiblingTriangleIndex(I,E);b!==-1&&!y.has(b)&&(g.push(b),y.add(b))}if(Je.length!==0){let E=3*I,b=E+0,S=E+1,A=E+2;u&&(b=u.getX(b),S=u.getX(S),A=u.getX(A));let w=s===-1?0:c[I]+s;if(Ve.a.fromBufferAttribute(p,b),Ve.b.fromBufferAttribute(p,S),Ve.c.fromBufferAttribute(p,A),!Oe(Ve))for(let R=0,D=Je.length;R<D;R++){let L=Je[R],Z=Qn[R]===er!==a;L.appendIndexFromGeometry(o.geometry,oe,qn,w,b,Z),Z?(L.appendIndexFromGeometry(o.geometry,oe,qn,w,A,Z),L.appendIndexFromGeometry(o.geometry,oe,qn,w,S,Z)):(L.appendIndexFromGeometry(o.geometry,oe,qn,w,S,Z),L.appendIndexFromGeometry(o.geometry,oe,qn,w,A,Z))}}}}}function h2(o){return o=~~o,o+4-o%4}var ga=class{constructor(t,e=500){this.expansionFactor=1.5,this.type=t,this.length=0,this.array=null,this.setSize(e)}setType(t){if(t===this.type)return;if(this.length!==0)throw new Error("TypeBackedArray: Cannot change the type while there is used data in the buffer.");let e=this.array.buffer;this.array=new t(e),this.type=t}setSize(t){if(this.array&&t===this.array.length)return;let e=this.type,n=ea()?SharedArrayBuffer:ArrayBuffer,i=new e(new n(h2(t*e.BYTES_PER_ELEMENT)));this.array&&i.set(this.array,0),this.array=i}expand(){let{array:t,expansionFactor:e}=this;this.setSize(t.length*e)}push(...t){let{array:e,length:n}=this;n+t.length>e.length&&(this.expand(),e=this.array);for(let i=0,r=t.length;i<r;i++)e[n+i]=t[i];this.length+=t.length}clear(){this.length=0}};var ae=new C,nu=new C,iu=new C,ru=new C,xa=new Ht,f2=new Ht,d2=new Ht,p2=new Ht;function m2(o,t,e,n,i,r=!1,s=!1){return i.set(0,0,0,0).addScaledVector(o,n.x).addScaledVector(t,n.y).addScaledVector(e,n.z),r&&i.normalize(),s&&i.multiplyScalar(-1),i}function Id(o,t,e){switch(t){case 1:e.push(o.x);break;case 2:e.push(o.x,o.y);break;case 3:e.push(o.x,o.y,o.z);break;case 4:e.push(o.x,o.y,o.z,o.w);break}}var cs=class extends ga{get count(){return this.length/this.itemSize}constructor(...t){super(...t),this.itemSize=1,this.normalized=!1}},_a=class{constructor(){this.attributeData={},this.groupIndices=[],this.forwardIndexMap=new Map,this.invertedIndexMap=new Map,this.interpolatedFields={}}initFromGeometry(t,e){this.clear();let{attributeData:n}=this,i=t.attributes;for(let r=0,s=e.length;r<s;r++){let a=e[r],l=i[a],c=l.array.constructor;n[a]||(n[a]=new cs(c)),n[a].setType(c),n[a].itemSize=l.itemSize,n[a].normalized=l.normalized}for(let r in n)e.includes(r)||delete n[r]}initInterpolatedAttributeData(t,e,n,i,r,s){let{attributeData:a,interpolatedFields:l}=this,{attributes:c}=t;for(let u in a){let d=c[u];if(!d)throw new Error(`CSG Operations: Attribute ${u} not available on geometry.`);let p,g,x;if(u==="position"?(p=nu.fromBufferAttribute(d,i).applyMatrix4(e),g=iu.fromBufferAttribute(d,r).applyMatrix4(e),x=ru.fromBufferAttribute(d,s).applyMatrix4(e)):u==="normal"?(p=nu.fromBufferAttribute(d,i).applyNormalMatrix(n),g=iu.fromBufferAttribute(d,r).applyNormalMatrix(n),x=ru.fromBufferAttribute(d,s).applyNormalMatrix(n)):u==="tangent"?(p=nu.fromBufferAttribute(d,i).transformDirection(e),g=iu.fromBufferAttribute(d,r).transformDirection(e),x=ru.fromBufferAttribute(d,s).transformDirection(e)):(p=f2.fromBufferAttribute(d,i),g=d2.fromBufferAttribute(d,r),x=p2.fromBufferAttribute(d,s)),!l[u])l[u]=[p.clone(),g.clone(),x.clone()];else{let y=l[u];y[0].copy(p),y[1].copy(g),y[2].copy(x)}}}appendInterpolatedAttributeData(t,e,n=null,i=!1){let{groupIndices:r,attributeData:s,interpolatedFields:a,forwardIndexMap:l,invertedIndexMap:c}=this;for(;r.length<=t;)r.push(new cs(Uint32Array));let u=i?c:l,d=r[t];if(n!==null&&u.has(n))d.push(u.get(n));else{u.set(n,s.position.count),d.push(s.position.count);for(let p in a){let g=s[p],x=p==="normal"||p==="tangent",y=i&&x,v=g.itemSize,[T,M,m]=a[p];m2(T,M,m,e,xa,x,y),Id(xa,v,g)}}}appendIndexFromGeometry(t,e,n,i,r,s=!1){let{groupIndices:a,attributeData:l,forwardIndexMap:c,invertedIndexMap:u}=this;for(;a.length<=i;)a.push(new cs(Uint32Array));let d=s?u:c,p=a[i];if(r!==null&&d.has(r))p.push(d.get(r));else{d.set(r,l.position.count),p.push(l.position.count);let{attributes:g}=t;for(let x in l){let y=l[x],v=g[x];if(!v)throw new Error(`CSG Operations: Attribute ${x} not available on geometry.`);let T=v.itemSize;x==="position"?(ae.fromBufferAttribute(v,r).applyMatrix4(e),y.push(ae.x,ae.y,ae.z)):x==="normal"?(ae.fromBufferAttribute(v,r).applyNormalMatrix(n),s&&ae.multiplyScalar(-1),y.push(ae.x,ae.y,ae.z)):x==="tangent"?(ae.fromBufferAttribute(v,r).transformDirection(e),s&&ae.multiplyScalar(-1),y.push(ae.x,ae.y,ae.z)):(xa.fromBufferAttribute(v,r),Id(xa,T,y))}}}buildGeometry(t,e){let n=!1,{groupIndices:i,attributeData:r}=this,{attributes:s,index:a}=t;for(let u in r){let d=r[u],{type:p,itemSize:g,normalized:x,length:y,count:v}=d,T=d.array.buffer,M=s[u];(!M||M.count<v||M.array.type!==p)&&(M=new St(new p(y),g,x),t.setAttribute(u,M),n=!0),M.array.set(new p(T,0,y),0),M.needsUpdate=!0}let l=i.reduce((u,d)=>d.count+u,0);(!t.index||a.count<l||a.array.type!==Uint32Array)&&(t.setIndex(new St(new Uint32Array(l),1)),n=!0),t.clearGroups();let c=0;for(let u=0,d=Math.min(e.length,i.length);u<d;u++){let{index:p,materialIndex:g}=e[u],{count:x}=i[p],y=i[p].array.buffer;x!==0&&(t.index.array.set(new Uint32Array(y,0,x),c),t.addGroup(c,x,g),c+=x)}t.setDrawRange(0,c),t.boundsTree=null,t.boundingBox=null,t.boundingSphere=null,n&&t.dispose()}clearIndexMap(){this.forwardIndexMap.clear(),this.invertedIndexMap.clear()}clear(){let{groupIndices:t,attributeData:e}=this;this.interpolatedFields={};for(let n in e)e[n].clear();t.forEach(n=>{n.clear()}),this.clearIndexMap()}};function Cd(o,t){for(let e in o.attributes)t.includes(e)||(o.deleteAttribute(e),o.dispose());return o}function qd(o,t){let e=[];for(let n=0,i=o.length;n<i;n++){let r=o[n],s=t[r.materialIndex];e.push({...r,materialIndex:t.indexOf(s)})}return e}function Pd(o,t){let e=[],n=new Map;for(let i=0,r=o.length;i<r;i++){let s=o[i];n.has(s.materialIndex)||(n.set(s.materialIndex,e.length),e.push(t[s.materialIndex])),s.materialIndex=n.get(s.materialIndex)}return e}function Ld(o){for(let t=0;t<o.length-1;t++){let e=o[t],n=o[t+1];if(e.materialIndex===n.materialIndex){let i=e.start,r=n.start+n.count;n.start=i,n.count=r-i,o.splice(t,1),t--}}}function su(o,t){let e=t;return Array.isArray(t)||(e=[],o.forEach(n=>{e[n.materialIndex]=t})),e}var ya=class{get useCDTClipping(){return this.triangleSplitter instanceof is}set useCDTClipping(t){t!==this.useCDTClipping&&(this.triangleSplitter=t?new is:new ss)}constructor(){this.triangleSplitter=new ss,this.geometryBuilders=[],this.attributes=["position","uv","normal"],this.useGroups=!0,this.consolidateGroups=!0,this.removeUnusedMaterials=!0,this.debug=new da}getGroupRanges(t){return!this.useGroups||t.groups.length===0?[{start:0,count:1/0,materialIndex:0}]:t.groups.map(n=>({...n}))}evaluate(t,e,n,i=new In){let r=!0;if(Array.isArray(n)||(n=[n]),Array.isArray(i)||(i=[i],r=!1),i.length!==n.length)throw new Error("Evaluator: operations and target array passed as different sizes.");t.prepareGeometry(),e.prepareGeometry();let{triangleSplitter:s,geometryBuilders:a,attributes:l,useGroups:c,consolidateGroups:u,removeUnusedMaterials:d,debug:p}=this;for(;a.length<i.length;)a.push(new _a);i.forEach((m,h)=>{a[h].initFromGeometry(t.geometry,l),Cd(m.geometry,l)}),p.init(),Rd(t,e,n,s,a,{useGroups:c}),p.complete();let g=this.getGroupRanges(t.geometry),x=su(g,t.material),y=this.getGroupRanges(e.geometry),v=su(y,e.material);y.forEach(m=>m.materialIndex+=x.length);let T=[...x,...v],M=[...g,...y].map((m,h)=>({...m,index:h}));return c?c&&u&&(M=qd(M,T),M.sort((m,h)=>m.materialIndex-h.materialIndex)):M=[{start:0,count:1/0,index:0,materialIndex:0}],i.forEach((m,h)=>{let _=m.geometry;a[h].buildGeometry(_,M),t.matrixWorld.decompose(m.position,m.quaternion,m.scale),m.updateMatrix(),m.matrixWorld.copy(t.matrixWorld),c?(m.material=T,u&&Ld(_.groups),d&&(m.material=Pd(_.groups,T))):m.material=T[0]}),r?i:i[0]}evaluateHierarchy(t,e=new In){t.updateMatrixWorld(!0);let n=(r,s)=>{let a=r.children;for(let l=0,c=a.length;l<c;l++){let u=a[l];u.isOperationGroup?n(u,s):s(u)}},i=r=>{let s=r.children,a=!1;for(let c=0,u=s.length;c<u;c++){let d=s[c];a=i(d)||a}let l=r.isDirty();if(l&&r.markUpdated(),a&&!r.isOperationGroup){let c;return n(r,u=>{c?c=this.evaluate(c,u,u.operation):c=this.evaluate(r,u,u.operation)}),r._cachedGeometry=c.geometry,r._cachedMaterials=c.material,!0}else return a||l};return i(t),e.geometry=t._cachedGeometry,e.material=t._cachedMaterials,e}reset(){this.triangleSplitter.reset()}};var Ud=new Float64Array(1),Dd=new Int32Array(Ud.buffer);function ou(o,t=1e-4){t=Math.max(t,Number.EPSILON);let e=o.getIndex(),n=Object.values(o.attributes),i=0;for(let f of n)i+=f.itemSize;let r=n.length>0?n[0].count:0,s=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,u=new Float64Array(r*i),d=0;for(let f of n){let I=f.itemSize;for(let E=0;E<r;E++)for(let b=0;b<I;b++){let S=Math.trunc(f.getComponent(E,b)*l+c)+0;u[E*i+d+b]=S===S?S:.5}d+=I}let p=1;for(;p<r*2;)p<<=1;let g=p-1,x=new Uint32Array(p).fill(4294967295),y=new Uint32Array(r).fill(4294967295),v=new Uint32Array(r),T=new Uint32Array(s),M=0;for(let f=0;f<s;f++){let I=e?e.getX(f):f,E=y[I];if(E===4294967295){let b=I*i,S=-2128831035;for(let w=0;w<i;w++)Ud[0]=u[b+w],S^=Dd[0]^Dd[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let A=S&g;for(;;){let w=x[A];if(w===4294967295){v[M]=I,E=M++,x[A]=I;break}let R=w*i,D=!0;for(let L=0;L<i;L++)if(u[R+L]!==u[b+L]){D=!1;break}if(D){E=y[w];break}A=A+1&g}y[I]=E}T[f]=E}let m=v.subarray(0,M),h=new Map,_=o.clone();for(let f in o.attributes)_.setAttribute(f,Nd(o.attributes[f],m,h));for(let f in o.morphAttributes)_.morphAttributes[f]=o.morphAttributes[f].map(I=>Nd(I,m,h));return _.setIndex(M>65535?new pi(T.buffer,1):new di(T,1)),_}function Bd(o,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=o.index?o.toNonIndexed():o,i=n.attributes.position,r=i.count,s;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)s=i.array;else{s=new Float64Array(r*3);for(let _=0;_<r;_++)s[3*_+0]=i.getX(_),s[3*_+1]=i.getY(_),s[3*_+2]=i.getZ(_)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,u=new Float64Array(c*3);for(let _=0;_<c;_++){let f=9*_,I=s[f+0],E=s[f+1],b=s[f+2],S=s[f+3],A=s[f+4],w=s[f+5],R=s[f+6],D=s[f+7],L=s[f+8],U=R-S,V=D-A,Z=L-w,H=I-S,j=E-A,J=b-w,K=V*J-Z*j,q=Z*H-U*J,P=U*j-V*H,N=1/(Math.sqrt(K*K+q*q+P*P)||1);u[3*_+0]=K*N,u[3*_+1]=q*N,u[3*_+2]=P*N}let d=new Int32Array(r),p=new Float64Array(r*3),g=1;for(;g<r*2;)g<<=1;let x=g-1,y=new Int32Array(g),v=0;for(let _=0;_<r;_++){let f=3*_,I=Math.trunc(s[f+0]*l),E=Math.trunc(s[f+1]*l),b=Math.trunc(s[f+2]*l),S=(Math.imul(I,73856093)^Math.imul(E,19349663)^Math.imul(b,83492791))&x;for(;;){let A=y[S];if(A===0){let R=3*v;p[R+0]=I,p[R+1]=E,p[R+2]=b,y[S]=v+1,d[_]=v++;break}let w=3*(A-1);if(p[w+0]===I&&p[w+1]===E&&p[w+2]===b){d[_]=A-1;break}S=S+1&x}}let T=new Int32Array(v+1);for(let _=0;_<r;_++)T[d[_]+1]++;for(let _=0;_<v;_++)T[_+1]+=T[_];let M=new Int32Array(r),m=T.slice(0,v);for(let _=0;_<c;_++){let f=3*_;M[m[d[f+0]]++]=_,M[m[d[f+1]]++]=_,M[m[d[f+2]]++]=_}let h=new Float32Array(r*3);for(let _=0;_<c;_++){let f=3*_,I=u[f+0],E=u[f+1],b=u[f+2];for(let S=0;S<3;S++){let A=f+S,w=d[A],R=0,D=0,L=0;for(let V=T[w],Z=T[w+1];V<Z;V++){let H=3*M[V],j=u[H+0],J=u[H+1],K=u[H+2];I*j+E*J+b*K>a&&(R+=j,D+=J,L+=K)}let U=1/(Math.sqrt(R*R+D*D+L*L)||1);h[3*A+0]=R*U,h[3*A+1]=D*U,h[3*A+2]=L*U}}return n.setAttribute("normal",new St(h,3,!1)),n}function Nd(o,t,e=new Map){let n=o.isInterleavedBufferAttribute,i=n?o.data:o,r=n?i.stride:o.itemSize,s=n?e.get(i):void 0;if(s===void 0){let l=new i.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let u=0;u<r;u++)l[c*r+u]=i.array[t[c]*r+u];s=n?new i.constructor(l,r,i.meshPerAttribute):new o.constructor(l,o.itemSize,o.normalized,o.meshPerAttribute),s.setUsage(i.usage),n&&e.set(i,s)}let a=n?new o.constructor(s,o.itemSize,o.offset,o.normalized):s;return a.name=o.name,n||(a.gpuType=o.gpuType),a}var au={" ":[200,""],"-":[474,"m 77 215 q 67 215 59 222 q 51 230 51 241 l 51 359 q 51 370 59 378 q 67 385 77 385 l 397 385 q 408 385 416 378 q 423 370 423 359 l 423 241 q 423 230 416 222 q 408 215 397 215"],\u05D0:[654,"m 444 0 q 426 0 418 8 q 409 17 406 22 l 50 537 q 46 542 46 549 q 46 558 52 564 q 58 571 67 571 l 207 571 q 225 571 233 562 q 241 553 245 548 l 607 34 q 611 30 611 27 q 611 24 611 22 q 611 13 604 6 q 598 0 590 0 m 71 0 q 60 0 52 8 q 45 17 45 28 l 45 144 q 45 204 56 247 q 66 290 92 324 q 117 359 164 392 l 255 261 q 235 245 226 224 q 217 203 215 183 q 213 163 213 147 l 213 28 q 213 15 206 8 q 198 0 187 0 m 467 198 l 373 327 q 399 340 410 358 q 420 375 422 393 q 425 411 425 426 l 425 543 q 425 556 432 564 q 440 571 451 571 l 575 571 q 586 571 594 562 q 601 554 601 543 l 601 422 q 601 382 590 343 q 579 304 550 268 q 521 231 467 198"],\u05D1:[586,"m 62 0 q 51 0 44 8 q 36 15 36 26 l 36 127 q 36 138 44 146 q 51 153 62 153 l 301 153 l 301 320 q 301 368 278 392 q 254 417 205 417 l 72 417 q 61 417 54 424 q 46 432 46 443 l 46 545 q 46 556 54 564 q 61 571 72 571 l 210 571 q 302 571 367 547 q 432 523 467 468 q 502 413 502 320 l 502 153 l 536 153 q 547 153 554 146 q 562 138 562 127 l 562 26 q 562 15 554 8 q 547 0 536 0"],\u05D2:[498,"m 300 0 q 289 0 282 8 q 274 15 274 26 l 214 323 q 207 357 198 378 q 189 398 173 408 q 157 418 129 418 l 94 418 q 83 418 76 426 q 68 433 68 444 l 68 553 q 68 564 76 572 q 83 579 94 579 l 133 579 q 223 579 278 554 q 334 529 366 474 q 397 419 414 329 l 475 26 q 477 15 468 8 q 459 0 448 0 m 212 49 q 171 26 138 12 q 105 -1 70 -8 q 60 -9 53 -6 q 46 -3 46 7 l 46 133 q 46 150 67 158 q 74 161 94 167 q 114 173 137 180 q 160 187 176 194 q 198 203 217 219 q 236 235 251 256 q 266 277 275 300 l 333 295 q 327 228 312 181 q 298 134 273 102 q 248 70 212 49"],\u05D3:[558,"m 270 0 q 248 0 248 22 l 248 307 q 248 373 262 408 q 275 442 308 442 l 495 442 q 470 442 454 400 q 439 357 439 295 l 439 22 q 439 12 429 6 q 419 0 409 0 m 52 418 q 41 418 34 426 q 26 433 26 444 l 26 545 q 26 556 34 564 q 41 571 52 571 l 504 571 q 515 571 522 564 q 530 556 530 545 l 530 444 q 530 434 524 426 q 517 418 504 418"],\u05D4:[657,"m 442 0 q 431 0 424 7 q 416 14 416 25 l 416 321 q 416 369 392 394 q 369 418 320 418 l 80 418 q 69 418 62 426 q 54 433 54 444 l 54 545 q 54 556 62 564 q 69 571 80 571 l 325 571 q 462 571 536 512 q 609 453 609 319 l 609 26 q 609 15 602 8 q 594 0 583 0 m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 305 q 54 316 62 324 q 69 331 80 331 l 221 331 q 231 331 239 324 q 247 316 247 305 l 247 26 q 247 15 239 8 q 231 0 221 0"],\u05D5:[309,"m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 545 q 54 556 62 564 q 69 571 80 571 l 229 571 q 239 571 247 564 q 255 556 255 545 l 255 26 q 255 15 247 8 q 239 0 229 0"],\u05D6:[424,"m 132 0 q 110 0 110 22 l 110 307 q 110 373 124 408 q 137 442 171 442 l 357 442 q 332 442 316 400 q 301 357 301 295 l 301 22 q 301 12 291 6 q 281 0 271 0 m 58 418 q 47 418 40 426 q 32 433 32 444 l 32 545 q 32 556 40 564 q 47 571 58 571 l 367 571 q 377 571 385 564 q 393 556 393 545 l 393 444 q 393 434 386 426 q 379 418 367 418"],\u05D7:[661,"m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 545 q 54 556 62 564 q 69 571 80 571 l 330 571 q 423 571 486 548 q 549 524 581 468 q 613 413 613 319 l 613 26 q 613 15 606 8 q 598 0 587 0 l 447 0 q 436 0 428 7 q 420 14 420 25 l 420 321 q 420 369 397 394 q 374 418 325 418 l 247 418 l 247 26 q 247 15 239 8 q 231 0 221 0"],\u05D8:[654,"m 335 -10 q 190 -10 119 58 q 48 125 48 240 l 48 545 q 48 556 56 564 q 63 571 74 571 l 198 571 q 208 571 216 564 q 224 556 224 545 l 224 245 q 224 195 255 173 q 286 151 334 151 q 381 151 407 174 q 433 196 433 243 q 433 254 433 265 q 433 276 433 288 q 433 300 433 310 q 433 357 419 386 q 405 414 377 414 q 365 414 351 410 q 337 407 328 403 q 316 399 306 405 q 297 411 297 425 l 297 520 q 297 530 302 541 q 306 552 318 558 q 330 565 352 570 q 373 574 412 574 q 490 574 535 548 q 580 522 600 469 q 620 416 620 339 q 620 329 620 308 q 620 288 620 268 q 621 248 620 238 q 616 162 586 106 q 555 51 494 20 q 432 -10 335 -10"],\u05D9:[302,"m 77 238 q 66 238 58 246 q 51 253 51 264 l 51 545 q 51 556 58 564 q 66 571 77 571 l 226 571 q 236 571 244 564 q 252 556 252 545 l 252 264 q 252 253 244 246 q 236 238 226 238"],\u05DA:[549,"m 308 321 q 308 369 284 394 q 261 418 212 418 l 50 418 q 39 418 32 426 q 24 433 24 444 l 24 545 q 24 556 32 564 q 39 571 50 571 l 218 571 q 310 571 373 548 q 436 526 468 472 q 501 419 501 327 l 501 -98 q 501 -109 494 -116 q 486 -124 475 -124 l 334 -124 q 324 -124 316 -117 q 308 -110 308 -99"],\u05DB:[542,"m 72 0 q 61 0 54 8 q 46 15 46 26 l 46 135 q 46 146 54 154 q 61 161 72 161 l 218 161 q 267 161 294 186 q 320 211 322 258 q 323 274 323 286 q 323 297 322 313 q 320 361 294 386 q 267 410 218 410 l 72 410 q 61 410 54 418 q 46 425 46 436 l 46 545 q 46 556 54 564 q 61 571 72 571 l 223 571 q 323 571 384 538 q 445 506 474 448 q 503 389 507 312 q 508 295 508 286 q 508 276 507 259 q 503 182 474 124 q 445 65 384 32 q 323 0 223 0"],\u05DC:[540,"m 192 -14 q 182 -16 174 -6 q 165 4 165 15 l 165 133 q 165 143 173 153 q 181 163 191 167 l 221 179 q 244 189 264 205 q 283 221 295 248 q 307 274 307 315 q 307 349 300 370 q 292 391 274 400 q 255 410 222 410 l 201 410 q 191 410 183 418 q 175 425 175 436 l 175 547 q 175 557 183 564 q 191 571 201 571 l 263 571 q 352 571 405 541 q 458 511 482 456 q 506 400 506 322 q 506 256 484 202 q 461 147 422 106 q 383 66 334 38 q 286 11 233 -3 m 242 410 l 52 410 q 41 410 34 418 q 26 425 26 436 l 26 684 q 26 695 34 702 q 41 710 52 710 l 180 710 q 191 710 198 702 q 206 695 206 684 l 206 571 l 243 571"],\u05DD:[641,"m 80 0 q 69 0 62 8 q 54 15 54 26 l 54 545 q 54 556 62 564 q 69 571 80 571 l 318 571 q 407 571 468 548 q 530 525 562 472 q 593 418 593 326 l 593 27 q 593 17 585 8 q 577 0 566 0 m 225 153 l 409 153 l 409 321 q 409 369 386 394 q 362 418 313 418 l 225 418"],\u05DE:[698,"m 380 411 l 69 410 q 58 410 50 418 q 42 425 42 436 l 42 545 q 42 556 50 564 q 58 571 69 571 l 410 571 q 478 571 532 546 q 587 522 618 468 q 650 414 650 327 l 650 26 q 650 15 642 8 q 635 0 624 0 l 347 0 q 336 0 328 8 q 321 15 321 26 l 321 127 q 321 138 328 146 q 336 153 347 153 l 457 153 l 457 318 q 457 349 447 370 q 437 390 420 400 q 403 411 380 411 m 61 0 q 50 0 42 8 q 33 15 36 26 l 150 452 q 153 463 160 470 q 166 478 176 478 l 294 477 q 305 477 314 467 q 322 457 320 447 l 223 26 q 223 15 215 8 q 207 0 197 0"],\u05DF:[301,"m 80 -124 q 69 -124 62 -116 q 54 -109 54 -98 l 54 545 q 54 556 62 564 q 69 571 80 571 l 221 571 q 231 571 239 564 q 247 556 247 545 l 247 -98 q 247 -109 239 -116 q 231 -124 221 -124"],\u05E0:[455,"m 61 0 q 50 0 42 8 q 35 15 35 26 l 35 127 q 35 138 42 146 q 50 153 61 153 l 399 153 l 399 25 q 399 14 392 7 q 384 0 373 0 m 250 0 q 239 0 232 8 q 224 15 224 26 l 212 333 q 210 366 202 386 q 195 407 178 418 q 162 428 133 428 l 79 428 q 68 428 60 436 q 53 443 53 454 l 53 553 q 53 564 60 572 q 68 579 79 579 l 137 579 q 207 579 258 565 q 308 551 342 522 q 376 492 393 444 q 410 396 412 329 l 425 26 q 425 15 417 8 q 409 0 398 0"],\u05E1:[652,"m 327 -10 q 184 -10 116 58 q 48 126 48 241 l 48 545 q 48 556 56 564 q 63 571 74 571 l 334 571 q 438 571 498 541 q 559 511 586 456 q 613 402 617 328 q 618 318 618 300 q 618 283 618 266 q 618 248 617 238 q 613 162 585 106 q 557 51 495 20 q 433 -10 327 -10 m 326 151 q 388 151 410 172 q 431 193 433 243 q 434 253 434 268 q 434 283 434 298 q 434 313 433 323 q 431 371 408 394 q 386 418 329 418 l 224 418 l 224 245 q 224 195 252 173 q 279 151 326 151"],\u05E2:[653,"m 60 -57 q 49 -58 41 -50 q 33 -43 33 -32 l 33 71 q 33 82 40 89 q 47 96 57 99 l 280 147 q 335 159 364 178 q 392 197 402 227 q 412 257 412 300 l 412 546 q 412 557 420 564 q 427 571 438 571 l 579 571 q 590 571 598 564 q 605 556 605 545 l 605 243 q 605 174 572 123 q 540 72 478 40 q 416 7 327 -7 m 188 24 l 47 531 q 45 539 44 543 q 42 547 42 551 q 42 559 48 565 q 54 571 62 571 l 218 571 q 237 571 241 556 l 360 47"],\u05E3:[586,"m 193 411 l 193 382 q 193 365 196 350 q 200 335 212 331 l 237 322 q 245 318 250 310 q 254 301 254 291 l 255 224 q 255 211 243 204 q 231 197 219 198 l 164 205 q 130 209 102 233 q 73 257 56 298 q 38 340 38 397 l 38 545 q 38 557 46 564 q 54 571 64 571 l 273 571 q 363 571 420 538 q 477 506 506 448 q 534 389 538 312 l 538 -98 q 538 -109 530 -116 q 523 -124 512 -124 l 379 -124 q 368 -124 360 -116 q 353 -109 353 -98 l 353 313 q 351 361 326 386 q 302 412 254 411"],\u05E4:[591,"m 200 410 l 200 387 q 201 373 206 364 q 211 355 219 352 l 244 343 q 252 339 256 330 q 261 322 261 312 l 262 254 q 262 236 248 227 q 234 218 213 220 l 171 226 q 137 230 108 253 q 80 276 62 314 q 45 353 45 402 l 45 545 q 47 556 54 564 q 61 571 71 571 l 278 571 q 375 571 434 538 q 494 506 523 448 q 552 389 556 312 q 557 297 557 286 q 557 274 556 259 q 552 182 523 124 q 494 65 434 32 q 375 0 278 0 l 83 0 q 72 0 64 8 q 57 15 57 26 l 57 135 q 57 146 64 154 q 72 161 83 161 l 273 161 q 318 161 350 186 q 381 211 383 258 q 384 273 384 286 q 384 298 383 313 q 381 361 350 386 q 318 410 273 410"],\u05E5:[569,"m 296 -124 q 282 -124 274 -117 q 267 -110 263 -102 l 16 538 q 15 543 14 546 q 14 548 14 550 q 14 558 20 564 q 27 571 36 571 l 179 571 q 193 571 200 564 q 208 557 212 547 l 297 323 q 327 335 346 362 q 365 389 365 435 l 365 543 q 365 556 372 564 q 380 571 391 571 l 515 571 q 526 571 534 562 q 541 554 541 543 l 541 427 q 541 357 516 305 q 490 253 448 218 q 407 183 359 161 l 455 -90 q 459 -100 459 -103 q 459 -112 452 -118 q 446 -124 437 -124"],\u05E6:[607,"m 86 0 q 75 0 68 8 q 60 15 60 26 l 60 131 q 60 142 68 150 q 75 157 86 157 l 309 157 l 26 536 q 24 539 22 543 q 20 547 20 551 q 20 560 26 566 q 33 571 42 571 l 189 571 q 205 571 212 564 q 220 557 223 553 l 517 155 q 522 149 526 142 q 531 134 531 121 l 531 26 q 531 15 524 8 q 516 0 505 0 m 433 239 l 337 368 q 366 390 376 424 q 386 457 386 496 l 386 543 q 386 556 394 564 q 401 571 412 571 l 537 571 q 547 571 555 562 q 563 554 563 543 l 563 460 q 563 394 530 336 q 497 278 433 239"],\u05E7:[680,"m 80 -191 q 69 -191 62 -184 q 54 -176 54 -165 l 54 305 q 54 316 62 324 q 69 331 80 331 l 216 331 q 226 331 234 324 q 242 316 242 305 l 242 -165 q 242 -176 234 -184 q 226 -191 216 -191 m 337 -14 q 327 -16 318 -6 q 309 4 309 15 l 309 133 q 309 143 317 153 q 325 163 335 167 l 365 179 q 388 189 408 205 q 428 221 440 248 q 451 274 451 315 q 451 349 444 370 q 437 391 418 400 q 400 410 366 410 l 80 410 q 70 410 62 418 q 54 425 54 436 l 54 547 q 54 557 62 564 q 70 571 80 571 l 408 571 q 496 571 550 541 q 603 511 627 456 q 651 400 651 322 q 651 256 628 202 q 606 147 567 106 q 528 66 479 38 q 430 11 377 -3"],\u05E8:[557,"m 342 0 q 331 0 324 7 q 316 14 316 25 l 316 321 q 316 369 292 394 q 269 418 220 418 l 62 418 q 51 418 44 426 q 36 433 36 444 l 36 545 q 36 556 44 564 q 51 571 62 571 l 226 571 q 318 571 381 548 q 444 525 476 472 q 509 419 509 327 l 509 26 q 509 15 502 8 q 494 0 483 0"],\u05E9:[784,"m 390 143 q 438 143 477 163 q 516 183 538 217 q 561 251 561 293 l 561 546 q 561 557 568 564 q 576 571 587 571 l 712 571 q 722 571 730 564 q 738 556 738 545 l 738 288 q 738 219 714 164 q 689 109 646 70 q 603 32 547 12 q 491 -9 427 -9 l 325 -9 q 237 -9 176 23 q 115 55 84 108 q 52 160 52 221 l 52 545 q 52 556 60 564 q 67 571 78 571 l 202 571 q 213 571 220 564 q 228 557 228 546 l 229 316 q 229 233 269 188 q 309 143 368 143 m 214 190 l 214 317 q 249 318 270 334 q 291 350 300 382 q 308 413 308 460 l 308 543 q 308 556 316 564 q 324 571 334 571 l 458 571 q 469 571 476 562 q 484 554 484 543 l 484 459 q 484 370 452 310 q 419 251 358 220 q 298 190 214 190"],\u05EA:[730,"m 101 418 q 90 418 82 426 q 75 433 75 444 l 75 545 q 75 556 82 564 q 90 571 101 571 l 399 571 q 491 571 554 546 q 617 521 650 468 q 682 414 682 326 l 682 26 q 682 15 674 8 q 667 0 656 0 l 516 0 q 505 0 497 7 q 489 14 489 25 l 489 321 q 489 369 466 394 q 443 418 394 418 m 240 495 l 293 495 q 326 495 338 483 q 349 471 343 458 q 333 431 327 404 q 321 378 318 350 q 316 322 316 286 l 326 26 q 326 15 318 8 q 310 0 299 0 l 65 0 q 54 0 46 8 q 39 16 39 26 l 39 119 q 39 130 46 138 q 54 145 65 145 l 148 145 l 148 286 q 148 314 150 342 q 152 370 158 399 q 164 428 175 458 q 181 473 194 484 q 208 495 240 495"],"\u20AA":[1031,"m 324 0 q 314 0 306 8 q 298 15 298 26 l 298 345 q 298 355 306 363 q 314 371 324 371 l 465 371 q 476 371 484 363 q 491 355 491 345 l 491 153 l 691 153 q 740 153 764 178 q 787 203 787 250 l 787 546 q 787 557 794 564 q 802 571 813 571 l 953 571 q 964 571 972 564 q 979 556 979 545 l 979 252 q 979 158 947 102 q 915 47 852 24 q 789 0 696 0 m 83 0 q 72 0 64 8 q 57 15 57 26 l 57 545 q 57 556 64 564 q 72 571 83 571 l 454 571 q 547 571 610 548 q 673 524 706 468 q 738 413 738 319 l 738 227 q 738 216 730 208 q 722 201 711 201 l 571 201 q 560 201 552 208 q 545 215 545 226 l 545 321 q 545 369 522 394 q 498 418 449 418 l 249 418 l 249 26 q 249 15 242 8 q 234 0 223 0"],"!":[310,"m 83 245 q 72 245 64 252 q 57 260 57 271 l 57 674 q 57 685 64 692 q 72 700 83 700 l 227 700 q 238 700 246 692 q 254 685 254 674 l 254 271 q 254 260 246 252 q 238 245 227 245 m 81 0 q 70 0 62 8 q 55 15 55 26 l 55 175 q 55 185 62 193 q 70 201 81 201 l 229 201 q 240 201 248 193 q 256 185 256 175 l 256 26 q 256 15 248 8 q 240 0 229 0"],'"':[485,"m 324 427 q 307 427 300 436 q 294 445 292 456 l 267 677 q 266 693 273 702 q 280 710 293 710 l 425 710 q 438 710 445 702 q 452 693 450 677 l 426 456 q 425 445 418 436 q 412 427 394 427 m 92 427 q 75 427 68 436 q 62 445 60 456 l 35 677 q 33 693 40 702 q 48 710 61 710 l 193 710 q 206 710 213 702 q 220 693 218 677 l 193 456 q 192 445 186 436 q 180 427 162 427"],"#":[682,"m 135 39 q 126 39 119 46 q 112 52 113 61 l 126 146 l 67 146 q 57 146 50 154 q 42 161 42 171 l 42 269 q 42 280 50 287 q 57 294 67 294 l 148 294 l 164 400 l 93 400 q 83 400 76 408 q 68 415 68 425 l 68 523 q 68 534 76 541 q 83 548 93 548 l 186 548 l 199 634 q 201 642 207 648 q 213 655 223 655 l 320 655 q 329 655 336 648 q 342 642 342 633 l 329 548 l 413 548 l 426 634 q 428 642 434 648 q 440 655 450 655 l 547 655 q 556 655 562 648 q 569 642 569 633 l 556 548 l 615 548 q 626 548 632 541 q 639 534 639 523 l 639 425 q 639 415 632 408 q 626 400 615 400 l 534 400 l 518 294 l 589 294 q 600 294 606 287 q 613 280 613 269 l 613 171 q 613 161 606 154 q 600 146 589 146 l 496 146 l 484 60 q 481 39 459 39 l 362 39 q 353 39 346 46 q 340 52 340 61 l 353 146 l 269 146 l 257 60 q 254 39 232 39 m 291 294 l 375 294 l 391 400 l 307 400"],$:[689,"m 291 -100 q 281 -100 273 -92 q 265 -85 265 -74 l 265 -5 q 187 6 135 36 q 83 66 56 108 q 30 151 29 197 q 29 206 35 212 q 41 218 50 218 l 209 218 q 223 218 231 214 q 239 209 248 201 q 256 190 268 180 q 281 171 300 166 q 319 160 344 160 q 390 160 415 172 q 440 185 440 207 q 440 224 426 235 q 413 246 381 255 q 349 264 294 274 q 217 287 161 312 q 105 338 76 382 q 46 425 46 489 q 46 573 105 630 q 164 688 265 704 l 265 774 q 265 785 273 792 q 281 800 291 800 l 393 800 q 404 800 412 792 q 419 785 419 774 l 419 702 q 490 688 538 656 q 585 624 610 584 q 636 545 637 509 q 637 500 630 494 q 624 487 616 487 l 449 487 q 437 487 428 491 q 420 495 413 504 q 408 518 388 529 q 368 540 337 540 q 303 540 285 528 q 267 517 267 495 q 267 480 278 469 q 289 458 317 450 q 345 441 395 431 q 490 417 548 391 q 607 365 634 323 q 661 281 661 218 q 661 158 630 112 q 600 65 546 36 q 491 7 419 -4 l 419 -74 q 419 -85 412 -92 q 404 -100 393 -100"],"%":[826,"m 113 0 q 90 0 90 20 q 90 26 94 31 l 587 681 q 594 690 602 695 q 609 700 623 700 l 711 700 q 734 700 734 680 q 734 674 730 669 l 236 19 q 229 10 222 5 q 215 0 201 0 m 636 -5 q 567 -5 524 31 q 482 67 478 127 q 476 153 476 174 q 477 194 478 222 q 482 283 522 319 q 563 355 636 355 q 709 355 750 319 q 790 283 793 222 q 795 194 795 174 q 795 153 793 127 q 790 67 748 31 q 705 -5 636 -5 m 636 93 q 649 93 656 98 q 663 104 667 114 q 671 123 671 133 q 673 154 673 175 q 673 196 671 216 q 670 232 662 244 q 654 256 636 256 q 617 256 609 244 q 601 232 600 216 q 599 196 599 175 q 599 154 600 133 q 601 123 604 114 q 608 104 616 98 q 623 93 636 93 m 191 346 q 122 346 80 382 q 38 417 33 477 q 31 503 32 524 q 32 544 33 572 q 37 633 78 669 q 119 705 191 705 q 264 705 304 669 q 345 633 349 572 q 351 544 351 524 q 351 503 349 477 q 345 417 302 382 q 260 346 191 346 m 191 443 q 204 443 211 448 q 218 454 222 464 q 226 473 226 483 q 228 505 228 526 q 228 546 226 566 q 225 582 218 594 q 210 606 191 606 q 172 606 164 594 q 156 582 155 566 q 154 546 154 526 q 154 505 155 483 q 156 473 160 464 q 163 454 171 448 q 179 443 191 443"],"&":[763,"m 305 -10 q 224 -10 164 14 q 104 38 72 85 q 39 132 39 198 q 39 240 54 274 q 70 308 100 336 q 130 364 172 388 q 137 426 122 460 q 106 495 106 529 q 106 577 131 618 q 156 659 208 684 q 259 710 337 710 q 409 710 457 685 q 505 660 530 620 q 555 579 555 533 q 555 494 539 462 q 523 431 493 405 q 463 379 422 354 l 518 256 q 522 262 538 286 q 553 310 569 354 q 572 366 589 366 l 715 366 q 724 366 729 361 q 734 356 734 347 q 734 330 723 304 q 712 279 695 250 q 678 222 659 196 q 640 170 624 151 l 739 32 q 745 25 745 17 q 745 10 740 5 q 735 0 727 0 l 557 0 q 547 0 542 4 q 536 7 532 10 l 496 43 q 454 13 408 2 q 361 -10 305 -10 m 305 137 q 330 137 350 142 q 371 148 387 162 l 276 274 q 256 263 242 246 q 228 229 228 207 q 228 186 240 170 q 251 154 268 146 q 286 137 305 137 m 323 460 q 342 469 356 478 q 371 488 379 500 q 387 512 387 526 q 387 548 373 561 q 359 574 336 574 q 317 574 302 561 q 286 548 286 526 q 286 516 290 506 q 293 496 302 484 q 311 473 323 460"],"'":[253,"m 92 427 q 75 427 68 436 q 62 445 60 456 l 35 677 q 33 693 40 702 q 48 710 61 710 l 193 710 q 206 710 213 702 q 220 693 218 677 l 193 456 q 192 445 186 436 q 180 427 162 427"],"(":[404,"m 355 -159 q 285 -159 226 -133 q 168 -107 125 -51 q 82 5 59 94 q 36 183 36 309 q 36 436 59 525 q 82 614 125 669 q 168 724 226 750 q 285 776 355 776 q 366 776 374 768 q 381 761 381 750 l 381 644 q 381 634 374 626 q 366 619 355 618 q 315 615 288 592 q 261 568 246 526 q 231 485 224 430 q 218 375 218 309 q 218 243 224 188 q 231 132 246 91 q 261 50 288 26 q 315 2 355 -1 q 366 -2 374 -9 q 381 -16 381 -27 l 381 -133 q 381 -144 374 -152 q 366 -159 355 -159"],")":[404,"m 49 -159 q 38 -159 30 -152 q 23 -144 23 -133 l 23 -27 q 23 -16 30 -9 q 38 -2 48 -1 q 89 2 116 26 q 142 50 158 91 q 173 132 179 188 q 185 243 185 309 q 185 375 179 430 q 173 485 158 526 q 142 568 116 592 q 89 615 48 618 q 38 619 30 626 q 23 634 23 644 l 23 750 q 23 761 30 768 q 38 776 49 776 q 119 776 178 750 q 236 724 279 669 q 322 614 345 525 q 368 436 368 309 q 368 183 345 94 q 322 5 279 -51 q 236 -107 178 -133 q 119 -159 49 -159"],"*":[444,"m 158 374 l 74 437 q 67 442 66 451 q 65 460 69 467 q 69 468 74 473 l 136 523 l 57 527 q 54 528 52 528 q 51 529 50 529 q 42 531 38 540 q 33 548 35 557 l 68 657 q 70 665 79 669 q 88 673 95 671 q 97 671 103 667 l 169 625 l 149 700 q 148 703 148 705 q 148 707 148 708 q 148 716 154 723 q 161 730 170 730 l 275 730 q 284 730 290 723 q 297 716 297 708 q 297 707 297 705 q 297 703 296 700 l 275 624 l 341 667 q 347 671 349 671 q 357 673 366 669 q 374 665 376 657 l 409 557 q 411 548 407 540 q 403 531 395 529 q 394 529 392 528 q 391 528 387 527 l 308 523 l 370 473 q 375 468 375 467 q 380 460 379 451 q 378 442 370 437 l 286 374 q 278 370 269 372 q 260 373 255 380 q 254 382 253 384 q 252 385 250 386 l 222 460 l 194 386 q 193 385 192 384 q 191 382 189 380 q 185 373 176 372 q 166 370 158 374"],"+":[600,"m 250 33 q 239 33 232 40 q 224 48 224 59 l 224 231 l 57 231 q 46 231 38 238 q 31 246 31 257 l 31 348 q 31 359 38 366 q 46 374 57 374 l 224 374 l 224 541 q 224 552 232 560 q 239 567 250 567 l 352 567 q 363 567 370 560 q 378 552 378 541 l 378 374 l 543 374 q 554 374 562 366 q 569 359 569 348 l 569 257 q 569 246 562 238 q 554 231 543 231 l 378 231 l 378 59 q 378 48 370 40 q 363 33 352 33"],",":[291,"m 46 -75 q 37 -75 31 -68 q 25 -62 26 -53 l 59 166 q 61 180 70 192 q 80 203 99 203 l 237 203 q 246 203 252 196 q 258 190 258 182 q 258 177 257 173 l 171 -45 q 167 -55 158 -65 q 150 -75 131 -75"],".":[298,"m 74 0 q 63 0 56 8 q 48 15 48 26 l 48 176 q 48 187 56 195 q 63 203 74 203 l 224 203 q 235 203 243 195 q 251 187 251 176 l 251 26 q 251 15 243 8 q 235 0 224 0"],"/":[557,"m 44 -84 q 35 -84 28 -78 q 22 -71 22 -62 q 22 -58 24 -53 l 361 759 q 365 769 374 778 q 384 786 401 786 l 513 786 q 522 786 528 780 q 535 773 535 764 q 535 760 532 755 l 193 -57 q 190 -66 181 -75 q 172 -84 153 -84"],"0":[699,"m 349 -10 q 275 -10 220 10 q 165 30 128 65 q 92 100 72 148 q 52 195 49 250 q 47 277 46 314 q 46 351 46 388 q 47 426 49 454 q 52 509 72 556 q 93 602 131 636 q 169 671 223 690 q 277 710 349 710 q 420 710 474 690 q 529 671 566 636 q 604 602 624 556 q 645 509 649 454 q 651 426 651 388 q 651 351 651 314 q 651 277 649 250 q 645 195 626 148 q 606 100 569 65 q 532 30 477 10 q 422 -10 349 -10 m 349 161 q 389 161 407 187 q 425 213 426 255 q 428 284 428 318 q 428 352 428 386 q 428 421 426 448 q 425 488 408 514 q 390 541 349 542 q 308 541 291 514 q 274 488 272 448 q 271 421 270 386 q 270 352 270 318 q 271 284 272 255 q 274 213 292 187 q 309 161 349 161"],"1":[527,"m 278 0 q 267 0 260 8 q 252 15 252 26 l 252 466 l 127 370 q 117 364 108 366 q 98 368 90 378 l 17 473 q 12 482 14 493 q 15 504 25 510 l 261 693 q 266 697 271 698 q 276 700 283 700 l 440 700 q 451 700 459 692 q 467 685 467 674 l 467 26 q 467 15 459 8 q 451 0 440 0"],"2":[677,"m 64 0 q 53 0 46 8 q 38 15 38 26 l 38 113 q 38 120 42 136 q 45 152 63 165 l 121 220 q 213 289 274 336 q 335 383 366 418 q 396 453 396 483 q 396 507 384 524 q 373 542 339 542 q 314 542 299 531 q 284 520 276 504 q 269 488 265 474 q 261 460 251 456 q 241 451 228 451 l 72 451 q 62 451 56 457 q 50 463 50 472 q 51 525 72 568 q 94 612 132 645 q 170 678 222 696 q 275 713 338 713 q 426 713 489 686 q 552 659 586 610 q 620 561 620 493 q 620 441 596 396 q 572 352 528 311 q 484 270 424 227 l 375 179 l 609 179 q 620 179 628 171 q 635 163 635 152 l 635 26 q 635 15 628 8 q 620 0 609 0"],"3":[684,"m 336 -10 q 253 -10 194 10 q 136 30 100 60 q 63 91 46 126 q 29 161 28 191 q 28 200 34 206 q 40 213 49 213 l 215 213 q 228 213 235 208 q 242 204 248 195 q 255 183 267 174 q 279 166 296 162 q 313 159 337 159 q 380 159 402 178 q 424 198 424 230 q 424 262 402 276 q 380 291 339 291 l 221 291 q 210 291 202 299 q 195 307 195 317 l 195 386 q 195 400 200 410 q 206 419 213 423 l 364 530 l 94 530 q 83 530 76 538 q 68 546 68 556 l 68 674 q 68 685 76 692 q 83 700 94 700 l 580 700 q 591 700 598 692 q 606 685 606 674 l 606 568 q 606 555 601 546 q 596 537 589 532 l 454 422 l 458 420 q 511 410 554 386 q 597 363 622 321 q 647 279 647 215 q 647 147 606 96 q 566 46 496 18 q 427 -10 336 -10"],"4":[709,"m 384 0 q 373 0 366 8 q 358 15 358 26 l 358 125 l 53 125 q 42 125 34 132 q 27 140 27 151 l 27 270 q 27 281 30 288 q 34 296 38 301 l 325 683 q 339 700 362 700 l 539 700 q 550 700 558 692 q 565 685 565 674 l 565 301 l 653 301 q 665 301 672 294 q 679 286 679 275 l 679 151 q 679 140 672 132 q 664 125 653 125 l 565 125 l 565 26 q 565 15 558 8 q 550 0 539 0 m 227 292 l 364 292 l 364 482"],"5":[668,"m 332 -12 q 232 -12 165 18 q 98 49 64 98 q 30 148 28 205 q 28 214 34 220 q 41 227 50 227 l 217 227 q 232 227 240 221 q 248 215 251 209 q 261 192 272 180 q 283 169 298 164 q 313 158 333 158 q 355 158 374 168 q 393 177 404 196 q 416 214 416 241 q 416 264 406 282 q 395 299 376 310 q 358 321 333 321 q 313 321 300 316 q 288 312 280 306 q 272 300 266 296 q 259 291 251 291 l 86 291 q 77 291 70 298 q 64 304 64 313 l 102 668 q 104 684 114 692 q 125 700 138 700 l 562 700 q 573 700 580 692 q 588 685 588 674 l 588 556 q 588 546 580 538 q 573 530 562 530 l 271 530 l 261 430 q 286 447 314 456 q 343 464 394 464 q 441 464 484 448 q 528 431 562 400 q 597 370 617 328 q 637 286 637 235 q 637 167 602 111 q 567 55 499 22 q 431 -12 332 -12"],"6":[671,"m 340 -10 q 249 -10 178 21 q 108 52 68 110 q 27 167 27 245 q 27 276 37 308 q 47 340 62 368 q 77 397 92 420 q 107 442 117 455 l 287 680 q 291 685 300 692 q 309 700 324 700 l 491 700 q 500 700 506 694 q 513 687 513 678 q 513 674 512 670 q 510 667 508 665 l 378 490 q 382 490 388 490 q 393 491 396 491 q 437 489 481 472 q 525 454 562 424 q 600 393 624 349 q 647 305 647 249 q 647 177 608 118 q 570 59 501 24 q 432 -10 340 -10 m 338 160 q 362 160 382 170 q 403 179 416 198 q 428 218 428 246 q 428 273 416 292 q 403 311 383 321 q 363 331 338 331 q 314 331 293 321 q 272 311 260 292 q 248 273 248 246 q 248 218 260 198 q 273 179 294 170 q 314 160 338 160"],"7":[599,"m 138 0 q 129 0 122 6 q 116 13 116 22 q 116 27 118 31 l 342 522 l 54 522 q 43 522 36 530 q 28 537 28 548 l 28 674 q 28 685 36 692 q 43 700 54 700 l 547 700 q 559 700 566 692 q 573 685 573 674 l 573 564 q 573 548 570 536 q 566 525 561 515 l 337 23 q 333 18 324 9 q 316 0 298 0"],"8":[694,"m 346 -10 q 265 -10 207 8 q 149 27 112 58 q 75 90 58 130 q 41 170 41 214 q 41 267 67 308 q 93 348 132 371 q 100 394 83 428 q 66 462 66 505 q 66 559 94 606 q 122 653 184 682 q 246 710 346 710 q 447 710 508 682 q 569 653 597 607 q 625 561 625 507 q 625 463 609 429 q 593 395 560 371 q 603 350 628 308 q 654 265 654 212 q 654 154 622 104 q 590 53 522 22 q 454 -10 346 -10 m 346 138 q 372 138 393 147 q 414 156 426 173 q 438 190 438 213 q 438 237 426 254 q 414 271 393 280 q 372 289 346 289 q 321 289 300 280 q 279 271 267 254 q 255 237 255 213 q 255 190 267 173 q 279 156 300 147 q 321 138 346 138 m 346 427 q 371 428 390 436 q 408 445 418 460 q 429 475 429 494 q 429 514 418 529 q 408 544 390 552 q 371 561 346 561 q 322 561 304 552 q 285 544 275 529 q 265 514 265 494 q 265 475 275 460 q 285 445 304 436 q 322 427 346 427"],"9":[662,"m 166 0 q 157 0 150 6 q 144 13 144 22 q 144 27 146 30 q 148 33 149 35 l 285 219 q 275 217 266 218 q 226 221 184 238 q 141 255 105 284 q 69 314 47 357 q 25 400 25 455 q 25 504 44 550 q 63 596 101 632 q 139 668 196 689 q 252 710 326 710 q 401 710 458 692 q 516 673 555 640 q 594 606 614 561 q 635 516 635 463 q 635 416 617 374 q 599 333 572 295 q 545 257 517 218 l 371 20 q 367 15 358 8 q 350 0 333 0 m 329 371 q 354 371 372 381 q 391 391 402 410 q 413 429 413 455 q 413 482 402 501 q 391 520 372 530 q 353 540 329 540 q 304 540 285 530 q 266 520 255 501 q 244 482 244 455 q 244 429 255 410 q 266 391 285 381 q 304 371 329 371"],":":[307,"m 78 350 q 67 350 60 358 q 52 365 52 376 l 52 518 q 52 529 60 537 q 67 545 78 545 l 229 545 q 239 545 247 537 q 255 529 255 518 l 255 376 q 255 365 247 358 q 239 350 229 350 m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 168 q 52 179 60 187 q 67 195 78 195 l 229 195 q 239 195 247 187 q 255 179 255 168 l 255 26 q 255 15 247 8 q 239 0 229 0"],";":[313,"m 50 -75 q 41 -75 35 -68 q 29 -62 29 -53 l 63 166 q 65 180 74 192 q 84 203 103 203 l 241 203 q 250 203 256 196 q 262 190 262 182 q 262 177 260 173 l 175 -45 q 171 -55 162 -65 q 153 -75 135 -75 m 92 350 q 81 350 74 358 q 66 365 66 376 l 66 518 q 66 529 74 537 q 81 545 92 545 l 242 545 q 253 545 260 537 q 268 529 268 518 l 268 376 q 268 365 260 358 q 253 350 242 350"],"<":[527,"m 450 -1 q 448 -1 444 0 q 440 1 436 4 l 56 261 q 42 271 34 280 q 27 289 27 304 l 27 340 q 27 356 34 365 q 42 374 56 383 l 436 641 q 440 643 444 644 q 448 645 450 645 q 459 645 465 640 q 471 634 471 625 l 471 490 q 471 472 461 463 q 451 454 441 448 l 245 322 l 441 195 q 451 190 461 182 q 471 173 471 155 l 471 20 q 471 11 465 5 q 459 -1 450 -1"],"=":[565,"m 83 351 q 72 351 64 358 q 57 366 57 377 l 57 473 q 57 484 64 492 q 72 500 83 500 l 482 500 q 493 500 500 492 q 508 484 508 473 l 508 377 q 508 366 500 358 q 493 351 482 351 m 83 101 q 72 101 64 108 q 57 116 57 127 l 57 223 q 57 234 64 242 q 72 250 83 250 l 482 250 q 493 250 500 242 q 508 234 508 223 l 508 127 q 508 116 500 108 q 493 101 482 101"],">":[527,"m 77 -2 q 68 -2 62 4 q 56 10 56 19 l 56 154 q 56 172 66 180 q 77 189 86 195 l 283 322 l 86 448 q 77 453 66 462 q 56 472 56 489 l 56 624 q 56 633 62 639 q 68 645 77 645 q 80 645 84 644 q 87 642 91 640 l 472 382 q 486 373 494 364 q 501 355 501 340 l 501 303 q 501 288 494 279 q 486 270 472 261 l 91 3 q 87 1 84 0 q 80 -2 77 -2"],"?":[625,"m 230 232 q 222 232 216 238 q 210 244 210 251 q 210 255 210 259 q 210 263 211 267 q 219 298 236 324 q 254 351 276 374 q 299 397 320 416 q 342 436 356 454 q 370 473 371 490 q 371 506 364 518 q 356 529 344 535 q 331 541 315 541 q 280 541 263 526 q 246 510 238 485 q 234 474 227 467 q 220 460 204 460 l 50 460 q 41 460 34 468 q 26 476 26 489 q 27 528 46 567 q 65 606 102 638 q 140 671 196 690 q 253 710 330 710 q 411 710 463 691 q 515 672 544 642 q 574 613 586 581 q 598 549 597 523 q 597 489 586 461 q 574 433 556 410 q 538 386 518 364 q 498 343 480 322 q 462 302 449 280 q 447 275 444 270 q 442 266 440 260 q 432 246 426 239 q 419 232 407 232 m 236 0 q 225 0 218 8 q 210 15 210 26 l 210 162 q 210 173 218 181 q 225 189 236 189 l 392 189 q 402 189 410 181 q 418 173 418 162 l 418 26 q 418 15 410 8 q 402 0 392 0"],"@":[850,"m 436 -136 q 308 -136 224 -94 q 140 -51 97 22 q 54 95 45 185 q 44 199 44 222 q 43 246 43 272 q 43 298 44 320 q 44 343 45 356 q 51 418 76 476 q 101 533 148 579 q 194 625 262 652 q 330 680 420 680 q 529 680 602 655 q 675 630 720 586 q 764 541 786 482 q 807 424 812 356 q 814 338 814 315 q 814 292 814 270 q 813 248 812 232 q 809 183 786 148 q 762 114 726 96 q 691 79 652 79 q 619 79 594 87 q 568 95 551 106 q 534 117 525 127 q 518 115 505 102 q 492 88 466 78 q 440 69 395 69 q 320 69 278 125 q 235 181 235 273 q 235 366 276 422 q 317 478 391 478 q 429 478 452 466 q 475 454 490 433 l 490 444 q 490 455 498 462 q 506 470 516 470 l 578 470 q 589 470 596 462 q 604 455 604 444 l 604 246 q 604 218 616 203 q 629 188 652 188 q 670 188 680 196 q 691 205 696 218 q 700 231 700 246 q 700 270 700 297 q 701 324 699 351 q 696 427 669 476 q 642 524 582 548 q 523 571 420 571 q 334 571 279 542 q 224 514 196 464 q 167 415 159 351 q 157 334 156 303 q 156 272 156 240 q 157 209 159 190 q 171 89 236 31 q 301 -27 436 -27 q 495 -27 530 -21 q 565 -15 588 -4 q 611 7 630 22 q 640 29 646 32 q 653 36 663 36 l 747 36 q 758 36 766 29 q 774 22 773 9 q 773 5 771 2 q 769 -2 767 -6 q 738 -39 694 -69 q 649 -99 586 -118 q 522 -136 436 -136 m 419 178 q 454 178 472 200 q 490 221 490 273 q 490 325 472 347 q 454 369 419 369 q 386 369 367 347 q 348 325 348 273 q 348 240 356 218 q 365 197 381 188 q 397 178 419 178"],A:[735,"m 26 0 q 17 0 11 6 q 5 13 5 22 q 5 26 6 29 l 234 669 q 238 680 248 690 q 258 700 276 700 l 459 700 q 478 700 488 690 q 498 680 501 669 l 730 29 q 731 26 731 22 q 731 13 724 6 q 718 0 709 0 l 555 0 q 538 0 530 8 q 522 16 519 23 l 488 107 l 247 107 l 216 23 q 213 16 206 8 q 198 0 180 0 m 293 276 l 442 276 l 367 501"],B:[719,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 407 700 q 498 700 556 676 q 614 652 642 607 q 670 562 670 496 q 670 462 656 436 q 643 409 624 392 q 605 374 588 366 q 627 349 656 308 q 685 268 685 216 q 685 146 654 98 q 622 50 562 25 q 503 0 417 0 m 277 151 l 394 151 q 428 151 444 172 q 460 192 460 217 q 460 243 443 262 q 426 282 394 282 l 277 282 m 277 429 l 384 429 q 416 429 431 447 q 446 465 446 489 q 446 513 431 531 q 416 549 384 549 l 277 549"],C:[718,"m 364 -10 q 269 -10 198 20 q 127 49 86 109 q 46 169 42 261 q 41 302 41 349 q 41 396 42 439 q 46 529 88 590 q 129 650 200 680 q 272 710 364 710 q 430 710 488 694 q 545 679 590 648 q 635 616 661 570 q 687 524 688 462 q 688 453 682 446 q 675 440 666 440 l 497 440 q 482 440 475 446 q 468 452 463 467 q 450 510 425 525 q 400 540 364 540 q 320 540 294 516 q 268 493 266 434 q 263 352 266 266 q 268 207 294 184 q 320 160 364 160 q 400 160 426 176 q 451 192 463 233 q 467 249 474 254 q 482 260 497 260 l 666 260 q 675 260 682 254 q 688 248 688 239 q 687 177 661 130 q 635 84 590 52 q 545 21 488 6 q 430 -10 364 -10"],D:[728,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 362 700 q 459 700 530 668 q 601 637 642 576 q 683 515 686 426 q 688 383 688 350 q 688 317 686 275 q 682 181 644 120 q 605 59 535 30 q 465 0 367 0 m 277 170 l 362 170 q 395 170 418 181 q 441 192 454 216 q 467 239 468 276 q 469 305 470 328 q 470 351 470 374 q 469 397 468 425 q 466 480 436 505 q 407 530 357 530 l 277 530"],E:[653,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 578 700 q 589 700 597 692 q 605 685 605 674 l 605 556 q 605 546 597 538 q 589 530 578 530 l 269 530 l 269 431 l 556 431 q 567 431 575 424 q 583 416 583 405 l 583 297 q 583 286 575 278 q 567 271 556 271 l 269 271 l 269 170 l 586 170 q 597 170 605 162 q 613 154 613 143 l 613 26 q 613 15 605 8 q 597 0 586 0"],F:[632,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 570 700 q 581 700 589 692 q 597 685 597 674 l 597 547 q 597 537 589 529 q 581 521 570 521 l 273 521 l 273 411 l 550 411 q 561 411 569 404 q 577 396 577 385 l 577 259 q 577 248 569 240 q 561 233 550 233 l 273 233 l 273 26 q 273 15 266 8 q 258 0 247 0"],G:[736,"m 367 -10 q 268 -10 197 20 q 126 51 86 112 q 46 173 43 263 q 42 305 42 354 q 42 402 43 445 q 46 532 86 591 q 127 650 199 680 q 271 710 367 710 q 444 710 504 692 q 564 674 606 643 q 649 612 672 574 q 694 535 695 494 q 695 485 688 479 q 682 473 673 473 l 489 473 q 479 473 473 476 q 467 479 462 485 q 457 495 446 508 q 436 521 417 530 q 398 540 367 540 q 320 540 294 516 q 268 492 266 440 q 263 356 266 268 q 268 211 296 186 q 323 160 370 160 q 401 160 426 170 q 450 180 464 202 q 478 223 478 257 l 478 267 l 407 267 q 396 267 388 275 q 381 283 381 293 l 381 386 q 381 397 388 404 q 396 412 407 412 l 670 412 q 681 412 689 404 q 697 397 697 386 l 697 264 q 697 176 655 115 q 613 54 539 22 q 465 -10 367 -10"],H:[759,"m 88 0 q 78 0 70 7 q 62 14 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 251 700 q 262 700 270 692 q 277 685 277 674 l 277 448 l 481 448 l 481 674 q 481 685 489 692 q 497 700 507 700 l 670 700 q 681 700 688 692 q 696 685 696 674 l 696 26 q 696 15 688 8 q 681 0 670 0 l 507 0 q 497 0 489 8 q 481 15 481 26 l 481 258 l 277 258 l 277 26 q 277 15 270 8 q 262 0 251 0"],I:[346,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 258 700 q 269 700 276 692 q 284 685 284 674 l 284 26 q 284 15 276 8 q 269 0 258 0"],J:[686,"m 320 -10 q 260 -10 206 6 q 152 21 110 51 q 67 81 42 125 q 18 169 17 227 q 17 236 23 242 q 29 249 38 249 l 208 249 q 224 249 232 242 q 239 235 245 219 q 252 199 262 186 q 273 172 289 166 q 305 160 326 160 q 365 160 386 185 q 408 210 408 264 l 408 524 l 97 524 q 86 524 78 532 q 71 539 71 550 l 71 674 q 71 685 78 692 q 86 700 97 700 l 604 700 q 615 700 622 692 q 630 685 630 674 l 630 257 q 630 168 590 108 q 549 49 478 20 q 408 -10 320 -10"],K:[689,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 247 700 q 258 700 266 692 q 273 685 273 674 l 273 464 l 422 679 q 427 686 436 693 q 445 700 461 700 l 644 700 q 653 700 660 694 q 666 687 666 678 q 666 672 662 667 l 452 365 l 680 33 q 684 29 684 22 q 684 13 678 6 q 671 0 662 0 l 474 0 q 454 0 444 9 q 435 18 433 22 l 273 254 l 273 26 q 273 15 266 8 q 258 0 247 0"],L:[611,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 254 700 q 265 700 273 692 q 281 685 281 674 l 281 178 l 570 178 q 581 178 589 170 q 597 163 597 152 l 597 26 q 597 15 589 8 q 581 0 570 0"],M:[842,"m 89 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 89 700 l 222 700 q 240 700 249 690 q 258 680 261 676 l 421 398 l 581 676 q 584 680 593 690 q 602 700 620 700 l 753 700 q 764 700 772 692 q 779 685 779 674 l 779 26 q 779 15 772 8 q 764 0 753 0 l 603 0 q 592 0 584 8 q 577 15 577 26 l 577 350 l 487 192 q 482 184 474 176 q 466 168 451 168 l 390 168 q 376 168 368 176 q 360 184 355 192 l 265 350 l 265 26 q 265 15 258 8 q 250 0 239 0"],N:[730,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 221 700 q 239 700 247 692 q 255 684 258 679 l 464 348 l 464 674 q 464 685 472 692 q 480 700 491 700 l 641 700 q 652 700 660 692 q 667 685 667 674 l 667 26 q 667 15 660 8 q 652 0 641 0 l 509 0 q 491 0 482 8 q 474 17 471 21 l 265 334 l 265 26 q 265 15 258 8 q 250 0 239 0"],O:[727,"m 364 -10 q 268 -10 198 20 q 127 50 86 110 q 46 171 43 261 q 42 303 42 348 q 42 392 43 436 q 46 525 86 586 q 127 647 198 678 q 269 710 364 710 q 458 710 529 678 q 600 647 641 586 q 682 525 684 436 q 686 392 686 348 q 686 303 684 261 q 681 171 640 110 q 600 50 530 20 q 459 -10 364 -10 m 364 160 q 406 160 433 186 q 460 211 461 267 q 463 310 463 350 q 463 391 461 433 q 460 470 448 494 q 435 518 414 529 q 392 540 364 540 q 336 540 314 529 q 292 518 280 494 q 267 470 266 433 q 265 391 265 350 q 265 310 266 267 q 268 211 294 186 q 321 160 364 160"],P:[691,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 380 700 q 467 700 532 674 q 596 648 632 595 q 668 542 668 462 q 668 382 632 330 q 596 279 532 255 q 467 231 380 231 l 285 231 l 285 26 q 285 15 278 8 q 270 0 259 0 m 281 392 l 375 392 q 404 392 424 410 q 445 427 445 464 q 445 493 429 516 q 413 538 375 538 l 281 538"],Q:[727,"m 507 -65 q 490 -65 481 -56 q 472 -48 467 -42 l 436 -2 q 403 -10 363 -10 q 268 -10 197 20 q 126 50 86 110 q 46 171 42 261 q 41 303 41 348 q 41 392 42 436 q 46 525 86 586 q 126 647 197 678 q 268 710 363 710 q 457 710 528 678 q 599 647 640 586 q 681 525 684 436 q 686 392 686 348 q 686 303 684 261 q 678 143 611 75 l 688 -34 q 689 -35 690 -38 q 691 -41 691 -43 q 692 -52 686 -58 q 679 -65 671 -65 m 363 160 q 406 160 432 186 q 459 211 461 267 q 463 310 463 350 q 463 391 461 433 q 459 470 446 494 q 434 518 412 529 q 391 540 363 540 q 335 540 314 529 q 292 518 279 494 q 266 470 265 433 q 264 391 264 350 q 264 310 265 267 q 267 211 294 186 q 320 160 363 160"],R:[707,"m 88 0 q 78 0 70 8 q 62 15 62 26 l 62 674 q 62 685 70 692 q 78 700 88 700 l 373 700 q 509 700 586 638 q 664 576 664 465 q 664 395 632 346 q 600 297 548 269 l 678 33 q 681 27 681 22 q 681 13 675 6 q 669 0 660 0 l 491 0 q 472 0 462 10 q 452 19 449 27 l 349 233 l 277 233 l 277 26 q 277 15 270 8 q 262 0 251 0 m 277 398 l 372 398 q 407 398 424 418 q 441 437 441 466 q 441 496 424 517 q 408 538 372 538 l 277 538"],S:[680,"m 339 -10 q 234 -10 164 20 q 95 49 60 96 q 26 144 24 197 q 24 206 30 212 q 36 218 45 218 l 204 218 q 218 218 226 214 q 234 209 243 201 q 252 190 264 180 q 276 171 295 166 q 314 160 339 160 q 385 160 410 172 q 435 185 435 207 q 435 224 422 235 q 408 246 376 255 q 344 264 289 274 q 212 287 156 312 q 100 338 70 382 q 41 425 41 489 q 41 554 78 604 q 114 654 180 682 q 245 710 332 710 q 404 710 460 691 q 515 672 553 642 q 591 611 611 576 q 631 541 632 509 q 632 500 626 494 q 619 487 611 487 l 444 487 q 432 487 424 491 q 416 495 408 504 q 403 518 383 529 q 363 540 332 540 q 298 540 280 528 q 262 517 262 495 q 262 480 273 469 q 284 458 312 450 q 340 441 390 431 q 485 417 544 391 q 602 365 629 323 q 656 281 656 218 q 656 147 615 96 q 574 45 502 18 q 431 -10 339 -10"],T:[652,"m 243 0 q 232 0 224 8 q 217 15 217 26 l 217 514 l 45 514 q 34 514 26 522 q 19 529 19 540 l 19 674 q 19 685 26 692 q 34 700 45 700 l 607 700 q 618 700 626 692 q 633 685 633 674 l 633 540 q 633 529 626 522 q 618 514 607 514 l 435 514 l 435 26 q 435 15 428 8 q 420 0 409 0"],U:[736,"m 369 -10 q 276 -10 206 19 q 135 48 96 110 q 56 171 56 265 l 56 674 q 56 685 64 692 q 72 700 82 700 l 245 700 q 256 700 264 692 q 271 685 271 674 l 271 268 q 271 217 296 191 q 321 165 368 165 q 415 165 440 191 q 464 217 464 268 l 464 674 q 464 685 472 692 q 480 700 491 700 l 653 700 q 664 700 672 692 q 679 685 679 674 l 679 265 q 679 171 640 110 q 601 48 531 19 q 461 -10 369 -10"],V:[710,"m 260 0 q 241 0 230 10 q 220 20 217 31 l 20 671 q 19 675 19 678 q 19 687 26 694 q 32 700 41 700 l 196 700 q 214 700 224 690 q 234 680 237 670 l 355 253 l 473 670 q 476 680 486 690 q 496 700 514 700 l 669 700 q 678 700 684 694 q 690 687 690 678 q 690 675 689 671 l 493 31 q 490 20 480 10 q 469 0 450 0"],W:[843,"m 172 0 q 153 0 142 11 q 132 22 129 35 l 29 674 q 29 675 29 676 q 29 677 29 678 q 29 687 35 694 q 41 700 50 700 l 205 700 q 236 700 239 675 l 288 339 l 345 517 q 347 525 354 535 q 361 545 378 545 l 465 545 q 482 545 489 535 q 496 525 499 517 l 555 340 l 605 675 q 608 700 638 700 l 793 700 q 802 700 808 694 q 815 687 815 678 q 815 677 815 676 q 815 675 814 674 l 714 35 q 713 22 702 11 q 690 0 671 0 l 552 0 q 534 0 525 10 q 516 19 513 26 l 422 272 l 330 26 q 328 19 318 10 q 309 0 291 0"],X:[715,"m 27 0 q 18 0 12 6 q 6 13 6 22 q 6 24 6 26 q 7 29 9 33 l 223 358 l 28 667 q 24 673 24 678 q 24 687 30 694 q 37 700 46 700 l 227 700 q 244 700 253 691 q 262 682 265 677 l 360 525 l 459 677 q 462 682 471 691 q 480 700 497 700 l 669 700 q 678 700 684 694 q 691 687 691 678 q 691 672 688 667 l 489 360 l 706 33 q 708 29 708 26 q 709 24 709 22 q 709 13 702 6 q 696 0 688 0 l 500 0 q 484 0 474 8 q 465 17 463 22 l 353 185 l 246 22 q 244 17 235 8 q 226 0 209 0"],Y:[695,"m 266 0 q 255 0 248 8 q 240 15 240 26 l 240 232 l 12 669 q 11 671 10 674 q 9 676 9 678 q 9 687 16 694 q 22 700 31 700 l 187 700 q 205 700 214 691 q 223 682 226 677 l 348 447 l 470 677 q 472 682 482 691 q 491 700 508 700 l 665 700 q 673 700 680 694 q 686 687 686 678 q 686 676 686 674 q 685 671 684 669 l 455 232 l 455 26 q 455 15 448 8 q 440 0 429 0"],Z:[672,"m 62 0 q 52 0 44 8 q 36 15 36 26 l 36 147 q 36 161 42 170 q 48 179 51 183 l 353 524 l 72 524 q 61 524 54 532 q 46 539 46 550 l 46 674 q 46 685 54 692 q 61 700 72 700 l 598 700 q 609 700 617 692 q 625 685 625 674 l 625 555 q 625 544 621 536 q 617 527 612 521 l 323 178 l 611 178 q 622 178 630 170 q 637 163 637 152 l 637 26 q 637 15 630 8 q 622 0 611 0"],"[":[407,"m 82 -159 q 71 -159 64 -152 q 56 -144 56 -133 l 56 750 q 56 761 64 768 q 71 776 82 776 l 357 776 q 367 776 375 768 q 383 761 383 750 l 383 643 q 383 632 375 624 q 367 616 357 616 l 239 616 l 239 15 l 357 15 q 367 15 375 8 q 383 0 383 -11 l 383 -133 q 383 -144 375 -152 q 367 -159 357 -159"],"\\":[556,"m 402 -84 q 384 -84 375 -75 q 366 -66 362 -57 l 23 755 q 21 760 21 764 q 21 773 28 780 q 34 786 43 786 l 155 786 q 172 786 182 778 q 191 769 195 759 l 531 -53 q 534 -58 534 -62 q 534 -71 528 -78 q 521 -84 512 -84"],"]":[407,"m 51 -159 q 40 -159 32 -152 q 25 -144 25 -133 l 25 -11 q 25 0 32 8 q 40 15 51 15 l 169 15 l 169 616 l 51 616 q 40 616 32 624 q 25 632 25 643 l 25 750 q 25 761 32 768 q 40 776 51 776 l 325 776 q 336 776 344 768 q 351 761 351 750 l 351 -133 q 351 -144 344 -152 q 336 -159 325 -159"],"^":[478,"m 55 591 q 40 591 40 606 q 40 614 46 621 l 153 736 q 164 747 172 750 q 179 754 189 754 l 289 754 q 299 754 307 750 q 315 747 325 736 l 432 621 q 438 614 438 606 q 438 591 423 591 l 366 591 q 357 591 348 592 q 339 594 329 598 l 239 644 l 149 598 q 140 594 130 592 q 121 591 112 591"],_:[730,"m 65 -85 q 55 -85 47 -78 q 39 -70 39 -59 l 39 59 q 39 70 47 78 q 55 85 65 85 l 665 85 q 676 85 684 78 q 691 70 691 59 l 691 -59 q 691 -70 684 -78 q 676 -85 665 -85"],"`":[424,"m 241 595 q 226 595 218 600 q 209 604 201 611 l 61 726 q 56 731 56 738 q 56 758 75 758 l 234 758 q 246 758 254 754 q 261 751 271 739 l 365 624 q 370 619 370 611 q 370 595 354 595"],a:[606,"m 213 -10 q 158 -10 114 11 q 71 32 46 68 q 22 103 22 147 q 22 219 80 260 q 139 302 237 318 l 353 336 l 353 343 q 353 374 343 390 q 333 405 303 405 q 282 405 269 397 q 256 389 245 374 q 235 363 219 363 l 78 363 q 68 363 62 369 q 55 375 56 385 q 57 403 71 428 q 85 452 114 476 q 144 499 191 514 q 238 530 304 530 q 371 530 419 515 q 467 500 498 473 q 529 446 544 408 q 559 369 559 322 l 559 26 q 559 15 552 8 q 544 0 533 0 l 388 0 q 377 0 369 8 q 361 15 361 26 l 361 58 q 348 38 326 23 q 305 8 276 -1 q 248 -10 213 -10 m 271 121 q 296 121 315 132 q 334 142 344 164 q 355 186 355 219 l 355 226 l 283 212 q 246 205 231 192 q 216 179 216 162 q 216 150 223 141 q 230 132 242 126 q 255 121 271 121"],b:[646,"m 397 -10 q 343 -10 306 8 q 270 25 245 54 l 245 26 q 245 15 238 8 q 230 0 219 0 l 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 232 710 q 242 710 250 702 q 258 695 258 684 l 258 477 q 282 501 316 516 q 351 530 397 530 q 444 530 482 514 q 520 499 548 470 q 576 441 592 398 q 608 354 610 298 q 611 277 611 261 q 611 245 610 223 q 607 164 591 120 q 575 76 547 47 q 519 18 482 4 q 444 -10 397 -10 m 329 146 q 355 146 370 156 q 384 167 390 186 q 397 204 399 228 q 402 260 399 292 q 397 316 390 334 q 384 353 370 364 q 355 374 329 374 q 304 374 289 364 q 274 354 266 338 q 259 322 258 301 q 257 281 257 264 q 257 248 258 226 q 259 204 266 186 q 272 168 288 157 q 303 146 329 146"],c:[606,"m 304 -10 q 229 -10 170 16 q 110 43 74 94 q 39 146 35 219 q 34 235 34 259 q 34 283 35 300 q 39 374 74 426 q 109 477 169 504 q 229 530 304 530 q 378 530 430 509 q 483 488 516 457 q 548 426 564 395 q 580 364 581 343 q 582 332 574 324 q 565 317 555 317 l 394 317 q 383 317 377 322 q 371 327 366 337 q 356 359 343 370 q 330 380 308 380 q 277 380 262 358 q 247 337 246 295 q 244 254 246 224 q 248 181 262 160 q 277 140 308 140 q 333 140 345 150 q 357 161 366 183 q 370 193 376 198 q 383 204 394 204 l 555 204 q 565 204 574 196 q 582 188 581 177 q 580 163 570 140 q 561 116 542 90 q 522 65 490 42 q 458 19 412 4 q 366 -10 304 -10"],d:[646,"m 249 -10 q 203 -10 165 4 q 127 18 99 47 q 71 76 55 120 q 39 164 36 223 q 35 245 35 261 q 35 277 36 298 q 38 354 54 398 q 70 441 98 470 q 126 499 164 514 q 203 530 249 530 q 294 530 329 516 q 364 501 388 477 l 388 684 q 388 695 396 702 q 404 710 414 710 l 568 710 q 579 710 586 702 q 594 695 594 684 l 594 26 q 594 15 586 8 q 579 0 568 0 l 427 0 q 416 0 408 8 q 400 15 400 26 l 400 54 q 376 25 340 8 q 303 -10 249 -10 m 317 146 q 343 146 358 157 q 374 168 380 186 q 387 204 388 226 q 390 248 390 264 q 390 281 388 301 q 387 322 380 338 q 372 354 357 364 q 342 374 317 374 q 292 374 277 364 q 262 353 256 334 q 249 316 247 292 q 244 260 247 228 q 249 204 256 186 q 262 167 277 156 q 292 146 317 146"],e:[609,"m 307 -10 q 182 -10 108 54 q 35 119 33 252 q 33 256 33 262 q 33 269 33 272 q 36 355 70 412 q 103 470 164 500 q 224 530 306 530 q 398 530 458 494 q 519 457 549 396 q 579 336 579 261 l 579 233 q 579 223 571 215 q 563 207 552 207 l 244 207 q 244 207 244 205 q 244 203 244 201 q 244 177 250 158 q 257 140 271 130 q 285 119 305 119 q 318 119 327 123 q 336 127 343 134 q 350 140 355 146 q 364 155 370 158 q 375 160 387 160 l 544 160 q 553 160 560 154 q 566 148 565 139 q 564 121 548 96 q 532 70 500 46 q 469 22 420 6 q 371 -10 307 -10 m 244 319 l 368 319 l 368 321 q 368 348 361 367 q 354 386 340 396 q 326 405 306 405 q 286 405 272 396 q 258 386 251 367 q 244 348 244 321"],f:[467,"m 141 0 q 130 0 122 8 q 115 15 115 26 l 115 367 l 42 367 q 31 367 24 374 q 16 382 16 393 l 16 494 q 16 505 24 512 q 31 520 42 520 l 115 520 l 115 545 q 115 620 146 662 q 176 705 230 722 q 284 740 354 740 l 439 740 q 450 740 458 732 q 466 725 466 714 l 466 613 q 466 602 458 594 q 450 587 439 587 l 364 587 q 336 587 324 574 q 312 562 312 540 l 312 520 l 429 520 q 440 520 448 512 q 456 505 456 494 l 456 393 q 456 382 448 374 q 440 367 429 367 l 312 367 l 312 26 q 312 15 304 8 q 297 0 286 0"],g:[650,"m 326 -220 q 245 -220 192 -200 q 138 -179 106 -150 q 74 -120 60 -92 q 47 -63 46 -47 q 45 -36 53 -28 q 61 -21 72 -21 l 233 -21 q 243 -21 250 -26 q 256 -31 260 -41 q 265 -50 272 -59 q 278 -68 290 -73 q 302 -78 321 -78 q 344 -78 358 -70 q 373 -62 380 -45 q 388 -28 388 0 l 388 67 q 364 44 330 30 q 295 17 248 17 q 199 17 160 30 q 122 44 96 72 q 69 100 54 143 q 38 186 36 246 q 35 272 36 298 q 38 354 53 398 q 68 441 95 470 q 122 499 160 514 q 199 530 248 530 q 300 530 338 510 q 376 491 400 460 l 400 494 q 400 505 408 512 q 415 520 426 520 l 571 520 q 582 520 590 512 q 597 505 597 494 l 598 16 q 598 -65 564 -117 q 529 -169 468 -194 q 407 -220 326 -220 m 317 169 q 341 169 356 179 q 371 189 378 206 q 386 222 388 243 q 389 252 389 272 q 389 292 388 300 q 386 321 378 338 q 371 354 356 364 q 341 374 317 374 q 291 374 276 364 q 261 353 254 334 q 248 316 246 292 q 244 271 246 251 q 248 227 254 208 q 261 190 276 180 q 291 169 317 169"],h:[667,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 240 710 q 250 710 258 702 q 266 695 266 684 l 266 465 q 292 495 332 512 q 371 530 421 530 q 475 530 520 505 q 566 480 594 430 q 621 380 621 304 l 621 26 q 621 15 613 8 q 605 0 595 0 l 432 0 q 421 0 414 8 q 406 15 406 26 l 406 297 q 406 334 388 354 q 370 374 337 374 q 304 374 285 354 q 266 334 266 297 l 266 26 q 266 15 258 8 q 250 0 240 0"],i:[304,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 226 520 q 237 520 245 512 q 253 505 253 494 l 253 26 q 253 15 245 8 q 237 0 226 0 m 80 585 q 69 585 62 592 q 54 600 54 611 l 54 716 q 54 727 62 735 q 69 743 80 743 l 224 743 q 235 743 243 735 q 251 727 251 716 l 251 611 q 251 600 243 592 q 235 585 224 585"],j:[324,"m -36 -190 q -46 -190 -54 -182 q -62 -175 -62 -164 l -62 -63 q -62 -52 -54 -44 q -46 -37 -36 -37 l 12 -37 q 32 -37 44 -30 q 55 -22 60 -8 q 64 7 64 24 l 64 494 q 64 505 72 512 q 79 520 90 520 l 246 520 q 257 520 264 512 q 272 505 272 494 l 272 19 q 272 -50 242 -96 q 213 -143 160 -166 q 107 -190 37 -190 m 92 585 q 81 585 74 592 q 66 600 66 611 l 66 716 q 66 727 74 735 q 81 743 92 743 l 244 743 q 255 743 262 735 q 270 727 270 716 l 270 611 q 270 600 262 592 q 255 585 244 585"],k:[614,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 223 710 q 234 710 242 702 q 249 695 249 684 l 249 354 l 363 503 q 367 508 374 514 q 381 520 394 520 l 562 520 q 572 520 578 514 q 585 507 585 497 q 585 493 584 488 q 582 483 579 481 l 420 286 l 604 38 q 609 30 609 23 q 609 13 602 6 q 596 0 586 0 l 412 0 q 397 0 390 6 q 384 13 379 17 l 249 197 l 249 26 q 249 15 242 8 q 234 0 223 0"],l:[305,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 684 q 52 695 60 702 q 67 710 78 710 l 227 710 q 237 710 245 702 q 253 695 253 684 l 253 26 q 253 15 245 8 q 237 0 227 0"],m:[927,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 215 520 q 226 520 234 512 q 241 505 241 494 l 241 461 q 260 485 296 506 q 332 528 381 530 q 498 533 539 446 q 562 482 604 506 q 647 530 695 530 q 747 530 788 506 q 830 483 855 434 q 880 386 880 308 l 880 26 q 880 15 872 8 q 865 0 854 0 l 708 0 q 697 0 690 8 q 682 15 682 26 l 682 302 q 682 328 674 344 q 666 359 654 366 q 641 374 624 374 q 608 374 595 366 q 582 359 574 344 q 567 328 567 302 l 567 26 q 567 15 560 8 q 552 0 541 0 l 395 0 q 384 0 376 8 q 369 15 369 26 l 369 302 q 369 328 361 344 q 353 359 340 366 q 328 374 311 374 q 295 374 282 366 q 269 358 261 343 q 253 328 253 302 l 253 26 q 253 15 246 8 q 238 0 227 0"],n:[658,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 223 520 q 234 520 242 512 q 249 505 249 494 l 249 458 q 275 488 318 509 q 361 530 416 530 q 470 530 514 505 q 558 480 585 430 q 612 380 612 304 l 612 26 q 612 15 604 8 q 596 0 585 0 l 427 0 q 416 0 408 8 q 401 15 401 26 l 401 297 q 401 334 383 354 q 365 374 332 374 q 299 374 280 354 q 261 334 261 297 l 261 26 q 261 15 254 8 q 246 0 235 0"],o:[626,"m 313 -10 q 225 -10 164 16 q 104 42 72 92 q 40 143 36 214 q 35 235 35 260 q 35 285 36 306 q 40 378 74 428 q 108 478 168 504 q 229 530 313 530 q 397 530 458 504 q 518 478 552 428 q 586 378 590 306 q 592 285 592 260 q 592 235 590 214 q 586 143 554 92 q 522 42 462 16 q 401 -10 313 -10 m 313 131 q 350 131 364 153 q 378 175 380 219 q 381 234 381 260 q 381 286 380 301 q 378 344 364 366 q 350 389 313 389 q 277 389 263 366 q 249 344 246 301 q 245 286 245 260 q 245 234 246 219 q 249 175 263 153 q 277 131 313 131"],p:[646,"m 78 -190 q 67 -190 60 -182 q 52 -175 52 -164 l 52 494 q 52 505 60 512 q 67 520 78 520 l 219 520 q 230 520 238 512 q 245 505 245 494 l 245 461 q 269 491 306 510 q 343 530 397 530 q 444 530 482 516 q 519 502 547 474 q 575 445 591 401 q 607 357 610 298 q 611 277 611 260 q 611 243 610 221 q 608 165 592 122 q 576 79 548 50 q 520 20 482 5 q 444 -10 397 -10 q 351 -10 316 6 q 281 21 258 54 l 258 -164 q 258 -175 250 -182 q 242 -190 232 -190 m 329 146 q 355 146 370 156 q 384 167 390 186 q 397 204 399 228 q 402 260 399 292 q 397 316 390 334 q 384 353 370 364 q 355 374 329 374 q 303 374 288 363 q 272 352 266 334 q 259 316 258 294 q 257 273 257 256 q 257 240 258 219 q 259 198 266 182 q 274 166 289 156 q 304 146 329 146"],q:[646,"m 415 -190 q 404 -190 396 -182 q 388 -175 388 -164 l 388 54 q 366 21 330 6 q 295 -10 249 -10 q 203 -10 164 5 q 126 20 98 50 q 70 79 54 122 q 39 165 37 221 q 36 243 36 260 q 36 277 37 298 q 39 357 55 401 q 71 445 99 474 q 127 502 165 516 q 203 530 249 530 q 303 530 340 510 q 378 491 401 461 l 401 494 q 401 505 408 512 q 416 520 427 520 l 568 520 q 579 520 586 512 q 594 505 594 494 l 594 -164 q 594 -175 586 -182 q 579 -190 568 -190 m 317 146 q 342 146 357 156 q 372 166 380 182 q 387 198 388 219 q 390 240 390 256 q 390 273 388 294 q 387 316 380 334 q 374 352 359 363 q 344 374 317 374 q 292 374 277 364 q 262 353 256 334 q 249 316 247 292 q 244 260 247 228 q 249 204 256 186 q 262 167 277 156 q 292 146 317 146"],r:[486,"m 78 0 q 67 0 60 8 q 52 15 52 26 l 52 494 q 52 505 60 512 q 67 520 78 520 l 223 520 q 234 520 242 512 q 249 505 249 494 l 249 457 q 279 486 318 503 q 356 520 402 520 l 447 520 q 458 520 466 512 q 474 505 474 494 l 474 365 q 474 354 466 346 q 458 339 447 339 l 335 339 q 299 339 280 320 q 261 301 261 265 l 261 26 q 261 15 254 8 q 246 0 235 0"],s:[572,"m 281 -10 q 213 -10 165 4 q 117 19 86 41 q 56 63 42 86 q 28 110 27 128 q 26 139 34 146 q 41 154 50 154 l 195 154 q 196 154 198 154 q 200 153 202 151 q 215 147 226 138 q 238 129 252 122 q 267 115 287 115 q 304 115 318 122 q 331 130 331 144 q 331 156 324 165 q 316 174 292 182 q 268 191 215 201 q 166 211 126 230 q 85 250 62 283 q 38 316 38 364 q 38 405 65 443 q 92 481 146 506 q 199 530 277 530 q 336 530 382 516 q 427 502 458 481 q 490 460 506 436 q 523 412 524 393 q 525 382 518 374 q 511 367 502 367 l 371 367 q 368 367 364 368 q 361 368 359 370 q 345 373 334 382 q 322 390 309 398 q 296 405 276 405 q 259 405 248 397 q 238 389 238 376 q 238 365 245 356 q 252 347 277 339 q 302 331 356 322 q 426 311 468 286 q 510 260 528 226 q 546 192 546 158 q 546 107 516 69 q 485 31 426 10 q 366 -10 281 -10"],t:[500,"m 346 0 q 278 0 226 20 q 175 40 146 86 q 118 131 118 206 l 118 367 l 39 367 q 28 367 20 374 q 13 382 13 393 l 13 494 q 13 505 20 512 q 28 520 39 520 l 118 520 l 118 684 q 118 695 126 702 q 133 710 144 710 l 289 710 q 300 710 308 702 q 315 695 315 684 l 315 520 l 441 520 q 452 520 460 512 q 467 505 467 494 l 467 393 q 467 382 460 374 q 452 367 441 367 l 315 367 l 315 223 q 315 194 327 178 q 339 161 365 161 l 449 161 q 460 161 468 154 q 475 146 475 135 l 475 26 q 475 15 468 8 q 460 0 449 0"],u:[657,"m 242 -10 q 189 -10 144 15 q 100 40 74 90 q 47 140 47 216 l 47 494 q 47 505 54 512 q 62 520 73 520 l 231 520 q 242 520 250 512 q 257 505 257 494 l 257 223 q 257 146 326 146 q 359 146 378 166 q 396 186 396 223 l 396 494 q 396 505 404 512 q 411 520 422 520 l 580 520 q 590 520 598 512 q 606 505 606 494 l 606 26 q 606 15 598 8 q 590 0 580 0 l 434 0 q 423 0 416 8 q 408 15 408 26 l 408 62 q 383 25 340 8 q 297 -10 242 -10"],v:[612,"m 240 0 q 225 0 218 8 q 211 16 206 25 l 15 489 q 14 493 14 497 q 14 506 21 513 q 28 520 37 520 l 179 520 q 193 520 200 512 q 207 505 210 498 l 306 227 l 403 498 q 406 505 413 512 q 420 520 434 520 l 575 520 q 585 520 592 513 q 598 506 598 497 q 598 493 597 489 l 407 25 q 403 16 396 8 q 388 0 373 0"],w:[853,"m 200 0 q 185 0 178 8 q 170 15 167 25 l 22 488 q 21 493 21 497 q 21 506 28 513 q 34 520 44 520 l 173 520 q 187 520 195 512 q 203 505 204 498 l 277 251 l 354 497 q 356 504 364 512 q 372 520 387 520 l 466 520 q 481 520 489 512 q 497 504 499 497 l 576 251 l 649 498 q 651 505 659 512 q 667 520 681 520 l 810 520 q 819 520 826 513 q 833 506 833 497 q 833 493 832 488 l 687 25 q 683 15 676 8 q 669 0 654 0 l 542 0 q 527 0 520 8 q 512 15 508 25 l 427 263 l 345 25 q 342 15 334 8 q 327 0 312 0"],x:[609,"m 33 0 q 23 0 16 7 q 10 14 10 23 q 10 26 11 30 q 12 34 15 38 l 179 268 l 31 482 q 29 485 28 489 q 26 493 26 497 q 26 506 33 513 q 40 520 49 520 l 202 520 q 216 520 223 514 q 230 507 233 502 l 308 393 l 383 502 q 387 507 394 514 q 400 520 414 520 l 560 520 q 569 520 576 513 q 583 506 583 498 q 583 493 582 489 q 581 485 578 482 l 427 268 l 594 38 q 597 34 598 30 q 599 26 599 23 q 599 14 592 7 q 585 0 576 0 l 416 0 q 403 0 397 6 q 391 12 387 17 l 304 133 l 218 17 q 215 12 208 6 q 202 0 189 0"],y:[617,"m 152 -190 q 143 -190 136 -184 q 130 -178 130 -169 q 130 -167 130 -164 q 131 -161 132 -157 l 212 32 l 19 487 q 17 493 17 497 q 19 506 26 513 q 32 520 41 520 l 182 520 q 197 520 204 512 q 210 505 213 498 l 311 238 l 412 498 q 416 506 423 513 q 430 520 444 520 l 584 520 q 592 520 599 514 q 606 507 606 499 q 606 493 604 487 l 322 -168 q 318 -176 310 -183 q 303 -190 289 -190"],z:[571,"m 63 0 q 52 0 44 8 q 37 15 37 26 l 37 123 q 37 134 42 142 q 46 151 53 157 l 270 369 l 71 369 q 60 369 52 377 q 45 385 45 395 l 45 494 q 45 505 52 512 q 60 520 71 520 l 493 520 q 504 520 512 512 q 519 505 519 494 l 519 388 q 519 380 516 372 q 512 365 505 359 l 296 151 l 514 151 q 525 151 532 143 q 540 135 540 125 l 540 26 q 540 15 532 8 q 525 0 514 0"],"{":[450,"m 399 -158 q 341 -157 287 -140 q 233 -122 190 -86 q 148 -51 124 3 q 99 57 99 131 q 99 168 86 197 q 74 226 45 239 l 30 246 q 2 259 2 287 l 2 331 q 2 359 30 372 l 45 379 q 74 392 86 422 q 99 451 99 487 q 99 561 124 615 q 148 669 190 704 q 232 739 286 757 q 339 775 397 776 l 404 776 q 413 776 420 770 q 426 763 426 754 l 426 640 q 426 631 420 625 q 414 619 406 618 l 403 618 q 364 614 337 599 q 310 584 296 554 q 281 524 281 474 q 281 410 260 366 q 238 321 208 309 q 228 301 244 276 q 261 252 271 218 q 281 184 281 144 q 281 96 295 66 q 309 35 336 20 q 363 5 401 1 l 406 0 q 414 -1 420 -7 q 426 -13 426 -22 l 426 -136 q 426 -145 420 -152 q 413 -158 404 -158"],"|":[278,"m 83 -208 q 72 -208 64 -200 q 57 -193 57 -182 l 57 870 q 57 881 64 888 q 72 896 83 896 l 195 896 q 206 896 214 888 q 221 881 221 870 l 221 -182 q 221 -193 214 -200 q 206 -208 195 -208"],"}":[450,"m 51 776 q 110 775 164 758 q 217 740 260 704 q 302 669 326 615 q 350 561 350 487 q 350 450 363 421 q 376 392 405 378 l 420 372 q 448 359 448 331 l 448 287 q 448 259 420 246 l 405 239 q 376 226 363 196 q 350 167 350 131 q 350 57 326 3 q 302 -51 260 -86 q 218 -122 164 -140 q 111 -157 52 -158 l 46 -158 q 37 -158 30 -152 q 24 -145 24 -136 l 24 -22 q 24 -13 30 -7 q 36 -1 43 0 l 47 0 q 86 4 113 19 q 140 34 154 64 q 168 95 168 144 q 168 208 190 252 q 212 296 242 309 q 222 318 205 342 q 188 365 178 400 q 168 434 168 474 q 168 523 154 553 q 140 583 114 598 q 87 614 48 617 l 43 618 q 36 619 30 625 q 24 631 24 640 l 24 754 q 24 763 30 770 q 37 776 46 776"],"~":[552,"m 76 202 q 63 202 59 210 q 55 219 55 236 l 55 328 q 55 348 69 365 q 83 382 108 392 q 132 403 165 403 q 201 403 228 396 q 255 390 279 382 q 303 375 329 368 q 355 362 389 362 q 413 362 432 372 q 450 382 458 389 q 462 392 466 394 q 470 397 477 397 q 489 397 494 389 q 498 381 498 364 l 498 272 q 498 252 484 235 q 470 218 445 208 q 420 197 388 197 q 352 197 325 203 q 298 209 274 217 q 250 225 224 231 q 198 237 164 237 q 140 237 122 228 q 104 218 95 211 q 91 208 86 206 q 82 203 76 202"]};var cu=self.postMessage.bind(self),_2=new Set(["Object","Function","Array","Number","parseFloat","parseInt","Infinity","NaN","undefined","Boolean","String","Symbol","Date","Promise","RegExp","Error","AggregateError","EvalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError","globalThis","JSON","Math","Intl","ArrayBuffer","Uint8Array","Int8Array","Uint16Array","Int16Array","Uint32Array","Int32Array","Float32Array","Float64Array","Uint8ClampedArray","BigUint64Array","BigInt64Array","DataView","Map","BigInt","Set","WeakMap","WeakSet","WeakRef","Proxy","Reflect","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape","isFinite","isNaN","eval","Iterator","FinalizationRegistry","self","constructor","onmessage","onerror","console","performance","SharedArrayBuffer","Atomics","SuppressedError","DisposableStack","AsyncDisposableStack","Float16Array","Temporal"]);for(let o=self;o&&o!==Object.prototype;o=Object.getPrototypeOf(o))for(let t of Object.getOwnPropertyNames(o))if(!_2.has(t)){try{delete o[t]}catch{}if(t in self)try{Object.defineProperty(self,t,{value:void 0,configurable:!1,writable:!1})}catch{}}var lu=6e4,ct=(o,t)=>o==null?t:(()=>{let e=+o;if(!Number.isFinite(e))throw new Error("A size or position is not a number");return e})(),va=class extends Error{};function y2(o,t,e){let n=[],i=[],s=new rt().clone(),a="main",l=!1,c=0,u=n,d=new Set,p=q=>{!q.label||d.has(q.label)||(d.add(q.label),i.push(q))},g=(q,P)=>Object.hasOwn(t,q)?t[q]:P,x=(q,P)=>{q.index&&(q=q.toNonIndexed()),P&&(q=Bd(q,P));for(let N of Object.keys(q.attributes))["position","normal"].includes(N)||q.deleteAttribute(N);if(c+=q.attributes.position.count/3,c>lu*3)throw new va("Too many triangles. The limit is 60,000 per part");if(q.applyMatrix4(s),s.determinant()<0)for(let N of["position","normal"]){let W=q.attributes[N].array;for(let O=0;O<W.length;O+=9)for(let Y=0;Y<3;Y++)[W[O+3+Y],W[O+6+Y]]=[W[O+6+Y],W[O+3+Y]]}q.computeBoundingBox(),u.push({geo:q,mat:a,soft:l,box:q.boundingBox.clone()})},y=(q,P)=>{let N=s;s=s.clone().multiply(q);try{P()}finally{s=N}},v=q=>q*Math.PI/180,T=(q=0,P=0,N=0,W=0,O=0,Y=0,z=1)=>new rt().compose(new C(ct(q,0),ct(P,0),ct(N,0)),new ve().setFromEuler(new _n(v(ct(O,0)),v(ct(Y,0)),v(ct(W,0)),"ZXY")),new C().setScalar(ct(z,1))),M={x:new rt().makeRotationY(Math.PI/2),y:new rt().makeRotationX(-Math.PI/2),z:new rt},m=new rt().makeRotationX(Math.PI/2),h=q=>{if(!Array.isArray(q)||q.length<3)throw new Error("A shape needs at least 3 points");return q.map(P=>new X(ct(P[0],0),ct(P[1],0)))},_=q=>{let P=new nn,N=ct(q.x,0),W=ct(q.z,0),O=ct(q.width,1),Y=ct(q.height,1);if(q.points)return P.setFromPoints(h(q.points).map(z=>z.add(new X(N,W)))),P;if(q.radius){let z=ct(q.sides,32),$=Array.from({length:z},(et,st)=>{let at=st/z*Math.PI*2+v(ct(q.turn,0));return new X(N+Math.cos(at)*q.radius,W+Math.sin(at)*q.radius)});return P.setFromPoints($),P}if(P.moveTo(N-O/2,W),P.lineTo(N+O/2,W),q.arch){let z=O/2;P.lineTo(N+z,W+Math.max(0,Y-z)),P.absarc(N,W+Math.max(0,Y-z),z,0,Math.PI,!1)}else P.lineTo(N+O/2,W+Y),P.lineTo(N-O/2,W+Y);return P.closePath(),P},f=(q,P,N=0)=>new Ri(q,{depth:Math.max(.001,P-N*2),bevelEnabled:N>0,bevelSize:N,bevelOffset:-N,bevelThickness:N,bevelSegments:2,curveSegments:14}).translate(0,0,N),I=q=>{let P=[],N=[];for(let{geo:Y}of q)P.push(Y.attributes.position.array),N.push(Y.attributes.normal.array);let W=Y=>{let z=new Float32Array(Y.reduce((et,st)=>et+st.length,0)),$=0;for(let et of Y)z.set(et,$),$+=et.length;return z},O=new bt;return O.setAttribute("position",new St(W(P),3)),O.setAttribute("normal",new St(W(N),3)),O.setAttribute("uv",new St(new Float32Array(O.attributes.position.count*2),2)),O},E=q=>{let P=u,N=[];u=N;try{q()}finally{u=P}return N},b=q=>(P,N)=>{let W=E(P),O=E(N);if(!W.length)return;if(!O.length){u.push(...q===3?[]:W);return}let Y=new ya;Y.attributes=["position","normal","uv"],Y.useGroups=!1;let z=O.map($=>{let et=new In(I([$]));return et.updateMatrixWorld(),et});for(let $ of W){let et=new In(I([$]));et.updateMatrixWorld();for(let F of z)et=Y.evaluate(et,F,q),et.updateMatrixWorld();let st=et.geometry.index?et.geometry.toNonIndexed():et.geometry;if(!st.attributes.position.count)continue;let at=Number.isFinite(st.drawRange.count)?st.drawRange.count:st.attributes.position.count,B=new bt;for(let F of["position","normal"])B.setAttribute(F,new St(st.attributes[F].array.slice(0,at*3),3));if(B.computeBoundingBox(),c+=at/3,c>lu*3)throw new va("Too many triangles. The limit is 60,000 per part");u.push({...$,geo:B,box:B.boundingBox.clone()})}},S={param(q,P,N=0,W=P*3||10,O=.1){return p({kind:"number",label:q,value:P,min:N,max:W,step:O}),Math.min(W,Math.max(N,ct(g(q,P),P)))},toggle(q,P=!0){return p({kind:"toggle",label:q,value:!!P}),!!g(q,P)},choice(q,P,N){p({kind:"choice",label:q,value:P,options:N});let W=g(q,P);return N.includes(W)?W:P},text(q,P=""){return p({kind:"text",label:q,value:P}),String(g(q,P)).slice(0,80)},color(q,P="#ffffff"){p({kind:"color",label:q,value:P});let N=String(g(q,P));return/^#[0-9a-f]{6}$/i.test(N)?N:P},use(q){a=String(q)},glow:q=>"glow:"+q,glass:q=>q?"glass:"+q:"glass",image:(q=1)=>"image:"+q,main:"main",images:e,soft(q){let P=l;l=!0;try{q()}finally{l=P}},box(q=1,P=q,N=q,W=0,O=0,Y=0,z={}){q=ct(q,1),P=ct(P,q),N=ct(N,q);let $=Math.min(ct(z.bevel,0),q/2.01,P/2.01,N/2.01),et=$?f(new rn().setFromPoints(h([[-q/2,-P/2],[q/2,-P/2],[q/2,P/2],[-q/2,P/2]])),N,$):new Mi(q,P,N).translate(0,0,N/2);y(T(W,O,Y,z.turn,z.tilt,z.roll),()=>x(et,$?.6:0))},cylinder(q=.5,P=1,N=0,W=0,O=0,Y={}){let z=new gr(ct(Y.top,q),ct(q,.5),ct(P,1),Math.max(3,Math.min(96,ct(Y.sides,28))),1,!!Y.open).rotateX(Math.PI/2).translate(0,0,P/2);y(T(N,W,O,Y.turn,Y.tilt,Y.roll).multiply(M[Y.axis||"z"]),()=>x(z,ct(Y.sides,28)<9?0:.7))},sphere(q=.5,P=0,N=0,W=0,O={}){y(T(P,N,W).scale(new C(...O.stretch||[1,1,1])),()=>x(new Ar(ct(q,.5),ct(O.sides,28),Math.ceil(ct(O.sides,28)/2)).rotateX(Math.PI/2)))},ring(q=1,P=.05,N=0,W=0,O=0,Y={}){y(T(N,W,O,Y.turn,Y.tilt,Y.roll).multiply(M[Y.axis||"z"]),()=>x(new Er(ct(q,1),ct(P,.05),10,ct(Y.sides,48),v(ct(Y.arc,360)))))},pipe(q,P=.05,N={}){let W=q.map(Y=>new C(...Y.map(z=>ct(z,0))));if(W.length<2)throw new Error("A pipe needs at least 2 points");let O=N.smooth?new Ti(W,!!N.closed,"centripetal"):(()=>{let Y=new Ai,z=N.closed?[...W,W[0]]:W;for(let $=1;$<z.length;$++)Y.add(new wi(z[$-1],z[$]));return Y})();N.smooth?x(new Rr(O,Math.min(400,ct(N.steps,W.length*8)),ct(P,.05),ct(N.sides,10),!!N.closed)):O.curves.forEach(Y=>{let z=Y.v2.clone().sub(Y.v1),$=z.length();$<1e-5||y(new rt().compose(Y.v1,new ve().setFromUnitVectors(new C(0,0,1),z.normalize()),new C(1,1,1)),()=>x(new mr(ct(P,.05),$,4,ct(N.sides,10)).rotateX(Math.PI/2).translate(0,0,$/2)))})},plate(q,P=.1,N={}){let W=new rn().setFromPoints(h(q));for(let O of N.holes||[])W.holes.push(_({...O,z:O.y??O.z}));y(T(N.x,N.y,N.z,N.turn,N.tilt,N.roll),()=>x(f(W,ct(P,.1),ct(N.bevel,0)),.6))},wall(q={}){let P=ct(q.width,4),N=ct(q.height,3.2),W=ct(q.depth,.23),O=new rn;q.points?O.setFromPoints(h(q.points)):(O.moveTo(-P/2,0),O.lineTo(P/2,0),O.lineTo(P/2,N),O.lineTo(-P/2,N),O.closePath());for(let Y of q.holes||[])O.holes.push(_(Y));y(T(q.x,q.y,q.z,q.turn).multiply(m).multiply(new rt().makeTranslation(0,0,-W/2)),()=>x(f(O,W,ct(q.bevel,0)),.6))},lathe(q,P={}){y(T(P.x,P.y,P.z),()=>x(new wr(h([...q]).map(N=>new X(Math.max(0,N.x),N.y)),ct(P.sides,36),0,v(ct(P.arc,360))).rotateX(Math.PI/2),.7))},write(q,P={}){q=String(q),/[\u0590-\u05ff]/.test(q)&&(q=q.split(/([\u0590-\u05ff\s.,!?-]+)/).reverse().map(st=>/[\u0590-\u05ff]/.test(st)?[...st].reverse().join(""):st).join(""));let N=ct(P.size,1),W=N/700,O=ct(P.depth,.1),Y=ct(P.gap,0)*1e3,z=0,$=[];for(let st of q){let at=au[st]||au["?"],B=new Cr,F=at[1].split(" ");for(let k=0;k<F.length;){let G=tt=>+F[k+tt];switch(F[k]){case"m":B.moveTo(z+G(1),G(2)),k+=3;break;case"l":B.lineTo(z+G(1),G(2)),k+=3;break;case"q":B.quadraticCurveTo(z+G(1),G(2),z+G(3),G(4)),k+=5;break;case"b":B.bezierCurveTo(z+G(1),G(2),z+G(3),G(4),z+G(5),G(6)),k+=7;break;default:k++}}$.push(...B.toShapes()),z+=at[0]+Y}if(!$.length)return 0;let et=new Ri($,{depth:O/W,bevelEnabled:!1,curveSegments:5}).translate(-(P.align==="left"?0:P.align==="right"?z:z/2),0,-O/W/2).scale(W,W,W);return y(T(P.x,P.y,P.z,P.turn,P.tilt).multiply(P.flat?new rt:m),()=>x(et,.6)),z*W},at(q,P,N,W,O){if(typeof q=="object")return y(T(q.x,q.y,q.z,q.turn,q.tilt,q.roll,q.scale),P);O??=typeof W=="function"?W:N,y(T(q,P,typeof N=="number"?N:0,typeof W=="number"?W:0),O)},times(q,P){for(let N=0;N<Math.min(2e3,Math.floor(ct(q,0)));N++)P(N,q)},around(q,P,N){for(let W=0;W<Math.min(720,Math.floor(ct(q,0)));W++){let O=W/q*360;y(T(Math.cos(v(O))*P,Math.sin(v(O))*P,0,O),()=>N(W,O))}},mirror(q,P){P(),y(new rt().makeScale(q==="x"?-1:1,q==="y"?-1:1,q==="z"?-1:1),P)},carve:b(1),overlap:b(3),random(q=1){let P=ct(q,1)*2654435761>>>0;return(N=0,W=1)=>{P=P+1831565813>>>0;let O=Math.imul(P^P>>>15,1|P);return O=O+Math.imul(O^O>>>7,61|O)^O,N+((O^O>>>14)>>>0)/4294967296*(W-N)}},sin:q=>Math.sin(v(q)),cos:q=>Math.cos(v(q))},A=Object.keys(S);if(new Function(...A,`"use strict";
`+o)(...A.map(q=>S[q])),!n.length)throw new Error("The code did not create any shape");let w=n.reduce((q,P)=>q+P.geo.attributes.position.count/3,0);if(w>lu)throw new Error("Too many triangles. The limit is 60,000 per part");let R=new pt;n.forEach(q=>R.union(q.box));let D=R.getSize(new C);if(Math.max(D.x,D.y,D.z)>200)throw new Error("The part is larger than 200 meters");let L=new Map;for(let q of n)L.has(q.mat)||L.set(q.mat,[]),L.get(q.mat).push(q);let U=[];for(let[q,P]of L){let N=q.startsWith("image:"),W=[],O=[],Y=[];for(let{geo:$,box:et}of P){let st=$.attributes.position.array,at=$.attributes.normal.array,B=et.getSize(new C);for(let F=0;F<st.length;F+=9){let k=[st[F+3]-st[F],st[F+4]-st[F+1],st[F+5]-st[F+2]],G=[st[F+6]-st[F],st[F+7]-st[F+1],st[F+8]-st[F+2]],tt=[k[1]*G[2]-k[2]*G[1],k[2]*G[0]-k[0]*G[2],k[0]*G[1]-k[1]*G[0]],it=tt.map(Math.abs);if(Math.hypot(...tt)<1e-10)continue;let lt=it[2]>=it[0]&&it[2]>=it[1]?2:it[0]>it[1]?0:1;for(let ot=0;ot<9;ot+=3){let ht=st[F+ot],Ft=st[F+ot+1],gt=st[F+ot+2];W.push(ht,Ft,gt),O.push(at[F+ot],at[F+ot+1],at[F+ot+2]);let ut=lt===2?[ht,Ft,et.min.x,et.min.y,B.x,B.y,1]:lt===0?[Ft,gt,et.min.y,et.min.z,B.y,B.z,Math.sign(tt[0])||1]:[ht,gt,et.min.x,et.min.z,B.x,B.z,-Math.sign(tt[1])||1],wt=N?(ut[0]-ut[2])/(ut[4]||1):ut[0]/2*ut[6];N&&ut[6]<0&&(wt=1-wt),Y.push(wt,N?1-(ut[1]-ut[3])/(ut[5]||1):-ut[1]/2)}}}let z=new bt;if(z.setAttribute("position",new yt(W,3)),z.setAttribute("normal",new yt(O,3)),z.setAttribute("uv",new yt(Y,2)),z=ou(z,1e-4),z.attributes.position.count>65e3)throw new Error("Too many points in one material. Use fewer sides");z.index.count&&U.push({mat:q,position:z.attributes.position.array,normal:z.attributes.normal.array,uv:z.attributes.uv.array,index:new Uint16Array(z.index.array)})}let V=n.filter(q=>!q.soft),Z=V.reduce((q,P)=>q+P.geo.attributes.position.count/3,0),H=new bt,j=[];for(let q of V)if(Z<=6e3)j.push(...q.geo.attributes.position.array);else{let P=q.box.getSize(new C),N=q.box.getCenter(new C);j.push(...new Mi(Math.max(.02,P.x),Math.max(.02,P.y),Math.max(.02,P.z)).translate(N.x,N.y,N.z).toNonIndexed().attributes.position.array)}H.setAttribute("position",new yt(j,3)),j.length&&(H=ou(H,.001));let J=[];if(j.length)for(let q=0,P=H.index.array;q<P.length;q+=3)P[q]!==P[q+1]&&P[q+1]!==P[q+2]&&P[q]!==P[q+2]&&J.push(P[q],P[q+1],P[q+2]);let K=j.length&&H.attributes.position.count<32767&&J.length/3<32767;return{parts:U,solid:K?{position:new Float32Array(H.attributes.position.array),index:new Uint32Array(J)}:null,fields:i,min:R.min.toArray(),max:R.max.toArray(),tris:Math.round(w)}}self.onmessage=o=>{let{id:t,code:e,values:n,images:i}=o.data;try{let r=y2(String(e),n||{},i||0),s=[...r.parts.flatMap(a=>[a.position.buffer,a.normal.buffer,a.uv.buffer,a.index.buffer])];cu({id:t,ok:r},[...new Set(s)])}catch(r){let s=String(r?.stack||"").match(/<anonymous>:(\d+):(\d+)/)||String(r?.stack||"").match(/Function:(\d+):(\d+)/);cu({id:t,error:String(r?.message||r),line:s?Math.max(1,s[1]-3):0,column:s?+s[2]:0,syntax:r instanceof SyntaxError})}};cu({ready:!0});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
