(()=>{var Cm=0,bf=1,Im=2;var jr=1,Pm=2,sa=3,ls=0,gn=1,Lt=2,$r=0,ra=1,wl=2,Sf=3,wf=4,Lm=5;var Qr=100,Nm=101,Dm=102,Um=103,Fm=104,Om=200,Bm=201,zm=202,km=203,Tf=204,Ef=205,Hm=206,Gm=207,Vm=208,Wm=209,Xm=210,qm=211,Ym=212,Km=213,Zm=214,Xc=0,qc=1,Yc=2,Wo=3,Kc=4,Zc=5,Jc=6,jc=7,Tl=0,Jm=1,jm=2,cs=0,Af=1,Rf=2,Cf=3,If=4,Pf=5,Lf=6,Nf=7,df="attached",$m="detached",Df=300,eo=301,oa=302,xu=303,_u=304,Fi=1e3,_i=1001,Xo=1002,an=1003,yu=1004;var to=1005;var en=1006,aa=1007;var $n=1008;var Qn=1009,Uf=1010,Ff=1011,la=1012,vu=1013,ki=1014,hi=1015,Hi=1016,Mu=1017,bu=1018,no=1020,Of=35902,Bf=35899,zf=1021,kf=1022,Mi=1023,Is=1026,Hs=1027,Su=1028,wu=1029,pr=1030,Tu=1031;var Eu=1033,El=33776,Al=33777,Rl=33778,Cl=33779,Au=35840,Ru=35841,Cu=35842,Iu=35843,Pu=36196,Lu=37492,Nu=37496,Du=37488,Uu=37489,Il=37490,Fu=37491,Ou=37808,Bu=37809,zu=37810,ku=37811,Hu=37812,Gu=37813,Vu=37814,Wu=37815,Xu=37816,qu=37817,Yu=37818,Ku=37819,Zu=37820,Ju=37821,ju=36492,$u=36494,Qu=36495,eh=36283,th=36284,Pl=36285,nh=36286,Qm=2200,e0=2201,t0=2202,Hr=2300,Gr=2301,Vc=2302,pf=2303,Br=2400,zr=2401,Za=2402,ih=2500,n0=2501,Hf=0,Ll=1,ca=2,i0=3200;var ua=0,s0=1,Gs="",sn="srgb",Xn="srgb-linear",Ja="linear",Nt="srgb";var Wc=7680;var r0=519,o0=512,a0=513,l0=514,Gf=515,c0=516,u0=517,Vf=518,Wf=519,Xf=35044,Gi=35048;var qf="300 es",yi=2e3,qo=2001;function wx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){let i=Yo("canvas");return i.style.display="block",i}var Vp={},Ko=null;function ja(...i){let e="THREE."+i.shift();Ko?Ko("log",e,...i):console.log(e,...i)}function f0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=f0(i);let e="THREE."+i.shift();if(Ko)Ko("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=f0(i);let e="THREE."+i.shift();if(Ko)Ko("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kr(...i){let e=i.join(" ");e in Vp||(Vp[e]=!0,Ze(...i))}function d0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var p0={[Xc]:Xc,[Yc]:Jc,[Kc]:Kc,[Wo]:Zc,[qc]:qc,[Jc]:Yc,[jc]:jc,[Zc]:Wo},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wp=1234567,Ya=Math.PI/180,Vr=180/Math.PI;function us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Yf(i,e){return(i%e+e)%e}function Ex(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ax(i,e,t){return i!==e?(t-i)/(e-i):0}function Ka(i,e,t){return(1-t)*i+t*e}function Rx(i,e,t,n){return Ka(i,e,1-Math.exp(-t*n))}function Cx(i,e=1){return e-Math.abs(Yf(i,e*2)-e)}function Ix(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Px(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nx(i,e){return i+Math.random()*(e-i)}function Dx(i){return i*(.5-Math.random())}function Ux(i){i!==void 0&&(Wp=i);let e=Wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fx(i){return i*Ya}function Ox(i){return i*Vr}function Bx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array)return i;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jf(i,e){if(e.constructor===Float32Array)return i;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vs={DEG2RAD:Ya,RAD2DEG:Vr,generateUUID:us,clamp:pt,euclideanModulo:Yf,mapLinear:Ex,inverseLerp:Ax,lerp:Ka,damp:Rx,pingpong:Cx,smoothstep:Ix,smootherstep:Px,randInt:Lx,randFloat:Nx,randFloatSpread:Dx,seededRandom:Ux,degToRad:Fx,radToDeg:Ox,isPowerOfTwo:Bx,ceilPowerOfTwo:zx,floorPowerOfTwo:Kf,setQuaternionFromProperEuler:kx,normalize:Jf,denormalize:Zf},it=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*y;p<0&&(f=-f,d=-d,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);m=Math.sin(m*_)/M,a=Math.sin(a*_)/M,l=l*m+f*a,c=c*m+d*a,u=u*m+g*a,h=h*m+y*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+g*a,h=h*m+y*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new Z,Xp=new rn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],y=s[0],p=s[3],m=s[6],_=s[1],M=s[4],v=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*y+a*_+l*b,r[3]=o*p+a*M+l*S,r[6]=o*m+a*v+l*x,r[1]=c*y+u*_+h*b,r[4]=c*p+u*M+h*S,r[7]=c*m+u*v+h*x,r[2]=f*y+d*_+g*b,r[5]=f*p+d*M+g*S,r[8]=f*m+d*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new st,qp=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hx(){let i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Vo(s.r),s.g=Vo(s.g),s.b=Vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:Ja,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var ft=Hx();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Co,$c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Co===void 0&&(Co=Yo("canvas")),Co.width=e.width,Co.height=e.height;let s=Co.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Co}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gx=0,Zo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Vx=0,Xh=new Z,mn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,s=_i,r=en,o=$n,a=Mi,l=Qn,c=i.DEFAULT_ANISOTROPY,u=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=us(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Df;mn.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,b=(m+1)/2,S=(u+f)/4,x=(h+y)/4,w=(g+p)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Qc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$a=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eu=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,y,p)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Io.setFromMatrixColumn(e,0).length(),r=1/Io.setFromMatrixColumn(e,1).length(),o=1/Io.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wx,e,Xx)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),nr.crossVectors(n,ai),nr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),nr.crossVectors(n,ai)),nr.normalize(),_c.crossVectors(ai,nr),s[0]=nr.x,s[4]=_c.x,s[8]=ai.x,s[1]=nr.y,s[5]=_c.y,s[9]=ai.y,s[2]=nr.z,s[6]=_c.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],_=n[3],M=n[7],v=n[11],b=n[15],S=s[0],x=s[4],w=s[8],L=s[12],C=s[1],P=s[5],U=s[9],k=s[13],E=s[2],X=s[6],F=s[10],D=s[14],z=s[3],A=s[7],I=s[11],B=s[15];return r[0]=o*S+a*C+l*E+c*z,r[4]=o*x+a*P+l*X+c*A,r[8]=o*w+a*U+l*F+c*I,r[12]=o*L+a*k+l*D+c*B,r[1]=u*S+h*C+f*E+d*z,r[5]=u*x+h*P+f*X+d*A,r[9]=u*w+h*U+f*F+d*I,r[13]=u*L+h*k+f*D+d*B,r[2]=g*S+y*C+p*E+m*z,r[6]=g*x+y*P+p*X+m*A,r[10]=g*w+y*U+p*F+m*I,r[14]=g*L+y*k+p*D+m*B,r[3]=_*S+M*C+v*E+b*z,r[7]=_*x+M*P+v*X+b*A,r[11]=_*w+M*U+v*F+b*I,r[15]=_*L+M*k+v*D+b*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],p=e[11],m=e[15],_=l*d-c*f,M=a*d-c*h,v=a*f-l*h,b=o*d-c*u,S=o*f-l*u,x=o*h-a*u;return t*(y*_-p*M+m*v)-n*(g*_-p*b+m*S)+s*(g*M-y*b+m*x)-r*(g*v-y*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],p=e[14],m=e[15],_=t*a-n*o,M=t*l-s*o,v=t*c-r*o,b=n*l-s*a,S=n*c-r*a,x=s*c-r*l,w=u*y-h*g,L=u*p-f*g,C=u*m-d*g,P=h*p-f*y,U=h*m-d*y,k=f*m-d*p,E=_*k-M*U+v*P+b*C-S*L+x*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/E;return e[0]=(a*k-l*U+c*P)*X,e[1]=(s*U-n*k-r*P)*X,e[2]=(y*x-p*S+m*b)*X,e[3]=(f*S-h*x-d*b)*X,e[4]=(l*C-o*k-c*L)*X,e[5]=(t*k-s*C+r*L)*X,e[6]=(p*v-g*x-m*M)*X,e[7]=(u*x-f*v+d*M)*X,e[8]=(o*U-a*C+c*w)*X,e[9]=(n*C-t*U-r*w)*X,e[10]=(g*S-y*v+m*_)*X,e[11]=(h*v-u*S-d*_)*X,e[12]=(a*L-o*P-l*w)*X,e[13]=(t*P-n*L+s*w)*X,e[14]=(y*M-g*b-p*_)*X,e[15]=(u*b-h*M+f*_)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,y=o*u,p=o*h,m=a*h,_=l*c,M=l*u,v=l*h,b=n.x,S=n.y,x=n.z;return s[0]=(1-(y+m))*b,s[1]=(d+v)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+M)*x,s[9]=(p-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Io.set(s[0],s[1],s[2]).length(),a=Io.set(s[4],s[5],s[6]).length(),l=Io.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,u=1/a,h=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,t.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=yi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===yi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===qo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===yi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===qo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Io=new Z,Li=new tt,Wx=new Z(0,0,0),Xx=new Z(1,1,1),nr=new Z,_c=new Z,ai=new Z,Kp=new tt,Zp=new rn,ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qx=0,Jp=new Z,Po=new rn,Ss=new tt,yc=new Z,Ba=new Z,Yx=new Z,Kx=new rn,jp=new Z(1,0,0),$p=new Z(0,1,0),Qp=new Z(0,0,1),em={type:"added"},Zx={type:"removed"},Lo={type:"childadded",child:null},qh={type:"childremoved",child:null},St=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new ui,n=new rn,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new st}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.multiply(Po),this}rotateOnWorldAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.premultiply(Po),this}rotateX(e){return this.rotateOnAxis(jp,e)}rotateY(e){return this.rotateOnAxis($p,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jp,e)}translateY(e){return this.translateOnAxis($p,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yc.copy(e):yc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Ba,yc,this.up):Ss.lookAt(yc,Ba,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Po.setFromRotationMatrix(Ss),this.quaternion.premultiply(Po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zx),qh.child=e,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,Yx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Kx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new Z(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},vc={h:0,s:0,l:0};function Yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Yf(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yh(o,r,e+1/3),this.g=Yh(o,r,e),this.b=Yh(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=m0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return ft.workingToColorSpace(Fn.copy(this),e),Math.round(pt(Fn.r*255,0,255))*65536+Math.round(pt(Fn.g*255,0,255))*256+Math.round(pt(Fn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=sn){ft.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(vc);let n=Ka(ir.h,vc.h,t),s=Ka(ir.s,vc.s,t),r=Ka(ir.l,vc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Be;Be.NAMES=m0;var el=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},tl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cr=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new Z,ws=new Z,Kh=new Z,Ts=new Z,No=new Z,Do=new Z,tm=new Z,Zh=new Z,Jh=new Z,jh=new Z,$h=new Pt,Qh=new Pt,ef=new Pt,lr=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ni.subVectors(s,t),ws.subVectors(n,t),Kh.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(ws),l=Ni.dot(Kh),c=ws.dot(ws),u=ws.dot(Kh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $h.setScalar(0),Qh.setScalar(0),ef.setScalar(0),$h.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,n),ef.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($h,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(ef,r.z),o}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),ws.subVectors(e,t),Ni.cross(ws).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Ni.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;No.subVectors(s,n),Do.subVectors(r,n),Zh.subVectors(e,n);let l=No.dot(Zh),c=Do.dot(Zh);if(l<=0&&c<=0)return t.copy(n);Jh.subVectors(e,s);let u=No.dot(Jh),h=Do.dot(Jh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(No,o);jh.subVectors(e,r);let d=No.dot(jh),g=Do.dot(jh);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Do,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return tm.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(tm,a);let m=1/(p+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(No,o).addScaledVector(Do,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mc.copy(n.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),bc.subVectors(this.max,za),Uo.subVectors(e.a,za),Fo.subVectors(e.b,za),Oo.subVectors(e.c,za),sr.subVectors(Fo,Uo),rr.subVectors(Oo,Fo),Dr.subVectors(Uo,Oo);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Dr.z,Dr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Dr.z,0,-Dr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Dr.y,Dr.x,0];return!tf(t,Uo,Fo,Oo,bc)||(t=[1,0,0,0,1,0,0,0,1],!tf(t,Uo,Fo,Oo,bc))?!1:(Sc.crossVectors(sr,rr),t=[Sc.x,Sc.y,Sc.z],tf(t,Uo,Fo,Oo,bc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Di=new Z,Mc=new qn,Uo=new Z,Fo=new Z,Oo=new Z,sr=new Z,rr=new Z,Dr=new Z,za=new Z,bc=new Z,Sc=new Z,Ur=new Z;function tf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ur.fromArray(i,r);let a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),c=t.dot(Ur),u=n.dot(Ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var hn=new Z,wc=new it,jx=0,on=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jf(e,this.array)}};var nl=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var il=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},$x=new qn,ka=new Z,nf=new Z,Jn=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$x.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(nf)),this.expandByPoint(ka.copy(e.center).sub(nf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qx=0,xi=new tt,sf=new St,Bo=new Z,li=new qn,Ha=new qn,bn=new Z,wt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wx(e)?il:nl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return sf.lookAt(e),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bo).negate(),this.translate(Bo.x,Bo.y,Bo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(li.min,Ha.min),li.expandByPoint(bn),bn.addVectors(li.max,Ha.max),li.expandByPoint(bn)):(li.expandByPoint(Ha.min),li.expandByPoint(Ha.max))}li.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bn.fromBufferAttribute(a,c),l&&(Bo.fromBufferAttribute(e,c),bn.add(Bo)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new Z,l[L]=new Z;let u=new Z,h=new Z,f=new Z,d=new it,g=new it,y=new it,p=new Z,m=new Z;function _(L,C,P){c[L]=c[C]=c[P]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,P),h.sub(u),f.sub(u),g.sub(d),y.sub(d);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(U),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(U),a[L].add(p),a[C].add(p),a[P].add(p),l[L].add(m),l[C].add(m),l[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,C=M.length;L<C;++L){let P=M[L],U=P.start,k=P.count;for(let E=U,X=U+k;E<X;E+=3)_(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let v=new Z,b=new Z,S=new Z,x=new Z;function w(L){S.fromBufferAttribute(s,L),x.copy(S);let C=a[L];v.copy(C),v.sub(S.multiplyScalar(S.dot(C))).normalize(),b.crossVectors(x,C);let U=b.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,U)}for(let L=0,C=n.count;L<C;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,h=new Z;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new on(f,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xf,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new Z,rs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jf(e,this.data.array)}},rf=new Z,e_=new Z,t_=new st,Ui=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rf.subVectors(n,t).cross(e_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(rf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t_.getNormalMatrix(e),s=this.coplanarPoint(rf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n_=0,On=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=us(),this.name="",this.type="Material",this.blending=ra,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=Ef,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var As=new Z,of=new Z,Tc=new Z,Ec=new Z,Wr=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){of.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ec.copy(this.origin).sub(of);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tc),a=Ec.dot(this.direction),l=-Ec.dot(Tc),c=Ec.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(of).addScaledVector(Tc,f),d}intersectSphere(e,t){if(e.radius<0)return null;As.subVectors(e.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,y=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,w,L,C,P,U,k,E,X,F,D,z;if(v>=b&&v>=S?(L=l,U=h,X=g,z=m,l>=0?(x=c,w=u,C=f,P=d,k=y,E=p,F=_,D=M):(x=u,w=c,C=d,P=f,k=p,E=y,F=M,D=_)):b>=S?(L=c,U=f,X=y,z=_,c>=0?(x=u,w=l,C=d,P=h,k=p,E=g,F=M,D=m):(x=l,w=u,C=h,P=d,k=g,E=p,F=m,D=M)):(L=u,U=d,X=p,z=M,u>=0?(x=l,w=c,C=h,P=f,k=g,E=y,F=m,D=_):(x=c,w=l,C=f,P=h,k=y,E=g,F=_,D=m)),L===0)return null;let A=x/L,I=w/L,B=1/L,K=C-A*U,le=P-I*U,V=k-A*X,ce=E-I*X,oe=F-A*z,ge=D-I*z,se=oe*ce-ge*V,we=K*ge-le*oe,Ve=V*le-ce*K;if(s){if(se<0||we<0||Ve<0)return null}else if((se<0||we<0||Ve<0)&&(se>0||we>0||Ve>0))return null;let ae=se+we+Ve;if(ae===0)return null;let ve=B*(se*U+we*X+Ve*z);return(ae>0?ve<0:ve>0)?null:this.at(ve/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},im=new tt,Fr=new Wr,Ac=new Jn,sm=new Z,Rc=new Z,Cc=new Z,Ic=new Z,af=new Z,Pc=new Z,rm=new Z,Lc=new Z,_t=class extends St{constructor(e=new wt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Pc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(af.fromBufferAttribute(h,e),o?Pc.addScaledVector(af,u):Pc.addScaledVector(af.sub(t),u))}t.add(Pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(Ac.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Ac,sm)===null||Fr.origin.distanceToSquared(sm)>(e.far-e.near)**2))&&(im.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(im),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let S=a.getX(v),x=a.getX(v+1),w=a.getX(v+2);s=Nc(this,m,e,n,c,u,h,S,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Nc(this,o,e,n,c,u,h,_,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let S=v,x=v+1,w=v+2;s=Nc(this,m,e,n,c,u,h,S,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=p,M=p+1,v=p+2;s=Nc(this,o,e,n,c,u,h,_,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function i_(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lc);return c<t.near||c>t.far?null:{distance:c,point:Lc.clone(),object:i}}function Nc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Rc),i.getVertexPosition(l,Cc),i.getVertexPosition(c,Ic);let u=i_(i,e,t,n,Rc,Cc,Ic,rm);if(u){let h=new Z;lr.getBarycoord(rm,Rc,Cc,Ic,h),s&&(u.uv=lr.getInterpolatedAttribute(s,a,l,c,h,new it)),r&&(u.uv1=lr.getInterpolatedAttribute(r,a,l,c,h,new it)),o&&(u.normal=lr.getInterpolatedAttribute(o,a,l,c,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Z,materialIndex:0};lr.getNormal(Rc,Cc,Ic,f.normal),u.face=f,u.barycoord=h}return u}var Ga=new Pt,om=new Pt,am=new Pt,s_=new Pt,lm=new tt,Dc=new Z,lf=new Jn,cm=new tt,cf=new Wr,sl=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dc),this.boundingSphere.expandByPoint(Dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lf.copy(this.boundingSphere),lf.applyMatrix4(s),e.ray.intersectsSphere(lf)!==!1&&(cm.copy(s).invert(),cf.copy(e.ray).applyMatrix4(cm),!(this.boundingBox!==null&&cf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$m?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;om.fromBufferAttribute(s.attributes.skinIndex,e),am.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ga.copy(t),t.set(0,0,0,0)):(Ga.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=am.getComponent(r);if(o!==0){let a=om.getComponent(r);lm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(s_.copy(Ga).applyMatrix4(lm),o)}}return t.isVector4&&(t.w=Ga.w),t.applyMatrix4(this.bindMatrixInverse)}},jo=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ls=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=an,u=an,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},um=new tt,r_=new tt,rl=class i{constructor(e=[],t=[]){this.uuid=us(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:r_;um.multiplyMatrices(a,t[r]),um.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ls(t,e,e,Mi,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new jo),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ns=class extends on{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zo=new tt,hm=new tt,Uc=[],fm=new qn,o_=new tt,Va=new _t,Wa=new Jn,Sn=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zo),fm.copy(e.boundingBox).applyMatrix4(zo),this.boundingBox.union(fm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zo),Wa.copy(e.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(n),e.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zo),hm.multiplyMatrices(n,zo),Va.matrixWorld=hm,Va.raycast(e,Uc);for(let o=0,a=Uc.length;o<a;o++){let l=Uc[o];l.instanceId=r,l.object=this,t.push(l)}Uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(s*this.count),s,this.count,Su,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Or=new Jn,a_=new it(.5,.5),Fc=new Z,ur=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],y=r[9],p=r[10],m=r[11],_=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,m-g,b-_).normalize(),s[1].setComponents(c+o,d+u,m+g,b+_).normalize(),s[2].setComponents(c+a,d+h,m+y,b+M).normalize(),s[3].setComponents(c-a,d-h,m-y,b-M).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,m-p,b-v).normalize();else if(s[4].setComponents(c-l,d-f,m-p,b-v).normalize(),t===yi)s[5].setComponents(c+l,d+f,m+p,b+v).normalize();else if(t===qo)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=a_.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fc.x=s.normal.x>0?e.max.x:e.min.x,Fc.y=s.normal.y>0?e.max.y:e.min.y,Fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dm=new tt,tu=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];dm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ur),n[s].setFromProjectionMatrix(dm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ur),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $o=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nu=new Z,iu=new Z,pm=new tt,Xa=new Wr,Oc=new Jn,uf=new Z,mm=new Z,Xr=class extends St{constructor(e=new wt,t=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nu.fromBufferAttribute(t,s-1),iu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nu.distanceTo(iu);e.setAttribute("lineDistance",new Qe(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;pm.copy(s).invert(),Xa.copy(e.ray).applyMatrix4(pm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,p=g-1;y<p;y+=c){let m=u.getX(y),_=u.getX(y+1),M=Bc(this,e,Xa,l,m,_,y);M&&t.push(M)}if(this.isLineLoop){let y=u.getX(g-1),p=u.getX(d),m=Bc(this,e,Xa,l,y,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,p=g-1;y<p;y+=c){let m=Bc(this,e,Xa,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Bc(this,e,Xa,l,g-1,d,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(nu.fromBufferAttribute(a,s),iu.fromBufferAttribute(a,r),t.distanceSqToSegment(nu,iu,uf,mm)>n)return;uf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uf);if(!(c<e.near||c>e.far))return{distance:c,point:mm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gm=new Z,xm=new Z,ol=class extends Xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gm.fromBufferAttribute(t,s),xm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gm.distanceTo(xm);e.setAttribute("lineDistance",new Qe(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},al=class extends Xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qo=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_m=new tt,mf=new Wr,zc=new Jn,kc=new Z,ll=class extends St{constructor(e=new wt,t=new Qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(s),zc.radius+=r,e.ray.intersectsSphere(zc)===!1)return;_m.copy(s).invert(),mf.copy(e.ray).applyMatrix4(_m);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let p=c.getX(g);kc.fromBufferAttribute(h,p),ym(kc,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,y=d;g<y;g++)kc.fromBufferAttribute(h,g),ym(kc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ym(i,e,t,n,s,r,o){let a=mf.distanceSqToPoint(i);if(a<t){let l=new Z;mf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var cl=class extends mn{constructor(e=[],t=eo,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qr=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends mn{constructor(e,t,n=ki,s,r,o,a=an,l=an,c,u=Is,h=1){if(u!==Is&&u!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ul=class extends Ds{constructor(e,t=ki,n=eo,s,r,o=an,a=an,l,c=Is){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hl=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ea=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function g(y,p,m,_,M,v,b,S,x,w,L){let C=v/x,P=b/w,U=v/2,k=b/2,E=S/2,X=x+1,F=w+1,D=0,z=0,A=new Z;for(let I=0;I<F;I++){let B=I*P-k;for(let K=0;K<X;K++){let le=K*C-U;A[y]=le*_,A[p]=B*M,A[m]=E,c.push(A.x,A.y,A.z),A[y]=0,A[p]=0,A[m]=S>0?1:-1,u.push(A.x,A.y,A.z),h.push(K/x),h.push(1-I/w),D+=1}}for(let I=0;I<w;I++)for(let B=0;B<x;B++){let K=f+B+X*I,le=f+B+X*(I+1),V=f+(B+1)+X*(I+1),ce=f+(B+1)+X*I;l.push(K,le,ce),l.push(le,V,ce),z+=6}a.addGroup(d,z,L),d+=z,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bi=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,y=[],p=n/2,m=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function _(){let v=new Z,b=new Z,S=0,x=(t-e)/n;for(let w=0;w<=r;w++){let L=[],C=w/r,P=C*(t-e)+e;for(let U=0;U<=s;U++){let k=U/s,E=k*l+a,X=Math.sin(E),F=Math.cos(E);b.x=P*X,b.y=-C*n+p,b.z=P*F,h.push(b.x,b.y,b.z),v.set(X,x,F).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-C),L.push(g++)}y.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let C=y[L][w],P=y[L+1][w],U=y[L+1][w+1],k=y[L][w+1];(e>0||L!==0)&&(u.push(C,P,k),S+=3),(t>0||L!==r-1)&&(u.push(P,U,k),S+=3)}c.addGroup(m,S,0),m+=S}function M(v){let b=g,S=new it,x=new Z,w=0,L=v===!0?e:t,C=v===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let E=U/s*l+a,X=Math.cos(E),F=Math.sin(E);x.x=L*F,x.y=p*C,x.z=L*X,h.push(x.x,x.y,x.z),f.push(0,C,0),S.x=X*.5+.5,S.y=F*.5*C+.5,d.push(S.x,S.y),g++}for(let U=0;U<s;U++){let k=b+U,E=P+U;v===!0?u.push(E,E+1,k):u.push(E+1,E,k),w+=3}c.addGroup(m,w,v===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var su=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new Z,v=new Z,b=new Z;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],v),d(t[S+2],b),l(M,v,b,_)}function l(_,M,v,b){let S=b+1,x=[];for(let w=0;w<=S;w++){x[w]=[];let L=_.clone().lerp(v,w/S),C=M.clone().lerp(v,w/S),P=S-w;for(let U=0;U<=P;U++)U===0&&w===S?x[w][U]=L:x[w][U]=L.clone().lerp(C,U/P)}for(let w=0;w<S;w++)for(let L=0;L<2*(S-w)-1;L++){let C=Math.floor(L/2);L%2===0?(f(x[w][C+1]),f(x[w+1][C]),f(x[w][C])):(f(x[w][C+1]),f(x[w+1][C+1]),f(x[w+1][C]))}}function c(_){let M=new Z;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let _=new Z;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=p(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;o.push(v,1-b)}g(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],b=o[_+4],S=Math.max(M,v,b),x=Math.min(M,v,b);S>.9&&x<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let _=new Z,M=new Z,v=new Z,b=new Z,S=new it,x=new it,w=new it;for(let L=0,C=0;L<r.length;L+=9,C+=6){_.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),S.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),b.copy(_).add(M).add(v).divideScalar(3);let P=p(b);y(S,C+0,_,P),y(x,C+2,M,P),y(w,C+4,v,P)}}function y(_,M,v,b){b<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=b/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var hr=class i extends su{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var vi=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let _=m*f-o;for(let M=0;M<c;M++){let v=M*h-r;g.push(v,-_,0),y.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let M=_+c*m,v=_+c*(m+1),b=_+1+c*(m+1),S=_+1+c*m;d.push(M,v,S),d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(y,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fl=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new Z,g=new it;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let _=m+p,M=_,v=_+n+1,b=_+n+2,S=_+1;a.push(M,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fr=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new Z,f=new Z,d=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let _=[],M=m/n,v=o+M*a,b=e*Math.cos(v),S=Math.sqrt(e*e-b*b),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let L=w/t,C=s+L*r;h.x=-S*Math.cos(C),h.y=b,h.z=S*Math.sin(C),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(L+x,1-M),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let M=u[m][_+1],v=u[m][_],b=u[m+1][_],S=u[m+1][_+1];(m!==0||o>0)&&d.push(M,v,S),(m!==n-1||l<Math.PI)&&d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(y,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function io(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vm(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=io(i[t]);for(let s in n)e[s]=n[s]}return e}function vm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function l_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var g0={clone:io,merge:Bn},c_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c_,this.fragmentShader=u_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=l_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ru=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yr=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends Yr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dl=class extends On{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cn=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ou=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},au=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function h_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function f_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lu=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Br,endingEnd:Br}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zr:r=e,a=2*t-n;break;case Za:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zr:o=e,l=2*n-t;break;case Za:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,_=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*y+.5*g,v=d*p-d*y;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+_*o[c+b]+M*o[l+b]+v*o[h+b];return r}},pl=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},cu=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},uu=class extends os{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let y=o[c+g],p=o[l+g],m=d*f+g*2,_=h[m],M=h[m+1],v=e*f+g*2,b=u[v],S=u[v+1],x=p_(n,t,_,b,s);r[g]=x0(x,y,M,S,p)}return r}};function x0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function d_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function p_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=x0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=d_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qa(e.settings)&&(n.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break;case pf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return pf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qa(this.settings)&&(bm(this.settings.inTangents,e),bm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qa(this.settings)&&(Sm(this.settings.inTangents,e),Sm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Tx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Gr;var Us=class extends jn{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Hr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};ml.prototype.ValueTypeName="color";var Fs=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Fs.prototype.ValueTypeName="number";var hu=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Os=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hu(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends jn{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Hr;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};dr.prototype.ValueTypeName="vector";var Kr=class{constructor(e="",t=-1,n=[],s=ih){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=us(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(g_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=h_(l);l=Mm(l,1,u),c=Mm(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Fs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function m_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fs;case"vector":case"vector2":case"vector3":case"vector4":return dr;case"color":return ml;case"quaternion":return Os;case"bool":case"boolean":return Us;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function g_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=m_(i.type);if(i.times===void 0){let n=[],s=[];f_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),qa(i.settings)&&(t.settings={inTangents:ar(i.settings.inTangents,Float32Array),outTangents:ar(i.settings.outTangents,Float32Array)}),t}var ss={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(wm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!wm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_0=new fu,as=class{constructor(e){this.manager=e!==void 0?e:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs={},gf=class extends Error{constructor(e,t){super(e),this.response=t}},ta=class extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ss.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Rs[e]!==void 0){Rs[e].push({onLoad:t,onProgress:n,onError:s});return}Rs[e]=[],Rs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Rs[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,y=0,p=new ReadableStream({start(m){_();function _(){h.read().then(({done:M,value:v})=>{if(M)m.close();else{y+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let S=0,x=u.length;S<x;S++){let w=u[S];w.onProgress&&w.onProgress(b)}m.enqueue(v),_()}},M=>{m.error(M)})}}});return new Response(p)}else throw new gf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ss.add(`file:${e}`,c);let u=Rs[e];delete Rs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Rs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Rs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ko=new WeakMap,du=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ss.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ko.get(o);h===void 0&&(h=[],ko.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Yo("img");function l(){u(),t&&t(this);let h=ko.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ko.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ss.remove(`image:${e}`);let f=ko.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}ko.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ss.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var gl=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new mn,o=new du(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zr=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jr=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hf=new tt,Tm=new Z,Em=new Z,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tm),Em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Em),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hc=new Z,Gc=new rn,is=new Z,xl=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,Gc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Gc,is.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hc,Gc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Gc,is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},or=new Z,Am=new it,Rm=new it,pn=class extends xl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Am,Rm),t.subVectors(Rm,Am)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xf=class extends na{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_l=class extends Zr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_f=class extends na{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},yl=class extends Zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends xl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yf=class extends na{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ks=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},vl=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ff=new WeakMap,Ml=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ss.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ff.has(o)===!0?(s&&s(ff.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ss.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ff.set(l,c),ss.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ss.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ho=-90,Go=1,ia=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Ho,Go,e,t);s.layers=this.layers,this.add(s);let r=new pn(Ho,Go,e,t);r.layers=this.layers,this.add(r);let o=new pn(Ho,Go,e,t);o.layers=this.layers,this.add(o);let a=new pn(Ho,Go,e,t);a.layers=this.layers,this.add(a);let l=new pn(Ho,Go,e,t);l.layers=this.layers,this.add(l);let c=new pn(Ho,Go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pu=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){rn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;rn.multiplyQuaternionsFlat(e,o,e,t,e,n),rn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},$f="\\[\\]\\.:\\/",x_=new RegExp("["+$f+"]","g"),Qf="[^"+$f+"]",__="[^"+$f.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",Qf),v_=/(WCOD+)?/.source.replace("WCOD",__),M_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),S_=new RegExp("^"+y_+v_+M_+b_+"$"),w_=["material","materials","bones","map"],vf=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x_,"")}static parseTrackName(e){let t=S_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=vf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Br,endingEnd:Br};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=e0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case n0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ih:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===t0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Qm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=zr,s.endingEnd=zr):(e?s.endingStart=this.zeroSlopeAtStart?zr:Br:s.endingStart=Za,t?s.endingEnd=this.zeroSlopeAtEnd?zr:Br:s.endingEnd=Za)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},T_=new Float32Array(1),bl=class extends Oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;g=new mu(Bt.create(n,d,y),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new pl(new Float32Array(2),new Float32Array(2),1,T_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Kr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ih),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new gu(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Kr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Sl=class extends Ps{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Mf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ed(i,e,t,n){let s=E_(n);switch(t){case zf:return i*e;case Su:return i*e/s.components*s.byteLength;case wu:return i*e/s.components*s.byteLength;case pr:return i*e*2/s.components*s.byteLength;case Tu:return i*e*2/s.components*s.byteLength;case kf:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case Eu:return i*e*4/s.components*s.byteLength;case El:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ru:case Iu:return Math.max(i,16)*Math.max(e,8)/4;case Au:case Cu:return Math.max(i,8)*Math.max(e,8)/2;case Pu:case Lu:case Du:case Uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nu:case Il:case Fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ku:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ku:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ju:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ju:case $u:case Qu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eh:case th:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pl:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E_(i){switch(i){case Qn:case Uf:return{byteLength:1,components:1};case la:case Ff:case Hi:return{byteLength:2,components:1};case Mu:case bu:return{byteLength:2,components:4};case ki:case vu:case hi:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function k0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function R_(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I_=`#ifdef USE_ALPHAHASH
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
#endif`,P_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G_=`#ifdef USE_IRIDESCENCE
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
#endif`,V_=`#ifdef USE_BUMPMAP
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s1="gl_FragColor = linearToOutputTexel( gl_FragColor );",r1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,v1=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,E1=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,A1=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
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
#endif`,V1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,My=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,by=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Oy=`#define DISTANCE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`uniform float scale;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define LAMBERT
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define MATCAP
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
}`,Ky=`#define NORMAL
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
}`,Zy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,jy=`#define PHONG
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
}`,$y=`#define STANDARD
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
}`,Qy=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,tv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:C_,alphahash_pars_fragment:I_,alphamap_fragment:P_,alphamap_pars_fragment:L_,alphatest_fragment:N_,alphatest_pars_fragment:D_,aomap_fragment:U_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:k_,bsdfs:H_,iridescence_fragment:G_,bumpmap_pars_fragment:V_,clipping_planes_fragment:W_,clipping_planes_pars_fragment:X_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:Y_,color_fragment:K_,color_pars_fragment:Z_,color_pars_vertex:J_,color_vertex:j_,common:$_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:e1,displacementmap_vertex:t1,emissivemap_fragment:n1,emissivemap_pars_fragment:i1,colorspace_fragment:s1,colorspace_pars_fragment:r1,envmap_fragment:o1,envmap_common_pars_fragment:a1,envmap_pars_fragment:l1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:v1,envmap_vertex:u1,fog_vertex:h1,fog_pars_vertex:f1,fog_fragment:d1,fog_pars_fragment:p1,gradientmap_pars_fragment:m1,lightmap_pars_fragment:g1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:_1,lights_pars_begin:y1,lights_toon_fragment:M1,lights_toon_pars_fragment:b1,lights_phong_fragment:S1,lights_phong_pars_fragment:w1,lights_physical_fragment:T1,lights_physical_pars_fragment:E1,lights_fragment_begin:A1,lights_fragment_maps:R1,lights_fragment_end:C1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:P1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:D1,map_fragment:U1,map_pars_fragment:F1,map_particle_fragment:O1,map_particle_pars_fragment:B1,metalnessmap_fragment:z1,metalnessmap_pars_fragment:k1,morphinstance_vertex:H1,morphcolor_vertex:G1,morphnormal_vertex:V1,morphtarget_pars_vertex:W1,morphtarget_vertex:X1,normal_fragment_begin:q1,normal_fragment_maps:Y1,normal_pars_fragment:K1,normal_pars_vertex:Z1,normal_vertex:J1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:ey,iridescence_pars_fragment:ty,opaque_fragment:ny,packing:iy,premultiplied_alpha_fragment:sy,project_vertex:ry,dithering_fragment:oy,dithering_pars_fragment:ay,roughnessmap_fragment:ly,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:uy,shadowmap_pars_vertex:hy,shadowmap_vertex:fy,shadowmask_pars_fragment:dy,skinbase_vertex:py,skinning_pars_vertex:my,skinning_vertex:gy,skinnormal_vertex:xy,specularmap_fragment:_y,specularmap_pars_fragment:yy,tonemapping_fragment:vy,tonemapping_pars_fragment:My,transmission_fragment:by,transmission_pars_fragment:Sy,uv_pars_fragment:wy,uv_pars_vertex:Ty,uv_vertex:Ey,worldpos_vertex:Ay,background_vert:Ry,background_frag:Cy,backgroundCube_vert:Iy,backgroundCube_frag:Py,cube_vert:Ly,cube_frag:Ny,depth_vert:Dy,depth_frag:Uy,distance_vert:Fy,distance_frag:Oy,equirect_vert:By,equirect_frag:zy,linedashed_vert:ky,linedashed_frag:Hy,meshbasic_vert:Gy,meshbasic_frag:Vy,meshlambert_vert:Wy,meshlambert_frag:Xy,meshmatcap_vert:qy,meshmatcap_frag:Yy,meshnormal_vert:Ky,meshnormal_frag:Zy,meshphong_vert:Jy,meshphong_frag:jy,meshphysical_vert:$y,meshphysical_frag:Qy,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:sv,shadow_frag:rv,sprite_vert:ov,sprite_frag:av},Ge={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},fs={basic:{uniforms:Bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Bn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Bn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Bn([Ge.points,Ge.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Bn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Bn([Ge.common,Ge.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Bn([Ge.sprite,Ge.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Bn([Ge.common,Ge.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Bn([Ge.lights,Ge.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fs.physical={uniforms:Bn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var rh={r:0,b:0,g:0},lv=new tt,H0=new st;H0.set(-1,0,0,0,1,0,0,0,1);function cv(i,e,t,n,s,r){let o=new Be(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=e.get(M,v)}return M}function g(_){let M=!1,v=d(_);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,M){let v=d(M);v&&v.isCubeTexture?(c===void 0&&(c=new _t(new ea(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:io(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(H0),c.material.toneMapped=ft.getTransfer(v.colorSpace)!==Nt,(u!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _t(new vi(2,2),new Yn({name:"BackgroundMaterial",uniforms:io(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,M){_.getRGB(rh,jf(i)),t.buffers.color.setClear(rh.r,rh.g,rh.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:y,dispose:m}}function uv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,U,k,E,X){let F=!1,D=h(P,E,k,U);r!==D&&(r=D,c(r.object)),F=d(P,E,k,X),F&&g(P,E,k,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(P,U,k,E),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,k,E){let X=E.wireframe===!0,F=n[U.id];F===void 0&&(F={},n[U.id]=F);let D=P.isInstancedMesh===!0?P.id:0,z=F[D];z===void 0&&(z={},F[D]=z);let A=z[k.id];A===void 0&&(A={},z[k.id]=A);let I=A[X];return I===void 0&&(I=f(l()),A[X]=I),I}function f(P){let U=[],k=[],E=[];for(let X=0;X<t;X++)U[X]=0,k[X]=0,E[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:E,object:P,attributes:{},index:null}}function d(P,U,k,E){let X=r.attributes,F=U.attributes,D=0,z=k.getAttributes();for(let A in z)if(z[A].location>=0){let B=X[A],K=F[A];if(K===void 0&&(A==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),A==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),B===void 0||B.attribute!==K||K&&B.data!==K.data)return!0;D++}return r.attributesNum!==D||r.index!==E}function g(P,U,k,E){let X={},F=U.attributes,D=0,z=k.getAttributes();for(let A in z)if(z[A].location>=0){let B=F[A];B===void 0&&(A==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),A==="instanceColor"&&P.instanceColor&&(B=P.instanceColor));let K={};K.attribute=B,B&&B.data&&(K.data=B.data),X[A]=K,D++}r.attributes=X,r.attributesNum=D,r.index=E}function y(){let P=r.newAttributes;for(let U=0,k=P.length;U<k;U++)P[U]=0}function p(P){m(P,0)}function m(P,U){let k=r.newAttributes,E=r.enabledAttributes,X=r.attributeDivisors;k[P]=1,E[P]===0&&(i.enableVertexAttribArray(P),E[P]=1),X[P]!==U&&(i.vertexAttribDivisor(P,U),X[P]=U)}function _(){let P=r.newAttributes,U=r.enabledAttributes;for(let k=0,E=U.length;k<E;k++)U[k]!==P[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function M(P,U,k,E,X,F,D){D===!0?i.vertexAttribIPointer(P,U,k,X,F):i.vertexAttribPointer(P,U,k,E,X,F)}function v(P,U,k,E){y();let X=E.attributes,F=k.getAttributes(),D=U.defaultAttributeValues;for(let z in F){let A=F[z];if(A.location>=0){let I=X[z];if(I===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(I=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(I=P.instanceColor)),I!==void 0){let B=I.normalized,K=I.itemSize,le=e.get(I);if(le===void 0)continue;let V=le.buffer,ce=le.type,oe=le.bytesPerElement,ge=ce===i.INT||ce===i.UNSIGNED_INT||I.gpuType===vu;if(I.isInterleavedBufferAttribute){let se=I.data,we=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Ve=I.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ae=0;ae<A.locationSize;ae++)m(A.location+ae,se.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ae=0;ae<A.locationSize;ae++)p(A.location+ae);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ae=0;ae<A.locationSize;ae++)M(A.location+ae,K/A.locationSize,ce,B,we*oe,(Ve+K/A.locationSize*ae)*oe,ge)}else{if(I.isInstancedBufferAttribute){for(let se=0;se<A.locationSize;se++)m(A.location+se,I.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let se=0;se<A.locationSize;se++)p(A.location+se);i.bindBuffer(i.ARRAY_BUFFER,V);for(let se=0;se<A.locationSize;se++)M(A.location+se,K/A.locationSize,ce,B,K*oe,K/A.locationSize*se*oe,ge)}}else if(D!==void 0){let B=D[z];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(A.location,B);break;case 3:i.vertexAttrib3fv(A.location,B);break;case 4:i.vertexAttrib4fv(A.location,B);break;default:i.vertexAttrib1fv(A.location,B)}}}}_()}function b(){L();for(let P in n){let U=n[P];for(let k in U){let E=U[k];for(let X in E){let F=E[X];for(let D in F)u(F[D].object),delete F[D];delete E[X]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let k in U){let E=U[k];for(let X in E){let F=E[X];for(let D in F)u(F[D].object),delete F[D];delete E[X]}}delete n[P.id]}function x(P){for(let U in n){let k=n[U];for(let E in k){let X=k[E];if(X[P.id]===void 0)continue;let F=X[P.id];for(let D in F)u(F[D].object),delete F[D];delete X[P.id]}}}function w(P){for(let U in n){let k=n[U],E=P.isInstancedMesh===!0?P.id:0,X=k[E];if(X!==void 0){for(let F in X){let D=X[F];for(let z in D)u(D[z].object),delete D[z];delete X[F]}delete k[E],Object.keys(k).length===0&&delete n[U]}}}function L(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function hv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==hi&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:S}}function dv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ui,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let _=r?0:n,M=_*4,v=m.clippingState||null;l.value=v,v=u(g,f,M,d);for(let b=0;b!==M;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Ul=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ea(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:$r});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=en),new ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},y0=256,pv=3,mv=20,G0=256,V0=16,gv=3,xv=new Z,_v=new Be,ah=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new _t(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=xv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(_v));let p=new ia(n,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(y0,Kf(e))}_fromTexture(e,t){e.mapping===eo||e.mapping===oa?this._setSize(e.image.length===0?y0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=v0(e,!1,!1),n=Math.log2(e)-pv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=v0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===eo||e.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=M0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yv(),this._integrationMaterial=vv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/V0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-gv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(G0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function v0(i,e,t){return new Ul(i,{minFilter:$n,generateMipmaps:e,type:Hi,colorSpace:Xn,depthBuffer:t})}function Fl(i,e,t){return new Yn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:gn,blending:$r,depthTest:!1,depthWrite:!1})}function yv(){return Fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function vv(){return Fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V0}},`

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
	`)}function Mv(){return Fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mv}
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
	`)}function M0(){return Fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function b0(){return Fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xu||d===_u)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Ul(g.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===xu||d===_u,y=d===eo||d===oa;if(g||y){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ah(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new ah(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===xu?f.mapping=eo:d===_u&&(f.mapping=oa),f}function l(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Sv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kr("WebGLRenderer: "+n+" extension not supported."),s}}}function wv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function h(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=y!==null?y.array.length:p.array.length/3-1,M=p.count>=65535?il:nl,v=new M(Math.ceil(_/3)*6,1),b=v.array;if(y!==null){let x=y.array;m=y.version;for(let w=0,L=0;w<_;w+=3){let C=x[w+0],P=x[w+1],U=x[w+2];b[L++]=C,b[L++]=P,b[L++]=P,b[L++]=U,b[L++]=U,b[L++]=C}}else{m=p.version;for(let x=0,w=0;x<_;x+=3){let L=x+0,C=x+1,P=x+2;b[w++]=L,b[w++]=C,b[w++]=C,b[w++]=P,b[w++]=P,b[w++]=L}}v.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,v)}function f(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Tv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ev(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Av(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*h),x=new $a(S,v,b,h);x.type=hi,x.needsUpdate=!0;let w=M*4;for(let C=0;C<h;C++){let P=p[C],U=m[C],k=_[C],E=v*b*4*C;for(let X=0;X<P.count;X++){let F=X*w;d===!0&&(s.fromBufferAttribute(P,X),S[E+F+0]=s.x,S[E+F+1]=s.y,S[E+F+2]=s.z,S[E+F+3]=0),g===!0&&(s.fromBufferAttribute(U,X),S[E+F+4]=s.x,S[E+F+5]=s.y,S[E+F+6]=s.z,S[E+F+7]=0),y===!0&&(s.fromBufferAttribute(k,X),S[E+F+8]=s.x,S[E+F+9]=s.y,S[E+F+10]=s.z,S[E+F+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new it(v,b)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Cv={[Af]:"LINEAR_TONE_MAPPING",[Rf]:"REINHARD_TONE_MAPPING",[Cf]:"CINEON_TONE_MAPPING",[If]:"ACES_FILMIC_TONE_MAPPING",[Lf]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[Pf]:"CUSTOM_TONE_MAPPING"};function Iv(i,e,t,n,s,r){let o=new ci(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new wt;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _t(u,h),d=new zs(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,_=null,M=[],v=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&a===null&&(a=new ci(S,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new ci(S,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ds(S,x),r===!0&&(c.format=Hs,c.type=no)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<M.length;L++){let C=M[L];C.setSize&&C.setSize(S,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,S){if(p||b.toneMapping===cs&&M.length===0)return!1;if(_=S,S!==null){let x=S.width,w=S.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return v===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=cs,!0},this.hasRenderPass=function(){return v},this.end=function(b,S){b.toneMapping=m,p=!0;let x=o,w=a;for(let L=0;L<M.length;L++){let C=M[L];C.enabled!==!1&&(C.render(b,w,x,S),C.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,h.defines={},ft.getTransfer(g)===Nt&&(h.defines.SRGB_TRANSFER="");let L=Cv[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var W0=new mn,X0=new Ds(1,1),q0=new ul(1),Y0=new $a,K0=new eu,Z0=new cl,S0=[],w0=[],T0=new Float32Array(16),E0=new Float32Array(9),A0=new Float32Array(4);function da(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lh(i,e){let t=w0[e];t===void 0&&(t=new Int32Array(e),w0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;A0.set(n),i.uniformMatrix2fv(this.addr,!1,A0),_n(t,n)}}function Fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;E0.set(n),i.uniformMatrix3fv(this.addr,!1,E0),_n(t,n)}}function Ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),_n(t,n)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function Gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function ch(i){return i.version===0&&(i.compareFunction=Wf,i.needsUpdate=!0),i}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ch(X0):r=W0,t.setTexture2D(e||r,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||K0,s)}function Kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ch(q0):r=Z0,t.setTextureCube(e||r,s)}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Y0,s)}function Jv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Nv;case 35666:return Dv;case 35674:return Uv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}function jv(i,e){i.uniform1fv(this.addr,e)}function $v(i,e){let t=da(e,this.size,2);i.uniform2fv(this.addr,t)}function Qv(i,e){let t=da(e,this.size,3);i.uniform3fv(this.addr,t)}function eM(i,e){let t=da(e,this.size,4);i.uniform4fv(this.addr,t)}function tM(i,e){let t=da(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nM(i,e){let t=da(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iM(i,e){let t=da(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sM(i,e){i.uniform1iv(this.addr,e)}function rM(i,e){i.uniform2iv(this.addr,e)}function oM(i,e){i.uniform3iv(this.addr,e)}function aM(i,e){i.uniform4iv(this.addr,e)}function lM(i,e){i.uniform1uiv(this.addr,e)}function cM(i,e){i.uniform2uiv(this.addr,e)}function uM(i,e){i.uniform3uiv(this.addr,e)}function hM(i,e){i.uniform4uiv(this.addr,e)}function fM(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ch(X0):o=W0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function dM(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||K0,r[o])}function pM(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ch(q0):o=Z0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function mM(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Y0,r[o])}function gM(i){switch(i){case 5126:return jv;case 35664:return $v;case 35665:return Qv;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return lM;case 36294:return cM;case 36295:return uM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}var id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}},sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gM(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},td=/(\w+)(\])?(\[|\.)?/g;function R0(i,e){i.seq.push(e),i.map[e.id]=e}function xM(i,e,t){let n=i.name,s=n.length;for(td.lastIndex=0;;){let r=td.exec(n),o=td.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){R0(t,c===void 0?new id(a,i,e):new sd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new rd(a),R0(t,h)),t=h}}}var ha=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);xM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function C0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _M=37297,yM=0;function vM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var I0=new st;function MM(i){ft._getMatrix(I0,ft.workingColorSpace,i);let e=`mat3( ${I0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ja:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function P0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vM(i.getShaderSource(e),a)}else return r}function bM(i,e){let t=MM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[Af]:"Linear",[Rf]:"Reinhard",[Cf]:"Cineon",[If]:"ACESFilmic",[Lf]:"AgX",[Nf]:"Neutral",[Pf]:"Custom"};function wM(i,e){let t=SM[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oh=new Z;function TM(){ft.getLuminanceCoefficients(oh);let i=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function AM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Dl(i){return i!==""}function L0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function N0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CM=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(i){return i.replace(CM,IM)}function IM(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return od(t)}var PM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(i){return i.replace(PM,LM)}function LM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var NM={[jr]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function DM(i){return NM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var UM={[oa]:"ENVMAP_MODE_REFRACTION"};function FM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":UM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OM={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[Jm]:"ENVMAP_BLENDING_MIX",[jm]:"ENVMAP_BLENDING_ADD"};function BM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OM[i.combine]||"ENVMAP_BLENDING_NONE"}function zM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=DM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=FM(t),h=BM(t),f=EM(t),d=AM(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Dl).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Dl).join(`
`),p.length>0&&(p+=`
`)):(y=[U0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),p=[U0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?ct.tonemapping_pars_fragment:"",t.toneMapping!==cs?wM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,bM("linearToOutputTexel",t.outputColorSpace),TM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dl).join(`
`)),o=od(o),o=L0(o,t),o=N0(o,t),a=od(a),a=L0(a,t),a=N0(a,t),o=D0(o),a=D0(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+y+o,M=m+p+a,v=C0(s,s.VERTEX_SHADER,_),b=C0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(b)||"",E=P.trim(),X=U.trim(),F=k.trim(),D=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,b);else{let A=P0(s,v,"vertex"),I=P0(s,b,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+A+`
`+I)}else E!==""?Ze("WebGLProgram: Program Info Log:",E):(X===""||F==="")&&(z=!1);z&&(C.diagnostics={runnable:D,programLog:E,vertexShader:{log:X,prefix:y},fragmentShader:{log:F,prefix:p}})}s.deleteShader(v),s.deleteShader(b),x=new ha(s,g),w=RM(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,_M)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var kM=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ld(e),t.set(e,n)),n}},ld=class{constructor(e){this.id=kM++,this.code=e,this.usedTimes=0}};function HM(i){return i===pr||i===Il||i===Pl}function GM(i,e,t,n,s,r){let o=new Qa,a=new ad,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,L,C,P,U){let k=C.fog,E=P.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=e.get(x.envMap||X,F),z=f[x.type],A=n.precision;x.precision!==null&&(A=n.getMaxPrecision(x.precision),A!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",A,"instead."));let I=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,B=I!==void 0?I.length:0,K=0;E.morphAttributes.position!==void 0&&(K=1),E.morphAttributes.normal!==void 0&&(K=2),E.morphAttributes.color!==void 0&&(K=3);let le,V,ce,oe;if(z){let He=fs[z];le=He.vertexShader,V=He.fragmentShader}else{le=x.vertexShader,V=x.fragmentShader;let He=a.getVertexShaderStage(x),Ut=a.getFragmentShaderStage(x);a.update(x,He,Ut),ce=He.id,oe=Ut.id}let ge=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),we=P.isInstancedMesh===!0,Ve=P.isBatchedMesh===!0,ae=!!x.map,ve=!!x.matcap,he=!!D,H=he&&D.isPMREMTexture===!0,ee=!!x.aoMap,j=!!x.lightMap,q=!!x.bumpMap&&x.wireframe===!1,G=!!x.normalMap,Q=!!x.displacementMap,ne=!!x.emissiveMap,_e=!!x.metalnessMap,be=!!x.roughnessMap,Se=x.anisotropy>0,O=x.clearcoat>0,De=x.diffuseRoughness>0,Ce=x.dispersion>0,Fe=x.retroreflectivity>0,xe=x.iridescence>0,me=x.sheen>0,Ee=x.transmission>0,ke=Se&&!!x.anisotropyMap,N=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,J=O&&!!x.clearcoatRoughnessMap,Te=De&&!!x.diffuseRoughnessMap,Me=xe&&!!x.iridescenceMap,Ne=xe&&!!x.iridescenceThicknessMap,Ue=me&&!!x.sheenColorMap,ue=me&&!!x.sheenRoughnessMap,pe=!!x.specularMap,Ae=!!x.specularColorMap,W=!!x.specularIntensityMap,ye=Ee&&!!x.transmissionMap,de=Ee&&!!x.thicknessMap,Re=!!x.gradientMap,Ie=!!x.alphaMap,Le=x.alphaTest>0,je=!!x.alphaHash,lt=!!x.extensions,Pe=cs;x.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let et=H?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,at={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:le,fragmentShader:V,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:A,batching:Ve,batchingColor:Ve&&P._colorsTexture!==null,instancing:we,instancingColor:we&&P.instanceColor!==null,instancingMorph:we&&P.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:ve,envMap:he,envMapMode:he&&D.mapping,envMapPMREM:H,envMapMaxLod:H?et.length-1:null,envMapSize:H?et[0].width:null,aoMap:ee,lightMap:j,bumpMap:q,normalMap:G,displacementMap:Q,emissiveMap:ne,normalMapObjectSpace:G&&x.normalMapType===s0,normalMapTangentSpace:G&&x.normalMapType===ua,packedNormalMap:G&&x.normalMapType===ua&&HM(x.normalMap.format),metalnessMap:_e,roughnessMap:be,anisotropy:Se,anisotropyMap:ke,clearcoat:O,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:De,diffuseRoughnessMap:Te,dispersion:Ce,retroreflection:Fe,iridescence:xe,iridescenceMap:Me,iridescenceThicknessMap:Ne,sheen:me,sheenColorMap:Ue,sheenRoughnessMap:ue,specularMap:pe,specularColorMap:Ae,specularIntensityMap:W,transmission:Ee,transmissionMap:ye,thicknessMap:de,gradientMap:Re,opaque:x.transparent===!1&&x.blending===ra&&x.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Le,alphaHash:je,combine:x.combine,mapUv:ae&&d(x.map.channel),aoMapUv:ee&&d(x.aoMap.channel),lightMapUv:j&&d(x.lightMap.channel),bumpMapUv:q&&d(x.bumpMap.channel),normalMapUv:G&&d(x.normalMap.channel),displacementMapUv:Q&&d(x.displacementMap.channel),emissiveMapUv:ne&&d(x.emissiveMap.channel),metalnessMapUv:_e&&d(x.metalnessMap.channel),roughnessMapUv:be&&d(x.roughnessMap.channel),anisotropyMapUv:ke&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(x.sheenRoughnessMap.channel),specularMapUv:pe&&d(x.specularMap.channel),specularColorMapUv:Ae&&d(x.specularColorMap.channel),specularIntensityMapUv:W&&d(x.specularIntensityMap.channel),transmissionMapUv:ye&&d(x.transmissionMap.channel),thicknessMapUv:de&&d(x.thicknessMap.channel),alphaMapUv:Ie&&d(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(G||Se),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!E.attributes.uv&&(ae||Ie),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&G===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:K,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Lt,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],L;if(w){let C=fs[w];L=g0.clone(C.uniforms)}else L=x.uniforms;return L}function M(x,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new zM(i,w,x,s),c.push(L),u.set(w,L)),L}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:S}}function VM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function WM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function O0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,y,p,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function l(f,d,g,y,p,m,_){_.reversedDepth===!0&&(p=-p);let M=a(f,d,g,y,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(f,d,g,y,p,m){let _=a(f,d,g,y,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||WM),n.length>1&&n.sort(d||F0),s.length>1&&s.sort(d||F0)}function h(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function XM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new O0,i.set(n,[o])):s>=r.length?(o=new O0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new Be};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function YM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var KM=0;function ZM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JM(i){let e=new qM,t=YM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let s=new Z,r=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,y=0,p=0,m=0,_=0,M=0,v=0,b=0,S=0,x=0,w=0,L=0,C=0;c.sort(ZM);for(let U=0,k=c.length;U<k;U++){let E=c[U],X=E.color,F=E.intensity,D=E.distance,z=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===pr?z=E.shadow.map.texture:z=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=X.r*F,h+=X.g*F,f+=X.b*F;else if(E.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(E.sh.coefficients[A],F);C++}else if(E.isSunLight){let A=e.get(E);if(A.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let I=E.shadow,B=t.get(E);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=z;let K=I.getViewportCount();for(let le=0;le<K;le++)n.sunShadowMatrix[y+le]=I.getMatrix(le),n.sunShadowCascade[y+le]=I._cascadeData[le];y+=K,g++}n.sun[d]=A,d++}else if(E.isDirectionalLight){let A=e.get(E);if(A.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let I=E.shadow,B=t.get(E);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=E.shadow.matrix,b++}n.directional[p]=A,p++}else if(E.isSpotLight){let A=e.get(E);A.position.setFromMatrixPosition(E.matrixWorld),A.color.copy(X).multiplyScalar(F),A.distance=D,A.coneCos=Math.cos(E.angle),A.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),A.decay=E.decay,n.spot[_]=A;let I=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,I.updateMatrices(E),E.castShadow&&L++),n.spotLightMatrix[_]=I.matrix,E.castShadow){let B=t.get(E);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=z,x++}_++}else if(E.isRectAreaLight){let A=e.get(E);A.color.copy(X).multiplyScalar(F),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=A,M++}else if(E.isPointLight){let A=e.get(E);if(A.color.copy(E.color).multiplyScalar(E.intensity),A.distance=E.distance,A.decay=E.decay,E.castShadow){let I=E.shadow,B=t.get(E);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,B.shadowCameraNear=I.camera.near,B.shadowCameraFar=I.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=A,m++}else if(E.isHemisphereLight){let A=e.get(E);A.skyColor.copy(E.color).multiplyScalar(F),A.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[v]=A,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=C,n.version=KM++)}function l(c,u){let h=0,f=0,d=0,g=0,y=0,p=0,m=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function B0(i){let e=new JM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new B0(i),e.set(s,[a])):r>=o.length?(a=new B0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eb=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],tb=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],z0=new tt,Nl=new Z,nd=new Z;function nb(i,e,t){let n=new ur,s=new it,r=new it,o=new Pt,a=new ou,l=new au,c={},u=t.maxTextureSize,h={[ls]:gn,[gn]:ls,[Lt]:Lt},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:$M,fragmentShader:QM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let m=this.type;this.render=function(S,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Pm&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending($r),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(X=>X.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,X=S.length;E<X;E++){let F=S[E],D=F.shadow;if(D===void 0){Ze("WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let z=D.getFrameExtents();s.multiply(z),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,D.mapSize.y=r.y));let A=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=A,D.map===null||k===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===sa){if(F.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ci(s.x,s.y,{format:pr,type:Hi,minFilter:en,magFilter:en,generateMipmaps:!1}),D.map.texture.name=F.name+".shadowMap",D.map.depthTexture=new Ds(s.x,s.y,hi),D.map.depthTexture.name=F.name+".shadowMapDepth",D.map.depthTexture.format=Is,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=an,D.map.depthTexture.magFilter=an}else F.isPointLight?(D.map=new Ul(s.x),D.map.depthTexture=new ul(s.x,ki)):(D.map=new ci(s.x,s.y),D.map.depthTexture=new Ds(s.x,s.y,ki)),D.map.depthTexture.name=F.name+".shadowMap",D.map.depthTexture.format=Is,this.type===jr?(D.map.depthTexture.compareFunction=A?Vf:Gf,D.map.depthTexture.minFilter=en,D.map.depthTexture.magFilter=en):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=an,D.map.depthTexture.magFilter=an);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let I=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();F.isPointLight!==!0&&D.updateMatrices(F,w);let B=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let K=0;K<I;K++){let le=D.getCamera(K);if(F.isPointLight){let V=D.camera,ce=D.matrix,oe=F.distance||V.far;oe!==V.far&&(V.far=oe,V.updateProjectionMatrix()),Nl.setFromMatrixPosition(F.matrixWorld),V.position.copy(Nl),nd.copy(V.position),nd.add(eb[K]),V.up.copy(tb[K]),V.lookAt(nd),V.updateMatrixWorld(),ce.makeTranslation(-Nl.x,-Nl.y,-Nl.z),z0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D._frustum.setFromProjectionMatrix(z0,V.coordinateSystem,V.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,K),i.clear();else{K===0&&(i.setRenderTarget(D.map),i.clear());let V=D.getViewport(K);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(o)}n=D.getFrustum(K),v(x,w,le,F,B,this.type)}D.isPointLightShadow!==!0&&this.type===sa&&_(D,w),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,C,P)};function _(S,x){let w=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new ci(s.x,s.y,{format:pr,type:Hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,d,y,null)}function M(S,x,w,L){let C=null,P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)C=P;else if(C=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,k=x.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let X=E[k];X===void 0&&(X=C.clone(),E[k]=X,x.addEventListener("dispose",b)),C=X}if(C.visible=x.visible,C.wireframe=x.wireframe,L===sa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=w}return C}function v(S,x,w,L,C,P){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===sa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let E=e.update(S),X=S.material;if(Array.isArray(X)){let F=E.groups;for(let D=0,z=F.length;D<z;D++){let A=F[D],I=X[A.materialIndex];if(I&&I.visible){let B=M(S,I,L,P);S.onBeforeShadow(i,S,x,w,E,B,A),i.renderBufferDirect(w,null,E,B,S,A),S.onAfterShadow(i,S,x,w,E,B,A)}}}else if(X.visible){let F=M(S,X,L,P);S.onBeforeShadow(i,S,x,w,E,F,null),i.renderBufferDirect(w,null,E,F,S,null),S.onAfterShadow(i,S,x,w,E,F,null)}}let k=S.children;for(let E=0,X=k.length;E<X;E++)v(k[E],x,w,L,C,P)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let L=c[w],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function ib(i,e){function t(){let W=!1,ye=new Pt,de=null,Re=new Pt(0,0,0,0);return{setMask:function(Ie){de!==Ie&&!W&&(i.colorMask(Ie,Ie,Ie,Ie),de=Ie)},setLocked:function(Ie){W=Ie},setClear:function(Ie,Le,je,lt,Pe){Pe===!0&&(Ie*=lt,Le*=lt,je*=lt),ye.set(Ie,Le,je,lt),Re.equals(ye)===!1&&(i.clearColor(Ie,Le,je,lt),Re.copy(ye))},reset:function(){W=!1,de=null,Re.set(-1,0,0,0)}}}function n(){let W=!1,ye=!1,de=null,Re=null,Ie=null;return{setReversed:function(Le){if(ye!==Le){let je=e.get("EXT_clip_control");Le?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ye=Le;let lt=Ie;Ie=null,this.setClear(lt)}},getReversed:function(){return ye},setTest:function(Le){Le?se(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Le){de!==Le&&!W&&(i.depthMask(Le),de=Le)},setFunc:function(Le){if(ye&&(Le=p0[Le]),Re!==Le){switch(Le){case Xc:i.depthFunc(i.NEVER);break;case qc:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case Wo:i.depthFunc(i.LEQUAL);break;case Kc:i.depthFunc(i.EQUAL);break;case Zc:i.depthFunc(i.GEQUAL);break;case Jc:i.depthFunc(i.GREATER);break;case jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Le}},setLocked:function(Le){W=Le},setClear:function(Le){Ie!==Le&&(Ie=Le,ye&&(Le=1-Le),i.clearDepth(Le))},reset:function(){W=!1,de=null,Re=null,Ie=null,ye=!1}}}function s(){let W=!1,ye=null,de=null,Re=null,Ie=null,Le=null,je=null,lt=null,Pe=null;return{setTest:function(et){W||(et?se(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(et){ye!==et&&!W&&(i.stencilMask(et),ye=et)},setFunc:function(et,at,He){(de!==et||Re!==at||Ie!==He)&&(i.stencilFunc(et,at,He),de=et,Re=at,Ie=He)},setOp:function(et,at,He){(Le!==et||je!==at||lt!==He)&&(i.stencilOp(et,at,He),Le=et,je=at,lt=He)},setLocked:function(et){W=et},setClear:function(et){Pe!==et&&(i.clearStencil(et),Pe=et)},reset:function(){W=!1,ye=null,de=null,Re=null,Ie=null,Le=null,je=null,lt=null,Pe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],y=null,p=!1,m=null,_=null,M=null,v=null,b=null,S=null,x=null,w=new Be(0,0,0),L=0,C=!1,P=null,U=null,k=null,E=null,X=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(A)[1]),D=z>=1):A.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),D=z>=2);let I=null,B={},K=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),V=new Pt().fromArray(K),ce=new Pt().fromArray(le);function oe(W,ye,de,Re){let Ie=new Uint8Array(4),Le=i.createTexture();i.bindTexture(W,Le),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<de;je++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ye+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Le}let ge={};ge[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Wo),q(!1),G(bf),se(i.CULL_FACE),ee($r);function se(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function we(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function Ve(W,ye){return f[W]!==ye?(i.bindFramebuffer(W,ye),f[W]=ye,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function ae(W,ye){let de=g,Re=!1;if(W){de=d.get(ye),de===void 0&&(de=[],d.set(ye,de));let Ie=W.textures;if(de.length!==Ie.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,je=Ie.length;Le<je;Le++)de[Le]=i.COLOR_ATTACHMENT0+Le;de.length=Ie.length,Re=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Re=!0);Re&&i.drawBuffers(de)}function ve(W){return y!==W?(i.useProgram(W),y=W,!0):!1}let he={[Qr]:i.FUNC_ADD,[Nm]:i.FUNC_SUBTRACT,[Dm]:i.FUNC_REVERSE_SUBTRACT};he[Um]=i.MIN,he[Fm]=i.MAX;let H={[Om]:i.ZERO,[Bm]:i.ONE,[zm]:i.SRC_COLOR,[Tf]:i.SRC_ALPHA,[Xm]:i.SRC_ALPHA_SATURATE,[Vm]:i.DST_COLOR,[Hm]:i.DST_ALPHA,[km]:i.ONE_MINUS_SRC_COLOR,[Ef]:i.ONE_MINUS_SRC_ALPHA,[Wm]:i.ONE_MINUS_DST_COLOR,[Gm]:i.ONE_MINUS_DST_ALPHA,[qm]:i.CONSTANT_COLOR,[Ym]:i.ONE_MINUS_CONSTANT_COLOR,[Km]:i.CONSTANT_ALPHA,[Zm]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(W,ye,de,Re,Ie,Le,je,lt,Pe,et){if(W===$r){p===!0&&(we(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),W!==Lm){if(W!==m||et!==C){if((_!==Qr||b!==Qr)&&(i.blendEquation(i.FUNC_ADD),_=Qr,b=Qr),et)switch(W){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFunc(i.ONE,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",W);break}else switch(W){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sf:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",W);break}M=null,v=null,S=null,x=null,w.set(0,0,0),L=0,m=W,C=et}return}Ie=Ie||ye,Le=Le||de,je=je||Re,(ye!==_||Ie!==b)&&(i.blendEquationSeparate(he[ye],he[Ie]),_=ye,b=Ie),(de!==M||Re!==v||Le!==S||je!==x)&&(i.blendFuncSeparate(H[de],H[Re],H[Le],H[je]),M=de,v=Re,S=Le,x=je),(lt.equals(w)===!1||Pe!==L)&&(i.blendColor(lt.r,lt.g,lt.b,Pe),w.copy(lt),L=Pe),m=W,C=!1}function j(W,ye){W.side===Lt?we(i.CULL_FACE):se(i.CULL_FACE);let de=W.side===gn;ye&&(de=!de),q(de),W.blending===ra&&W.transparent===!1?ee($r):ee(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Re=W.stencilWrite;a.setTest(Re),Re&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ne(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(W){P!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),P=W)}function G(W){W!==Cm?(se(i.CULL_FACE),W!==U&&(W===bf?i.cullFace(i.BACK):W===Im?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=W}function Q(W){W!==k&&(D&&i.lineWidth(W),k=W)}function ne(W,ye,de){W?(se(i.POLYGON_OFFSET_FILL),(E!==ye||X!==de)&&(E=ye,X=de,o.getReversed()&&(ye=-ye,de=-de),i.polygonOffset(ye,de))):we(i.POLYGON_OFFSET_FILL)}function _e(W){W?se(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function be(W){W===void 0&&(W=i.TEXTURE0+F-1),I!==W&&(i.activeTexture(W),I=W)}function Se(W,ye,de){de===void 0&&(I===null?de=i.TEXTURE0+F-1:de=I);let Re=B[de];Re===void 0&&(Re={type:void 0,texture:void 0},B[de]=Re),(Re.type!==W||Re.texture!==ye)&&(I!==de&&(i.activeTexture(de),I=de),i.bindTexture(W,ye||ge[W]),Re.type=W,Re.texture=ye)}function O(){let W=B[I];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function xe(){try{i.texSubImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function ke(){try{i.texStorage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function N(){try{i.texStorage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function T(){try{i.texImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function J(){try{i.texImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function Te(W){return h[W]!==void 0?h[W]:i.getParameter(W)}function Me(W,ye){h[W]!==ye&&(i.pixelStorei(W,ye),h[W]=ye)}function Ne(W){V.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),V.copy(W))}function Ue(W){ce.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ce.copy(W))}function ue(W,ye){let de=c.get(ye);de===void 0&&(de=new WeakMap,c.set(ye,de));let Re=de.get(W);Re===void 0&&(Re=i.getUniformBlockIndex(ye,W.name),i.uniformBlockBinding(ye,Re,Re),de.set(W,Re))}function pe(W,ye,de){let Ie=c.get(ye).get(W);l[Ie]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,de),l[Ie]=de)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},I=null,B={},f={},l={},d=new WeakMap,g=[],y=null,p=!1,m=null,_=null,M=null,v=null,b=null,S=null,x=null,w=new Be(0,0,0),L=0,C=!1,P=null,U=null,k=null,E=null,X=null,V.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:we,bindFramebuffer:Ve,drawBuffers:ae,useProgram:ve,setBlending:ee,setMaterial:j,setFlipSided:q,setCullFace:G,setLineWidth:Q,setPolygonOffset:ne,setScissorTest:_e,activeTexture:be,bindTexture:Se,unbindTexture:O,compressedTexImage2D:De,compressedTexImage3D:Ce,texImage2D:T,texImage3D:J,pixelStorei:Me,getParameter:Te,updateUBOMapping:ue,uniformBlockBinding:pe,texStorage2D:ke,texStorage3D:N,texSubImage2D:Fe,texSubImage3D:xe,compressedTexSubImage2D:me,compressedTexSubImage3D:Ee,scissor:Ne,viewport:Ue,reset:Ae}}function sb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(N=>g.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,T){return p?new OffscreenCanvas(N,T):Yo("canvas")}function _(N,T,J){let Te=1,Me=ke(N);if((Me.width>J||Me.height>J)&&(Te=J/Math.max(Me.width,Me.height)),Te<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ne=Math.floor(Te*Me.width),Ue=Math.floor(Te*Me.height);f===void 0&&(f=m(Ne,Ue));let ue=T?m(Ne,Ue):f;return ue.width=Ne,ue.height=Ue,ue.getContext("2d").drawImage(N,0,0,Ne,Ue),Ze("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+Ne+"x"+Ue+")."),ue}else return"data"in N&&Ze("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),N;return N}function M(N){return N.generateMipmaps}function v(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,T,J,Te,Me,Ne=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ue;Te&&(Ue=e.get("EXT_texture_norm16"),Ue||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8),J===i.UNSIGNED_SHORT&&Ue&&(ue=Ue.R16_EXT),J===i.SHORT&&Ue&&(ue=Ue.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8),J===i.UNSIGNED_SHORT&&Ue&&(ue=Ue.RG16_EXT),J===i.SHORT&&Ue&&(ue=Ue.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Ue&&(ue=Ue.RGB16_EXT),J===i.SHORT&&Ue&&(ue=Ue.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){let pe=Ne?Ja:ft.getTransfer(Me);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=pe===Nt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ue&&(ue=Ue.RGBA16_EXT),J===i.SHORT&&Ue&&(ue=Ue.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(N,T){let J;return N?T===null||T===ki||T===no?J=i.DEPTH24_STENCIL8:T===hi?J=i.DEPTH32F_STENCIL8:T===la&&(J=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ki||T===no?J=i.DEPTH_COMPONENT24:T===hi?J=i.DEPTH_COMPONENT32F:T===la&&(J=i.DEPTH_COMPONENT16),J}function w(N,T){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function L(N){let T=new WeakRef(N);n.get(N).__ref=T,g.add(T),y.register(N,T,T)}function C(N){let T=n.get(N).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function P(N){k(N.target)}function U(N){E(N.target)}function k(N){N.removeEventListener("dispose",P),C(N),F(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function E(N){N.removeEventListener("dispose",U),C(N),z(N)}function X(){for(let N of g){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?E(T):k(T))}g.clear(),h.clear()}function F(N){let T=n.get(N);if(T.__webglInit===void 0)return;let J=N.source,Te=d.get(J);if(Te){let Me=Te[T.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&D(N),Object.keys(Te).length===0&&d.delete(J)}n.remove(N)}function D(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let J=N.source,Te=d.get(J);delete Te[T.__cacheKey],o.memory.textures--}function z(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&k(J),N.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(T.__webglFramebuffer[Me]))for(let Ne=0;Ne<T.__webglFramebuffer[Me].length;Ne++)i.deleteFramebuffer(T.__webglFramebuffer[Me][Ne]);else i.deleteFramebuffer(T.__webglFramebuffer[Me]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Me])}else{if(Array.isArray(T.__webglFramebuffer))for(let Me=0;Me<T.__webglFramebuffer.length;Me++)i.deleteFramebuffer(T.__webglFramebuffer[Me]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Me=0;Me<T.__webglColorRenderbuffer.length;Me++)T.__webglColorRenderbuffer[Me]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Me]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Te=N.textures;for(let Me=0,Ne=Te.length;Me<Ne;Me++){let Ue=n.get(Te[Me]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),o.memory.textures--),n.remove(Te[Me])}n.remove(N)}let A=0;function I(){A=0}function B(){return A}function K(N){A=N}function le(){let N=A;return N>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function V(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ce(N,T){let J=n.get(N);if(N.isVideoTexture&&me(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let Te=N.image;if(Te===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{j(J,N,T);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function oe(N,T){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){j(J,N,T);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function ge(N,T){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){j(J,N,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function se(N,T){let J=n.get(N);if(N.version>0&&J.__version!==N.version){q(J,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let we={[Fi]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},Ve={[an]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},ae={[o0]:i.NEVER,[Wf]:i.ALWAYS,[a0]:i.LESS,[Gf]:i.LEQUAL,[l0]:i.EQUAL,[Vf]:i.GEQUAL,[c0]:i.GREATER,[u0]:i.NOTEQUAL};function ve(N,T){if(T.type===hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===aa||T.magFilter===to||T.magFilter===$n||T.minFilter===en||T.minFilter===aa||T.minFilter===to||T.minFilter===$n)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,we[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,we[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,we[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ve[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ve[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==to&&T.minFilter!==$n||T.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function he(N,T){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",P),L(T));let Te=T.source,Me=d.get(Te);Me===void 0&&(Me={},d.set(Te,Me));let Ne=V(T);if(Ne!==N.__cacheKey){Me[Ne]===void 0&&(Me[Ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Me[Ne].usedTimes++;let Ue=Me[N.__cacheKey];Ue!==void 0&&(Me[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&D(T)),N.__cacheKey=Ne,N.__webglTexture=Me[Ne].texture}return J}function H(N,T,J){return Math.floor(Math.floor(N/J)/T)}function ee(N,T,J,Te){let Ne=N.updateRanges;if(Ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,Te,T.data);else{Ne.sort((W,ye)=>W.start-ye.start);let Ue=0;for(let W=1;W<Ne.length;W++){let ye=Ne[Ue],de=Ne[W],Re=ye.start+ye.count,Ie=H(de.start,T.width,4),Le=H(ye.start,T.width,4);de.start<=Re+1&&Ie===Le&&H(de.start+de.count-1,T.width,4)===Ie?ye.count=Math.max(ye.count,de.start+de.count-ye.start):(++Ue,Ne[Ue]=de)}Ne.length=Ue+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let W=0,ye=Ne.length;W<ye;W++){let de=Ne[W],Re=Math.floor(de.start/4),Ie=Math.ceil(de.count/4),Le=Re%T.width,je=Math.floor(Re/T.width),lt=Ie,Pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Le,je,lt,Pe,J,Te,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function j(N,T,J){let Te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Te=i.TEXTURE_3D);let Me=he(N,T),Ne=T.source;t.bindTexture(Te,N.__webglTexture,i.TEXTURE0+J);let Ue=n.get(Ne);if(Ne.version!==Ue.__version||Me===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Pe=ft.getPrimaries(ft.workingColorSpace),et=T.colorSpace===Gs?null:ft.getPrimaries(T.colorSpace),at=T.colorSpace===Gs||Pe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=_(T.image,!1,s.maxTextureSize);pe=Ee(T,pe);let Ae=r.convert(T.format,T.colorSpace),W=r.convert(T.type),ye=S(T.internalFormat,Ae,W,T.normalized,T.colorSpace,T.isVideoTexture);ve(Te,T);let de,Re=T.mipmaps,Ie=T.isVideoTexture!==!0,Le=Ue.__version===void 0||Me===!0,je=Ne.dataReady,lt=w(T,pe);if(T.isDepthTexture)ye=x(T.format===Hs,T.type),Le&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,ye,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ye,pe.width,pe.height,0,Ae,W,null));else if(T.isDataTexture)if(Re.length>0){Ie&&Le&&t.texStorage2D(i.TEXTURE_2D,lt,ye,Re[0].width,Re[0].height);for(let Pe=0,et=Re.length;Pe<et;Pe++)de=Re[Pe],Ie?je&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,de.width,de.height,Ae,W,de.data):t.texImage2D(i.TEXTURE_2D,Pe,ye,de.width,de.height,0,Ae,W,de.data);T.generateMipmaps=!1}else Ie?(Le&&t.texStorage2D(i.TEXTURE_2D,lt,ye,pe.width,pe.height),je&&ee(T,pe,Ae,W)):t.texImage2D(i.TEXTURE_2D,0,ye,pe.width,pe.height,0,Ae,W,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ie&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ye,Re[0].width,Re[0].height,pe.depth);for(let Pe=0,et=Re.length;Pe<et;Pe++)if(de=Re[Pe],T.format!==Mi)if(Ae!==null)if(Ie){if(je)if(T.layerUpdates.size>0){let at=ed(de.width,de.height,T.format,T.type);for(let He of T.layerUpdates){let Ut=de.data.subarray(He*at/de.data.BYTES_PER_ELEMENT,(He+1)*at/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,He,de.width,de.height,1,Ae,Ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,de.width,de.height,pe.depth,Ae,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,ye,de.width,de.height,pe.depth,0,de.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,de.width,de.height,pe.depth,Ae,W,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,ye,de.width,de.height,pe.depth,0,Ae,W,de.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ie&&Le&&t.texStorage2D(i.TEXTURE_2D,lt,ye,Re[0].width,Re[0].height);for(let Pe=0,et=Re.length;Pe<et;Pe++)de=Re[Pe],T.format!==Mi?Ae!==null?Ie?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,de.width,de.height,Ae,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,ye,de.width,de.height,0,de.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?je&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,de.width,de.height,Ae,W,de.data):t.texImage2D(i.TEXTURE_2D,Pe,ye,de.width,de.height,0,Ae,W,de.data)}else if(T.isDataArrayTexture)if(Ie){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ye,pe.width,pe.height,pe.depth),je)if(T.layerUpdates.size>0){let Pe=ed(pe.width,pe.height,T.format,T.type);for(let et of T.layerUpdates){let at=pe.data.subarray(et*Pe/pe.data.BYTES_PER_ELEMENT,(et+1)*Pe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,pe.width,pe.height,1,Ae,W,at)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ae,W,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,pe.width,pe.height,pe.depth,0,Ae,W,pe.data);else if(T.isData3DTexture)Ie?(Le&&t.texStorage3D(i.TEXTURE_3D,lt,ye,pe.width,pe.height,pe.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ae,W,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ye,pe.width,pe.height,pe.depth,0,Ae,W,pe.data);else if(T.isFramebufferTexture){if(Le)if(Ie)t.texStorage2D(i.TEXTURE_2D,lt,ye,pe.width,pe.height);else{let Pe=pe.width,et=pe.height;for(let at=0;at<lt;at++)t.texImage2D(i.TEXTURE_2D,at,ye,Pe,et,0,Ae,W,null),Pe>>=1,et>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Pe=i.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),pe.parentNode!==Pe){Pe.appendChild(pe),h.add(T),Pe.onpaint=et=>{let at=et.changedElements;for(let He of h)at.includes(He.image)&&(He.needsUpdate=!0)},Pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pe);else{let at=i.RGBA,He=i.RGBA,Ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,at,He,Ut,pe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ie&&Le){let Pe=ke(Re[0]);t.texStorage2D(i.TEXTURE_2D,lt,ye,Pe.width,Pe.height)}for(let Pe=0,et=Re.length;Pe<et;Pe++)de=Re[Pe],Ie?je&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Ae,W,de):t.texImage2D(i.TEXTURE_2D,Pe,ye,Ae,W,de);T.generateMipmaps=!1}else if(Ie){if(Le){let Pe=ke(pe);t.texStorage2D(i.TEXTURE_2D,lt,ye,Pe.width,Pe.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,W,pe)}else t.texImage2D(i.TEXTURE_2D,0,ye,Ae,W,pe);M(T)&&T.mipmapsAutoUpdate===!0&&v(Te),Ue.__version=Ne.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function q(N,T,J){if(T.image.length!==6)return;let Te=he(N,T),Me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+J);let Ne=n.get(Me);if(Me.version!==Ne.__version||Te===!0){t.activeTexture(i.TEXTURE0+J);let Ue=ft.getPrimaries(ft.workingColorSpace),ue=T.colorSpace===Gs?null:ft.getPrimaries(T.colorSpace),pe=T.colorSpace===Gs||Ue===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,ye=[];for(let He=0;He<6;He++)!Ae&&!W?ye[He]=_(T.image[He],!0,s.maxCubemapSize):ye[He]=W?T.image[He].image:T.image[He],ye[He]=Ee(T,ye[He]);let de=ye[0],Re=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),Le=S(T.internalFormat,Re,Ie,T.normalized,T.colorSpace),je=T.isVideoTexture!==!0,lt=Ne.__version===void 0||Te===!0,Pe=Me.dataReady,et=w(T,de);ve(i.TEXTURE_CUBE_MAP,T);let at;if(T.isDepthTexture){if(Le=x(T.format===Hs,T.type),lt)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,de.width,de.height);else for(let He=0;He<6;He++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Le,de.width,de.height,0,Re,Ie,null)}else if(Ae){je&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Le,de.width,de.height);for(let He=0;He<6;He++){at=ye[He].mipmaps;for(let Ut=0;Ut<at.length;Ut++){let vn=at[Ut];T.format!==Mi?Re!==null?je?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut,0,0,vn.width,vn.height,Re,vn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut,Le,vn.width,vn.height,0,vn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut,0,0,vn.width,vn.height,Re,Ie,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut,Le,vn.width,vn.height,0,Re,Ie,vn.data)}}}else{if(at=T.mipmaps,je&&lt){at.length>0&&et++;let He=ke(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Le,He.width,He.height)}for(let He=0;He<6;He++)if(W){je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ye[He].width,ye[He].height,Re,Ie,ye[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Le,ye[He].width,ye[He].height,0,Re,Ie,ye[He].data);for(let Ut=0;Ut<at.length;Ut++){let er=at[Ut].image[He].image;je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut+1,0,0,er.width,er.height,Re,Ie,er.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut+1,Le,er.width,er.height,0,Re,Ie,er.data)}}else{je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Re,Ie,ye[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Le,Re,Ie,ye[He]);for(let Ut=0;Ut<at.length;Ut++){let vn=at[Ut];je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut+1,0,0,Re,Ie,vn.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ut+1,Le,Re,Ie,vn.image[He])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ne.__version=Me.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function G(N,T,J,Te,Me,Ne){let Ue=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),pe=S(J.internalFormat,Ue,ue,J.normalized,J.colorSpace),Ae=n.get(T),W=n.get(J);if(W.__renderTarget=T,!Ae.__hasExternalTextures){let ye=Math.max(1,T.width>>Ne),de=Math.max(1,T.height>>Ne);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,Ne,pe,ye,de,T.depth,0,Ue,ue,null):t.texImage2D(Me,Ne,pe,ye,de,0,Ue,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,Me,W.__webglTexture,0,Fe(T)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Te,Me,W.__webglTexture,Ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(N,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let Te=T.depthTexture,Me=Te&&Te.isDepthTexture?Te.type:null,Ne=x(T.stencilBuffer,Me),Ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),Ne,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),Ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,N)}else{let Te=T.textures;for(let Me=0;Me<Te.length;Me++){let Ne=Te[Me],Ue=r.convert(Ne.format,Ne.colorSpace),ue=r.convert(Ne.type),pe=S(Ne.internalFormat,Ue,ue,Ne.normalized,Ne.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),pe,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(N,T,J){let Te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Me=n.get(T.depthTexture);Me.__renderTarget=T;let Ne=Te?T.depthTexture.image[0]:T.depthTexture.image;(!Me.__webglTexture||Ne.width!==T.width||Ne.height!==T.height)&&(Ne.width=T.width,Ne.height=T.height,T.depthTexture.needsUpdate=!0),Te?se(T.depthTexture,0):ce(T.depthTexture,0);let Ue=Me.__webglTexture,ue=Fe(T),pe=Te?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ae=T.depthTexture.format===Hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Is)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,pe,Ue,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,pe,Ue,0);else if(T.depthTexture.format===Hs)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,pe,Ue,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,pe,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(N){let T=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let Te=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Te){let Me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Te.removeEventListener("dispose",Me)};Te.addEventListener("dispose",Me),T.__depthDisposeCallback=Me}T.__boundDepthTexture=Te}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let Te=0;Te<6;Te++)ne(T.__webglFramebuffer[Te],N,Te);else N.texture.mipmaps.length>0?ne(T.__webglFramebuffer[0],N,0):ne(T.__webglFramebuffer,N,0);else if(J){T.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Te]),T.__webglDepthbuffer[Te]===void 0)T.__webglDepthbuffer[Te]=i.createRenderbuffer(),Q(T.__webglDepthbuffer[Te],N,!1);else{let Me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer[Te];i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Ne)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Q(T.__webglDepthbuffer,N,!1);else{let Me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(N,T,J){let Te=n.get(N);T!==void 0&&G(Te.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&_e(N)}function Se(N){let T=N.texture,J=n.get(N),Te=n.get(T);N.addEventListener("dispose",U),L(N);let Me=N.textures,Ne=N.isWebGLCubeRenderTarget===!0,Ue=Me.length>1;if(Ue||(Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture()),Te.__version=T.version,o.memory.textures++),Ne){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let pe=0;pe<T.mipmaps.length;pe++)J.__webglFramebuffer[ue][pe]=i.createFramebuffer()}else J.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)J.__webglFramebuffer[ue]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ue=0,pe=Me.length;ue<pe;ue++){let Ae=n.get(Me[ue]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&xe(N)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ue=0;ue<Me.length;ue++){let pe=Me[ue];J.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ue]);let Ae=r.convert(pe.format,pe.colorSpace),W=r.convert(pe.type),ye=S(pe.internalFormat,Ae,W,pe.normalized,pe.colorSpace,N.isXRRenderTarget===!0),de=Fe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ye,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,J.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(i.TEXTURE_CUBE_MAP,Te.__webglTexture),ve(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)G(J.__webglFramebuffer[ue][pe],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,pe);else G(J.__webglFramebuffer[ue],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);M(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let ue=0,pe=Me.length;ue<pe;ue++){let Ae=Me[ue],W=n.get(Ae),ye=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ye=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,W.__webglTexture),ve(ye,Ae),G(J.__webglFramebuffer,N,Ae,i.COLOR_ATTACHMENT0+ue,ye,0),M(Ae)&&v(ye)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Te.__webglTexture),ve(ue,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)G(J.__webglFramebuffer[pe],N,T,i.COLOR_ATTACHMENT0,ue,pe);else G(J.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,ue,0);M(T)?v(ue):T.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&_e(N)}function O(N){let T=N.textures;for(let J=0,Te=T.length;J<Te;J++){let Me=T[J];if(M(Me)&&Me.mipmapsAutoUpdate===!0){let Ne=b(N),Ue=n.get(Me).__webglTexture;t.bindTexture(Ne,Ue),v(Ne),t.unbindTexture()}}}let De=[];function Ce(N){if(N.samples>0){if(xe(N)===!1){let T=N.textures,J=N.width,Te=N.height,Me=i.COLOR_BUFFER_BIT,Ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(N),ue=T.length>1;if(ue)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ae]);let W=n.get(T[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,J,Te,0,0,J,Te,Me,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+Ae),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&De.push(Ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ae]);let W=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Fe(N){return Math.min(s.maxSamples,N.samples)}function xe(N){let T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(N){let T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Ee(N,T){let J=N.colorSpace,Te=N.format,Me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Xn&&J!==Gs&&(ft.getTransfer(J)===Nt?(Te!==Mi||Me!==Qn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",J)),T}function ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=I,this.getTextureUnits=B,this.setTextureUnits=K,this.setTexture2D=ce,this.setTexture2DArray=oe,this.setTexture3D=ge,this.setTextureCube=se,this.rebindTextures=be,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=G,this.useMultisampledRTT=xe,this.dispose=X}function rb(i,e){function t(n,s=Gs){let r,o=ft.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Mu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return i.BYTE;if(n===Ff)return i.SHORT;if(n===la)return i.UNSIGNED_SHORT;if(n===vu)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===zf)return i.ALPHA;if(n===kf)return i.RGB;if(n===Mi)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===Su)return i.RED;if(n===wu)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===Tu)return i.RG_INTEGER;if(n===Eu)return i.RGBA_INTEGER;if(n===El||n===Al||n===Rl||n===Cl)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===El)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===El)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Au||n===Ru||n===Cu||n===Iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ru)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pu||n===Lu||n===Nu||n===Du||n===Uu||n===Il||n===Fu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pu||n===Lu)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Du)return r.COMPRESSED_R11_EAC;if(n===Uu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Il)return r.COMPRESSED_RG11_EAC;if(n===Fu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ou||n===Bu||n===zu||n===ku||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===Yu||n===Ku||n===Zu||n===Ju)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ou)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ku)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ku)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ju)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ju||n===$u||n===Qu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ju)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===th||n===Pl||n===nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:ob,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",p=new cd,m={},_=t.getContextAttributes(),M=null,v=null,b=[],S=[],x=new it,w=null,L=null,C=new pn;C.viewport=new Pt;let P=new pn;P.viewport=new Pt;let U=[C,P],k=new pu,E=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ce=b[V];return ce===void 0&&(ce=new Jo,b[V]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(V){let ce=b[V];return ce===void 0&&(ce=new Jo,b[V]=ce),ce.getGripSpace()},this.getHand=function(V){let ce=b[V];return ce===void 0&&(ce=new Jo,b[V]=ce),ce.getHandSpace()};function F(V){let ce=S.indexOf(V.inputSource);if(ce===-1)return;let oe=b[ce];oe!==void 0&&(oe.update(V.inputSource,V.frame,c||o),oe.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let V=0;V<b.length;V++){let ce=S[V];ce!==null&&(S[V]=null,b[V].disconnect(ce))}E=null,X=null,p.reset();for(let V in m)delete m[V];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,v=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),L!==null){let V=L.camera;V.fov=L.fov,V.zoom=L.zoom,V.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ge=null,se=null;_.depth&&(se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?Hs:Is,ge=_.stencil?no:ki);let we={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ci(f.textureWidth,f.textureHeight,{format:Mi,type:Qn,depthTexture:new Ds(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ci(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(V){for(let ce=0;ce<V.removed.length;ce++){let oe=V.removed[ce],ge=S.indexOf(oe);ge>=0&&(S[ge]=null,b[ge].disconnect(oe))}for(let ce=0;ce<V.added.length;ce++){let oe=V.added[ce],ge=S.indexOf(oe);if(ge===-1){for(let we=0;we<b.length;we++)if(we>=S.length){S.push(oe),ge=we;break}else if(S[we]===null){S[we]=oe,ge=we;break}if(ge===-1)break}let se=b[ge];se&&se.connect(oe)}}function A(V,ce){ce===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ce.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ce=V.near,oe=V.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),k.near=P.near=C.near=ce,k.far=P.far=C.far=oe,(E!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),E=k.near,X=k.far),k.layers.mask=V.layers.mask|6,C.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let ge=V.parent,se=k.cameras;A(k,ge);for(let we=0;we<se.length;we++)A(se[we],ge);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&V.isPerspectiveCamera&&(L={camera:V,fov:V.fov,zoom:V.zoom}),I(V,k,ge)};function I(V,ce,oe){oe===null?V.matrix.copy(ce.matrixWorld):(V.matrix.copy(oe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ce.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ce.projectionMatrix),V.projectionMatrixInverse.copy(ce.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Vr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(V){return m[V]};let B=null;function K(V,ce){if(u=ce.getViewerPose(c||o),g=ce,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ge=!1;oe.length!==k.cameras.length&&(k.cameras.length=0,ge=!0);for(let ae=0;ae<oe.length;ae++){let ve=oe[ae],he=null;if(d!==null)he=d.getViewport(ve);else{let ee=h.getViewSubImage(f,ve);he=ee.viewport,ae===0&&(e.setRenderTargetTextures(v,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(v))}let H=U[ae];H===void 0&&(H=new pn,H.layers.enable(ae),H.viewport=new Pt,U[ae]=H),H.matrix.fromArray(ve.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(ve.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(he.x,he.y,he.width,he.height),ae===0&&(k.matrix.copy(H.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ge===!0&&k.cameras.push(H)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let ae=h.getDepthInformation(oe[0]);ae&&ae.isValid&&ae.texture&&p.init(ae,s.renderState)}if(se&&se.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let ae=0;ae<oe.length;ae++){let ve=oe[ae].camera;if(ve){let he=m[ve];he||(he=new hl,m[ve]=he);let H=h.getCameraImage(ve);he.sourceTexture=H}}}}for(let oe=0;oe<b.length;oe++){let ge=S[oe],se=b[oe];ge!==null&&se!==void 0&&se.update(ge,ce,c||o)}B&&B(V,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let le=new k0;le.setAnimationLoop(K),this.setAnimationLoop=function(V){B=V},this.dispose=function(){}}},lb=new tt,J0=new st;J0.set(-1,0,0,0,1,0,0,0,1);function cb(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,v=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(J0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,e,t,n){let s={},r={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,M){let v=s[_.id];v===void 0&&(g(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(_,b);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),v=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=v.length;S<x;S++){let w=v[S];if(Array.isArray(w))for(let L=0,C=w.length;L<C;L++)u(w[L],S,L,b);else u(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,v,b){if(f(_,M,v,b)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let L=0;L<x.length;L++){let C=x[L],P=y(C,!0);h(C,_.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,b){let S=_.value,x=M+"_"+v;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let w=b[x],L=!1;for(let C=0;C<S.length;C++)d(S[C],w,C)===!0&&(L=!0);return L}return d(S,b,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let b=M[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function g(_){let M=_.uniforms,v=0,b=16;for(let x=0,w=M.length;x<w;x++){let L=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,P=L.length;C<P;C++){let U=L[C],k=Array.isArray(U.value)?U.value:[U.value],E=Array.isArray(M[x])||Array.isArray(U.value),X=v;for(let D=0,z=k.length;D<z;D++){let A=k[D],I=y(A,E),B=v%b,K=B%I.boundary,le=B+K;v+=K,le!==0&&b-le<I.storage&&(v+=b-le),D===0&&(X=v),v+=I.storage}let F=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new F((v-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function fb(){return hs===null&&(hs=new Ls(hb,16,16,pr,Hi),hs.name="DFG_LUT",hs.minFilter=en,hs.magFilter=en,hs.wrapS=_i,hs.wrapT=_i,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var fa=class{constructor(e={}){let{canvas:t=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=d,p=new Set([Eu,Tu,wu]),m=new Set([Qn,ki,la,no,Mu,bu]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,U=null,k=null,E=null,X=null;this._outputColorSpace=sn;let F=0,D=0,z=null,A=-1,I=null,B=new Pt,K=new Pt,le=null,V=new Be(0),ce=0,oe=t.width,ge=t.height,se=1,we=null,Ve=null,ae=new Pt(0,0,oe,ge),ve=new Pt(0,0,oe,ge),he=!1,H=new ur,ee=new tu,j=!1,q=!1,G=new tt,Q=new Z,ne=new Pt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Se(){return z===null?se:1}let O=n;function De(R,Y){return t.getContext(R,Y)}let Ce,Fe,xe,me,Ee,ke,N,T,J,Te,Me,Ne,Ue,ue,pe,Ae,W,ye,de,Re,Ie,Le,je;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",He,!1),O===null){let Y="webgl2";if(O=De(Y,R),O===null)throw De(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(R){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",He,!1),nt("WebGLRenderer: "+R.message),R}function lt(){Ce=new Sv(O),Ce.init(),Ie=new rb(O,Ce),Fe=new fv(O,Ce,e,Ie),xe=new ib(O,Ce),Fe.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),k=O.createFramebuffer(),E=O.createFramebuffer(),X=O.createFramebuffer(),me=new Ev(O),Ee=new VM,ke=new sb(O,Ce,xe,Ee,Fe,Ie,me),N=new bv(C),T=new R_(O),Le=new uv(O,T),J=new wv(O,T,me,Le),Te=new Rv(O,J,T,Le,me),ye=new Av(O,Fe,ke),pe=new dv(Ee),Me=new GM(C,N,Ce,Fe,Le,pe),Ne=new cb(C,Ee),Ue=new XM,ue=new jM(Ce),W=new cv(C,N,xe,Te,g,l),Ae=new nb(C,Te,Fe),je=new ub(O,me,Fe,xe),de=new hv(O,Ce,me),Re=new Tv(O,Ce,me),me.programs=Me.programs,C.capabilities=Fe,C.extensions=Ce,C.properties=Ee,C.renderLists=Ue,C.shadowMap=Ae,C.state=xe,C.info=me}y!==Qn&&(L=new Iv(y,t.width,t.height,a,s,r));let Pe=new ud(C,O);this.xr=Pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=Ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(oe,ge,!1))},this.getSize=function(R){return R.set(oe,ge)},this.setSize=function(R,Y,fe=!0){if(Pe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=R,ge=Y,t.width=Math.floor(R*se),t.height=Math.floor(Y*se),fe===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(oe*se,ge*se).floor()},this.setDrawingBufferSize=function(R,Y,fe){oe=R,ge=Y,se=fe,t.width=Math.floor(R*fe),t.height=Math.floor(Y*fe),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(y===Qn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,Y,fe,ie){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,Y,fe,ie),xe.viewport(B.copy(ae).multiplyScalar(Se()).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,Y,fe,ie){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,Y,fe,ie),xe.scissor(K.copy(ve).multiplyScalar(Se()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){xe.setScissorTest(he=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){Ve=R},this.getClearColor=function(R){return R.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,fe=!0){let ie=0;if(R){let re=!1;if(z!==null){let ze=z.texture.format;re=p.has(ze)}if(re){let ze=z.texture.type,Xe=m.has(ze),Oe=W.getClearColor(),We=W.getClearAlpha(),Ke=Oe.r,ot=Oe.g,gt=Oe.b;Xe?(_[0]=Ke,_[1]=ot,_[2]=gt,_[3]=We,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Ke,M[1]=ot,M[2]=gt,M[3]=We,O.clearBufferiv(O.COLOR,0,M))}else ie|=O.COLOR_BUFFER_BIT}Y&&(ie|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ie|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&O.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",He,!1),W.dispose(),Ue.dispose(),ue.dispose(),ke.dispose(),Ee.dispose(),N.dispose(),Te.dispose(),J.dispose(),Le.dispose(),je.dispose(),Me.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Np),Pe.removeEventListener("sessionend",Dp),Pr.stop()};function et(R){R.preventDefault(),ja("WebGLRenderer: Context Lost."),P=!0}function at(){ja("WebGLRenderer: Context Restored."),P=!1;let R=me.autoReset,Y=Ae.enabled,fe=Ae.autoUpdate,ie=Ae.needsUpdate,re=Ae.type;lt(),me.autoReset=R,Ae.enabled=Y,Ae.autoUpdate=fe,Ae.needsUpdate=ie,Ae.type=re}function He(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ut(R){let Y=R.target;Y.removeEventListener("dispose",Ut),vn(Y)}function vn(R){er(R),Ee.remove(R)}function er(R){let Y=Ee.get(R).programs;Y!==void 0&&(Y.forEach(function(fe){Me.releaseProgram(fe)}),R.isShaderMaterial&&Me.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,fe,ie,re,ze){Y===null&&(Y=_e);let Xe=re.isMesh&&re.matrixWorld.determinantAffine()<0,Oe=Mx(R,Y,fe,ie,re);xe.setMaterial(ie,Xe);let We=fe.index,Ke=1;if(ie.wireframe===!0){if(We=J.getWireframeAttribute(fe),We===void 0)return;Ke=2}let ot=fe.drawRange,gt=fe.attributes.position,qe=ot.start*Ke,xt=(ot.start+ot.count)*Ke;ze!==null&&(qe=Math.max(qe,ze.start*Ke),xt=Math.min(xt,(ze.start+ze.count)*Ke)),We!==null?(qe=Math.max(qe,0),xt=Math.min(xt,We.count)):gt!=null&&(qe=Math.max(qe,0),xt=Math.min(xt,gt.count));let un=xt-qe;if(un<0||un===1/0)return;Le.setup(re,ie,Oe,fe,We);let Vt,kt=de;if(We!==null&&(Vt=T.get(We),kt=Re,kt.setIndex(Vt)),re.isMesh)ie.wireframe===!0?(xe.setLineWidth(ie.wireframeLinewidth*Se()),kt.setMode(O.LINES)):kt.setMode(O.TRIANGLES);else if(re.isLine){let Nn=ie.linewidth;Nn===void 0&&(Nn=1),xe.setLineWidth(Nn*Se()),re.isLineSegments?kt.setMode(O.LINES):re.isLineLoop?kt.setMode(O.LINE_LOOP):kt.setMode(O.LINE_STRIP)}else re.isPoints?kt.setMode(O.POINTS):re.isSprite&&kt.setMode(O.TRIANGLES);if(re.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))kt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Nn=re._multiDrawStarts,Ye=re._multiDrawCounts,Vn=re._multiDrawCount,It=We?T.get(We).bytesPerElement:1,Lr=Ee.get(ie).currentProgram.getUniforms();for(let Dn=0;Dn<Vn;Dn++)Lr.setValue(O,"_gl_DrawID",Dn),kt.render(Nn[Dn]/It,Ye[Dn])}else if(re.isInstancedMesh)kt.renderInstances(qe,un,re.count);else if(fe.isInstancedBufferGeometry){let Nn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ye=Math.min(fe.instanceCount,Nn);kt.renderInstances(qe,un,Ye)}else kt.render(qe,un)};function Lp(R,Y,fe,ie){U!==null&&R.isNodeMaterial&&U.setObject(ie,R),j===!0&&pe.setState(R,fe,!1),R.transparent===!0&&R.side===Lt&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Oa(R,Y,ie),R.side=ls,R.needsUpdate=!0,Oa(R,Y,ie),R.side=Lt):Oa(R,Y,ie)}this.compile=function(R,Y,fe=null){fe===null&&(fe=R),U!==null&&U.renderStart(R,Y,fe),S=ue.get(fe),S.init(Y),w.push(S),fe.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),R!==fe&&R.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),q=this.localClippingEnabled,j=pe.init(this.clippingPlanes,q),j===!0&&pe.setGlobalState(this.clippingPlanes,Y),U!==null&&Ae.render(S.state.shadowsArray,fe,Y);let ie=new Set;return R.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let ze=re.material;if(ze)if(Array.isArray(ze))for(let Xe=0;Xe<ze.length;Xe++){let Oe=ze[Xe];Lp(Oe,fe,Y,re),ie.add(Oe)}else Lp(ze,fe,Y,re),ie.add(ze)}),S=w.pop(),U!==null&&U.renderEnd(),ie},this.compileAsync=function(R,Y,fe=null){let ie=this.compile(R,Y,fe);return new Promise(re=>{function ze(){if(ie.forEach(function(Xe){let We=Ee.get(Xe).currentProgram;(We===void 0||We.isReady())&&ie.delete(Xe)}),ie.size===0){re(R);return}setTimeout(ze,10)}Ce.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let kh=null;function yx(R){kh&&kh(R)}function Np(){Pr.stop()}function Dp(){Pr.start()}let Pr=new k0;Pr.setAnimationLoop(yx),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(R){kh=R,Pe.setAnimationLoop(R),R===null?Pr.stop():Pr.start()},Pe.addEventListener("sessionstart",Np),Pe.addEventListener("sessionend",Dp),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(R,Y);let fe=Pe.enabled===!0&&Pe.isPresenting===!0,ie=L!==null&&(z===null||fe)&&L.begin(C,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(Y),Y=Pe.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,Y,z),S=ue.get(R,w.length),S.init(Y),S.state.textureUnits=ke.getTextureUnits(),w.push(S),G.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ee.setFromArrayCamera(Y):H.setFromProjectionMatrix(G,yi,Y.reversedDepth),q=this.localClippingEnabled,j=pe.init(this.clippingPlanes,q),b=Ue.get(R,x.length),b.init(),x.push(b),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let Xe=C.xr.getDepthSensingMesh();Xe!==null&&Hh(Xe,Y,-1/0,C.sortObjects)}Hh(R,Y,0,C.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),C.sortObjects===!0&&b.sort(we,Ve),be=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,be&&W.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),j===!0&&pe.beginShadows();let re=S.state.shadowsArray;if(Ae.render(re,R,Y),j===!0&&pe.endShadows(),(ie&&L.hasRenderPass())===!1){let Xe=b.opaque,Oe=b.transmissive;if(S.setupLights(),Y.isArrayCamera){let We=Y.cameras;if(Oe.length>0)for(let Ke=0,ot=We.length;Ke<ot;Ke++){let gt=We[Ke];Fp(Xe,Oe,R,gt)}be&&W.render(R);for(let Ke=0,ot=We.length;Ke<ot;Ke++){let gt=We[Ke];Up(b,R,gt,gt.viewport)}}else Oe.length>0&&Fp(Xe,Oe,R,Y),be&&W.render(R),Up(b,R,Y)}z!==null&&D===0&&(ke.updateMultisampleRenderTarget(z),ke.updateRenderTargetMipmap(z)),ie&&L.end(C),R.isScene===!0&&R.onAfterRender(C,R,Y),Le.resetDefaultState(),A=-1,I=null,w.pop(),w.length>0?(S=w[w.length-1],ke.setTextureUnits(S.state.textureUnits),j===!0&&pe.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,U!==null&&U.renderEnd()};function Hh(R,Y,fe,ie){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Xe=Y.isArrayCamera?ee:H;if(!R.frustumCulled||R.intersectsFrustum(Xe)){ie&&ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(G);let Oe=Te.update(R),We=R.material;We.visible&&b.push(R,Oe,We,fe,ne.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let Xe=Y.isArrayCamera?ee:H;if(!R.frustumCulled||R.intersectsFrustum(Xe)){let Oe=Te.update(R),We=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ne.copy(R.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ne.copy(Oe.boundingSphere.center)),ne.applyMatrix4(R.matrixWorld).applyMatrix4(G)),Array.isArray(We)){let Ke=Oe.groups;for(let ot=0,gt=Ke.length;ot<gt;ot++){let qe=Ke[ot],xt=We[qe.materialIndex];xt&&xt.visible&&b.push(R,Oe,xt,fe,ne.z,qe,Y)}}else We.visible&&b.push(R,Oe,We,fe,ne.z,null,Y)}}}let ze=R.children;for(let Xe=0,Oe=ze.length;Xe<Oe;Xe++)Hh(ze[Xe],Y,fe,ie)}function Up(R,Y,fe,ie){let{opaque:re,transmissive:ze,transparent:Xe}=R;S.setupLightsView(fe),j===!0&&pe.setGlobalState(C.clippingPlanes,fe),ie&&xe.viewport(B.copy(ie)),re.length>0&&gc(re,Y,fe),ze.length>0&&gc(ze,Y,fe),Xe.length>0&&gc(Xe,Y,fe),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Fp(R,Y,fe,ie){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ie.id]===void 0){let qe=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ie.id]=new ci(1,1,{generateMipmaps:!0,type:qe?Hi:Qn,minFilter:$n,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ze=S.state.transmissionRenderTarget[ie.id],Xe=ie.viewport||B;ze.setSize(Xe.z*C.transmissionResolutionScale,Xe.w*C.transmissionResolutionScale);let Oe=C.getRenderTarget(),We=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(ze),C.getClearColor(V),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),be&&W.render(fe);let ot=C.toneMapping;C.toneMapping=cs;let gt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),S.setupLightsView(ie),j===!0&&pe.setGlobalState(C.clippingPlanes,ie),gc(R,fe,ie),ke.updateMultisampleRenderTarget(ze),ke.updateRenderTargetMipmap(ze),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let xt=0,un=Y.length;xt<un;xt++){let Vt=Y[xt],{object:kt,geometry:Nn,material:Ye,group:Vn}=Vt;if(Ye.side===Lt&&kt.layers.test(ie.layers)){let It=Ye.side;Ye.side=gn,Ye.needsUpdate=!0,Op(kt,fe,ie,Nn,Ye,Vn),Ye.side=It,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(ke.updateMultisampleRenderTarget(ze),ke.updateRenderTargetMipmap(ze))}C.setRenderTarget(Oe,We,Ke),C.setClearColor(V,ce),gt!==void 0&&(ie.viewport=gt),C.toneMapping=ot}function gc(R,Y,fe){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let re=0,ze=R.length;re<ze;re++){let Xe=R[re],{object:Oe,geometry:We,group:Ke}=Xe,ot=Xe.material;ot.allowOverride===!0&&ie!==null&&(ot=ie),Oe.layers.test(fe.layers)&&Op(Oe,Y,fe,We,ot,Ke)}}function Op(R,Y,fe,ie,re,ze){U!==null&&re.isNodeMaterial&&U.setObject(R,re),R.onBeforeRender(C,Y,fe,ie,re,ze),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(C,Y,fe,ie,R,ze),re.transparent===!0&&re.side===Lt&&re.forceSinglePass===!1?(re.side=gn,re.needsUpdate=!0,C.renderBufferDirect(fe,Y,ie,re,R,ze),re.side=ls,re.needsUpdate=!0,C.renderBufferDirect(fe,Y,ie,re,R,ze),re.side=Lt):C.renderBufferDirect(fe,Y,ie,re,R,ze),R.onAfterRender(C,Y,fe,ie,re,ze)}function Bp(R){let Y=0;for(let fe of R)fe.texture!==null&&Y++;return Y}function Oa(R,Y,fe){Y.isScene!==!0&&(Y=_e);let ie=Ee.get(R),re=S.state.lights,ze=S.state.shadowsArray,Xe=re.state.version,Oe=Me.getParameters(R,re.state,ze,Y,fe,S.state.lightProbeGridArray),We=Me.getProgramCacheKey(Oe),Ke=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,ie.fog=Y.fog;let ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=N.get(R.envMap||ie.environment,ot),ie.envMapRotation=ie.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",Ut),Ke=new Map,ie.programs=Ke,ie.programVariants=new Map);let gt=Ke.get(We);if(gt!==void 0){if(ie.currentProgram===gt&&ie.lightsStateVersion===Xe)return kp(R,Oe),gt}else Oe.uniforms=Me.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,fe,Oe),R.onBeforeCompile(Oe,C),gt=Me.acquireProgram(Oe,We),Ke.set(We,gt),ie.uniforms=Oe.uniforms;let qe=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=pe.uniform),kp(R,Oe),ie.needsLights=Sx(R),ie.lightsStateVersion=Xe,ie.needsLights&&(qe.ambientLightColor.value=re.state.ambient,qe.lightProbe.value=re.state.probe,qe.sunLights.value=re.state.sun,qe.sunLightShadows.value=re.state.sunShadow,qe.directionalLights.value=re.state.directional,qe.directionalLightShadows.value=re.state.directionalShadow,qe.spotLights.value=re.state.spot,qe.spotLightShadows.value=re.state.spotShadow,qe.rectAreaLights.value=re.state.rectArea,qe.ltc_1.value=re.state.rectAreaLTC1,qe.ltc_2.value=re.state.rectAreaLTC2,qe.pointLights.value=re.state.point,qe.pointLightShadows.value=re.state.pointShadow,qe.hemisphereLights.value=re.state.hemi,qe.sunShadowMatrix.value=re.state.sunShadowMatrix,qe.sunShadowCascade.value=re.state.sunShadowCascade,qe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,qe.spotLightMatrix.value=re.state.spotLightMatrix,qe.spotLightMap.value=re.state.spotLightMap,qe.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=Bp(S.state.lightProbeGridArray),ie.currentProgram=gt,ie.uniformsList=null,gt}function vx(R,Y,fe,ie,re){let ze=Ee.get(R),Xe=ze.currentProgram.id+","+ie+","+re,Oe=ze.programVariants.get(Xe);return Oe===void 0?(Oe=Oa(R,Y,fe),ze.programVariants.set(Xe,Oe)):(ze.currentProgram=Oe,ze.uniformsList=null,ze.outputColorSpace=ie,ze.toneMapping=re),Oe}function zp(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=ha.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function kp(R,Y){let fe=Ee.get(R);fe.outputColorSpace=Y.outputColorSpace,fe.batching=Y.batching,fe.batchingColor=Y.batchingColor,fe.instancing=Y.instancing,fe.instancingColor=Y.instancingColor,fe.instancingMorph=Y.instancingMorph,fe.skinning=Y.skinning,fe.morphTargets=Y.morphTargets,fe.morphNormals=Y.morphNormals,fe.morphColors=Y.morphColors,fe.morphTargetsCount=Y.morphTargetsCount,fe.numClippingPlanes=Y.numClippingPlanes,fe.numIntersection=Y.numClipIntersection,fe.vertexAlphas=Y.vertexAlphas,fe.vertexTangents=Y.vertexTangents,fe.toneMapping=Y.toneMapping}function Mx(R,Y,fe,ie,re){Y.isScene!==!0&&(Y=_e),ke.resetTextureUnits();let ze=Y.fog,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?Y.environment:null,Oe=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ft.workingColorSpace,We=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ke=N.get(ie.envMap||Xe,We),ot=ie.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,gt=!!fe.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),qe=!!fe.morphAttributes.position,xt=!!fe.morphAttributes.normal,un=!!fe.morphAttributes.color,Vt=cs;ie.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Vt=C.toneMapping);let kt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Nn=kt!==void 0?kt.length:0,Ye=Ee.get(ie),Vn=S.state.lights;if(j===!0&&(q===!0||R!==I)){let Jt=R===I&&ie.id===A;pe.setState(ie,R,Jt)}let It=!1,Lr=!1;ie.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Vn.state.version||re.isBatchedMesh&&Ye.batching===!1||!re.isBatchedMesh&&Ye.batching===!0||re.isBatchedMesh&&Ye.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ye.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ye.instancing===!1||!re.isInstancedMesh&&Ye.instancing===!0||re.isSkinnedMesh&&Ye.skinning===!1||!re.isSkinnedMesh&&Ye.skinning===!0||re.isInstancedMesh&&Ye.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ye.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ye.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ye.instancingMorph===!1&&re.morphTexture!==null||Ye.envMap!==Ke||ie.fog===!0&&Ye.fog!==ze||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==pe.numPlanes||Ye.numIntersection!==pe.numIntersection)||Ye.vertexAlphas!==ot||Ye.vertexTangents!==gt||Ye.morphTargets!==qe||Ye.morphNormals!==xt||Ye.morphColors!==un||Ye.morphTargetsCount!==Nn||Ye.numLightProbeGrids!==Bp(S.state.lightProbeGridArray)?It=!0:(Ye.outputColorSpace!==Oe||Ye.toneMapping!==Vt)&&(Lr=!0):(It=!0,Ye.__version=ie.version);let Dn=Ye.currentProgram;(It===!0||Lr===!0)&&(Dn=Lr===!0?vx(ie,Y,re,Oe,Vt):Oa(ie,Y,re),U&&ie.isNodeMaterial&&U.onUpdateProgram(ie,Dn,Ye));let xc=!1,tr=!1,Nr=!1,Tt=Dn.getUniforms(),Rn=Ye.uniforms;if(xe.useProgram(Dn.program)&&(xc=!0,tr=!0,Nr=!0),ie.id!==A&&(A=ie.id,tr=!0),xc||I!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Tt.setValue(O,"projectionMatrix",R.projectionMatrix),Tt.setValue(O,"viewMatrix",R.matrixWorldInverse);let Mn=Tt.map.cameraPosition;Mn!==void 0&&Mn.setValue(O,Q.setFromMatrixPosition(R.matrixWorld)),Fe.logarithmicDepthBuffer&&Tt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Tt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,tr=!0,Nr=!0)}if(Ye.needsLights&&(Vn.state.sunShadowMap.length>0&&Tt.setValue(O,"sunShadowMap",Vn.state.sunShadowMap,ke),Vn.state.directionalShadowMap.length>0&&Tt.setValue(O,"directionalShadowMap",Vn.state.directionalShadowMap,ke),Vn.state.spotShadowMap.length>0&&Tt.setValue(O,"spotShadowMap",Vn.state.spotShadowMap,ke),Vn.state.pointShadowMap.length>0&&Tt.setValue(O,"pointShadowMap",Vn.state.pointShadowMap,ke)),re.isSkinnedMesh){Tt.setOptional(O,re,"bindMatrix"),Tt.setOptional(O,re,"bindMatrixInverse");let Jt=re.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Tt.setValue(O,"boneTexture",Jt.boneTexture,ke))}re.isBatchedMesh&&(Tt.setOptional(O,re,"batchingTexture"),Tt.setValue(O,"batchingTexture",re._matricesTexture,ke),Tt.setOptional(O,re,"batchingIdTexture"),Tt.setValue(O,"batchingIdTexture",re._indirectTexture,ke),Tt.setOptional(O,re,"batchingColorTexture"),re._colorsTexture!==null&&Tt.setValue(O,"batchingColorTexture",re._colorsTexture,ke));let Pi=fe.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&ye.update(re,fe,Dn),(tr||Ye.receiveShadow!==re.receiveShadow)&&(Ye.receiveShadow=re.receiveShadow,Tt.setValue(O,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&Y.environment!==null&&(Rn.envMapIntensity.value=Y.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=fb()),tr){if(Tt.setValue(O,"toneMappingExposure",C.toneMappingExposure),Ye.needsLights&&bx(Rn,Nr),ze&&ie.fog===!0&&Ne.refreshFogUniforms(Rn,ze),Ne.refreshMaterialUniforms(Rn,ie,se,ge,S.state.transmissionRenderTarget[R.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Jt=v,Mn=0;for(let bs of S.state.lightProbeGridArray)bs.texture!==null&&(Jt.textures[Mn]=bs.texture,Jt.min[Mn]=bs.boundingBox.min,Jt.max[Mn]=bs.boundingBox.max,Jt.resolution[Mn]=bs.resolution,Mn++);for(let bs in Jt)Jt[bs].length=Mn;Rn.probesSH.value=Jt.textures,Rn.probesMin.value=Jt.min,Rn.probesMax.value=Jt.max,Rn.probesResolution.value=Jt.resolution}ha.upload(O,zp(Ye),Rn,ke)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ha.upload(O,zp(Ye),Rn,ke),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Tt.setValue(O,"center",re.center),Tt.setValue(O,"modelViewMatrix",re.modelViewMatrix),Tt.setValue(O,"normalMatrix",re.normalMatrix),Tt.setValue(O,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let Jt=ie.uniformsGroups;for(let Mn=0,bs=Jt.length;Mn<bs;Mn++){let Gp=Jt[Mn];je.update(Gp,Dn),je.bind(Gp,Dn)}}return Dn}function bx(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Sx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,Y,fe){let ie=Ee.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Ee.get(R.texture).__webglTexture=Y,Ee.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:fe,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let fe=Ee.get(R);fe.__webglFramebuffer=Y,fe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,fe=0){z=R,F=Y,D=fe;let ie=null,re=!1,ze=!1;if(R){let Oe=Ee.get(R);if(Oe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(O.FRAMEBUFFER,Oe.__webglFramebuffer),B.copy(R.viewport),K.copy(R.scissor),le=R.scissorTest,xe.viewport(B),xe.scissor(K),xe.setScissorTest(le),A=-1;return}else if(Oe.__webglFramebuffer===void 0)ke.setupRenderTarget(R);else if(Oe.__hasExternalTextures)ke.rebindTextures(R,Ee.get(R.texture).__webglTexture,Ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ot=R.depthTexture;if(Oe.__boundDepthTexture!==ot){if(ot!==null&&Ee.has(ot)&&(R.width!==ot.image.width||R.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let Ke=Ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?ie=Ke[Y][fe]:ie=Ke[Y],re=!0):R.samples>0&&ke.useMultisampledRTT(R)===!1?ie=Ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?ie=Ke[fe]:ie=Ke,B.copy(R.viewport),K.copy(R.scissor),le=R.scissorTest}else B.copy(ae).multiplyScalar(se).floor(),K.copy(ve).multiplyScalar(se).floor(),le=he;if(fe!==0&&(ie=k),xe.bindFramebuffer(O.FRAMEBUFFER,ie)&&xe.drawBuffers(R,ie),xe.viewport(B),xe.scissor(K),xe.setScissorTest(le),re){let Oe=Ee.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,fe)}else if(ze){let Oe=Y;for(let We=0;We<R.textures.length;We++){let Ke=Ee.get(R.textures[We]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+We,Ke.__webglTexture,fe,Oe)}}else if(R!==null&&fe!==0){let Oe=Ee.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Oe.__webglTexture,fe)}A=-1};function Hp(R){let Y=Ee.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=Fe.textureFormatReadable(R.format),Y.__typeReadable=Fe.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,fe,ie,re,ze,Xe,Oe=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(We=We[Xe],Array.isArray(We)&&(We=We[0])),We){xe.bindFramebuffer(O.FRAMEBUFFER,We);try{let Ke=R.textures[Oe],ot=Ke.format,gt=Ke.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Oe);let qe=Hp(Ke);if(qe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-ie&&fe>=0&&fe<=R.height-re&&O.readPixels(Y,fe,ie,re,Ie.convert(ot),Ie.convert(gt),ze)}finally{let Ke=z!==null?Ee.get(z).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,Y,fe,ie,re,ze,Xe,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(We=We[Xe],Array.isArray(We)&&(We=We[0])),We)if(Y>=0&&Y<=R.width-ie&&fe>=0&&fe<=R.height-re){xe.bindFramebuffer(O.FRAMEBUFFER,We);let Ke=R.textures[Oe],ot=Ke.format,gt=Ke.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Oe);let qe=Hp(Ke);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.bufferData(O.PIXEL_PACK_BUFFER,ze.byteLength,O.STREAM_READ),O.readPixels(Y,fe,ie,re,Ie.convert(ot),Ie.convert(gt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let un=z!==null?Ee.get(z).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,un);let Vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await d0(O,Vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ze),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(xt),O.deleteSync(Vt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,fe=0){let ie=Math.pow(2,-fe),re=Math.floor(R.image.width*ie),ze=Math.floor(R.image.height*ie),Xe=Y!==null?Y.x:0,Oe=Y!==null?Y.y:0;ke.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,fe,0,0,Xe,Oe,re,ze),xe.unbindTexture()},this.copyTextureToTexture=function(R,Y,fe=null,ie=null,re=0,ze=0){let Xe,Oe,We,Ke,ot,gt,qe,xt,un,Vt=R.isCompressedTexture?R.mipmaps[ze]:R.image;if(fe!==null)Xe=fe.max.x-fe.min.x,Oe=fe.max.y-fe.min.y,We=fe.isBox3?fe.max.z-fe.min.z:1,Ke=fe.min.x,ot=fe.min.y,gt=fe.isBox3?fe.min.z:0;else{let Tt=Math.pow(2,-re);Xe=Math.floor(Vt.width*Tt),Oe=Math.floor(Vt.height*Tt),R.isDataArrayTexture?We=Vt.depth:R.isData3DTexture?We=Math.floor(Vt.depth*Tt):We=1,Ke=0,ot=0,gt=0}ie!==null?(qe=ie.x,xt=ie.y,un=ie.z):(qe=0,xt=0,un=0);let kt=Ie.convert(Y.format),Nn=Ie.convert(Y.type),Ye;Y.isData3DTexture?(ke.setTexture3D(Y,0),Ye=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ke.setTexture2DArray(Y,0),Ye=O.TEXTURE_2D_ARRAY):(ke.setTexture2D(Y,0),Ye=O.TEXTURE_2D),xe.activeTexture(O.TEXTURE0),xe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),xe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),xe.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let Vn=xe.getParameter(O.UNPACK_ROW_LENGTH),It=xe.getParameter(O.UNPACK_IMAGE_HEIGHT),Lr=xe.getParameter(O.UNPACK_SKIP_PIXELS),Dn=xe.getParameter(O.UNPACK_SKIP_ROWS),xc=xe.getParameter(O.UNPACK_SKIP_IMAGES);xe.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),xe.pixelStorei(O.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,gt);let tr=R.isDataArrayTexture||R.isData3DTexture,Nr=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Tt=Ee.get(R),Rn=Ee.get(Y),Pi=Ee.get(Tt.__renderTarget),Jt=Ee.get(Rn.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,Pi.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Mn=0;Mn<We;Mn++)tr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,re,gt+Mn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(Y).__webglTexture,ze,un+Mn)),O.blitFramebuffer(Ke,ot,Ke+Xe,ot+Oe,qe,xt,qe+Xe,xt+Oe,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(re!==0||R.isRenderTargetTexture||Ee.has(R)){let Tt=Ee.get(R),Rn=Ee.get(Y);xe.bindFramebuffer(O.READ_FRAMEBUFFER,E),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let Pi=0;Pi<We;Pi++)tr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tt.__webglTexture,re,gt+Pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,re),Nr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rn.__webglTexture,ze,un+Pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rn.__webglTexture,ze),re!==0?O.blitFramebuffer(Ke,ot,Ke+Xe,ot+Oe,qe,xt,qe+Xe,xt+Oe,O.COLOR_BUFFER_BIT,O.NEAREST):Nr?O.copyTexSubImage3D(Ye,ze,qe,xt,un+Pi,Ke,ot,Xe,Oe):O.copyTexSubImage2D(Ye,ze,qe,xt,Ke,ot,Xe,Oe);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Nr?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Ye,ze,qe,xt,un,Xe,Oe,We,kt,Nn,Vt.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(Ye,ze,qe,xt,un,Xe,Oe,We,kt,Vt.data):O.texSubImage3D(Ye,ze,qe,xt,un,Xe,Oe,We,kt,Nn,Vt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ze,qe,xt,Xe,Oe,kt,Nn,Vt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ze,qe,xt,Vt.width,Vt.height,kt,Vt.data):O.texSubImage2D(O.TEXTURE_2D,ze,qe,xt,Xe,Oe,kt,Nn,Vt);xe.pixelStorei(O.UNPACK_ROW_LENGTH,Vn),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Lr),xe.pixelStorei(O.UNPACK_SKIP_ROWS,Dn),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,xc),ze===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&O.generateMipmap(Ye),xe.unbindTexture()},this.initRenderTarget=function(R){Ee.get(R).__webglFramebuffer===void 0&&ke.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ke.setTextureCube(R,0):R.isData3DTexture?ke.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ke.setTexture2DArray(R,0):ke.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){F=0,D=0,z=null,xe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function hd(i,e){if(e===Hf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ca||e===Ll){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ca)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function uh(i){let e=new Map,t=new Map,n=i.clone();return j0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function j0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)j0(i.children[n],e.children[n],t)}var hh=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _d(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new fh(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fh(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ld(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ks.extractUrlBase(e);o=ks.resolveURL(c,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ta(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ng){try{o[dt.KHR_BINARY_GLTF]=new Nd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new gd;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Dd(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new Ud;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new Fd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function db(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},md=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yl(u),c.distance=h;break;case"spot":c=new _l(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ds(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},gd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,sn))}return Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_d=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(r,r)}return Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,sn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ed=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,sn)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Kn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Id=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Pd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},fh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Ld=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==bi.TRIANGLES&&c.mode!==bi.TRIANGLE_STRIP&&c.mode!==bi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let y=new tt,p=new Z,m=new rn,_=new Z(1,1,1),M=new Sn(g.geometry,g.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&_.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,y.compose(p,m,_));let v=null;for(let b in l)if(b==="_COLOR_0"){let S=l[b];M.instanceColor=new Ns(S.array,S.itemSize,S.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(v===null){let x=M.geometry;v=new wt,v.name=x.name;for(let w in x.attributes)v.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)v.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)v.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),M.geometry=v}let S=l[b];v.setAttribute(b,new Ns(S.array,S.itemSize,S.normalized))}St.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},ng="glTF",Ol=12,$0={JSON:1313821514,BIN:5130562},Nd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ng)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ol,r=new DataView(e,Ol),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===$0.JSON){let c=new Uint8Array(e,Ol+o,a);this.content=n.decode(c)}else if(l===$0.BIN){let c=Ol+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Bd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Bd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=pa[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let y=d.attributes[g],p=l[g];p!==void 0&&(y.normalized=p)}h(d)},a,c,Xn,f)})})}},Ud=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Fd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},dh=class extends os{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,y=g-c,p=-2*d+3*f,m=d-f,_=1-p,M=m-f+h;for(let v=0;v!==a;v++){let b=o[y+v+a],S=o[y+v+l]*u,x=o[g+v+a],w=o[g+v]*u;r[v]=_*b+M*S+p*x+m*w}return r}},pb=new rn,Od=class extends dh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return pb.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Q0={9728:an,9729:en,9984:yu,9985:aa,9986:to,9987:$n},eg={33071:_i,33648:Xo,10497:Fi},fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mb={CUBICSPLINE:void 0,LINEAR:Gr,STEP:Hr},dd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Yr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ls})),i.DefaultMaterial}function ro(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ds(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function _b(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yb(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pd(t.attributes):e=i.indices+":"+pd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pd(i.targets[n]);return e}function pd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Mb=new tt,kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new db,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new gl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ml(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ro(r,a,s),ds(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=fd[s.type],a=pa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new on(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=fd[s.type],c=pa[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(_);M||(y=new c(a,m*d,s.count*d/u),M=new Ps(y,d/u),t.cache.add(_,M)),p=new rs(M,l,f%d/u,g)}else a===null?y=new c(s.count*l):y=new c(a,f,s.count*l),p=new on(y,l,g);if(s.sparse!==void 0){let m=fd.SCALAR,_=pa[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,b=new _(o[1],M,s.sparse.count*m),S=new c(o[2],v,s.sparse.count*l);a!==null&&(p=new on(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,w=b.length;x<w;x++){let L=b[x];if(p.setX(L,S[x*l]),l>=2&&p.setY(L,S[x*l+1]),l>=3&&p.setZ(L,S[x*l+2]),l>=4&&p.setW(L,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Q0[f.magFilter]||en,u.minFilter=Q0[f.minFilter]||$n,u.wrapS=eg[f.wrapS]||Fi,u.wrapT=eg[f.wrapT]||Fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==an&&u.minFilter!==en,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let y=d;t.isImageBitmapLoader===!0&&(y=function(p){let m=new mn(p);m.needsUpdate=!0,d(m)}),t.load(ks.resolveURL(f,r.path),y,void 0,g)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),ds(f,o),f.userData.mimeType=o.mimeType||vb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Qo,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new $o,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Yr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,sn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let u=r.alphaMode||dd.OPAQUE;if(u===dd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===dd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],Xn)}return r.emissiveTexture!==void 0&&o!==Ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,sn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ds(h,r),t.associations.set(h,{materials:e}),r.extensions&&ro(s,h,r),h})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return tg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=yb(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=tg(new wt,c,t),c.mode===bi.TRIANGLE_STRIP?f=f.then(d=>hd(d,Ll)):c.mode===bi.TRIANGLE_FAN&&(f=f.then(d=>hd(d,ca))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?gb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let y=u[d],p=o[d],m,_=c[d];if(p.mode===bi.TRIANGLES||p.mode===bi.TRIANGLE_STRIP||p.mode===bi.TRIANGLE_FAN||p.mode===void 0){let M=r.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&v?new sl(y,_):new _t(y,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===bi.LINES)m=new ol(y,_);else if(p.mode===bi.LINE_STRIP)m=new Xr(y,_);else if(p.mode===bi.LINE_LOOP)m=new al(y,_);else if(p.mode===bi.POINTS)m=new ll(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&_b(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ds(m,r),p.extensions&&ro(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ro(s,h[0],r),h[0];let f=new Kt;r.extensions&&ro(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(Vs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ds(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new tt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new rl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],y=d.target,p=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],y=h[3],p=h[4],m=[];for(let M=0,v=f.length;M<v;M++){let b=f[M],S=d[M],x=g[M],w=y[M],L=p[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let C=n._createAnimationTracks(b,S,x,w,L);if(C)for(let P=0;P<C.length;P++)m.push(C[P])}let _=new Kr(r,void 0,m);return ds(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Mb)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new Z().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new jo:c.length>1?u=new Kt:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ds(u,r),r.extensions&&ro(n,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Kt;n.name&&(r.name=s.createUniqueName(n.name)),ds(r,n),n.extensions&&ro(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(uh(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof On||f instanceof mn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}mr[r.path]===mr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(mr[r.path]){case mr.weights:u=Fs;break;case mr.rotation:u=Os;break;case mr.translation:case mr.scale:u=dr;break;default:n.itemSize===1?u=Fs:u=dr;break}let h=s.interpolation!==void 0?mb[s.interpolation]:Gr,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let y=new u(l[d]+"."+mr[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Os?Od:dh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bb(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new Z(l[0],l[1],l[2]),new Z(c[0],c[1],c[2])),a.normalized){let u=zd(pa[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new Z,l=new Z;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=zd(pa[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function tg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Bd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),ds(i,e),bb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xb(i,e.targets,t):i})}var wn=Z,gr=rn,xh=tt,{clamp:ig,smoothstep:Si}=Vs,Sb=Math.PI*2,wb=["reed","hunter","shell"],og=new Map,Tb={reed:{ReedHide:4748901,ReedSaddle:2440772,ReedScale:8562315,ReedCopper:14185791,ReedHorn:7362636,ReedBelly:12893845},hunter:{HunterHide:11095870,HunterScute:4267812,HunterHorn:14786907,HunterBelly:15053697},shell:{ReedHide:9074760,ReedSaddle:6508612,ReedScale:11112792,ReedCopper:13996105,ReedHorn:4929576,ReedBelly:14536857}};function Eb(i,e){let t=i.material,n=Tb[e][t.name];if(n===void 0)return;t.color.setHex(n),t.roughness=.64;let s=i.geometry.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o),u=Math.sin(.34*a+.21*l+.42*Math.sin(c*.58)),h=Math.sin(2.4*l-a*1.13+.79*c),f=.86+.1*u+.075*h+.16*Si(l,9,49);r[3*o]=f,r[3*o+1]=f,r[3*o+2]=f+.025}i.geometry.setAttribute("color",new on(r,3)),t.vertexColors=!0}var ph;async function ag(){if(!ph){let i=new hh;ph=Promise.all(wb.map(async e=>{let t=await i.loadAsync("./assets/"+e+".glb");t.scene.traverse(n=>{n.isMesh&&Eb(n,e)}),og.set(e,t)})).catch(e=>{throw ph=null,e})}await ph}var Hd=[],Ab=new Ht({vertexColors:!0,side:Lt});function Rb(i){if(Hd[i])return Hd[i];let e=new wt,t=[],n=[],s=[],r=32,o=12,a=new Be;for(let l=0;l<=r;l++)for(let c=0;c<o;c++){let u=l/r,h=Sb*c/o,f=Math.cos(h),d=Math.sin(h),g=Math.sin(Math.PI*u),y=Math.abs(f),p=u-.07*y,m=Math.hypot((u-.68)*9,y*1.38),_,M,v,b,S;if(i===0?(b=57,_=1.8-u+3.15*Si(u,.73,.89),_*=1-Si(u,.93,1),M=.89*_,v=16.8*u*u-6*g,S=u>.94?14221309:u>.83||.51<u&&u<.59?4194296:u>.76?16757829:Math.cos(u*59)>.4?606039:829108):(b=i===1?48:44,_=i===1?(5.5+3*u)*g:1.3*(1-u)+5.1*Math.pow(Math.sin(Math.PI*Si(u,.3,1)),.75),M=1.25*g,v=(i===1?2.2*g:5.3*u*u-2*g)+.34*_*f*f,S=m<.48||y>.97||u>.94?6619122:m<.96||u<.17||p>.32&&p<.39?1188940:m<1.12||p>.79?16772251:i===1?15964704:16729942),t.push(b*u,(_+.035)*f,v+(M+.035)*d),a.setHex(S).multiplyScalar(.89+.22*d+.19*y),n.push(a.r,a.g,a.b),l>0){let x=(l-1)*o+c,w=(l-1)*o+(c+1)%o;s.push(x,w,w+o,x,w+o,x+o)}}return e.setAttribute("position",new Qe(t,3)),e.setAttribute("color",new Qe(n,3)),e.setIndex(s),Hd[i]=e,e}var zl=new wn(0,1,0),sg=new wn(1,0,0),rg=new wn(-1,0,0),Bl=new wn(0,0,1),ma=new wn,mh=new wn,gh=new wn,Cb=new xh;function kl(i,e,t,n=!1){return ma.copy(e).normalize(),n?(mh.crossVectors(t,ma).normalize(),gh.crossVectors(ma,mh)):(gh.crossVectors(ma,t).normalize(),mh.crossVectors(gh,ma)),i.setFromRotationMatrix(Cb.makeBasis(ma,mh,gh))}function Ib(i,e){let t=["Head","Chest","Tip"].map((l,c)=>{let u=new Sn(Rb(c),Ab,[2,8,9][c]);return u.instanceMatrix.setUsage(Gi),u.frustumCulled=!1,u.visible=!1,i[l].add(u),{batch:u,mount:e[l]}}),n=new wn,s=new wn,r=new wn,o=new gr,a=new xh;return(l,c,u)=>{for(let h=0;h<3;h++){let{batch:f,mount:d}=t[h],g=Si(l,h,h+1);if(f.visible=g>.005,!!f.visible){for(let y=0;y<f.count;y++){let p=y%2?1:-1,m=Math.sin(c*4.2+.4*y),_=1;if(h===0)n.set(60.2,68.8,6.1*p),s.set(-.055-.07*m,1+.26*u,p*(.96+.08*m)),kl(o,s,rg,!0);else if(h===1){let M=Math.floor(y*.5),v=.12+.35*M+.052*m+.11*u;_=1-.045*M,n.set(20-1.8*M,52.2+2*M,10.7*p),s.set(.047,Math.sin(v),p*Math.cos(v)),kl(o,s,zl)}else{let M=y-4,v=M*(.265+.013*m+.016*u);n.set(-106+.6*Math.abs(M),36,M*.11),_=1-.05*Math.abs(M),s.set(-.39-.067*m,Math.cos(v),Math.sin(v)),kl(o,s,rg,!0)}n.sub(d.position).applyQuaternion(d.inverse),o.premultiply(d.inverse),r.set(_*(1+.13*u),1,1).multiplyScalar(g),f.setMatrixAt(y,a.compose(n,o,r))}f.instanceMatrix.needsUpdate=!0}}}}function Pb(i){let e={},t={},n=[];return i.updateMatrixWorld(!0),i.traverse(s=>{if(s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1),!s.isBone)return;let r=s.getWorldQuaternion(new gr),o=s.getWorldPosition(new wn);e[s.name]=s,t[s.name]={position:o,rotation:r,inverse:r.clone().invert()},n.push({part:s,p:s.position.clone(),q:s.quaternion.clone(),s:s.scale.clone()})}),{bones:e,bind:t,animated:n}}function Lb(i,e,t){let n=new bl(i),s={};for(let a of e){let l=a.name.replace(/^(Reed12|Shell07|Hunter06)/i,"").toLowerCase();s[l]=n.clipAction(a)}let r,o;return(a,l)=>{for(let u of t)u.part.position.copy(u.p),u.part.quaternion.copy(u.q),u.part.scale.copy(u.s);let c=s[l]||l==="feed"&&s.bite||l==="bite"&&s.feed||s.idle;if(c){if(r!==c){let u=f=>f==="walk"||f==="run",h=r&&u(o)&&u(l)?r.time/r.getClip().duration:0;c.reset().setEffectiveWeight(1).play(),c.time=h*c.getClip().duration,r&&c.crossFadeFrom(r,l==="bite"?.075:.15,!1),r=c,o=l}c.timeScale=l==="run"?2.5:l==="walk"?1.88:1,n.update(a);for(let u of t)u.p.copy(u.part.position),u.q.copy(u.part.quaternion),u.s.copy(u.part.scale)}}}function Nb(i,e,t){let n=Ib(e,t),s=["L","R"].map((_,M)=>{let v=M?-1:1,b=new wn(-32,-2.3,v*47),S=b.clone().normalize().add(new wn(-68,46.1,v*20).normalize()),x=kl(new gr,S,b).invert();return{sign:v,from:x,sail:e["Sail"+_],gill:e["Gill"+_],horn:e["Ram"+_],shield:e["Shield"+_],fan:e["Fan"+_]}}),r=["Fl","Fr","Hl","Hr"].map((_,M)=>{let v=["Upper","Lower","Hock","Foot"].map(S=>e[_+S]),b=v.map((S,x)=>x===3?new wn(10,-1,0).normalize():t[v[x+1].name].position.clone().sub(t[S.name].position).normalize());return{chain:v,axes:b,sign:M%2===0?1:-1,front:M<2,web:e["Web"+_]}}),o=[e.PlateHip,e.PlateBack,e.PlateChest],a=[e.Tail1,e.Tail2,e.Tail3,e.Tip],l=new wn,c=new wn,u=new gr,h=new gr,f=new gr,d=new gr,g=new gr,y=new wn;function p(_,M,v){y.copy(M).applyQuaternion(t[_.name].inverse),_.quaternion.multiply(f.setFromAxisAngle(y,v))}function m(_,M,v,b,S,x){let{chain:w,axes:L,front:C,sign:P}=_;u.copy(t[w[0].parent.name].rotation);let U=S+(P>0?0:Math.PI)+(C?0:Math.PI+.4),k=Math.cos(U),E=Math.sin(U),X=1-Si(x,.26,.52),F=Si(x,.53,.8);function D(z,A,I,B,K=0){l.set(A,I,B*P).normalize();let le=w[z];h.setFromUnitVectors(L[z],l).multiply(t[le.name].rotation),K&&h.premultiply(g.setFromAxisAngle(l,K*P)),f.copy(u).invert().multiply(h),le.quaternion.slerp(f,M),u.copy(h)}b?C?(D(0,-.24+.32*X+.43*F,-.69,.47),D(1,.91,-.23-.26*F,.16),D(2,-.52+.54*F+.39*X,-.81,.08),D(3,.85,-.51+.36*F,.14)):(D(0,.71-.96*X,-.74,.58),D(1,-.96,-.17-.18*X,.11),D(2,.51-.94*X,-.85,.11),D(3,.42-.86*X,-.71,.18)):v?C?(D(0,-.64,-.64,.44),D(1,.96,-.17,-.2),D(2,-.68,-.73,.04),D(3,.62,-.79,.04)):(D(0,-.17,-.87,.47),D(1,-.98,-.1,-.15),D(2,-.89,-.46,-.04),D(3,-.55,-.83,.04)):C?(D(0,-.32+.34*k,-.63-.05*E,.69+.24*E),D(1,.75+.36*k,-.29-.19*E,.36-.22*k+.44*E),D(2,-.28+.67*k,-.7-.2*E+.14*k,.43+.35*E),D(3,.59+.4*k,-.52-.18*E,.5+.35*E,.17-.38*E)):(D(0,.16+.34*k,-.5+.08*E,.83+.11*E),D(1,-.88+.33*k,-.2-.11*E,.17+.255*E),D(2,-.53+.58*k,-.52-.08*E,.42+.19*E),D(3,-.86+.54*k,-.7-.08*E,.62+.32*E,.17-.38*E))}return(_,M,v,b)=>{let{legs:S,fins:x,wings:w,armor:L,star:C}=_,{swim:P,glide:U,sing:k}=M,E=M.jump*(1-Si(b,.78,1)),X=Math.max(P,U,E),F=U>P&&U>=E,D=E>=P&&E>=U&&E>.005,z=v*7.1,A=Math.sin(v*3.7),I=Math.sin(v*4.4),B=Math.sin(v*14.26+.85*I),K=1+.105*S,le=Si(b,.07,.36)*(1-Si(b,.56,.92));for(let V of s){let ce=V.sign,oe=.018+.315*x;V.gill.scale.setScalar(oe+P*(.98-.78*oe)),p(V.gill,sg,ce*(.04*A+.11*P+.08*k)),V.horn.scale.setScalar(.012+.33*L),V.shield.scale.setScalar(.014+.33*L),V.fan.scale.setScalar((1+.077*x)*(1-.17*U)),p(V.fan,zl,ce*(.29*k+.055*k*B-.18*U)),p(V.fan,Bl,.13*k+.035*A);let ge=.016+.334*w,se=Math.max(U,P*.88,E*le*.83),we=ge+P*.17*(1-ge);if(we+=(1.78+.115*w-we)*U,V.sail.scale.setScalar(we*(1+.1*E*le)),se>.001){let Ve=.23+.084*Math.sin(v*3.2+.37*ce)+.16*E;l.set(-.4-.31*P,Ve,ce),c.set(1,.1+.035*A,0),kl(f,l,c).multiply(V.from);let ae=t[V.sail.name];d.copy(ae.inverse).multiply(f).multiply(ae.rotation),f.identity().slerp(d,se),V.sail.quaternion.multiply(f)}}for(let V of o)V.scale.set(1+.05*L,1+.255*L,1+.08*L);for(let V of r){let[ce,,,oe]=V.chain;ce.scale.setScalar(K),oe.scale.set(1+.077*x+.22*P,1+.078*S+.12*P,1),V.web.scale.setScalar(.014+.325*x+P*(1-.295*x)),X>.005&&m(V,X,F,D,z,b)}e.Tip.scale.set(1+.19*x+.5*P*x,1+.043*x+.048*C,1+.22*x);for(let V=0;V<a.length;V++){let ce=z-.76*(V+1);p(a[V],zl,(.12+.052*V)*P*Math.sin(ce)+.05*U*Math.sin(v*3-.63*V)),p(a[V],Bl,(V===0?-.14:-.023)*X+.02*A*X)}p(e.Tip,sg,.14*P*x*Math.cos(z-2.4)),p(e.Pelvis,zl,.079*P*Math.sin(z)),p(e.Spine,zl,-.104*P*Math.sin(z)),p(e.Neck,Bl,k*(.22+.045*I)-.14*X),p(e.Head,Bl,k*(.13+.019*B)+.063*X),p(e.Jaw,Bl,k*(-.24-.113*B)-.025*P),n(C,v,k)}}function Db(i,e,t){let n=i==="hunter",s=i==="shell",r=n?12.9:s?10.1:14.35,o=n?4.6:s?4.8:5.35,a=n?3.4:3.15;return Object.values(e).filter(l=>/Foot$|_toes$/.test(l.name)).map(l=>{let c=[[-3.5,.14,0],[2,0,0],[r,.08,0],[r-2.55,.11,o],[r-2.55,.11,-o],[r*.54,.02,o*.92],[r*.54,.02,-o*.92]];return{bone:l,points:c.map(([u,h,f])=>new wn(u,h-a,f).applyQuaternion(t[l.name].inverse))}})}function Ws(i="reed"){let e=og.get(i);if(!e)throw new Error("Call loadAnimals() before creating a "+i);let t=uh(e.scene),{bones:n,bind:s,animated:r}=Pb(t),o=Lb(t,e.animations,r),a=i==="reed"?Nb(t,n,s):null,l=new Kt,c=new Kt;l.add(c),c.add(t);let u=2.5/{reed:197.83,hunter:222,shell:156}[i];c.rotation.y=-Math.PI/2,c.scale.setScalar(u);let h=Db(i,n,s),f=new xh,d=new xh,g={legs:0,fins:0,wings:0,armor:0,star:0},y={swim:0,glide:0,sing:0,jump:0},p=0,m="",_=0;function M(v,b="idle",S={},x){let w=ig(Number.isFinite(v)?v:0,0,.12);p+=w;let L=Number.isFinite(x)?x:p,C=!m;_=b===m?_+w:0,m=b;let P=C?1:-Math.expm1(-w*4.2),U=C?1:-Math.expm1(-w*15);for(let E in g){let X=ig(Number(S?.[E])||0,0,3);g[E]+=(X-g[E])*P}for(let E in y)y[E]+=(+(b===E)-y[E])*U;o(w,b),a&&a(g,y,L,b==="jump"?_:1),t.position.y=0,c.updateMatrixWorld(!0),d.copy(t.matrixWorld).invert();let k=1/0;for(let{bone:E,points:X}of h){f.multiplyMatrices(d,E.matrixWorld);let F=f.elements;for(let D of X)k=Math.min(k,F[1]*D.x+F[5]*D.y+F[9]*D.z+F[13])}if(Number.isFinite(k)){let E=Math.max(y.swim,y.glide,y.jump*(1-Si(_,.77,1))),X=Math.max(0,k+1.1)*Si(k,.1,4),F=.36-k+(b==="run"?X:0),D=a?43*.105*g.legs:0;t.position.y=Math.max(F,Vs.lerp(F,D,E))}}return{root:l,update:M}}var xr=Math.PI,tn=xr*2,{sin:Mt,cos:Gt,abs:ps,hypot:_h,floor:_r,min:Vl,max:ao,sqrt:Ub,atan2:Wd}=Math,ga=i=>ao(0,Vl(1,i)),Gl=(i,e,t)=>i+(e-i)*t;function In(i,e,t){let n=ga((t-i)/(e-i));return n*n*(3-2*n)}var Hl=(i,e,t)=>Math.exp(-(i*i+e*e)/(t*t));function ms(i,e){let t=Math.imul(i,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/4294967296}function Wl(i,e){let t=_r(i),n=_r(e),s=In(0,1,i-t),r=In(0,1,e-n);return Gl(Gl(ms(t,n),ms(t+1,n),s),Gl(ms(t,n+1),ms(t+1,n+1),s),r)}function oo(i,e){let t=ps(i+1.14*Mt(e*.21)+.33*Gt(e*.62)),n=ps(e-1.12*Mt(i*.28)+.52*Gt(i*.48)),s=ps(e+.66*(ps(i)-24))+ao(0,23-ps(i));return Vl(n,t,s,ps(_h(i,e)-13.7)*1.45)}function Fb(i,e,t){if(t<=9)return-3*(1-In(1,9,t));let n=Wl(.073*i,.073*e)-.46,s=Wl(.24*i,.24*e)-.5,r=1.48+.93*Mt(i*.114+.48*Gt(e*.19))*Mt(e*.168)+.82*Gt(.22*e+.108*i)+1.82*n+.44*s,o=In(.25,5,oo(i,e)),a=9.8*Hl(ps(i)-55,e+19,13.6)+5.2*Hl(i+13,e+57,16)+4.6*Hl(i-28,e-52,12),l=Hl(i-33,e-3,10),c=Hl(i+34,e-1,9),u=.49+.24*n+.12*s+In(12,26,t)*(ao(.04,r)*(.57+.49*o)*(1-.81*l)+a+1.48*c),h=70.3+1.36*(1+Mt(Wd(e,i)*9+n*2));return u*In(9,11,t)-(u+3.3)*In(h,h+5,t)}var Vi=152,Xs=tn/Vi,Wi=[0,2,4,6,7,8,8.6,9,9.45,10,10.5];for(let i=11;i<=83;i++)Wi.push(i);var Vd=Wi.map(i=>Float32Array.from({length:Vi},(e,t)=>Fb(i*Gt(t*Xs),i*Mt(t*Xs),i))),lg=1/Mt(Xs);function ln(i,e){let t=(Wd(e,i)+tn)%tn,n=Vl(Vi-1,_r(t/Xs)),s=(n+1)%Vi,r=ao(0,(i*Mt((n+1)*Xs)-e*Gt((n+1)*Xs))*lg),o=ao(0,(e*Gt(n*Xs)-i*Mt(n*Xs))*lg),a=r+o;if(a>=83)return-3.3;let l;if(a>=11)l=_r(a);else for(l=0;a>=Wi[l+1];)++l;let c=Vd[l],u=Vd[l+1],h=(a-Wi[l])/(Wi[l+1]-Wi[l]);if(l&&o<=Wi[l]*(1-h)){let d=o/Wi[l];return c[n]*(1-h-d)+c[s]*d+u[n]*h}let f=r/Wi[l+1];return u[n]*f+u[s]*(h-f)+c[s]*(1-h)}var rt=(i,e,t)=>new Z(i,e,t),Gd=rt(0,1,0);var $t=(i,e,t=0)=>rt(i*Gt(e),t,i*Mt(e)),ei=(i,e,t=0)=>rt(i,ln(i,e)+t,e),yt=(i,e)=>i.clone().add(e),Xl=i=>new Be(i),zn=(i,e,t)=>Xl(i).lerp(Xl(e),ga(t)),ti=class{p=[];c=[];face(e,t,n,s,r=s,o=s){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let a of[s,r,o]){let l=a.isColor?a:Xl(a);this.c.push(l.r,l.g,l.b)}}join(e,t){for(let n=0;n<e.length;n++){let s=(n+1)%e.length,[r,o]=e[n],[a,l]=e[s],[c,u]=t[s],[h,f]=t[n];this.face(r,h,a,o,f,l),this.face(h,c,a,f,u,l)}}rod(e,t,n,s,r,o=r,a=7){let l=t.clone().sub(e).normalize(),c=rt(0,0,0).crossVectors(ps(l.y)>.91?rt(0,0,1):Gd,l).normalize(),u=c.clone().cross(l),h=(y,p,m)=>Array.from({length:a},(_,M)=>{let v=M*tn/a;return[yt(y,c.clone().multiplyScalar(p*Gt(v))).addScaledVector(u,p*Mt(v)),Xl(m).multiplyScalar(.9+.1*Gt(M*7))]}),f=e.distanceTo(t),d=h(e.clone().addScaledVector(l,-Vl(.13*f,.31*n)),n,r),g=h(t.clone().addScaledVector(l,Vl(.13*f,.31*s)),s,o);this.join(d,g)}tuft(e,t,n,s,r,o,a=7,l=0){let c;for(let u=0;u<=3;u++){let h=[];for(let f=0;f<a;f++){let d=f*tn/a+.29*u+l,g=!u||u===3?0:.85+.15*Mt(4*d+l),y=yt(e,rt(t*g*Gt(d),n*((u-1.5)*.61+.22*g*Mt(3*d)),s*g*Mt(d))),p=zn(r,o,u/3+.13*Mt(19*d));h.push([y,p])}if(u===2)this.join(c,h);else if(u)for(let f=0;f<a;f++){let d=(f+1)%a;u===1?this.face(c[f][0],h[d][0],h[f][0],c[f][1],h[d][1],h[f][1]):this.face(c[f][0],h[f][0],c[d][0],c[f][1],h[f][1],c[d][1])}c=h}}blade(e,t,n,s,r,o,a=3){let l=t.clone().cross(Gd).normalize(),c=e,u=e;for(let h=1;h<=a;h++){let f=h/a,d=Mt(f*xr),g=e.clone().addScaledVector(t,f).addScaledVector(Gd,s*d),y=g.clone().addScaledVector(l,-n*d),p=g.clone().addScaledVector(l,n*d),m=zn(r,o,(h-1)/a),_=zn(r,o,f);h>1&&this.face(c,y,u,m,_,m),h<a&&this.face(y,p,u,_,_,m),c=y,u=p}}geometry(){let e=new wt;return e.setAttribute("position",new Qe(this.p,3)),e.setAttribute("color",new Qe(this.c,3)),e.computeVertexNormals(),e}};function Ob(){let i=[],e=[],t=[];for(let s=0;s<Wi.length;s++)for(let r=0;r<Vi;r++){let o=Wi[s],a=r*Xs,l=o*Gt(a),c=o*Mt(a),u=Vd[s][r];i.push(l,u,c);let h=Wl(l*.095,c*.095),f=Wl(l*.55,c*.55),d=.45*h+.3*f+.25*ms(r,s),g=zn(13014112,16772017,d+.13),y=zn(615794,8510149,In(4,9,o)),p=zn(3305540,10861638,d);p.lerp(zn(8542521,15048773,d),In(19,49,l)*.89),p.lerp(zn(1589072,3967079,d),In(17,39,-l)*.92),p.lerp(zn(1791054,7186506,d),In(16,38,-c)*.88),p.lerp(zn(5675073,14333257,d),In(20,43,c)*.76),p.lerp(zn(7626833,12629376,d),In(5.2,10,u)*.74);let m=1-In(.63,2.41,oo(l,c)+.9*(f-.5));p.lerp(zn(11236161,15386236,d),m*.87);let _=g.clone().lerp(p,In(11.2,16.35,o+2*(h-.5)));if(_.lerp(g,In(68,74,o+2*d)),_.lerp(y,1-In(7,9.35,o)),_.multiplyScalar(.87+.19*f+.14*ms(73*r,s)),e.push(_.r,_.g,_.b),s){let M=(s-1)*Vi+r,v=(s-1)*Vi+(r+1)%Vi;s>1&&t.push(M,v,M+Vi),t.push(M+Vi,v,v+Vi)}}let n=new wt;return n.setAttribute("position",new Qe(i,3)),n.setAttribute("color",new Qe(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function Bb(i,e,t,n){let r=new Uint8Array(262144);for(let f=0;f<256;f++)for(let d=0;d<256;d++){let g=(d+f*256)*4;r[g]=Math.round(ga((ln((d+.5)*.625-80,(f+.5)*.625-80)+4)/20)*255),r[g+1]=ms(d,f)*255,r[g+2]=ms(d+34,f+93)*255,r[g+3]=255}let o=new Ls(r,256,256);o.wrapS=o.wrapT=Fi,o.minFilter=o.magFilter=en,o.needsUpdate=!0;let a={field:{value:o},clock:e,flood:t,night:n},l=`
    uniform sampler2D field;
    uniform float clock, flood, night;
    const vec3 sun = vec3(-.375,.327,-.867);
    float n(vec2 p){return texture2D(field,p/256.).g;}
    vec3 skyColor(vec3 d){
      vec3 high=mix(vec3(.13,.58,.85),vec3(.024,.177,.55),smoothstep(.17,.96,d.y));
      float beam=max(0.,dot(d,sun));
      vec3 dawn=mix(vec3(.75,.92,.91),vec3(1.,.64,.37),pow(beam,4.));
      vec3 color=mix(dawn,high,smoothstep(-.06,.56,d.y));
      return color+vec3(1.,.74,.41)*(.75*pow(beam,39.)+.31*pow(beam,9.));
    }
  `,c=new _t(new fr(1,24,14),new Yn({side:gn,depthWrite:!1,uniforms:a,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:l+`
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        vec3 sky=skyColor(d);
        float sunDot=dot(d,sun);
        vec2 uv=d.xz*4./max(.11,d.y+.135)+vec2(.042*clock,-.012*clock);
        float f=n(uv)*.59+n(uv*2.38)*.25+n(uv*5.12)*.16;
        float puffs=smoothstep(.539,.69,f)*smoothstep(-.05,.24,d.y);
        vec3 cream=mix(vec3(.68,.81,.89),vec3(1.,.97,.88),smoothstep(.56,.72,f));
        sky=mix(sky,cream,puffs*.83);
        sky+=vec3(1.,.84,.58)*smoothstep(.9983,.9991,sunDot)*2.5;
        gl_FragColor=vec4(sky,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));c.frustumCulled=!1,c.renderOrder=-1e3,i.add(c);let u=new vi(520,520);u.rotateX(-xr/2);let h=new _t(u,new Yn({uniforms:a,transparent:!0,side:Lt,vertexShader:`
      uniform float flood;
      varying vec3 pos;
      void main(){
        pos=position+vec3(0.,flood,0.);
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,fragmentShader:l+`
      varying vec3 pos;
      void main(){
        vec2 p=pos.xz;
        float r=length(p);
        vec3 V=normalize(cameraPosition-pos);
        float dist=length(cameraPosition-pos);
        float bed=texture2D(field,p/160.+.5).r*20.-4.;
        float depth=mix(max(0.,flood-bed),4.,smoothstep(77.,80.,r));
        float a=clock*.32;
        vec2 grain=texture2D(field,p*vec2(.003,.016)+vec2(.002,-.003)*clock).gb-.5;
        float swell=sin(p.y*4.+a*2.+sin(p.x*.8))*.56+sin(p.x*2.7+a*3.+p.y*1.9)*.39;
        vec3 normal=normalize(vec3(.068*grain.x+.019*swell,1.,.11*grain.y+.051*swell));
        vec3 R=reflect(-V,normal);
        vec3 reflected=skyColor(R);
        float horizon=.10+.11*n(R.xz*12.+grain*.33)+.10*n(R.xz*26.);
        float palms=(1.-smoothstep(horizon-.065,horizon+.025,R.y))*(1.-smoothstep(16.,23.,r));
        reflected=mix(reflected,vec3(.018,.134,.10),palms*.86);
        vec3 blue=mix(vec3(.139,.788,.64),vec3(.009,.265,.354),smoothstep(.08,3.24,depth));
        blue=mix(blue,vec3(.019,.19,.32),smoothstep(71.,96.,r));
        float fresnel=.136+.74*pow(1.-max(.0,dot(V,normal)),3.7);
        vec3 tone=mix(blue,reflected,fresnel);
        float lace=abs(sin(6.1*p.x+1.53*swell+a)+cos(5.51*p.y-a+1.4*swell));
        tone+=vec3(.25,.48,.35)*(1.-smoothstep(.04,.17,lace))*.43*exp(-depth*.75);
        float glint=max(0.,dot(R,sun));
        tone+=vec3(1.,.82,.59)*(pow(glint,194.)*.7+pow(glint,870.)*2.5);
        float shore=1.-smoothstep(.0,.125,abs(depth-.105-.055*swell-.09*grain.x));
        float crest=smoothstep(.55,.77,swell+grain.x)*.19;
        tone=mix(tone,vec3(.84,1.,.95),min(.89,shore*.75+crest));
        tone=mix(tone,vec3(.69,.86,.89),smoothstep(45.,137.,dist));
        if(night>0.){
          vec3 indigo=mix(vec3(.018,.082,.175),vec3(.032,.026,.135),smoothstep(.15,3.2,depth));
          indigo+=vec3(.084,.68,.88)*(shore*.72+crest+.14*(1.-smoothstep(.05,.19,lace)));
          indigo+=vec3(.42,.83,1.)*pow(glint,102.)*.72;
          tone=mix(tone,indigo,night);
        }
        gl_FragColor=vec4(tone,mix(.59,.99,smoothstep(.03,.76,depth)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));h.renderOrder=2,h.frustumCulled=!1,i.add(h)}function cg(i){let e=new Kt;e.name="Tidekin island",i.add(e);let t=1517719;function n(H=0,ee=1){return t=Math.imul(t,1664525)+1013904223>>>0,Gl(H,ee,t/4294967296)}let s={value:0},r={value:0},o={value:0};Bb(e,s,r,o);let a=new Cn({vertexColors:!0,side:Lt}),l=new Ht({vertexColors:!0,side:Lt}),c=new ti,u=new ti,h=new ti,f=new ti,d=new ti;function g(H,ee=a){let j=H instanceof ti?H.geometry():H,q=new _t(j,ee);return q.receiveShadow=!0,e.add(q),q}let y=Ob(),p=[],m=y.attributes.position;for(let H=0;H<m.count;H++)p.push(m.getX(H)*.155,m.getZ(H)*.155);y.setAttribute("uv",new Qe(p,2));let _=new Uint8Array(16384*4);for(let H=0;H<16384;H++){let ee=H%128,j=_r(H/128),q=193+_r(30*ms(ee,j)+31*Wl(.15*ee,.15*j));_.set([q,q,q,255],4*H)}let M=new Ls(_,128,128);M.wrapS=M.wrapT=Fi,M.generateMipmaps=!0,M.magFilter=en,M.minFilter=$n,M.needsUpdate=!0;let v=a.clone();v.map=M,g(y,v);function b(H,ee,j=0,q=!1){if(!ee.length)return;let G=a.clone();j&&(G.customProgramCacheKey=()=>"breeze"+j,G.onBeforeCompile=_e=>{_e.uniforms.breeze=s,_e.vertexShader=`uniform float breeze;
`+_e.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 root=instanceMatrix[3].xyz;
          float arc=sin(breeze*1.58+root.x*.44+root.z*.37)+.35*sin(breeze*3.06+root.z);
          transformed.x+=arc*max(0.,position.y)*WAVE;
          transformed.z+=arc*max(0.,position.y)*WAVE*.32;
        `.replaceAll("WAVE",j.toFixed(4)))});let Q=new Sn(H.geometry(),G,ee.length),ne=new St;ee.forEach(([_e,be,Se,O],De)=>{ne.rotation.y=Se,ne.scale.setScalar(be),ne.position.copy(_e),ne.updateMatrix(),Q.setMatrixAt(De,ne.matrix),Q.setColorAt(De,Xl(O))}),Q.receiveShadow=!0,Q.castShadow=q,e.add(Q)}let S=[],x=[],w=[],L=[[0,17,5],[41,0,5],[-41,0,5],[0,-38,5],[0,38,6],[54,-19,5],[-54,-19,5],[-14,-16,3],[15,-22,3],[0,10,4],[-34,-18,4],[34,18,4]];for(let[H,ee]of[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5],[-10,21],[12,27]])L.push([H,ee,1.66]);function C(H,ee,j){return L.every(([q,G,Q])=>(H-q)**2+(ee-G)**2>(Q+j)**2)&&S.every(([q,G,Q])=>(H-q)**2+(ee-G)**2>(Q+j+.8)**2)}function P(H,ee,j,q=.36){function G(Q,ne,_e){let be=H+Gt(Q)*ne,Se=ee+Mt(Q)*ne*.89;x.push(be,ln(be,Se)+.04,Se),w.push(.018,.034,.021,_e)}for(let Q=0;Q<8;Q++)G(0,0,q),G(Q*xr/4,j,0),G((Q+1)*xr/4,j,0)}function U(H,ee,j){S.push([H,ee,j]),P(H,ee,j*1.87,.54)}function k(H,ee){for(let j=0;j<3;j++){let q=!1;for(let[G,Q,ne]of S){let _e=H-G,be=ee-Q,Se=ne+.36,O=_e*_e+be*be;if(O>=Se*Se)continue;let De=(Se+.005)/(Ub(O)||1);H=G+(O?_e*De:Se+.005),ee=Q+be*De,q=!0}if(!q)break}return[H,ee]}function E(H,ee,j,q,G,Q,ne,_e=1){let Se=n(0,tn),O;for(let De=0;De<5;De++){let Ce=[],Fe=[0,.38,.74,.95,1][De];for(let xe=0;xe<7;xe++){let me=Se+xe*tn/7,Ee=[1.3,.96,.77,.48,.018][De]*j*(1+_e*.16*Gt(xe*3+Se)),ke=yt(ee,$t(Ee,me,q*Fe+_e*q*.026*Gt(xe*7.97)*Fe));ke.addScaledVector(ne,Fe*Fe),Ce.push([ke,zn(G,Q,Fe*.97+.11*Mt(xe*4+Se))])}O&&H.join(O,Ce),O=Ce}}for(let H=0;H<66;H++){let ee=H*2.39996,j=n(95,151),q=ga((j-95)/60),G=zn(7382696,11783893,q),Q=zn(5279378,11321034,q);E(d,$t(j,ee,-8),n(6,18),n(15,38)+10*Mt(9*ee),G,Q,$t(3,ee))}g(d,new Ht({vertexColors:!0,side:Lt,fog:!1}));for(let H=0;H<20;H++){let ee=H*2.39996,j=n(7,18),q=43+j*Gt(ee),G=j*Mt(ee),Q=n(1.25,3.01);if(!C(q,G,Q*1.23)||oo(q,G)<2.2||_h(q-45,ps(G)-5.8)<Q*1.23+2.75)continue;let ne=ei(q,G,-1.95),_e=n(5,14);U(q,G,Q*1.23),E(c,ne,Q,_e,8404528,16758612,$t(1.2,ee));let be=yt(ne,$t(1.2,ee,_e-.5));E(c,be,Q*.37,n(1,3),16175964,16772546,$t(.38,ee))}function X(H,ee,j,q,G){let Q=G?0:q,ne=G?q:0,_e=ei(H-Q,ee-ne,-1.2),be=ei(H+Q,ee+ne,-1.2),Se=ao(_e.y,be.y)+j;U(_e.x,_e.z,1.72),U(be.x,be.z,1.72);let O=Ce=>rt(H-Q*Gt(Ce),Gl(Ce<xr/2?_e.y:be.y,Se,Mt(Ce)),ee-ne*Gt(Ce)+.52*Mt(Ce)),De;for(let Ce=0;Ce<=26;Ce++){let Fe=xr*Ce/26,xe=O(Fe),me=O(Fe+.004).sub(O(Fe-.004)).normalize(),Ee=rt(0,0,0).crossVectors(me,G?rt(1,0,0):rt(0,0,1)).normalize(),ke=Ee.clone().cross(me),N=[];for(let T=0;T<10;T++){let J=T*tn/10+.31*Fe,Te=(1.6-.99*Mt(Fe))*(1+.085*Mt(J*4+.73*Ce)+.047*Gt(Ce*3.2)),Me=xe.clone().addScaledVector(Ee,Te*Gt(J)).addScaledVector(ke,Te*Mt(J));N.push([Me,zn(G?8927528:4141860,G?16368497:9925699,.28+.31*Mt(Fe)+.18*Gt(4*J)+.11*Mt(3.1*Ce))])}if(De&&u.join(De,N),De=N,Ce>=6&&Ce<=20&&Ce%2===0){u.tuft(xe,1.3,.62,1.35,2514234,G?12375888:9167227,6);let T=xe.clone().add(rt(.15,-n(.71,2.58),0));u.rod(xe,T,.062,.032,4487484,10672219,4),f.tuft(T,.12,.25,.12,16089916,16772225,5)}}}X(45,0,10.3,5.8,!0),X(0,-46,10.4,5.7,!1);function F(H,ee,j,q){if(!C(H,ee,j*1.32))return;U(H,ee,j*1.25);let G=ei(H,ee,-.66),Q=G;for(let ne=1;ne<=5;ne++){let _e=yt(G,$t(j*.52,ne*1.08,1.68*ne*j));u.rod(Q,_e,(1.28-ne*.146)*j,(1.19-ne*.146)*j,3746110,q?5589073:8537909,8),Q=_e}for(let ne=0;ne<6;ne++){let _e=ne*2.39996+H,be=yt(G,$t(j*1.97,_e));be.y=ln(be.x,be.z)-.24,u.rod(yt(G,rt(0,2.41*j,0)),be,.52*j,.11*j,6372909,4932391,5);let Se=yt(G,$t(2.06*j,_e,j*(5.69+ne*.4))),O=yt(G,$t(3.17*j,_e+.19,j*(7.11+.48*ne)));u.rod(yt(G,rt(0,(4.3+ne*.5)*j,0)),Se,.59*j,.32*j,4400694,6703417,5),u.rod(Se,O,.35*j,.09*j,6703417,9524533,5);let De=q?1255769:7611982,Ce=q?ne%2?3648941:6065327:ne%2?16744310:16757372;u.tuft(O,3.06*j,1.97*j,3.06*j,De,Ce,8,_e),u.tuft(yt(O,$t(j*1.5,_e,1.37*j)),2.22*j,1.34*j,2.05*j,De,Ce,6,_e);let Fe=yt(O,rt(.14,-n(1.45,3.4)*j,.14));u.rod(O,Fe,.053,.022,1461323,7974253,4),f.tuft(Fe,.15,.35,.15,q?511743:16740180,q?12910580:16772502,5)}}for(let[H,ee,j]of[[-34,8,1.52],[-39,-9,1.1],[-50,1,1.95],[-44,12,1.36],[-27,-5,1.24]])F(H,ee,j,!0);for(let[H,ee,j]of[[-9,-29,1.14],[9,-34,1.33],[13,-45,1.64],[-12,-43,1.49],[-5,-55,1.64]])F(H,ee,j,!1);for(let H of[-1,1])for(let ee=0;ee<7;ee++){let j=tn*ee/7,q=H*(54+Gt(j)*6.6),G=-19+Mt(j)*6.6;if(!C(q,G,1)||q*H<52)continue;let Q=ei(q,G,-1.2),ne=n(3.41,5.07);U(q,G,.81),E(c,Q,1,ne,5002583,12824976,$t(.05,j)),f.tuft(yt(Q,rt(0,ne+.13,0)),.26,.61,.26,H>0?16292642:1694437,16777147,5)}for(let H=0;H<8;H++){let ee=tn*H/8+.16,j=Gt(ee)*11.26,q=38+Mt(ee)*9.7;if(!C(j,q,2.02)||ps(j)<3)continue;let G=ei(j,q,-.32);U(j,q,2.48),u.rod(yt(G,rt(0,-1.86,0)),yt(G,rt(0,.31,0)),1.87,1.96,4404005,7294519,12);let Q=Wd(38-q,-j);u.rod(G,yt(G,rt(0,3.36,0)),1.85,1.75,8407085,14788185,12);for(let be=0;be<9;be++){let Se=yt(G,$t(1.83,Q+xr/9+be*tn/9,-.47));u.rod(Se,yt(Se,rt(0,3.93,0)),.1,.086,4927514,7950902,5)}for(let be=0;be<3;be++){let Se=2.72-.81*be,O=2.85+be*.67,De=be===1?H%2?954760:12208947:11428400;u.rod(yt(G,rt(0,O,0)),yt(G,rt(0,O+.92,0)),Se,ao(.11,Se-1.18),De,16764519,14)}let ne=yt(G,$t(1.81,Q,1.37));u.rod(yt(ne,rt(0,-1.31,0)),yt(ne,rt(0,.77,0)),.62,.54,2170660,6895399,8),u.tuft(yt(ne,rt(0,.72,0)),.69,.63,.69,4663082,6567213,8);let _e=yt(G,rt(0,4.93,0));u.rod(_e,yt(_e,rt(0,1.77,0)),.12,.067,5846817,9656375),f.face(yt(_e,rt(0,1.75,0)),yt(_e,rt(1.62,1.17,0)),yt(_e,rt(0,.81,0)),H%2?16740670:3464647),f.tuft(yt(ne,$t(.71,Q,1)),.19,.35,.19,16745776,16772992,6)}function D(H,ee,j,q){let G=ei(H,ee,-.1),Q=yt(G,rt(.15*j,1.77*j,.07*j));u.rod(G,Q,.098*j,.053*j,1067569,11979073,5);for(let ne=0;ne<8;ne++){let _e=tn*ne/8;h.blade(G,$t(j*1.46,_e,.45*j),.29*j,.58*j,870713,8637257),h.blade(Q,$t(j*1.22,_e,.25*j),.28*j,.31*j,q,16763847),h.blade(Q,$t(j*.83,_e+.39,.59*j),.26*j,.12*j,16756277,q)}f.tuft(yt(Q,rt(0,.31*j,0)),.31*j,.29*j,.31*j,16750388,16773240,6),P(H,ee,j*1.31)}for(let[H,ee,j,q]of[[0,-38,1.49,15880358],[-14,-16,.97,1231037],[15,-22,1.04,16156468]]){for(let G of[-1,1]){let Q=H+G*3.28,ne=ee-.92;S.every(([_e,be,Se])=>_h(Q-_e,ne-be)>Se+1.73)&&(U(Q,ne,.63*j),D(Q,ne,j,q))}for(let G=0;G<6;G++){let Q=H+(G%2?1:-1)*n(3.4,6),ne=ee+n(-3.5,3.5),_e=j*n(.37,.56);S.every(([be,Se,O])=>_h(Q-be,ne-Se)>O+_e+1)&&D(Q,ne,_e,q)}}let z=new ti,A=new ti,I=new ti,B=new ti,K=new ti,le=[],V=[],ce=[],oe=[],ge=[],se=rt(.52,2.54,.15),we=rt(.67,4.49,0);z.rod(rt(0,-.41,0),se,.34,.23,5978152,10775861,6),z.rod(se,we,.26,.18,8736811,11897160,6);for(let H=0;H<13;H++){let ee=H*2.39996;z.blade(we,$t(2.37-.056*H,ee,.21*H-1.43),.47,1.01,1199158,H%3?10274886:5290596,5)}A.rod(rt(0,-.5,0),rt(0,4.7,0),.48,.29,5059114,9002298,7);for(let H=0;H<4;H++){let ee=H*2.39996;A.tuft($t(H===3?0:1.12,ee,3.7+H*.69),1.93,1.85,1.92,1461318,H%2?10080086:6798681,6,ee)}for(let H=0;H<7;H++){let ee=H*2.39996;I.blade(rt(0,-.025,0),$t(.64-.068*H,ee,.23+.084*H),.13,.14,2117680,H%2?12311379:7386961,2)}for(let H=0;H<5;H++){let ee=tn*H/5;B.blade(rt(0,.28,0),$t(.25,ee,.17),.12,.055,16753214,16774082,2)}B.rod(rt(0,-.05,0),rt(0,.35,0),.041,.038,1001259,11786050,3),K.tuft(rt(0,.17,0),.76,.63,.57,4932935,13088659,5);for(let[H,ee,j]of[[-7.6,11,1.14],[8.1,12,.89],[-12,4,1],[12,3,1.21],[-8,-9.4,1.29],[7,-10.7,1.12]])C(H,ee,.49)&&(U(H,ee,.45*j),le.push([ei(H,ee),j,n(0,tn),16777215]));for(let H=0;H<308;H++){let ee=n(0,tn),j=n(19,69),q=j*Gt(ee),G=j*Mt(ee),Q=n(.82,1.67);if(!C(q,G,1.28*Q)||oo(q,G)<3.56||ms(_r(q/6),_r(G/6))<.19)continue;let ne=j<29||q>22||G>33;U(q,G,(ne?.53:.67)*Q);let _e=q<-22?8965887:G<-23?16765865:q>29?16764799:15990748;if((ne?le:V).push([ei(q,G),Q,n(0,tn),_e]),le.length+V.length>=134)break}for(let H=0;H<337;H++){let ee=n(0,tn),j=n(10,68),q=j*Gt(ee),G=j*Mt(ee);if(oo(q,G)<1.82||!C(q,G,.52))continue;let Q=n(.45,1.49);for(let ne=0;ne<4;ne++){let _e=q+n(-.91,.91),be=G+n(-.88,.88),Se=_e<-20?9168624:_e>20?16757580:16777215;ce.push([ei(_e,be),n(.41,.84)*Q,n(0,tn),Se]),(ne===1||ne===2)&&oe.push([ei(_e,be),n(.74,1.65)*Q,ee,ne===1?16738648:16768375])}}for(let H=0;H<273;H++){let ee=n(0,tn),j=H%3?n(8.1,11.66):n(14,66),q=j*Gt(ee),G=j*Mt(ee);if(oo(q,G)<1.42||!C(q,G,.3))continue;let Q=n(.11,.53);ge.push([ei(q,G),Q,n(0,tn),H%2?16773835:12762295]),P(q,G,Q*.94)}for(let H=0;H<580;H++){let ee=n(0,tn),j=H<240?n(11.1,21):n(18,53),q=Gt(ee)*j,G=Mt(ee)*j;if(oo(q,G)<1.51||!C(q,G,.09))continue;let Q=n(.27,.64);for(let ne=0;ne<3;ne++){let _e=q+n(-.37,.37),be=G+n(-.31,.31);ce.push([ei(_e,be),Q*n(.7,1.26),ne*2.4+ee,ne===1?16770688:11399065])}H%3===1&&oe.push([ei(q,G),Q*1.73,ee,16759966])}b(z,le,.019,!0),b(A,V,.009,!0),b(I,ce,.14),b(B,oe,.12),b(K,ge),g(c).castShadow=!0,g(u).castShadow=!0,g(h),g(f,l);let Ve=new wt;Ve.setAttribute("position",new Qe(x,3)),Ve.setAttribute("color",new Qe(w,4)),g(Ve,new Ht({side:Lt,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));let ae=new ti;for(let H=0;H<13;H++){let ee=$t(n(16,49),n(0,tn),n(11,21));for(let j of[-1,1]){let q=yt(ee,rt(.62*j,.32,.09));ae.face(ee,q,yt(ee,rt(0,.02,.31)),4478036,16771788,12437170),ae.face(q,yt(ee,rt(1.23*j,.21,.13)),yt(q,rt(0,0,.17)),16774099)}}let ve=g(ae,l);function he(H,ee=0,j=0){o.value=ga(j),s.value=H,r.value=3*ga(ee),ve.rotation.y=H*.083,ve.position.y=Mt(H*.83)*.67}return{group:e,ground:ln,resolve:k,update:he}}var{sin:$e,cos:mt,atan2:ql,min:qs,max:di,sqrt:zb,hypot:Mh,PI:lo,exp:co,abs:kb}=Math,fi=2*lo,Xd=[[-315,-99],[128,156],[399,-94],[-405,80],[-139,-171],[382,110],[130,-180],[-415,-61],[-85,192]],ug=[[161,-72],[-219,135],[-26,-191]],uo=i=>qs(1,di(0,i)),yh=i=>uo(i)**2*(3-2*uo(i)),qd=(i,e)=>[e*mt(i),e*$e(i)],Yl=(i,e)=>Mh(i.x-e.x,i.y-e.y),Yd=1.92;function Kd(i){let e=Mh(i.x/572,i.y/237);e>1&&(i.x/=e,i.y/=e)}function vh(i,e,t){return i+(e-i)*t}function Hb(i){let e=i.createElement("canvas"),t=e.width=512,n=e.height=320,s=e.getContext("2d"),r=s.createImageData(t,n);for(let o=0;o<n;o++)for(let a=0;a<t;a++){let l=a*.056,c=o*.071,u=l+.63*$e(1.52*c+.41*mt(2*l))+.39*$e(.63*l-.72*c),h=c+.93*mt(.61*l+.54*$e(c*2))+.41*mt(1.53*l-.36*c),f=kb($e(u*1.63)+mt(h*2.19)+.3*mt(2*u+h)),d=co(-f*9)+.18*co(-f*2),g=4*(o*t+a);r.data[g]=78,r.data[g+1]=237,r.data[g+2]=231,r.data[g+3]=qs(255,18+d*146+17*$e(.65*u-h))}return s.putImageData(r,0,0),e}function hg(i){let e=i.getContext("2d"),t=Hb(i.ownerDocument||document),n={x:-130,y:20,vx:0,vy:0,angle:0},s=[[235,-5],[-270,92],[67,-167]].map(([q,G])=>({x:q,y:G,homeX:q,homeY:G,angle:lo,cool:2,warn:0,dash:0})),r=7362,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=Array.from({length:222},()=>{let q=fi*o(),G=zb(o());return[mt(q)*G*617,$e(q)*G*273,1+o()*2.5,fi*o()]}),l=[],c=[],u=Xd.map(([q,G])=>({x:q,y:G})),h={x:0,y:0},f=0,d=0,g=0,y=0,p=0,m=0,_=0,M=1,v=0,b=!1,S=!1,x=!1,w=!1,L=!1,C=!1,P=0,U=[],k,E,X,F,D,z;function A(){k=i.width||1,E=i.height||1,z=E>k*1.12,F=k*.5,D=E*(z?.458:.466),X=z?qs(k*.94/548,E*.568/1236):qs(k*.965/1236,E*.6/554)}function I(q,G,Q,ne=1){for(let _e=0;_e<Q;_e++){let be=o()*fi,Se=o()*114+28;l.push({x:q.x,y:q.y,vx:Se*mt(be),vy:Se*$e(be),r:(2+o()*3)*ne,life:.66+o()*.53,color:G})}}function B(){for(let q of s)Object.assign(q,{x:q.homeX,y:q.homeY,warn:0,dash:0,cool:2.36})}function K(){for(let G=0;G<3;G++){let Q=qs(2,d)*3+G,ne=u[Q],_e=.39*f+G*2.15;ne.x=Xd[Q][0]+19*mt(_e)+6*mt(.8*f-G),ne.y=Xd[Q][1]+19*$e(_e)+6*$e(.8*f-G)}let q=qs(d,2);h.x=ug[q][0]+9*mt(.61*f+q),h.y=ug[q][1]+9*$e(.61*f+q)}function le(q,G){f+=q,y=di(0,y-q),v=di(0,v-q),_=di(0,_-q);for(let xe=l.length-1;xe>=0;xe--){let me=l[xe];me.x+=me.vx*q,me.y+=me.vy*q,me.vx*=co(-q*2.31),me.vy*=co(-q*2.31),(me.life-=q)<=0&&l.splice(xe,1)}if(d===3)return;if(p>0){p=di(0,p-q),p||(d++,U.length=0,M=1,x=!1,S=!1,c.length=0,y=0,L=!1,B(),I(n,"#b5ffe8",22,1.2));return}K();let Q=G.x||0,ne=-(G.y||0),_e=z?ne:Q,be=z?-Q:ne,Se=Mh(_e,be);m=di(0,m-q),(M>.38||!G.held&&!m&&M>.08)&&(S=!1),b=!!(G.held||m)&&Se>.04&&!S,M=uo(M+q*(b?-.53:.19)),M||(S=!0);let O=(b?151:79)/di(1,Se),De=_e*O+12*$e(.011*n.y+.42*f)+5*$e(.013*n.x+.67*f),Ce=be*O+9*mt(.009*n.x-.47*f);n.vx=vh(n.vx,De,1-co(-7.75*q)),n.vy=vh(n.vy,Ce,1-co(-7.75*q)),n.x+=n.vx*q,n.y+=n.vy*q,Kd(n);let Fe=ql(n.vy,n.vx)-n.angle;Mh(n.vx,n.vy)>7&&(n.angle+=ql($e(Fe),mt(Fe))*(1-co(-q*10))),(!c.length||f-c[0].birth>.036)&&(c.unshift({x:n.x,y:n.y,birth:f}),c.length>25&&c.pop()),!(g&1<<d)&&Yl(n,h)<39&&(g|=1<<d,M=1,S=!1,x=!0,v=1.92,P++,I(h,"#64caff",8));for(let xe=0;xe<3;xe++){if(U.includes(xe))continue;let me=u[d*3+xe];if(!(Yl(n,me)>39)&&(U.push(xe),_=.74,M=qs(1,M+.34),I(me,"#ffdd77",7),U.length===3)){p=Yd,b=!1,m=0,n.vx=0,n.vy=0;return}}for(let xe=0;xe<=d;xe++){let me=s[xe];if(me.cool-=q,me.dash>0)me.x+=mt(me.angle)*252*q,me.y+=$e(me.angle)*252*q,me.dash=di(0,me.dash-q);else if(me.warn>0)me.warn=di(0,me.warn-q),me.warn||(me.dash=.74,me.cool=4.6);else{let Ee=Yl(n,me),ke=me.cool<=0&&Ee<221&&y<=0,N=ke?n.x:me.homeX+104*mt(f*.53+2.1*xe),T=ke?n.y:me.homeY+90*$e(f*.53+2.1*xe);me.angle=ql(T-me.y,N-me.x);let J=ke?44:34;me.x+=mt(me.angle)*J*q,me.y+=$e(me.angle)*J*q,ke&&Ee<169&&(me.warn=.95)}if(Kd(me),y<=0&&Yl(me,n)<38){C=x,w=!x&&!L&&U.length>0,w&&(U.pop(),L=!0);let Ee=ql(n.y-me.y,n.x-me.x);me.x-=72*mt(Ee),me.y-=72*$e(Ee),Kd(me),n.vx=228*mt(Ee),n.vy=228*$e(Ee),me.cool=5,me.warn=me.dash=0,y=4.8,I(n,x?"#64d6ff":"#ff8c9b",19),x=!1,_=0}}}function V(q){e.fillStyle=q,e.fill()}function ce(q,G=1){e.strokeStyle=q,e.lineWidth=G,e.stroke()}function oe(q,G,Q,ne,_e=Q,be=0){e.beginPath(),e.ellipse(q,G,Q,_e,be,0,fi),V(ne)}function ge(q,G,Q,ne,_e=1,be=Q,Se=0){e.beginPath(),e.ellipse(q,G,Q,be,Se,0,fi),ce(ne,_e)}function se(q,G,Q,ne,_e){let be=e.createRadialGradient(q,G,0,q,G,Q);be.addColorStop(0,ne),_e&&be.addColorStop(.39,_e),be.addColorStop(1,"rgba(0,0,0,0)"),oe(q,G,Q,be)}function we(q,G,Q,ne){oe(q,G,Q,ne),ge(q,G,Q,"#8ce8e662",di(.6,Q*.061)),oe(q-Q*.37,G-Q*.54,Q*.26,"#f0ffffa8",Q*.11,-.49),oe(q+Q*.45,G+Q*.58,Q*.1,"#c2fffb78")}function Ve(){let q=e.createRadialGradient(F*.88,D,.01,F,D,di(k,E)*.78);q.addColorStop(0,"#087877"),q.addColorStop(.38,"#044151"),q.addColorStop(.75,"#012338"),q.addColorStop(1,"#011421"),e.fillStyle=q,e.fillRect(0,0,k,E),e.save(),e.globalCompositeOperation="screen",e.globalAlpha=.24,e.drawImage(t,-k*(.19+.066*$e(f*.087)),-E*(.19+.07*mt(f*.093)),k*1.42,E*1.42),e.globalAlpha=.13,e.drawImage(t,-k*(.28+.05*$e(f*.14)),-E*(.34+.13*$e(f*.11)),k*1.9,E*1.9),e.globalAlpha=1,se(k*.22,E*.18,k*.54,"#70f5dc31","#128a9e13"),e.restore()}function ae(){e.save(),e.scale(1,.423);let q=e.createRadialGradient(0,0,371,0,0,682);q.addColorStop(0,"#109d930a"),q.addColorStop(.59,"#0b918812"),q.addColorStop(.72,"#66edd32a"),q.addColorStop(.79,"#88fff536"),q.addColorStop(.81,"#113f593d"),q.addColorStop(1,"#00293100"),oe(0,0,686,q);for(let G=0;G<5;G++){e.beginPath();for(let Q=0;Q<=156;Q++){let ne=fi*Q/156,_e=591+7*G+(2+G)*$e(7*ne+f*.76)+4*mt(9*ne-f*.53+1.2*G);e.lineTo(_e*mt(ne),_e*$e(ne))}ce(G===1?"#90fbe875":"#94ffe524",G===1?2:1.5)}e.restore();for(let G=0;G<a.length;G++){let[Q,ne,_e,be]=a[G],Se=f*.37+be,O=Q+19*mt(Se)+8*$e(Se*1.83),De=ne+12*$e(Se);G<24?(e.globalAlpha=.36,we(O,De,_e*3.36,"#5cd8e73a"),e.globalAlpha=1):(e.globalAlpha=.22+.16*mt(Se*2.7),oe(O,De,_e,"#aeffef",_e*.38,be+.12*$e(Se)))}e.globalAlpha=1;for(let G=0;G<27;G++){let Q=G*2.39996+f*.004,ne=653+47*$e(8*G),_e=ne*mt(Q),be=ne*.43*$e(Q);e.save(),e.translate(_e,be),e.rotate(ql(.43*mt(Q),-$e(Q))),e.globalAlpha=.36,se(0,0,49,"#2cf1cc56");for(let Se=0;Se<6;Se++){let O=Se*8.5-22,De=3*$e(.81*Se+f+G);oe(O,De,4.4,"#51d89a8e",7.1),ge(O,De,4.2,"#a9ffc963",1,7)}e.restore()}}function ve(q,G,Q){let ne=f*2.41+Q,_e=$e(ne)*.5+.5,be=G?"#a1ecff":"#ffe58d",Se=G?"#177dff":"#f98716";e.save(),e.translate(q.x,q.y),e.globalCompositeOperation="screen",se(0,0,54+_e*9,G?"#1986ffda":"#ffa625bd",G?"#307cff54":"#ffb72f60"),ge(0,0,22+_e*4,G?"#a6e7ff87":"#ffd87573",1.22),e.restore(),e.save(),e.translate(q.x,q.y),e.rotate(.36*f+Q);let O=G?4:7;for(let De=0;De<O;De++){let Ce=fi*De/O,Fe=11.1+2*$e(1.7*ne+De),[xe,me]=qd(Ce,Fe);oe(xe,me,G?11:7.8,Se,G?5.47:6.9,Ce),ge(xe,me,G?11:7.8,be,1.37,G?5.47:6.9,Ce),oe(xe-1,me-1,4.6,be),oe(xe-2.1,me-2,1.98,"#ffffff")}oe(0,0,8,be),oe(-1,-1,5.46,"#fffde0");for(let De=0;De<7;De++){let[Ce,Fe]=qd(De*2.39996+ne*.19,28+4*$e(ne+De));oe(Ce,Fe,1.31+.6*mt(De+ne),be)}e.restore()}function he(q,G){let Q=f*1.74+G*2.13;e.save(),e.translate(q.x,q.y),e.rotate(q.angle);let ne=q.warn?1-q.warn/.95:0,_e=q.dash?$e(lo*q.dash/.74):0;se(0,0,47+ne*9,"#b6205c92","#df546432"),e.scale(1-.24*ne+.26*_e,1+.16*ne-.14*_e);for(let Se=0;Se<12;Se++){let O=fi*Se/12+Q*.16,De=35.5+4.2*$e(Q*2.8+3*Se),Ce=De*mt(O)-9,Fe=De*$e(O);e.beginPath(),e.moveTo(16*mt(O-.22),16*$e(O-.22)),e.quadraticCurveTo(28*mt(O+.29),28*$e(O+.29),Ce,Fe),e.quadraticCurveTo(22*mt(O+.29),22*$e(O+.29),16*mt(O+.31),16*$e(O+.31)),V(Se%2?"#cc205e":"#ff558d"),ce("#ff98b3b3",1),oe(Ce,Fe,2.58,"#ffb4c6")}let be=e.createRadialGradient(-6,-6,1,0,0,24);be.addColorStop(0,"#f9559e"),be.addColorStop(.56,"#94154f"),be.addColorStop(1,"#ff73a2"),oe(0,0,23,be,20),ge(0,0,23,"#ffe1f1",1.46,20);for(let Se=0;Se<8;Se++){let O=fi*Se/8-Q*.69;oe(16*mt(O),13*$e(O),2.25,"#ffadc2c8")}oe(4,0,11,"#55103f",9),ge(4,0,11,q.warn?"#ffefbc":"#ff5e8c",2.8,9),oe(8,0,4,q.warn?"#ffffff":"#ff63a7",6),e.restore()}function H(q,G,Q=!1){let ne=f+G;e.save(),e.scale(q,q);let _e=d===0?"#64ffcb":d===1?"#8bf6fc":"#79ffd2",be=$e(ne*5.5),Se=b?17:8,O=d?3:1;for(let me=0;me<O;me++){let Ee=me===0?0:me===1?-1:1,ke=Ee?48:82;e.beginPath();for(let N=0;N<=24;N++){let T=N/24,J=-26-T*ke,Te=$e(ne*Se-T*8.42+G)*(1+T*12)+Ee*(11+13*T),Me=4.3*(1-T)+.61;e.lineTo(J,Te-Me)}for(let N=24;N>=0;N--){let T=N/24;e.lineTo(-26-T*ke,$e(ne*Se-T*8.42+G)*(1+T*12)+Ee*(11+13*T)+4.3*(1-T)+.61)}e.closePath(),V(Ee?"#43e3d78f":"#4ef2d6e0"),ce("#b8fff5be",1.24)}!Q&&_>0&&ge(0,0,43+(1-_/.74)*54,"#fff2b660",1.89),!Q&&x&&(ge(0,0,51+be*2,"#71cdffc0",2.46,40),se(0,0,79,"#025bfe40","#26a9ff34")),se(0,0,72,y>3.8?"#ff4e8444":"#24fddb5c","#41dfb549");function De(me,Ee=1){let ke=1+.043*mt(3*me+2.92*ne)+.059*$e(2*me-ne*3.28)+.019*$e(me*7+f*4);return[Ee*ke*(38*mt(me)+4),Ee*ke*(27+3*mt(me))*$e(me)]}for(let me=0;me<28;me++){let Ee=fi*me/28,[ke,N]=De(Ee),[T,J]=De(Ee+.14*$e(7*ne+me*.4),1.25+.065*be);e.beginPath(),e.moveTo(ke,N),e.quadraticCurveTo(vh(ke,T,.5)+1.8*$e(ne*4),vh(N,J,.5),T,J),ce("#a7ffea9c",1.13),d>1&&me%2===0&&oe(T,J,1.68,_e)}let Ce=e.createRadialGradient(3,-7,1,4,0,42);Ce.addColorStop(0,"#48ddbe97"),Ce.addColorStop(.64,"#107584c7"),Ce.addColorStop(.92,"#7fffe2df"),Ce.addColorStop(1,"#ffffff");for(let me=0;me<2;me++){e.beginPath();for(let Ee=0;Ee<=66;Ee++){let[ke,N]=De(Ee*fi/66,me?.87:1);e.lineTo(ke,N)}e.closePath(),me||V(Ce),ce(y>3.85?"#ffc3be":me?"#9cfffaa6":_e,me?1.51:3)}for(let me=0;me<33;me++){let Ee=me*2.3999+ne*.34,[ke,N]=De(Ee,.51+.22*$e(me*1.92+f*.86));oe(ke,N,1.8+$e(me*4+f),me%4?"#beffe1ae":"#fff5a8")}for(let me=0;me<5;me++){let Ee=me*fi/5+ne*.58,[ke,N]=De(Ee,.655),T=Ee+$e(ne*2+me)*.42;oe(ke,N,6.1,"#104e62bf",3.38,T+lo/2),ge(ke,N,6.1,"#83dfeb",1,3.38,T+lo/2);for(let J=-1;J<=1;J++)oe(ke-2.83*J*$e(T),N+2.83*J*mt(T),1.12,"#65ffcb")}let Fe=4+2.71*$e(ne*2),xe=2.83*mt(ne*1.67);we(Fe,xe,13.07,"#132d5aea"),ge(Fe,xe,13.11,_e,1.7);for(let me=0;me<3;me++){let Ee=fi*me/3+ne,[ke,N]=qd(Ee,6.16);oe(Fe+ke,xe+N,4.12,U.length>me?"#ffe68a":"#7fafaeba"),oe(Fe+ke-1.24,xe+N-1.12,1.59,"#ffffffc7")}e.beginPath(),e.ellipse(2,0,33,23,.04,3.85,5.28),ce("#efffffc7",2.71),e.restore()}function ee(){e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",Ve(),e.save(),e.translate(F,D),z&&e.rotate(lo/2),e.scale(X,X),e.lineCap=e.lineJoin="round",ae();for(let G of c){let Q=uo(1-(f-G.birth)/.89);oe(G.x,G.y,(b?18:12)*Q,b?"#74ffe02f":"#89fede14")}if(!p&&d<3){for(let G=0;G<3;G++)U.includes(G)||ve(u[d*3+G],!1,G);g&1<<d||ve(h,!0,4)}if(d<3){e.globalAlpha=p?uo(p/Yd):1;for(let G=0;G<=d;G++)he(s[G],G);e.globalAlpha=1}for(let G of l)e.globalAlpha=uo(G.life),oe(G.x,G.y,G.r*uo(G.life*2),G.color);e.globalAlpha=1,e.save(),e.translate(n.x,n.y),e.rotate(n.angle);let q=1+.074*d+.032*U.length+.12*_;if(p){let G=1-p/Yd,Q=yh((G-.19)/.69),ne=$e(G*lo);se(0,0,147*ne+.05,"#edffdcce","#86ffe295"),e.save(),e.translate(0,18*Q),e.rotate(Q*.27),H(q*(1+.14*ne),0),e.restore(),e.save(),e.globalAlpha=yh(G/.34)*(1-yh((G-.72)/.28)),e.translate(14*Q,-84*Q),e.rotate(-Q*.62),H(di(.03,q*yh(G/.54)*.93),1.48,!0),e.restore(),ge(0,0,38+120*Q,"#b8ffe36e",2.3)}else H(q,0);e.restore(),e.restore()}K();function j(q,G={}){A(),G.tap&&!S&&!p&&d<3&&(m=.46);let Q=qs(.12,di(0,q));for(;Q>1e-7;){let Ce=qs(.016666666666666666,Q);le(Ce,G),Q-=Ce}K(),ee();let ne=1/0,_e=[0,0];if(d<3&&!p)for(let Ce=0;Ce<3;Ce++){if(U.includes(Ce))continue;let Fe=u[d*3+Ce],xe=Yl(Fe,n);if(xe>=ne)continue;ne=xe;let me=(Fe.x-n.x)*X,Ee=(Fe.y-n.y)*X;_e=z?[-Ee,me]:[me,Ee]}let be=d===3,Se=be?"Ready for shore":["First light","The shallows","Open water"][d],O=be?"Your first lineage is ready.":p?d===2?"Your young are ready for shore.":"Your cell is dividing.":y>3.3?w?"You lost a meal. Find another cluster.":C?"The blue plankton softened the sting.":L?"Your membrane has grown tougher.":"Your membrane is recovering.":v>0?"Blue plankton helps your family grow fins.":s.some((Ce,Fe)=>Fe<=d&&Ce.warn>0)?"The pink tendrils pull in. Swim aside.":S?"Drift for a moment to rest.":x?"Feed on the golden clusters.":f<6?"Swim to the golden clusters. Avoid pink tendrils.":"Golden clusters feed you. Blue plankton protects you.",De=be||p?"":U.length+" / 3 meals";return{title:Se,hint:O,action:"Swim",progress:De,aim:_e,done:be,gifts:P,mask:g,meals:d*3+U.length}}return{step:j}}var{PI:wi,sin:Ln,cos:ho,abs:fo,atan2:Kl,hypot:Zl,min:Pn,max:Tn,floor:Zd,sqrt:Gb,exp:kn}=Math,yr=2*wi,qi=i=>Pn(1,Tn(0,i)),cn=i=>qi(i)**2*(3-2*qi(i)),nn=(i,e,t)=>i+(e-i)*t,ni=[{name:"Orra",type:"Ocean world",x:-225,y:126,r:137,color:"#72f2ed",news:"Salt water has reached the delta."},{name:"Cinder",type:"Volcanic moon",x:-552,y:-532,r:78,color:"#ff9961",news:"The Long Tide follows this eclipse."},{name:"Halcyon",type:"Ringed giant",x:479,y:-435,r:162,color:"#ffdaa2",news:"The rings reveal the flood path."},{name:"Rime",type:"Ice moon",x:631,y:442,r:82,color:"#abceff",news:"The ice splits at the peak of the tide."}];function Jl(i,e){let t=Math.imul(i,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/2147483648-1}function fg(i,e){let t=Zd(i),n=Zd(e),s=cn(i-t),r=cn(e-n);return nn(nn(Jl(t,n),Jl(t+1,n),s),nn(Jl(t,n+1),Jl(t+1,n+1),s),r)}function Xi(i,e,t=4){let n=0,s=.65;for(let r=0;r<t;r++){n+=s*fg(i,e);let o=1.82*i-1.1*e+3.71;e=1.1*i+1.82*e+16.4,i=o,s*=.52}return n}function dg(i,e,t,n){let s=i.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d"),o=r.createImageData(e,t);for(let a=0;a<t;a++)for(let l=0;l<e;l++)n(o.data,4*(a*e+l),2*(l+.5)/e-1,2*(a+.5)/t-1);return r.putImageData(o,0,0),s}function Vb(i){return dg(i,466,336,(e,t,n,s)=>{let r=n*2.12+.34*s,o=s*2.73+.63*n,a=Xi(r*1.7,o*1.43),l=Xi(r*3+a*1.32,o*3-a*.54,6),c=Xi(r*9+l,o*9-l,3),u=s+.32*n+.18*a+.14*Ln(r*2.11)-.18,h=kn(-16*u*u),f=h*qi(.38+l+.51*c)+.22*qi(.46+.72*a),d=1-.68*cn((-c-.22)*2.1)*h,g=cn(.45-.75*n+a),y=kn(-33*(u+.027*l)**2)*cn(.2+1.4*l),p=kn(-3*((n-.67)**2+(s+.34)**2));e[t]=5+f*d*(84-71*g)+89*y+46*p,e[t+1]=11+f*d*(32+110*g)+68*y+15*p,e[t+2]=30+f*d*(83+60*g)+84*y+31*p,e[t+3]=255})}function Wb(i,e,t){let n=Math.round([412,212,392,206][e]*t),s=[[89,201,255],[255,96,36],[255,208,151],[176,219,255]][e];return dg(i,n,n,(r,o,a,l)=>{let c=a*a+l*l;if(c>=1)return;let u=Gb(1-c),h=a*(1.34-.41*u),f=l*(1.34-.41*u),d=-.694*a-.53*l+.484*u,g=cn((d+.071)*3.55),y=.115+.94*Tn(0,d)**.69+.092*g,p=Xi(3*h+9.01*e,3*f-1.27),m=Xi(9*h+.54*p,9*f-.91*p,4),_=Xi(53*h,54*f,3),M,v,b,S=0;if(e===0){let L=Xi(2.95*h+.46*m+1.65,2.7*f+.29*p-2.06,7)-.105,C=cn(L*51+.45),P=cn((L+.21)*5.7),U=cn((fo(f+.13*h)+.12*p-.908)*11),k=cn((L+.33*_-.34)*3.84),E=nn(0,1,qi(.42+.28*p+.15*_));M=nn(5+16*P,59+41*p+83*k,C),v=nn(37+41*E+100*P,121+35*m+22*k,C),b=nn(92+53*E+55*P,70+33*m+44*k,C);let X=h-.26,F=f+.21,D=5.74*kn(-17*(X*X+F*F)),z=X*ho(D)-F*Ln(D)+.09*m,A=X*Ln(D)+F*ho(D)+.14*p,I=Xi(z*5.35,A*12.46,6),B=qi(U+.84*cn((I+.27*_-.13)*1.71)+.18*cn((I+.19)*1.25));M=nn(M,246,B),v=nn(v,249,B),b=nn(b,237,B);let K=kn(-73*((a+.37)**2+(l+.26)**2))*(1-C)*(1-B);M+=119*K,v+=97*K,b+=83*K,S=C*(1-g)*cn((fg(h*147,f*147)+m-.69)*3.5)*(1-B)}else if(e===1){let L=fo(Xi(5.6*h+.67*p,5.6*f+1.2*m,5)+.08*_),C=kn(-L*23)*cn((m+.47)*1.81),P=.39+.28*p+.23*m+.22*_;M=82+144*P,v=32+59*P,b=38+42*P,S=1.81*C+.53*kn(-L*7)}else if(e===2){let L=l+.16*a,C=a-.24,P=(L-.21)*1.88,U=6.9*kn(-23*(C*C+P*P)),k=(C*Ln(U)+P*ho(U))/1.88+.21+.052*m+.024*_,E=Xi(h*2+2,k*24,5),X=.5+.5*Ln(k*36+1.71*E),F=.41+.21*Ln(k*82)+.29*p+.23*E,D=cn((X+.3*E-.42)*2);M=158+64*F+37*D,v=78+93*F+51*D,b=58+83*F+47*D;let z=cn((Ln(17*k+3.11)+E-.7)*2.16);M=nn(M,110,z),v=nn(v,171,z),b=nn(b,176,z)}else{let L=fo(Xi(h*5+.32*p,f*6+.57*p,5)),C=qi(.86+.36*p+.28*m+.27*_-.74*kn(-L*28));M=31+204*C,v=87+161*C,b=164+90*C}let x=(1-u)**3*(.12+.81*g),w=.39*(1-g);r[o]=M*y+x*s[0]+255*S,r[o+1]=v*y+x*s[1]+132*S+9*w,r[o+2]=b*y+x*s[2]+19*S+37*w,r[o+3]=255*qi((1-c)*n*.33)})}function pg(i){let e=i.getContext("2d"),t=i.ownerDocument||document,n=qi(Pn(i.width,i.height)/666)*.41+.59,s=Vb(t),r=ni.map((ae,ve)=>Wb(t,ve,n)),o={x:0,y:0,vx:0,vy:0,heading:2.63},a={x:-68,y:39},l=[],c=new Set,u=72013,h=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=Array.from({length:700},()=>[h(),h(),h(),yr*h()]),d=Array.from({length:245},()=>[h()*yr,1.22+h()*.66,.26+.92*h()]),g,y,p,m,_,M,v=0,b=0,S=0,x=-1,w=0,L=0,C=0,P=null,U=!1,k=1.49,E=4.85;function X(){g=Tn(1,i.width),y=Tn(1,i.height),p=Pn(g/519,y/548),M=Pn(g/480,y/604),m=g*.5,_=y*.458}let F=ae=>Zl(ae.x-o.x,ae.y-o.y)-ae.r;function D(){let ae=1/0,ve=-1;for(let he=0;he<4;he++){let H=F(ni[he]);!c.has(he)&&H<ae&&(ae=H,ve=he)}return ve}function z(){P={x:o.x,y:o.y},S=.001}function A(ae,ve){if(v+=ae,L=Tn(0,L-ae),w=Tn(0,w-ae),S){S=Pn(E,S+ae);let Se=cn(S/(E-.41)),O=ni[0],De=nn(P.x,O.x,Se),Ce=nn(P.y,O.y-O.r*.71,Se);o.x=De+146*Ln(Se*wi),o.y=Ce-221*Ln(Se*wi);let Fe=wi*ho(Se*wi),me=Kl(O.y-O.r*.71-P.y-221*Fe,O.x-P.x+146*Fe)-o.heading;o.heading+=Kl(Ln(me),ho(me))*(1-kn(-ae*5.61)),a.x=nn(a.x,o.x,1-kn(-ae*4)),a.y=nn(a.y,o.y+O.r*.28,1-kn(-ae*4)),U=S>=E;return}if(b>0){b=Tn(0,b-ae),b||(x=C,c.add(x),w=1.65,C=D(),L=0,C<0&&z());return}let he=ve.x||0,H=-(ve.y||0),ee=Zl(he,H),q=113*(.44+.56*cn((F(ni[C])-29)/104))/Tn(1,ee);if(o.vx=nn(o.vx,q*he,1-kn(-ae*7.4)),o.vy=nn(o.vy,q*H,1-kn(-ae*7.4)),ee>.01){let Se=Kl(H,he)-o.heading;o.heading+=Kl(Ln(Se),ho(Se))*(1-kn(-ae*11))}o.x=Tn(-946,Pn(946,o.x+o.vx*ae)),o.y=Tn(-862,Pn(812,o.y+o.vy*ae));for(let[Se,O]of ni.entries()){let De=Zl(o.x-O.x,o.y-O.y);if(De<O.r+29){let Ce=(o.x-O.x)/Tn(.01,De),Fe=(o.y-O.y)/Tn(.01,De);o.x=O.x+Ce*(O.r+29),o.y=O.y+Fe*(O.r+29);let xe=Pn(0,o.vx*Ce+o.vy*Fe);if(o.vx-=Ce*xe,o.vy-=Fe*xe,c.has(Se)&&xe<0){let me=o.vy*Ce-o.vx*Fe,Ee=Pn(-xe,Tn(0,72-fo(me)))*(me<0?-1:1);o.vx-=Fe*Ee,o.vy+=Ce*Ee}}}(!l.length||v-l[0].t>.045)&&(l.unshift({x:o.x,y:o.y,t:v}),l.length>23&&l.pop());let G=D();G!==C&&F(ni[G])+19<F(ni[C])&&(C=G);let Q=ni[C],ne=F(Q),_e=Pn(.36,101/(Q.r+ne)),be=1-kn(-ae*4.31);a.x=nn(a.x,o.x+(Q.x-o.x)*_e,be),a.y=nn(a.y,o.y+(Q.y-o.y)*_e,be),ne<=91&&(L>0||ve.held)&&(L=0,b=k,o.vx=o.vy=0)}function I(ae,ve,he,H,ee=he,j=0){e.fillStyle=H,e.beginPath(),e.ellipse(ae,ve,he,ee,j,0,yr),e.fill()}function B(ae,ve,he,H,ee=1,j=0,q=yr){e.strokeStyle=H,e.lineWidth=ee,e.beginPath(),e.arc(ae,ve,he,j,q),e.stroke()}function K(ae,ve,he,H){let ee=e.createRadialGradient(ae,ve,0,ae,ve,he);ee.addColorStop(0,H+"d3"),ee.addColorStop(.29,H+"58"),ee.addColorStop(1,H+"00"),I(ae,ve,he,ee)}function le(ae,ve){e.beginPath();for(let he=0;he<ve.length;he+=2)e.lineTo(ve[he],ve[he+1]);e.closePath(),e.fillStyle=ae,e.fill()}function V(){e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.drawImage(s,(-.145-91e-6*a.x)*g,(-.149-91e-6*a.y)*y,g*1.3,y*1.3),e.globalCompositeOperation="screen";let ae=H=>H-Zd(H);for(let H=0;H<f.length;H++){let[ee,j,q,G]=f[H],Q=.013+.109*q**4,ne=ae(ee-a.x*Q*p/g)*g,_e=ae(j-a.y*Q*p/y)*y,be=(.31+1.27*q**3)*M,Se=H%5===0?"#ffcd99":H%4===0?"#85baff":"#e2faff";e.globalAlpha=.45+.39*Ln(1.53*v+G),H%26===0&&(K(ne,_e,12*be,Se),I(ne,_e,.56*be,Se,6*be),I(ne,_e,5*be,Se,.57*be)),I(ne,_e,be,Se)}let ve=g*(.84-57e-6*a.x),he=y*(.23-69e-6*a.y);e.globalAlpha=.87,K(ve,he,172*M,"#e76c34"),K(ve,he,41*M,"#ffa94d"),I(ve,he,46*M,"#ffb4706e",1.39*M),I(ve,he,8.36*M,"#fff2b6"),I(ve,he,7.4*M,"#fffef4"),e.globalAlpha=1,e.globalCompositeOperation="source-over"}function ce(ae,ve){e.save(),e.rotate(-.21),e.scale(1,.274);for(let he=0;he<43;he++){let H=(1.227+he*.016)*ae;if(he>=24&&he<27||he===31||he===6)continue;let ee=he<7?"#ffe3ac":he>26?"#71d5dc":"#f5c49a";e.globalAlpha=.19+.59*Jl(he,191)**2,B(0,0,H,ee,(he===23?.024:.0164)*ae,ve?0:wi,ve?wi:yr)}e.globalAlpha=.64;for(let[he,H,ee]of d){let j=he+v*.149/H;ve===Ln(j)>0&&I(ae*H*ho(j),ae*H*Ln(j),ee,"#ffedce",ee*2)}e.restore()}function oe(ae){let ve=ni[ae],he=ve.r;e.save(),e.translate(ve.x,ve.y),ae===2&&ce(he,!1);let H=e.createRadialGradient(0,0,he*.79,0,0,he*1.38);if(H.addColorStop(0,ve.color+"bd"),H.addColorStop(.35,ve.color+"59"),H.addColorStop(.48,ve.color+"17"),H.addColorStop(1,ve.color+"00"),I(0,0,he*1.38,H),e.drawImage(r[ae],-he,-he,he*2,he*2),B(0,0,he*.996,ve.color+"7a",1.63,wi*.85,1.63*wi),ae===2&&ce(he,!0),!S){let ee=ae===C,j=c.has(ae),q=F(ve)<=91,G=j?"#69f8cb":ee?"#ffdb87":"#b4e8fb",Q=he+12+2.26*Ln(v*1.9);ee&&(e.setLineDash([1.3,5]),B(0,0,he+91,q?"#aaf9de9c":"#f5d79e6d",1.35),e.setLineDash([]));for(let ne=0;ne<4;ne++){let _e=ne*wi*.5+.47+(ee?v*.12:0);B(0,0,Q,G,ee?2.04:1.05,_e,_e+(ee?.53:.23))}if(j&&(I(0,-he-16,10.8,"#071928"),B(0,-he-16,11,G,1.6),e.beginPath(),e.moveTo(-5,-he-16),e.lineTo(-1,-he-12),e.lineTo(5,-he-20),e.lineWidth=2,e.strokeStyle=G,e.stroke()),ee&&b){let ne=1-b/k;e.save(),e.beginPath(),e.arc(0,0,he,0,yr),e.clip();let _e=nn(-he,he,ne),be=e.createLinearGradient(0,_e-he*.67,0,_e);be.addColorStop(0,"#69fff000"),be.addColorStop(1,"#8ffff578"),e.fillStyle=be,e.fillRect(-he,_e-he*.67,he*2,he*.67),e.fillStyle="#defffb",e.fillRect(-he,_e-1.5,2*he,3);for(let Se=-3;Se<=3;Se++)e.beginPath(),e.ellipse(0,0,fo(Se)*he*.277+.1,he,.17,0,yr),e.strokeStyle="#85fad746",e.lineWidth=.84,e.stroke();e.restore(),B(0,0,he+7,"#acffda",3.6,-wi/2,yr*ne-wi/2)}}e.restore()}function ge(){if(e.save(),e.translate(o.x,o.y),b){let he=1-b/k;for(let H=0;H<3;H++){let ee=(3*he+H)/5;B(0,0,16+ee*179,"#82ffc670",1.54)}}e.rotate(o.heading);let ae=S?1:qi(Zl(o.vx,o.vy)/90),ve=1.18+.034*Ln(v*3.1);e.scale(ve,ve),K(-11,0,37,"#29d6e3");for(let he of[-1,1]){e.save(),e.scale(1,he);let H=15+ae*26+Ln(v*27)*2;le("#19bef075",[-9,4,-H,7,-9,10]),le("#affffc",[-11,5,-H*.8,7,-11,8.8]),le("#085069",[-16,1,12,1,-7,19,-18,21,-11,11]),le("#dff7ea",[14,2,-9,18,-15,19,-6,7]),le("#ef9c40",[8,3,-14,18,-6,8]),le("#277888",[-11,5,8,6,-6,10,-15,10]),I(-11,7,4,"#99f9ff",1.59),I(-14,17,1.13,"#fff9d0"),e.restore()}le("#4b87a0",[-12,-4,7,-6,25,0,7,6,-12,4]),le("#fffbdd",[-6,-3,7,-5,25,0,2,0]),le("#e99e49",[-8,-2,10,0,-8,3,-17,0]),I(7,0,7,"#09374f",3.56),I(9,-.9,3.6,"#69efe9",1.32),e.restore()}function se(ae,ve,he){let H=ae.x-o.x,ee=ae.y-o.y,j=Zl(H,ee),q=Kl(ee,H),G=H/j,Q=ee/j,ne=Pn(G>0?(g*.88-ve)/G:(g*.12-ve)/G,Q>0?(y*.691-he)/Q:(y*.228-he)/Q),_e=Pn(Tn(66*M,ne),Pn(141*M,(j-ae.r)*p*.62)),be=ve+G*_e,Se=he+Q*_e,O=F(ae)<=91,De=O?"#81ffe0":"#ffdb8c";O||(e.save(),e.translate(be,Se),e.rotate(q),e.scale(M,M),K(0,0,20,"#ffc548"),le(De,[-8,-8,10,0,-8,8,-4,0]),e.restore());let Ce=O?"Scan "+ae.name:ae.name+" \xB7 "+Math.ceil((F(ae)-91)*8)+" km",Fe=Tn(10,14.3*M);e.font="600 "+Fe+"px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle";let xe=e.measureText(Ce).width+Fe*1.46,me=Tn(xe*.5+6,Pn(g-xe*.5-6,be)),Ee=Tn(y*.208,Pn(y*.703,(O?he:Se)+(ee<0?-1:1)*(O?51:28)*M));e.fillStyle="#051624d9",e.beginPath(),e.roundRect(me-xe/2,Ee-Fe,xe,Fe*2,Fe*.88),e.fill(),e.fillStyle=De,e.fillText(Ce,me,Ee)}function we(){V();let ae=cn((S-2.53)/2.25),ve=p*(1+ae*3.81);if(e.save(),e.translate(m,_),e.scale(ve,ve),e.translate(-a.x,-a.y),e.lineCap="round",!S){for(let he=1;he<l.length;he++){let H=l[he],ee=l[he-1];e.globalAlpha=.49*qi(1-(v-H.t)),e.strokeStyle="#6bfbe5",e.lineWidth=1.25+2.81*(1-he/l.length),e.beginPath(),e.moveTo(H.x,H.y),e.lineTo(ee.x,ee.y),e.stroke()}e.globalAlpha=1}for(let he=0;he<4;he++){let H=ni[he],ee=H.r*2.2;fo(H.x-a.x)<g/(2*ve)+ee&&fo(H.y-a.y)<y*.64/ve+ee&&oe(he)}S&&(e.globalAlpha=1-cn((S-3.37)/.73)),ge(),e.restore(),!b&&!S&&se(ni[C],m+(o.x-a.x)*p,_+(o.y-a.y)*p),S>3.31&&(e.fillStyle="rgba(189,246,239,"+cn((S-3.31)/1.54)+")",e.fillRect(0,0,g,y))}function Ve(ae,ve={}){X(),ve.tap&&!b&&!S&&(L=.33);let he=Pn(.12,Tn(0,ae));for(;he>1e-7&&!U;){let G=Pn(he,.016666666666666666);A(G,ve),he-=G}we();let H=ni[C],ee=!!H&&!b&&F(H)<=91,j=S?"Return to Orra":b?H.name:"Planetary survey",q=S?S<1.71?ni[x].news:"Survey complete \xB7 returning to the coast":b?"Reading "+H.name+" \xB7 "+H.type.toLowerCase():ee?"In range \xB7 scan "+H.name+" now":w?ni[x].news:ve.held?"Scan armed \xB7 fly into the ring around "+H.name:"Fly to "+H.name+" \xB7 tap or hold Scan inside the ring";return{title:j,hint:q,progress:c.size+" / 4",action:"Scan",done:U,ready:ee,aim:b||S?[0,0]:[(H.x-o.x)*p,(H.y-o.y)*p]}}return{step:Ve}}var{PI:Ki,sin:Rt,cos:fn,min:mg,max:bh,sqrt:Xb}=Math,Ti=2*Ki,ut=(i=0,e=0,t=0)=>new Z(i,e,t),qb=ut(0,1,0),vt=(i,e,t,n)=>ut(i.x+e,i.y+t,i.z+n),qt=(i,e,t,n=0)=>vt(i,e*fn(t),n,e*Rt(t)),Yi=(i,e=1)=>new Be(i).multiplyScalar(e),Zi=class{positions=[];colors=[];face(e,t,n,s,r=s,o=s){this.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let a of[s,r,o]){let l=a.isColor?a:Yi(a);this.colors.push(l.r,l.g,l.b)}}join(e,t,n=!0){for(let s=0;s<e.length-(n?0:1);s++){let r=(s+1)%e.length,[o,a]=e[s],[l,c]=e[r],[u,h]=t[r],[f,d]=t[s];o.equals(l)||this.face(o,f,l,a,d,c),u.equals(f)||this.face(l,f,u,c,d,h)}}pole(e,t,n,s,r,o=r,a=7,l=!1){let c=t.clone().sub(e).normalize(),u=ut().crossVectors(c.y**2>.96?ut(0,0,1):qb,c).normalize(),h=u.clone().cross(c),f=(g,y,p)=>Array.from({length:a},(m,_)=>{let M=Ti*_/a;return[g.clone().addScaledVector(u,y*fn(M)).addScaledVector(h,y*Rt(M)),Yi(p,.89+.11*fn(_*2.4))]}),d=f(t,s,o);if(this.join(f(e,n,r),d),l)for(let g=0;g<a;g++)this.face(t,d[(g+1)%a][0],d[g][0],o)}bulb(e,t,n=10,s=0){let r;for(let[o,a,l]of t){let c=Array.from({length:n},(u,h)=>{let f=Ti*h/n,d=s?fn(f*s):0;return[qt(e,a*(1+.07*d),f,o),Yi(l,.97+.09*d)]});r&&this.join(r,c),r=c}}blade(e,t,n,s,r,o,a,l,c=0,u=5){let h;for(let f=0;f<=u;f++){let d=f/u,g=f===u?0:Rt(d*Ki),y=t+c*d,p=r*g**.68,m=qt(e,n*d,y,s*d+o*g),_=Yi(a).lerp(Yi(l),d*d*.46+d*.54),M=b=>qt(m,b*p,y+Ki/2,-p*(.36+b*c)),v=[[M(-1),Yi(_,.66)],[m,Yi(_,1.17)],[M(1),Yi(_,.82)]];h&&this.join(h,v,!1),h=v}}geometry(){let e=new wt;return e.setAttribute("position",new Qe(this.positions,3)),e.setAttribute("color",new Qe(this.colors,3)),e.computeVertexNormals(),e}};function Yb(){let i=new Zi,e=new Zi,t=ut(0,-.085,0),n=ut(-.033,.225,.017),s=ut(.046,.558,-.014);i.pole(t,n,.054,.042,4864294,7885111,7),i.pole(n,s,.043,.021,7950644,7569721,6);function r(o,a,l,c,u){let h=qt(o,l,a,c);i.pole(o,h,.017,.006,4412203,8884799,5);for(let f=-1;f<=1;f+=2){let d=o.clone().lerp(h,f<0?.58:.72);i.blade(d,a+f*.83,.225,.035+.052*Rt(u),.071,.071,2181939,f>0?8760144:7381589,f*.17,4)}i.blade(h,a,.183,.05+.083*fn(u*4),.063,.05,4158522,12044132,-.17,4)}for(let o=0;o<8;o++){let a=2.39996*o,l=t.clone().lerp(n,.58+.14*Rt(a));o%2===0&&(i.pole(l,qt(t,.124,a),.028,.023,5914406,7950903,5),i.blade(l,a,.273,.075,.081,.069,1525292,7509578,.12,4)),r(n,a,.31+.053*fn(3*a),.106+.09*Rt(5*a),o)}for(let o=0;o<3;o++){let a=o*Ti/3+.18,l=n.clone().lerp(s,.21+o*.24),c=qt(l,.19,a+.14,.19),u=qt(c,.116,a,.175);i.pole(l,c,.028,.018,7424052,6845233,6),i.pole(c,u,.019,.009,5927465,8488497,5),r(c,a+1.24,.19,.095,o+5),i.blade(u,a+2.15,.212,.074,.069,.066,3695152,10272074,.2),i.blade(u,a-1.4,.161,.097,.053,.042,4221746,12110179,-.27);for(let h=0;h<3;h++){let f=a+(h-1)*1.55,d=.092+.013*fn(o*2+h),g=qt(u,h===1?.219:.155,f,-.044-.024*h-.019*fn(o+h)),y=vt(g,0,-d*.95,0);i.pole(u,g,.009,.006,7373609,7635257,4);let p=(o+h)%3,m=[10958107,10566420,11554581][p],_=[15291940,16087830,16750116][p],M=[16750376,16757550,16763475][p];e.bulb(y,[[-1.09*d,0,m],[-.67*d,.74*d,m],[-.18*d,d,_],[.48*d,.94*d,M],[.91*d,.58*d,M],[.98*d,0,_]],10,5);for(let v=0;v<4;v++){let b=v*Ki/2+f;e.face(qt(g,.022,b-.88,.005),qt(g,.022,b+.88,.005),qt(g,d*.69,b,-d*.12),5073192,5793841,8425772)}}}return r(s,2.31,.13,.264,14),r(s,.56,.095,.206,15),{bush:i,fruit:e}}function Kb(i){let e=new Zi,[t,n,s]=[[1131388,2287824,12320754],[10167874,16748067,16772501],[6627975,16730524,16768502]][i],r=Yi(n,1.57);for(let o=0;o<11;o++){let a=o*Ti/11;e.blade(ut(),a,1.05+.13*Rt(3*a),.13+.12*fn(5*a),.29,.16,t,r,.18,7),e.blade(ut(0,.036,0),a+.26,.78,.42+.16*Rt(a*4),.204,.028,r,s,-.12,6),e.blade(ut(0,.058,0),a,.48,.63+.078*fn(6*a),.139,-.029,t,r,.092);let l=qt(ut(),.32,a,.67+.085*Rt(4*a));e.pole(ut(0,.15,0),l,.013,.019,15033893,16767561,4),e.bulb(l,[[-.065,0,15705378],[0,.044,16764206],[.06,0,16775813]],6)}return e.bulb(ut(),[[.05,0,t],[.29,.27,r],[.51,.19,16747799],[.69,.143,Yi(16760099,2)],[.86,0,Yi(16776621,2)]],12,6),e}function Zb(){let i=new Zi,e=ut(),t=ut(0,0,.097),n=ut(.222,.035,.159),s=ut(.149,.02,-.129),r=ut(.137,.036,.189),o=ut(.176,.027,.003),a=ut(.152,.03,.091);return i.face(e,t,r,15100213,16758339,16775852),i.face(e,r,o,16744757,16777162,16772485),i.face(r,n,o,16580592,5701605,16774050),i.face(e,o,s,15106396,16774050,4390890),i.face(e,s,ut(.043,0,-.087),16768360,6881279,16773792),i.face(vt(a,.027,.005,0),vt(a,-.024,.005,.03),vt(a,-.01,.005,-.037),3625088),i.pole(ut(.007,0,-.074),t,.011,.016,6699081,16755788,4),i.pole(t,ut(.041,.044,.154),.004,.001,16768132,16777215,3),i}function Jb(){let i=new Zi,e=ut();for(let t=0;t<13;t++){let n=t*2.39996,s=.166*Xb(t/12),r=qt(e,s*1.17,n,-.13),o=qt(e,s,n,.76),a=qt(e,s*2.16+.04,n,1.38+.32*Rt(n*3+.2));i.pole(r,o,.062,.054,9394209,16763990,6),i.pole(o,a,.054,.033,12681783,16770450,6,!0),i.blade(o,n,s*2.6+.18,.37,.061,.13,8750127,16373616,.26),t%3===0&&i.bulb(a,[[-.13,.044,11552290],[.045,.065,16421937],[.19,0,16771969]],6)}for(let t of[.26,.77]){i.pole(ut(0,t-.08,0),ut(0,t+.08,0),.259,.25,1132124,3786690,12);for(let n of[-.065,.06])i.pole(ut(0,t+n-.012,0),ut(0,t+n+.015,0),.263,.263,15713885,16772012,12)}return i}function jb(i,e,t,n,s){let r=new Zi,o=new Zi,a=ut(),l=ut(0,n,0),c=s?1144972:11288112,u=s?6483921:16756555,h=6895651,f=12153145,d=15973729,g=(m,_)=>qt(a,1.52-.44*_,m*Ki/2+Ki/4,n*_),y=(m,_,M,v=h,b=M)=>r.pole(m,_,M,b,v,f,6,!0);for(let m=0;m<4;m++){let _=m*Ki/2+Ki/4,M=g(m,0);M.y=i(e+M.x,t+M.z)-i(e,t)-.18,y(M,g(m,1),.19,h,.124),r.pole(M,vt(M,0,.56,0),.265,.239,4208698,9790281,8,!0);for(let v=0;v<2;v++){let b=.21+v*.39,S=b+.34;y(g(m,b),g(m+1,S),.073),y(g(m,S),g(m+1,b),.073),y(g(m,b),g(m+1,b),.091);let x=g(m,b);r.pole(vt(x,0,-.071,0),vt(x,0,.074,0),.219,.21,c,u,7)}y(g(m,.68),qt(l,1.69,_,-.12),.096)}for(let m of[-1,1])y(ut(m*.32,.12,-1.18),vt(l,m*.32,.53,-1.31),.05);for(let m=.25;m<n;m+=.38){let _=-1.18-.13*m/n;y(ut(-.36,m,_),ut(.36,m,_),.044,f)}r.pole(vt(l,0,-.46,0),vt(l,0,-.15,0),1.24,1.79,h,f,12),r.pole(vt(l,0,-.16,0),l,1.82,1.82,c,d,12,!0);for(let m=0;m<12;m++){let _=Ti*m/12,M=Ti*(m+1)/12,v=qt(l,1.68,_);y(v,vt(v,0,.78,0),.051),y(vt(v,0,.69,0),qt(l,1.68,M,.69),.05,f),!(m===8||m===9)&&r.face(qt(l,1.83,_,-.13),qt(l,1.83,M,-.13),qt(l,1.93,(_+M)*.5,-.73),c,c,u)}let p;if(s){r.pole(l,vt(l,0,1.94,0),1.11,.83,h,f,10,!0),r.pole(vt(l,0,1.81,0),vt(l,0,2.97,0),1.45,.18,c,u,10,!0),y(vt(l,0,2.22,0),vt(l,0,3.44,0),.092),p=vt(l,0,1.51,-2.18),r.pole(vt(l,0,1.51,0),p,.18,.19,h,d,8,!0);for(let _ of[-1,1])y(vt(l,_*.65,.12,-1.11),vt(p,0,-.04,.34),.074);let m=(_,M,v=0)=>ut(_*fn(M),_*Rt(M),v);for(let _=0;_<5;_++){let M=Ti*_/5;o.pole(a,m(2.12,M),.071,.035,h,d,6,!0);let v=m(.46,M),b=m(2.05,M),S=m(1.93,M+.38,.11),x=m(.75,M+.23,.08);o.face(v,b,x,c,u,1402256),o.face(x,b,S,1402256,u,16772275),o.face(b,m(2.18,M+.18,.042),S,16766308)}o.pole(ut(0,0,-.21),ut(0,0,.18),.231,.28,d,c,10,!0),o.pole(ut(0,0,-.248),ut(0,0,-.2),.167,.188,u,d,10,!0)}else{r.pole(l,vt(l,0,.54,0),1.1,.75,h,d,10,!0);for(let _=0;_<6;_++){let M=qt(l,1.08,Ti*_/6);y(M,vt(M,0,2.64,0),.09,h,.064)}p=vt(l,0,1.43,0),o.bulb(a,[[-.89,0,c],[-.56,.54,15954968],[.21,.68,16765501],[.65,.31,16773783],[.89,0,16777215]],12,6);for(let _=0;_<6;_++){let M=Ti*_/6;o.pole(qt(a,.59,M,-.49),qt(a,.72,M,.26),.026,.022,d,16776159,5)}for(let _=0;_<2;_++){let M=vt(l,0,2.34+_*.71,0);r.pole(vt(M,0,-.09,0),M,1.83-.5*_,1.94-.5*_,h,d,12),r.pole(M,vt(M,0,.99,0),1.94-.5*_,.63-.49*_,c,u,12,!0)}let m=vt(l,0,5.32,0);y(vt(l,0,3.73,0),m,.072),r.face(m,vt(m,-1.46,-.41,.27),vt(m,0,-.89,0),d,2606773,1468032)}return{frame:r,moving:o,hub:p}}function gg(i,e){let t=[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5]],n=[[-14,-16,1],[15,-22,1.1],[0,-38,1.36]],s=[[-10,21],[12,27]],r=new Kt;r.name="Sunfruit and lantern groves",i.add(r);let o=new Cn({vertexColors:!0,side:Lt}),a=new Ht({vertexColors:!0,side:Lt}),l=(A,I,B=0)=>ut(A,e(A,I)+B,I),c=new St;function u(A,I,B=o,K=0){let le=A.geometry(),V=K?new Sn(le,B,K):new _t(le,B);return V.name=I,K&&(V.instanceMatrix.setUsage(Gi),V.frustumCulled=!1),V.receiveShadow=B===o,r.add(V),V}function h(A,I,B,K,le,V,ce,oe,ge,se=ge,we=ge){c.position.set(B,K,le),c.rotation.set(V,ce,oe,"YXZ"),c.scale.set(ge,se,we),c.updateMatrix(),A.setMatrixAt(I,c.matrix)}let f=new Zi,d=[],g=[];function y(A,I,B){let K=(le,V,ce)=>{d.push(le,e(le,V)+.034,V),g.push(.012,.029,.015,ce)};for(let le=0;le<12;le++){K(A,I,.57);for(let V of[le*Ti/12,(le+1)*Ti/12])K(A+B*fn(V),I+B*.94*Rt(V),0)}}function p(A,I,B,K){let le=l(A,I,.035);for(let V=0;V<12;V++){let ce=B+V*2.39996,oe=V>=7,ge=(oe?.32:.61)*K*(1+.22*Rt(ce*5)),se=(oe?.39:.145)*K+.065*Rt(ce*3),we=bh(se,e(A+ge*fn(ce),I+ge*Rt(ce))-le.y+.09);f.blade(le,ce,ge,we,(oe?.096:.142)*K,.143*K,oe?1332277:933428,oe?12245328:V%2?4632679:10142775,.12*fn(ce),4)}y(A,I,.75*K)}let m=Yb(),_=u(m.bush,"Sunfruit shrubs",o,t.length),M=u(m.fruit,"Ripe sunfruit",o,t.length),v={value:0},b=o.clone();b.onBeforeCompile=A=>{A.uniforms.stemTime=v,A.vertexShader=`uniform float stemTime;
`+A.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      float t=stemTime*1.48+dot(origin.xz,vec2(.38,.27));
      float breeze=sin(t)+.35*sin(1.92*t+origin.x);
      float lift=max(0.,position.y);
      transformed.x+=.034*lift*lift*breeze;
      transformed.z+=.012*lift*breeze;
      transformed.y+=.035*lift*length(position.xz)*sin(3.13*t+position.x*6.+position.z*4.);
    `)},_.material=M.material=b;let S=t.map(([A,I],B)=>{let K=1.07+.078*Rt(B*2.74+1),le=l(A,I);return y(A,I,.77*K),{point:le,size:K,yaw:B*2.39996,spent:!1,flex:0}}),x=n.map(([A,I,B],K)=>{p(A,I,K,1.92*B);let le=l(A,I,-.12),V=vt(le,-.12*B,.79*B,.085*B),ce=vt(le,0,1.78*B,0);f.pole(le,V,.128*B,.083*B,1922100,6792005),f.pole(V,vt(ce,0,.095,0),.087*B,.13*B,6792005,8566598);for(let ge=0;ge<6;ge++)f.blade(V,ge*Ti/6,.89*B,.49*B,.162*B,.14*B,1268799,8243578,.25);let oe=u(Kb(K),"Star blossom "+(K+1));return oe.position.copy(ce),{petals:oe,top:ce,s:B,open:0}});u(f,"Star blossom foliage");let w=[];function L(A,I,B,K){let le=g.length;y(A,I,B),w.push({start:le,end:g.length,active:K,shown:!0})}s.forEach(([A,I],B)=>L(A,I,.84,K=>(K.wood??0)===B));for(let A=0;A<2;A++){let I=A?3.1:-3.1;L(I,38,2.62,B=>B.towers>A);for(let B=0;B<4;B++){let K=B*Ki/2+Ki/4;L(I+1.52*fn(K),38+1.52*Rt(K),.74,le=>le.towers>A)}}let C=new wt;C.setAttribute("position",new Qe(d,3)),C.setAttribute("color",new Qe(g,4));let P=new _t(C,new Ht({transparent:!0,depthWrite:!1,vertexColors:!0,side:Lt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));P.name="Plant contact shadows",r.add(P);let U=u(Zb(),"Lantern moths",a,30),k=new Zi;k.bulb(ut(),[[-1,0,11699531],[0,.74,15121525],[1,0,15654321]],5);let E=u(k,"Golden pollen",o,36),X=u(Jb(),"Gathering bundle"),F=[-3.1,3.1].map((A,I)=>{let K=l(A,38),le=jb(e,A,38,6.81-K.y,!!I),V=u(le.frame,I?"Tide mill":"Lantern tower");V.position.copy(K),V.castShadow=!0;let ce=u(le.moving,I?"Woven rotor":"Lantern",I?o:a);return V.add(ce),ce.position.copy(le.hub),{tower:V,rotor:ce,height:0}}),D;function z(A,I={}){let B=D===void 0?1/0:bh(0,mg(.15,A-D));D=A;let K=3*(I.tide||0),le=0,V=0,ce=0;for(let se=0;se<S.length;se++){let we=S[se],{point:Ve,size:ae,yaw:ve}=we,he=!!I.eaten?.includes(se);he&&!we.spent&&(we.flex=1),we.spent=he,we.flex*=Math.exp(-5.8*B);let H=we.flex*.078*Rt((1-we.flex)*10);h(_,se,Ve.x,Ve.y,Ve.z,H,ve,-H*.57,ae),he||h(M,V++,Ve.x,Ve.y,Ve.z,H,ve,-H*.57,ae)}v.value=A,_.instanceMatrix.needsUpdate=!0;for(let se=0;se<x.length;se++){let we=x[se],{petals:Ve,top:ae,s:ve}=we,he=I.star>se;we.open+=(Number(he)-we.open)*(1-Math.exp(-B*3.2));let H=we.open,ee=ve*(.98+.33*H+.021*Rt(2*A+se));Ve.scale.set(ee,ve*(1.31-.19*H),ee),Ve.rotation.set(.19+.07*Rt(A*1.33+se),se*1.13+.32*H,.063*fn(A*1.51+se));for(let j=0;j<5;j++){let q=j*2.4+se*.85,G=A*(.73+.054*j)+q,Q=ve*(1.13+.34*H+.28*Rt(2.43*G)),ne=ae.x+fn(G)*Q,_e=ae.z+Rt(G)*Q,be=bh(K,ae.y)+ve*(1.14+.22*Rt(G*4.7)+.14*j)+.052*Rt(13*G),Se=.17+.93*Rt(A*(24+1.2*j)+q),O=.72+.12*Rt(q)+.18*H;for(let De=-1;De<=1;De+=2)h(U,ce++,ne,be,_e,.14*fn(3*G),-G,De*Se,O*De,O,O)}if(H>.003)for(let j=0;j<12;j++){let q=(A*.31+j*.412)%1,G=A*.84+j*2.4,Q=ve*(.23+.28*q);h(E,le++,ae.x+Q*fn(G)+1.76*q,ae.y+ve*(.72+.63*q+.19*Rt(G*2)),ae.z+Q*Rt(G)+.61*q,G,A,0,.026*H*Rt(Ki*q))}}let oe=s[I.wood??0];if(X.visible=!!oe,oe){let[se,we]=oe,Ve=e(se,we);X.position.set(se,Ve,we),X.rotation.set(.037*fn(2*A),.31,.079+.035*Rt(2.1*A))}for(let se=0;se<2;se++){let we=F[se],{tower:Ve,rotor:ae}=we,ve=I.towers>se;we.height=ve?mg(1,we.height+B*1.2):0;let he=we.height;Ve.visible=ve,Ve.scale.y=bh(.001,he*he*(3-2*he)),se?ae.rotation.z=A*.61:(ae.rotation.y=A*.57,ae.scale.setScalar(1+.049*Rt(A*3.77)+.018*Rt(A*7.31)))}let ge=C.attributes.color;for(let se of w){let we=se.active(I);if(se.shown!==we){se.shown=we;for(let Ve=se.start+3;Ve<se.end;Ve+=4)ge.array[Ve]=we?g[Ve]:0;ge.needsUpdate=!0}}M.count=V,U.count=ce,E.count=le,M.instanceMatrix.needsUpdate=U.instanceMatrix.needsUpdate=E.instanceMatrix.needsUpdate=!0}return z(0),D=void 0,{update:z,fruit:t,group:r}}var En=Math.PI,Ji=2*En,{sin:Je,cos:Qt,abs:vr,min:jl,max:Mr}=Math,te=(i=0,e=0,t=0)=>new Z(i,e,t),$b=te(0,1,0),sA=te(0,0,1),pi=(i,e=0,t=1)=>jl(t,Mr(e,i)),gs=(i,e)=>1-Math.exp(-e*i),po=i=>pi(i)**2*(3-2*pi(i)),xa=(i,e,t)=>i+Math.atan2(Je(e-i),Qt(e-i))*t,ii=(i,e=te())=>{let t=new Kt;return t.position.copy(e),i.add(t),t};function ya(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Qb(){let i=[],e=[];for(let n=0;n<=9;n++){let s=n/9,r=.018+Je(En*s)**.74;for(let o=-1;o<=1;o++)i.push(o*r,s,.19*vr(o)*r+.3*s*s-Je(En*s)*.13);if(n<9)for(let o=0;o<2;o++){let a=3*n+o;e.push(a,a+1,a+3,a+3,a+1,a+4)}}let t=new wt;return t.setAttribute("position",new Qe(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function eS(){let i={egg:new fr(1,12,8),chip:new hr(1,0),crown:new hr(1,1),stem:new Bi(1,1,1,7),taper:new Bi(.33,1,1,7),spike:new Bi(.015,1,1,8),leaf:Qb()},e=new Cn({side:Lt}),t=new Ht({side:Lt});return function(s,r=!1){let o={};function a(h,f,d,g,y=0,p=0,m=0){let _=y?.isQuaternion?y:new rn().setFromEuler(new ui(y,p,m,"YXZ")),M=typeof g=="number"?te(g,g,g):g,v=[new tt().compose(d,_,M),new Be(f)];(o[h]??=[]).push(v)}function l(h,f,d,g,y="stem"){let p=d.clone().sub(f);p.lengthSq()<1e-7||a(y,h,f.clone().lerp(d,.5),te(g,p.length(),g),new rn().setFromUnitVectors($b,p.normalize()))}function c(h,f,d,g,y,p){a("leaf",h,f,te(p,y,p),g,d)}function u(){for(let[h,f]of Object.entries(o)){if(!f.length)continue;let d=new Sn(i[h],r?t:e,f.length);for(let g=0;g<f.length;g++)d.setMatrixAt(g,f[g][0]),d.setColorAt(g,f[g][1]);s.add(d),f.length=0}}return{add:a,rod:l,leaf:c,flush:u}}}function jd(i,e,t,n,s,r,o){i.background=new Be(n),i.fog=new tl(n,r,o);let a=new fr(1,28,22),l=[],c=a.getAttribute("position"),u=new Be(t),h=new Be(s),f=new Be(n);for(let g=0;g<c.count;g++){let y=c.getY(g),p=f.clone().lerp(y>0?u:h,pi(vr(y)*1.62)**.74);l.push(p.r,p.g,p.b)}a.setAttribute("color",new Qe(l,3));let d=new _t(a,new Ht({side:gn,vertexColors:!0,fog:!1,depthWrite:!1}));return d.scale.setScalar(jl(e.far*.83,Mr(90,o*1.4))),d.renderOrder=-10,i.add(d),()=>d.position.copy(e.position)}function $d(i,e,t,n,s,r,o,a=0,l=0){i.update(e,t,n,s),i.root.position.copy(r),i.root.rotation.set(a,o,l,"YXZ")}function Qd(i){let e=Math.tan((i.fov||54)*En/360);return pi(.51/e*Mr(1,1.04/i.aspect),.88,1.94)}function ep(i){let e=0;return(t,n,s)=>(e=s&&n.held?e+t:0,!s||!n.tap&&e<i?!1:(e=0,!0))}function tp(i,e,t){return{title:i,hint:e,progress:"Complete",action:"Done",returning:!0,done:t}}function _a(i,e,t,n,s,r){for(let o=0;o<s;o++)i.leaf(n[o%n.length],e,Ji*o/s,r+.14*Je(o*2.4),t,t*.27)}function np(i,e,t,n,s,r,o){let a=ii(i,t),l=e(a,!0),c=ya(o);for(let u=0;u<s;u++){let h=te(c()-.5,c()-.5,c()-.5).multiply(n);l.add("chip",r,h,.014+c()*.032)}return l.flush(),u=>{a.position.y=t.y+.74*Je(u*.54),a.rotation.y=.043*u}}function yg(i,e,t){let n=ii(i),s=e(n,!0);for(let o=0;o<24;o++){let a=o*Ji/24;s.add("chip",o%3?t:16775631,te(Je(a),.17*Je(5*a),Qt(a)),te(.035,.052,.035),0,a)}s.flush();let r=2;return n.visible=!1,{start(o){r=0,n.position.copy(o),n.visible=!0},update(o){n.visible&&(r+=o,n.scale.setScalar(.56+po(r/.8)*1.85),n.position.y+=o*1.45,n.rotation.y+=o,n.visible=r<.89)}}}function tS(i){let e=new vi(122,122,86,86),t=e.getAttribute("position"),n=[],s=new Be(14795409),r=new Be(2459020);e.rotateX(-En/2);for(let a=0;a<t.count;a++){let l=t.getX(a),c=t.getZ(a),u=Je(c*.93+l*.32+1.1*Qt(.61*l)),h=.7*Je(.25*l+Je(.4*c))+.3*Qt(c*.47)+.17*u;t.setY(a,h);let f=r.clone().lerp(s,pi(.57-h*.42+u*.14));n.push(f.r,f.g,f.b)}e.setAttribute("color",new Qe(n,3)),e.computeVertexNormals();let o=new _t(e,new Cn({vertexColors:!0}));o.position.set(-7,-1,12),i.add(o)}function Jd(i,e,t,n,s){let r=ii(i),o=e(r),a=ii(r),l=e(a),c=ya(14031+s);for(let u=0;u<n;u++){let h=te((u%4-1.5)*.95,c()*1.45,(u/4|0)*1.42+c()*.51),f=u%3===0?16738128:16761149;o.add("egg",f,h,te(.085,.18,.31)),o.add("egg",1652038,h.clone().add(te(0,0,.11)),te(.091,.185,.058)),o.add("egg",16774862,h.clone().add(te(0,0,-.11)),te(.086,.18,.035));for(let d of[-1,1])o.add("chip",6176,h.clone().add(te(.062*d,.04,.215)),.035),o.leaf(1681304,h.clone().add(te(.026*d,0,.015)),d*2.6,1.65,.18,.036),l.add("chip",f,h.clone().add(te(0,d*.07,-.369)),te(.024,.061,.16),d*.62)}return o.flush(),l.flush(),u=>{let h=s+u*.35;r.position.copy(t).add(te(5.4*Je(h),.67*Je(2*h),4.4*Qt(h))),r.rotation.y=Math.atan2(5.4*Qt(h),-4.4*Je(h)),r.rotation.z=.09*Je(h),a.position.x=.061*Je(14*u+s)}}function nS(i,e,t,n){let s=ii(i,t),r=e(s),o=ii(s),a=e(o),l=e(o,!0),c=[[16729712,16755582],[10579421,15773183],[16746275,16767075],[1690273,9437161]];r.rod(1338985,te(0,-5.8,0),te(),.21,"taper");for(let h=0;h<13;h++)r.leaf(h%2?4045209:1478277,te(0,-4.9+h*.33,0),h*2.4,1,.95+(12-h)*.057,.28);_a(a,te(),1.65,c[n],12,1.16),_a(a,te(0,.25,0),1.21,c[n].slice().reverse(),9,.78),l.add("egg",n===3?13238271:16772490,te(0,.59,0),te(.34,.57,.34));for(let h=0;h<10;h++){let f=h*Ji/10,d=te(.53*Qt(f),.9+.12*Je(3*f),.53*Je(f));a.rod(16758594,te(),d,.033,"taper"),l.add("chip",16775881,d,.09)}r.flush(),a.flush(),l.flush();let u=0;return(h,f,d,g)=>{u+=(+d-u)*gs(4,f);let y=(d?1:g?.85:.63)+u*.37;o.rotation.y=h*.27,o.scale.set(y,.95+.12*Je(2*h+n),y),o.rotation.z=.11*Je(h+n),o.position.y=.13*Qt(h*1.84+n)}}function iS(i,e,t,n){let s=jd(i,e,8448226,1535628,672351,7,40);tS(i);let r=ya(321),o=n(i),a=n(i,!0),l=te(4,2.75,-1.6),c=[l,te(4,3.4,19),te(-15,4.1,28),te(-25,2.7,8),l],u=c.slice(1).map((P,U)=>nS(i,n,P,U)),h=["rain bells","ember fans","storm lilies","blue spring"],f=[Jd(i,n,te(-1,3,9),12,0),Jd(i,n,te(-7,4,23),9,4),Jd(i,n,te(-21,2,10),9,9)],d=np(i,n,te(-9,4,12),te(50,10,48),275,9825765,4),g=yg(i,n,16774069);for(let P=0;P<78;P++){let U=Ji*P/78,k=P%3===0?6:23+r()*5,E=te(-10+Je(U)*k,-1,14+Qt(U)*k),X=1+r()*4;o.add("crown",P%2?3765625:4350070,E,te(1.6+r(),X,1.7+r()),.1,U,.1);for(let z=0;z<4;z++){let A=E.clone().add(te(r()*2-1,X*.79,r()*2-1));o.leaf(z%2?2800288:5614960,A,z*2.4,.23+r()*.65,1+r()*2,.28),o.add("chip",8020142,A,te(.33,.8,.33),0,0,z*.21)}if(P%2)continue;let F=E.clone().add(te(0,X*.8,0)),D=P%4?16735573:15439924;for(let z=-2;z<=2;z++){let A=F.clone().add(te(.34*z,.85+r()*.44,r()*.7-.35));o.rod(D,F,A,.11,"taper");for(let I of[-1,1]){let B=A.clone().add(te(.29*I,.35+r()*.3,.12));o.rod(D,A,B,.06,"taper"),a.add("chip",16762516,B,.063)}}}for(let P=0;P<40;P++){let U=Ji*P/40,k=6+r()*4,E=te(-10+Je(U)*k,r()*.55-1.3,13+Qt(U)*k);o.add("egg",15495515,E,te(.55,.18,.58),.25,U,.1),o.add("egg",16764017,E.clone().add(te(.17,.16,0)),te(.47,.13,.42),.25,U,.2)}o.flush(),a.flush();let y=new Ht({color:8519663,transparent:!0,opacity:.045,blending:wl,depthWrite:!1}),p=new Bi(.46,1.85,18,10,1,!0);for(let P=0;P<16;P++){let U=new _t(p,y);U.position.set(8-r()*38,7,r()*34),U.rotation.z=-.32,i.add(U)}let m=te(0,3,2.65),_=m.clone(),M=ep(.52),v=0,b=0,S=Math.atan2(4,16.35),x=S,w=0,L=0,C=0;return{step(P,U){b+=P;let k=c[v+1],E=k?k.clone().sub(m):te(),X=k?k.clone().sub(_).setY(0).normalize():te(Je(S),0,Qt(S)),F=te(-X.z,0,X.x),D=E.dot(X),z=k&&E.length()<3.35;U.tap&&!z&&(L=.72),L=Mr(0,L-P);let A=U.held||L>0,I=pi(U.y+(A?1:0),-1,1);if(k){S=xa(S,Math.atan2(X.x,X.z),gs(3.7,P));let we=pi(D*.35+.26,.6,3.5);w=pi(w+U.x*6.3*P,-we,we),vr(U.x)<.1&&(w*=Math.exp(-1.65*P));let Ve=k.clone().sub(_).setY(0).length(),ae=pi(D-I*P*(A?8.6:5.55),2.45,Ve),ve=m.y;m.copy(k).addScaledVector(X,-ae).addScaledVector(F,w),m.y=ve+(k.y+.3*Je(b*1.37)-ve)*gs(2,P),x=xa(x,S-U.x*.42+(I<-.1?En:0),gs(6,P)),z=m.distanceTo(k)<3.35}else C+=P;$d(t,P,"swim",U.rank,b,m,x,.06*Je(b*2.91),.18*U.x);let B=Qd(e),K=te(Je(S),0,Qt(S));e.position.copy(m).addScaledVector(K,-5.35*B),e.position.y+=2.51*B;let le=m.clone().addScaledVector(K,3.3);le.y+=.94,e.lookAt(le),s(),M(P,U,z)&&(g.start(k.clone().add(te(0,.45,0))),_.copy(m),v++,w=0,L=0),u.forEach((we,Ve)=>we(b,P,Ve<v,Ve===v)),f.forEach(we=>we(b)),d(b),g.update(P);let V=c[v+1];if(!V)return tp("Undertow","Gardens restored \u2022 Returning to shore",C>=1.1);let ce=m.distanceTo(V),oe=ce<3.35,ge=v===3,se=ge?"Return":"Bloom";return{title:"Undertow",hint:oe?(U.held?"Keep holding ":"Tap ")+se+(ge?" to finish":" to wake the "+h[v]):"Hold Swim to reach the "+h[v]+" \u2022 "+Math.ceil(ce)+" m",progress:ge?"Final swim":v+" / 3 gardens",action:oe?se:"Swim",done:!1}}}}function sS(i,e){let t=ii(i),n=e(t),s=e(t,!0);n.add("egg",1398900,te(),te(.91,.34,1.25)),n.add("egg",13041650,te(0,-.12,.04),te(.9,.26,1.2));let r=[];for(let h of[-1,1]){n.add("egg",729139,te(h*.54,.17,.84),te(.13,.125,.18)),s.add("chip",15989202,te(h*.56,.26,.89),.062),n.rod(3779237,te(h*.29,0,.9),te(h*.57,.12,1.55),.14,"taper");let f=ii(t,te(h*.46,.04,.1)),d=e(f),g=e(f,!0);for(let y=0;y<12;y++){let p=y/11,m=1.03-.91*p,_=te(h*1.97*p,-.12*p,-.22*p-.53*p*p);d.add("egg",y%3?2330525:4042662,_,te(.27,.205-.13*p,m)),y%2===0&&g.add("egg",10289123,_.clone().add(te(0,.18-.107*p,m*.31)),te(.081,.037,.104))}d.flush(),g.flush(),r.push({side:f,s:h})}n.flush(),s.flush();let o=[],a=t,l=new Bi(.065,.09,.55,7),c=new Cn({color:2196894});for(let h=0;h<6;h++){a=ii(a,te(0,0,h?-.52:-1.06));let f=new _t(l,c);f.position.z=-.27,f.rotation.x=En/2,a.add(f),o.push(a)}let u=e(a,!0);return u.add("egg",16768134,te(0,0,-.58),te(.15,.09,.33)),u.flush(),(h,f,d)=>{t.position.copy(h),t.rotation.set(.1*Je(2*f),En-po(d*.75)*En,.24*Qt(f*1.3));for(let{side:g,s:y}of r)g.rotation.z=y*.46*Je(3.28*f);o.forEach((g,y)=>{g.rotation.y=.16*Je(f*3.3-y*.5),g.rotation.x=.087*Qt(f*3-y*.4)})}}function rS(i,e){let t=e(i),n=ya(820);for(let a=0;a<108;a++){let l=a%2?1:-1,c=a>34,u=l*((c?32:17)+n()*(c?29:7)),h=n()*171-15,f=n()*3.5+1.6,d=n()*(c?25:16)+7;t.add("taper",a%2?8934477:8542805,te(u,d*.38,h),te(f*1.3,d*1.21,f*1.23));for(let g=0;g<5;g++){let y=[10575681,11432784,12615764,16759671,5732427][g];t.add("crown",y,te(u,d*(.19+g*.192),h),te(f*(1.3-g*.13),d*.25,f*(1.4-g*.15)))}for(let g=0;g<6;g++){let y=g*2.39996;t.add("crown",g%2?5410921:10929251,te(u+f*.59*Je(y),d*1.14,h+f*.53*Qt(y)),te(f*.47,f*.32,f*.48))}}for(let a=0;a<118;a++){let l=te(n()*61-30,.16,n()*151-16);t.add("chip",10086877,l,te(1+n()*3,.083,.35))}t.flush();let s=new _t(new vi(270,280),new dl({color:1346967,shininess:74,specular:13762559}));s.rotation.x=-En/2,s.position.z=53,i.add(s);let r=ii(i),o=e(r,!0);for(let a=0;a<34;a++){let l=te(n()*91-45,21+n()*15,n()*144);for(let c=0;c<5;c++)o.add("crown",16773084,l.clone().add(te(c*3,Je(En*c/4)*1.2,0)),te(4.5,1.3+n(),3))}return o.flush(),a=>{r.position.x=1.2*Je(a*.37)}}function oS(i,e){let o=[],a=[],l=new Be;function c(M,v,b,S){o.push(...M,...v,...b),l.setHex(S);for(let x=0;x<3;x++)a.push(l.r,l.g,l.b)}function u(M,v,b,S,x,w,L){let C=[];for(let P=0;P<=8;P++){let U=P*Ji/8;C.push([M+S*Qt(U),v+x*Je(U),b]),P!==0&&(c(C[P-1],C[P],[M,v,b+w],L),c(C[P],C[P-1],[M,v,b-w],L))}}let h=[],f=ya(883);e.forEach((M,v)=>{let b=v%2?4:5;for(let S=0;S<b;S++)h.push({p:M,phase:S*Ji/b+v*.49,spin:(v%2?1:-1)*(.95+f()*.25),span:.89+.29*f(),radius:3.9+1.8*f(),rise:f()*1.8})});let d=new Cn({side:Lt,vertexColors:!0});function g(M){let v=new wt;v.setAttribute("position",new Qe(o,3)),v.setAttribute("color",new Qe(a,3)),v.computeVertexNormals(),o.length=a.length=0;let b=new Sn(v,d,h.length);return b.name=M,b.instanceMatrix.setUsage(Gi),b.frustumCulled=!1,i.add(b),b}u(0,0,0,.145,.147,.51,16773849),u(0,.076,.324,.117,.122,.203,16773849),u(0,.14,.337,.115,.076,.178,1455943),u(0,.083,.481,.06,.044,.221,16752183);for(let M of[-1,1])c([0,.019,-.205],[M*.088,.038,-.21],[M*.198,.09,-.84],16773849),c([0,.019,-.205],[M*.198,.09,-.84],[0,.037,-.49],10929862);let y=g("Windways terns"),p=[-1,1].map(M=>{let v=[[.06,.02,.14,-.18],[.56,.19,.18,-.13],[.84,.149,.095,-.16],[1.08,.12,-.05,-.255],[1.31,.13,-.32,-.335]];for(let b=1;b<v.length;b++){let[S,x,w,L]=v[b-1],[C,P,U,k]=v[b],E=[M*S,x,w],X=[M*S,x-.055,L],F=[M*C,P,U],D=[M*C,P-.055,k];c(E,F,X,b<4?16773849:1455943),c(X,F,D,b<3?10929862:1455943)}return g("Tern wing")}),m=new St,_=new tt;return(M,v,b)=>{let S=0;for(let{p:x,phase:w,spin:L,span:C,radius:P,rise:U}of h){if(x.z<b.z-7||x.z>b.z+86)continue;let k=M*L+w,E=P+.43*Je(M*.76+w),X=x.x+Qt(k)*E,F=x.z+Je(k)*E*.88,D=po((7-Math.hypot(X-v.x,F-v.z))/5),z=x.y+.16+U+.58*Je(k+w)+D*3,A=po((6-Math.hypot(X-b.x,F-b.z))/4);m.position.set(X,z+Mr(0,b.y+2.7-z)*A,F);let I=Math.atan2(-Je(k)*L,.88*Qt(k)*L);m.rotation.set(-.11*Qt(k+w)-.14*D,I,Math.sign(L)*.38+.12*Je(k),"YXZ"),m.scale.setScalar(C),m.updateMatrix(),y.setMatrixAt(S,m.matrix);let B=Je(M*9.4+w)*(.032+.27*po((Je(k*1.63)-.4)/.6)+.13*D);for(let K=0;K<2;K++)_.makeRotationZ((K?1:-1)*B).premultiply(m.matrix),p[K].setMatrixAt(S,_);S++}for(let x of[y,...p])x.count=S,x.instanceMatrix.needsUpdate=!0}}function aS(i,e,t,n){let s=jd(i,e,3054279,16767404,8832954,20,91),r=rS(i,n),o=[te(0,12,18),te(-4,14,34),te(1,16,51),te(5,12,68),te(-2,14,85),te(-5,15,101)],a=oS(i,o),l=sS(i,n),c=np(i,n,te(0,12,55),te(28,8,112),215,16774859,132),u=te(0,12,0),h=te(-4,15,113),f=ep(.62),d=0,g=0,y=0,p=0,m=0,_=0,M=0;return{step(v,b){d+=v;let S=o[g]||h,x=S.z-u.z;o[g]&&b.tap&&(m=1.24),m=Mr(0,m-v);let w=m>0||b.held,L=S.x-u.x;M=o[g]&&x<=3.91&&Math.hypot(L,S.y-u.y)>=2.14&&vr(b.x)<.1?M+v:0;let P=M>.65&&w,U=!o[g]||P?pi(L*2,-5,5):-b.x*6.4;if(y+=(U-y)*gs(7,v),_)_+=v,u.z+=v*4.3;else{u.x=pi(u.x+y*v,-11,11),vr(b.x)<.08&&vr(L)<1.65&&(u.x+=L*gs(2.35,v));let D=S.y+(w||!o[g]?.12:-3.26)+.28*Je(d*1.87);u.y+=(D-u.y)*gs(w?2.2:1.08,v);let z=Math.hypot(S.x-u.x,S.y-u.y)<2.14,A=5.5+pi(b.y,-1,1)*2.3,I=o[g]?S.z-(z?0:3.9):S.z-3.5;u.z+=Mr(0,jl(v*A,I-u.z)),o[g]&&u.z>=S.z-.002&&z&&(g++,M=0,m=Mr(m,.52)),f(v,b,!o[g]&&h.z-u.z<4.35)&&(_=.001)}p+=(y*.066-p)*gs(6,v),$d(t,v,"glide",b.rank,d,u,y*.039,.035*Je(d*3)+(w?-.083:.08),-p),r(d),c(d);let k=h.clone();_?(k.x+=3.5*Je(_*1.8),k.y+=1.75*Je(_*1.12),k.z+=_*4.32):k.y+=.42*Je(d*2.3),l(k,d,_);let E=Qd(e);if(e.position.set(u.x*.76,u.y+2.46*E,u.z-6.3*E),S=o[g]||h,e.lookAt(u.x*.65+S.x*.35,u.y+.42,u.z+6),s(),a(d,u,e.position),_)return tp("Windways","Windray freed \u2022 Returning to shore",_>=2.2);if(!o[g]){let D=h.z-u.z<4.35;return{title:"Windways",progress:"Rescue",action:D?"Free ray":"Glide",done:!1,hint:D?b.held?"Keep holding to free the windray":"Tap Free ray to finish":"Glide toward the windray beyond the flock"}}let X=S.x-u.x,F;return M>.65?F=b.held?"Keep holding Lift and let the wind carry you":"Stop steering and hold Lift to catch the updraft":vr(X)>1.51?F="Steer "+(X>0?"left":"right")+" toward the seabirds and hold Lift":u.y<S.y-1?F="Hold Lift to climb toward the circling seabirds":u.y>S.y+1.62?F="Glide down toward the lower flock":F="Follow the circling seabirds \u2022 hold Lift",{title:"Windways",hint:F,progress:Math.ceil(h.z-u.z)+" m to ray",action:"Lift",done:!1}}}}function xg(i,e,t){let n=ii(i),s=e(n),r=ii(n,te(0,.59,.2)),o=e(r);n.scale.setScalar(t),s.add("egg",1671062,te(0,.41,0),te(.29,.28,.43)),s.add("egg",16764259,te(0,.36,.14),te(.253,.254,.39)),o.add("egg",16748328,te(0,.1,0),te(.253,.25,.26)),o.add("egg",16773831,te(0,.04,.12),te(.21,.17,.18)),o.rod(16751126,te(0,.098,.17),te(0,.042,.57),.145,"spike");for(let l=-2;l<=2;l++)o.leaf(l%2?16761656:16077629,te(l*.038,.25,0),En+l*.43,.88,.42-l*l*.032,.084);let a=[];for(let l of[-1,1]){let c=ii(n,te(l*.21,.54,0)),u=e(c);o.add("egg",74812,te(l*.207,.14,.145),te(.052,.08,.07)),o.add("chip",16776952,te(l*.236,.173,.188),.021),s.rod(14510371,te(l*.14,.026,0),te(l*.1,.31,0),.037),s.add("egg",16286251,te(l*.14,.036,.069),te(.056,.037,.137)),s.leaf(1402233,te(l*.07,.49,-.17),En+l*.22,1.8,1.14,.095),s.add("egg",16758338,te(l*.295,.239,-1.2),te(.065,.033,.08)),u.add("egg",965536,te(l*.32,0,0),te(.45,.11,.24));for(let h=0;h<7;h++){let f=te(l*(.14+h*.085),0,0),d=te(l*(.29+h*.136),-.03,-.49+h*.06);u.rod(h%2?1127518:2581911,f,d,.084,"spike"),u.add("chip",11862002,f.clone().lerp(d,.54).add(te(0,.052,0)),.04)}u.flush(),a.push({s:l,side:c})}return o.flush(),s.flush(),(l,c,u,h)=>{n.position.copy(l),n.rotation.y=u;for(let{side:f,s:d}of a)f.rotation.order="YXZ",f.rotation.y=d*(1-h)*1.3,f.rotation.z=d*(-.24+(h*.87+.068)*Je(13*c));r.rotation.y=Je(2.67*c)*.3,r.rotation.x=Je(4.2*c)*.14}}function _g(i,e,t,n){let s=r=>e.clone().add(te(0,-r,0));i.add("taper",7818040,s(12),te(.69*t,22.5,.69*t)),i.add("stem",7688249,s(.63),te(.96*t,1.07,.96*t)),i.add("stem",7317063,s(.1),te(t,.2,t)),i.add("stem",11585888,s(.04),te(t*.8,.092,t*.8));for(let r=0;r<18;r++){let o=r*Ji/18,a=te(Je(o),0,Qt(o)),l=e.clone().addScaledVector(a,t*.93),c=l.clone().add(te(0,-.42,0));if(i.add("crown",r%3===0?5411399:3505237,c,te(.81,.46,.85)),i.rod(8144948,s(3.4),c,.41,"taper"),i.leaf(r%2?2392416:8432717,c,o,1.77,1.15,.42),r%3===0){let u=c.clone().add(te(.45,-2-n()*3,.4));i.rod(4752221,c,u,.068);for(let h=1;h<=5;h++)i.leaf(6860628,c.clone().lerp(u,h/5),o+h*2.4,2.51,.48,.15)}r%3===1&&(i.add("egg",r%2?16739398:16763459,l.clone().add(te(0,.16,0)),te(.124,.24,.122)),_a(i,l,.42,[16745313,16764759],5,.98))}}function lS(i,e,t,n){let s=jd(i,e,3904715,16767904,14527625,13,59),r=ya(78045),o=n(i),a=n(i,!0),l=[te(0,0,0),te(0,1,8),te(-1,1.95,16),te(1.2,2.36,24),te(1.35,3.55,32),te(-.6,4.18,40),te(.5,5.1,48)],c={2:1,4:-1,5:1},u={};for(let E=0;E<l.length;E++){let X=l[E];if(_g(o,X,E===6?3.5:2.48,r),!c[E])continue;let F=X.clone().add(te(-c[E]*6.33,.45,0));_g(o,F,2.19,r);let D=ii(i,F),z=n(D,!0),A=n(D);A.add("egg",16751383,te(),te(.39,.67,.39)),A.rod(5214536,te(0,-1.45,0),te(0,-.29,0),.116,"taper"),_a(A,te(0,-1.29,0),.9,[4558656,9553991],7,.81),z.add("chip",16771206,te(0,.24,-.25),te(.27,.35,.25)),_a(A,te(0,-.45,0),.67,[16751906,16763977],8,1.18),_a(A,te(0,.5,0),.52,[4632184,12109632],5,.92),A.flush(),z.flush(),u[E]={q:F,sprout:D}}for(let E=0;E<106;E++){let X=te((E%2?1:-1)*(12.5+r()*29),-4+r()*16,r()*95-14),F=1.4+r()*3.9;o.add("taper",5849660,X.clone().add(te(0,-19,0)),te(F*.66,38,F*.65));for(let D=0;D<6;D++){let z=D*Ji/6;o.add("crown",D%2?2456168:4754776,X.clone().add(te(F*Je(z)*.74,r()*1.6,F*Qt(z)*.74)),te(F*.85,.49*F,F*.85))}o.add("crown",E%3?7708227:13737026,X.clone().add(te(0,F*.46,0)),te(F,.7*F,F)),a.add("crown",E%2?16768950:16772561,te(r()*60-30,-9-r()*4,r()*77-13),te(9,5,5))}let h=l[6].clone().add(te(-.89,0,1.48));for(let E=0;E<15;E++){let X=Ji*E/15;o.add("egg",E%2?11956280:9986873,h.clone().add(te(.86*Je(X),.15,.86*Qt(X))),te(.46,.16,.12),0,X,.14*Je(E))}o.flush(),a.flush();let f=xg(i,n,1.22),d=xg(i,n,1.53),g=yg(i,n,16768873),y=np(i,n,te(0,4,23),te(28,16,56),210,16771207,17),p=l[0].clone(),m=te(),_=te(),M=ep(.53),v=!1,b=0,S=0,x=0,w=!1,L=!1,C=0,P=0,U=0,k=0;return{step(E,X){b+=E;let F=S+1;if(w&&F<6&&x>.77&&X.tap&&(v=!0),!w&&!P){let ce=M(E,X,!0)||v;if(v=!1,S===6)ce&&(P=.001,g.start(h));else{vr(X.x)>.33&&(k=Math.sign(X.x));let oe=c[F]&&c[F]===k;_.copy(oe?u[F].q:l[F]),U=xa(U,Math.atan2(_.x-p.x,_.z-p.z),gs(7,E)),ce&&(L=!!oe,w=!0,m.copy(p),x=0)}}if(w){x=jl(1,x+E);let ce=x*.72+.28*po(x);p.lerpVectors(m,_,ce),p.y+=x*(1-x)*11.2,U=xa(U,Math.atan2(_.x-m.x,_.z-m.z),gs(15,E)),x>=1&&(S=F,w=!1,L&&(C++,u[F].sprout.visible=!1),g.start(p),k=0)}P&&(P+=E);for(let[ce,{q:oe,sprout:ge}]of Object.entries(u))ge.position.y=oe.y+1.32,ge.rotation.z=.052*Je(2.1*b+Number(ce)),ge.rotation.y=.6*Je(1.84*b);let D=po(P/1.51),z=h.clone().add(te(-5+Qt(b)*3,4+.86*Je(b*2),3+Je(b)*3));z.lerp(h.clone().add(te(-1.24,0,0)),D),f(h,b,xa(En,-En/2,D),.18+.14*Je(b*1.33)),d(z,b,xa(b+En,En/2,D),1-D),$d(t,E,w?"jump":"idle",X.rank,b,p,U,w?-.23*Je(x*Ji):0);let A=Qd(e),I=w?m.y+(_.y-m.y)*x:p.y,B=w?_:l[jl(S+1,6)];e.position.set(p.x*.96,I+4.65*A,p.z-6.2*A);let K=pi(e.aspect*.2,.09,.32);if(e.lookAt(p.x+(B.x-p.x)*K,I+.65+(w?.85*Je(En*x):0),p.z+3),s(),y(b),g.update(E),P)return{...tp("Cloudroot","Fern is safe \u2022 Returning to shore",P>=2.34),progress:"Home \u2022 "+C+" seeds",seeds:C};let le=c[S+1],V="Tap Jump for the next crown, or hold to chain jumps";return w?V=L?"Landing on an amber seed":"Landing on crown "+F+" of 6":S===6?V=X.held?"Keep holding to call Fern":"Tap Call to reunite Fern with her parent":le&&(V=k===le?"Amber route selected \u2022 tap Jump":"Tap Jump, or steer "+(le>0?"right":"left")+" first for a seed"),{title:"Cloudroot",progress:(S===6?"Nest":S+" / 6")+" \u2022 "+C+" seeds",seeds:C,hint:V,action:S===6?"Call":"Jump",done:!1}}}}function vg(i,e,t,n){n.root.parent!==e&&e.add(n.root);let s={reef:iS,wind:aS,cloud:lS}[i];if(!s)throw new RangeError("Unknown expedition "+i);let r=s(e,t,n,eS()),o;return{step(a,l={}){return o?.done||(o=r.step(a,{x:0,y:0,...l})),o}}}var si={reef:{name:"Undertow",at:[0,10],reward:"fins",tip:"Restore three coral gardens"},wind:{name:"Windways",at:[34,18],reward:"wings",tip:"Follow the seabirds to a stranded windray"},cloud:{name:"Cloudroot",at:[-34,-18],reward:"legs",tip:"Leap to the nest and call Fern"}},xs={legs:["Spring legs","Travel farther on each stride and tire more slowly."],armor:["Stone plates","Shield your flanks and strengthen your bite."],fins:["Tide fins","Swim faster and recover in deep water."],wings:["Wind sails","Ride the breeze on long bounds and run faster."]},cS=[[-14,-16],[15,-22],[0,-38]],uS=[[-10,21],[12,27]],va=[0,38],br=[[17,13],[-20,-12],[6,-32],[-36,11],[37,-8]],_s={east:[54,-19],west:[-54,-19]},Ft=(i,e)=>Math.hypot(e[0]-i[0],e[1]-i[1]),ji=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function Ma(){return{version:1,pos:[0,17],heading:Math.PI,hp:100,breath:100,gen:1,meals:0,star:0,rank:{legs:0,fins:0,wings:0,armor:0,star:0},eaten:[],trips:[],taught:[],track:"",finish:"",seeds:0,wood:0,towers:0,time:0,tide:0,route:"",charted:!1,swam:!1,won:!1,kills:0,ward:0,hunters:br.map(i=>({pos:[...i],hp:100,attack:0,cool:0})),notes:0}}function ba(i){let e=t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&Math.hypot(...t)<72;return i?.version===1&&e(i.pos)&&Array.isArray(i.hunters)&&i.hunters.length===br.length&&i.hunters.every(t=>e(t.pos)&&Number.isFinite(t.hp))&&Object.keys(Ma().rank).every(t=>Number.isFinite(i.rank?.[t]))&&Array.isArray(i.eaten)&&Array.isArray(i.trips)&&i.trips.every(t=>Object.hasOwn(si,t))&&[i.time,i.gen,i.star,i.hp,i.meals,i.tide,i.towers,i.wood].every(Number.isFinite)&&i.star>=0&&i.star<=3&&Number.isInteger(i.gen)&&i.gen>=1&&i.gen<=4&&i.meals>=0&&i.meals<=3&&Number.isInteger(i.towers)&&i.towers>=0&&i.towers<=2&&Number.isInteger(i.wood)&&i.wood>=i.towers&&i.wood<=Math.min(2,i.towers+1)&&(!i.taught||Array.isArray(i.taught)&&i.taught.every(t=>Sh(i).includes(t)))&&(!i.route||Object.hasOwn(_s,i.route))}function ip(i,e){let t=-1,n=1/0;return e.forEach((s,r)=>{let o=Ft(i.pos,s);!i.eaten.includes(r)&&o<n&&(n=o,t=r)}),t}function Sh(i){return i.star===3?[...i.trips,"star"]:i.trips}var Sa=i=>i==="star"?"Starfall Grove":si[i].name,wh=i=>i==="east"?"Dawn Spires":"Moonwood";function Th(i){return i.gen>=4?"":Sh(i).find(e=>!i.taught?.includes(e))||""}function wa(i){return i.gen<4&&(i.meals>=3||i.huntMedal===!0||!!Th(i))}function Ta(i,e,t=i.track){return i.route?[_s[i.route],wh(i.route),"Call","Reach high ground and call Pip when the family is together."]:t==="star"&&i.star<3?[cS[i.star],"Starfall Grove","Sing","Stand by the next flower and sing to open it."]:i.won?null:i.gen<4?[e[ip(i,e)],["","Pip is hungry","Along the water\u2019s edge","A growing family"][i.gen],"Feed","Share ripe sunfruit with Pip or explore a new habitat."]:i.towers<2?i.wood>i.towers?[va,"Return to the village","Build","Carry the reeds to the village and build a tower."]:[uS[i.wood],"Gather reeds","Gather","Collect a bundle of reeds for the next tower."]:i.charted?[va,"The Long Tide","Escape","Choose an escape route at the village."]:[va,"Read the tide","Watch","Watch the water from the village towers."]}function sp(i){return i.won?4:i.gen<4?0:i.towers<2?1:i.charted?3:2}function Mg(i,e){return sp(i)!==3||!Object.hasOwn(_s,e)||i.route?!1:(i.route=e,i.tide=0,i.track="",!0)}function bg(i,e){if(!Object.hasOwn(xs,e)||!wa(i)||i.rank[e]>=3)return!1;let t=Th(i);return i.huntMedal?i.huntMedal=!1:i.meals>=3?i.meals=0:i.taught=[...i.taught||[],t],i.rank[e]++,i.gen++,i.breath=i.hp=100,i.gen===4&&(i.meals=0),i.hunters.forEach((n,s)=>{n.hp<=0&&Ft(i.pos,br[s])>6&&Object.assign(n,{hp:100,pos:[...br[s]],attack:0,cool:2,stun:0,lunge:0,alert:0,death:0})}),!0}function Sg(i,e,t=0){if(e==="cloud"&&(i.seeds=Math.max(i.seeds,t)),!si[e]||i.trips.includes(e))return!1;i.trips.push(e);let n=si[e].reward;return i.rank[n]=Math.min(3,i.rank[n]+1),i.hp=i.breath=100,!0}function wg(i,e,t=!1){return!e||e.hp<=0||Ft(i.pos,e.pos)>3.05||!t&&i.breath<10?0:(t||(i.breath-=10),e.hp=Math.max(0,e.hp-(t?33:26)-i.rank.armor*5),e.hp?1:(e.attack=0,i.kills++,2))}function Tg(i,e){i.route&&(i.tide=ji(i.tide+e/28))}function Eg(i,e){return i.won||!i.route||!e||Ft(i.pos,_s[i.route])>3||Ft(i.pos,e)>4?!1:(i.finish=i.route,i.route="",i.won=!0,i.track="",i.tide=0,!0)}var ht=(i,e,t="",n=!1)=>'<button data-go="'+i+'" class="'+(n?"sun":"")+'">'+e+(t?"<small>"+t+"</small>":"")+"</button>",hS=["Raise four generations","Build both watchtowers","Read the tide","Reach high ground"];function rp(i){let e=sp(i),t=["Generation "+i.gen+" / 4",i.towers+" / 2 towers",i.charted?"Seen from the watchtower":"Watch from the village",i.route?"Call Pip on the ridge":"Choose one ridge"];return'<ol class="chapters">'+hS.map((n,s)=>'<li class="'+(s<e?"done":s===e?"current":"")+'"><b>'+(s<e?"\u2713":s+1)+"</b><div>"+n+"<small>"+(s<e?"Complete":t[s])+"</small></div></li>").join("")+"</ol>"}function $l(i,e){let t=Ta(i,e,"");return t?i.gen<4?"Generation "+i.gen+" of 4. Pip needs "+["three more meals","two more meals","one more meal"][i.meals]+" to grow. Exploring a new habitat also teaches your family a trait.":t[3]:"You saved Pip. Explore freely or view the ending."}function Ag(i,e,t){let n={cell:"Feed on three golden clusters in each pool. Hold Swim while steering to move faster. Blue plankton protects you from a sting.",orbit:"Steer to each world and scan inside its ring. After four scans you will return to the coast.",star:"Find three tall flowers and sing beside each one. Their petals open in response to your call.",reef:"Swim to each of three gardens and use Bloom. Follow the beacon home and use Return. You can hold the action button.",wind:"Follow the circling seabirds. Hold Lift in the updrafts, then use Free ray.",cloud:"Jump between the crowns. When you reach the nest, use Call to bring Fern home."},s=e==="shore"&&i.track==="star"?"star":e;return'<div class="nextstep"><strong>'+(e==="title"?i.won?"Your family is safe":"Get Pip to high ground":s==="shore"?"Your next step":s==="cell"?"Begin as a cell":s==="orbit"?"Orbital survey":Sa(s))+"</strong><p>"+(n[s]||(e==="title"&&i.gen===1&&!i.meals&&!i.trips.length?"Start on shore with Pip or begin life in the tidal pools. The water rises when you choose a ridge.":$l(i,t)))+"</p></div>"+rp(i)+"<p><strong>Find your way.</strong> Use WASD or the left stick. Drag to look. Press Q or tap Follow to face your destination. Hold \u2191 or Follow for help walking there. Open the map with M.</p><p><strong>Care for Pip.</strong> Find orange sunfruit. Press E or tap Feed and wait while Pip eats. If danger approaches, step away to leave the fruit for later. Press R or tap Call Pip to bring Pip close.</p><p><strong>First swim.</strong> Swim together in the pond to prepare for the Long Tide. If Pip hesitates later, call or wait nearby. Families with tide fins can enter the water right away.</p><p><strong>Pass on a trait.</strong> Share three meals or visit a new habitat. Turn the model to see how your family will change, then confirm your choice.</p><p><strong>Watch the banks.</strong> Hunters hear running and smell food. Walk quietly with Brace (B or right click) or slip into deep water. When one crouches, move aside or brace just before it lunges. Bite with F or left click. Hold Shift or Run to sprint. Press Space or double-tap Run for a short bound on land.</p><p><strong>The Long Tide.</strong> Bring reeds to the village twice to build the towers. Watch the water, choose one ridge, then call Pip at the top. If a path floods, swim or climb around it.</p>"+ht("back","Got it","",!0)}function Rg(i){let e=Sh(i),t={star:"Lantern call",...Object.fromEntries(Object.entries(si).map(([r,o])=>[r,xs[o.reward][0]]))},n=r=>r==="star"?ht(r,"Starfall Grove <span>"+i.star+" / 3</span>","Sing to three flowers \xB7 Lantern call"):ht(r,si[r].name,si[r].tip+" \xB7 "+t[r]),s=e.map(r=>'<div class="earned"><div><b>\u2713 '+Sa(r)+"</b><small>"+t[r]+" earned</small></div>"+(r==="star"?"":ht("replay-"+r,"Replay"))+"</div>").join("");return'<div class="divider">Other habitats</div>'+(e.length<4?'<p class="aside">'+(i.gen<4?"Complete a first visit to pass on a trait. Pip keeps any meals you shared.":"Optional. Your family can finish the story without these.")+"</p>":"")+["star",...Object.keys(si)].filter(r=>!e.includes(r)).map(n).join("")+s+(i.towers===2?ht("orbit","Orbital survey","Optional journey \xB7 Observe four worlds from space."):"")}function Cg(i,e,t,n){let[s,r,o]=e,a=n?"Hold Follow":"Hold \u2191",l=n?"Tap "+o:"Press E",c={Feed:"share sunfruit",Sing:"sing to the flower",Gather:"gather reeds",Build:"build the "+(i.towers?"tide mill":"watchtower"),Watch:"look out over the water",Escape:"choose a ridge",Call:"call Pip to safety"},u={Feed:"a sunfruit shrub",Sing:"the next flower",Gather:"the reed beds",Build:"the village",Watch:"the watchtower",Escape:"the village",Call:"the ridge"},h=o==="Feed"?["Pip is hungry","Pip is growing","One more meal"][i.meals]:r,f=t?l+" to "+c[o]+".":a+" to find "+u[o]+".";return[h,f,""]}var{atan2:mo,cos:Ks,exp:op,hypot:Ea,max:Ql,min:ap,PI:fS,sin:$i}=Math,Ys=(i,e,t)=>ap(t,Ql(e,i)),Ig=i=>mo($i(i),Ks(i)),dS={};function Pg(i,e,t,n){let s=[[4.35,13.4],[-16,-5.1],[15,-8.6]],r=i.map((c,u)=>{let h=s[u]||[20*$i(u*2.4),20*Ks(u*2.4)],f=[.88,1.01,.95][u%3];return c.root.scale.setScalar(f),{animal:c,scale:f,p:e.resolve(...h),yaw:mo(h[1],-h[0]),speed:0,lean:0,pitch:0,alert:0,side:u%2?-1:1,clock:u*4.73,blocked:0}}),o,a;function l(c,u,h,f){let d=$i(h)*f,g=Ks(h)*f;for(let y of[.93,-.86,.44,-.4,0]){let p=c+d*y,m=u+g*y,_=e.resolve(p,m);c+=_[0]-p,u+=_[1]-m}return[c,u]}return function(u,h,f,d,g,y,p){for(let k of r)k.animal.root.visible=f==="shore";if(f!=="shore"){o=a=void 0;return}let m=Ys(u,0,.075),[_,M]=d.pos,v=g.position,b=v.x-_,S=v.z-M,x=b*b+S*S,w=(_-(o??_))/(m||1),L=(M-(a??M))/(m||1),C=Ea(w,L),P=C<15?.42:0;o=_,a=M;let U=[[_,M,2.18,5.3]];for(let k of[y,p]){let{position:E,scale:X,visible:F}=k.root;F&&U.push([E.x,E.z,1.02+X.x,4.4])}for(let k of d.hunters||[])k.hp>0&&U.push([...k.pos,2.3,6.2]);for(let k=0;k<(d.towers||0);k++)U.push([k?3.1:-3.1,38,2.8,4.1]);for(let[k,E]of r.entries()){let se=function(ue,pe,Ae,W){let ye=z-ue,de=A-pe,Re=Ea(ye,de);if(Re>=Ae)return;let Ie=1-Re/Ae,Le=W*Ie*Ie;ce+=Le*(Re>.001?ye/Re:E.side),oe+=Le*(Re>.001?de/Re:0),ge=Ql(ge,Ie)},xe=function(ue,pe,Ae){let W=De-ue,ye=Ce-pe,de=Ea(W,ye);if(de>=Ae)return;let Re=ap(Ae-de,Fe);De+=Re*(de>.001?W/de:$i(Se)),Ce+=Re*(de>.001?ye/de:Ks(Se))},{animal:X,p:F,scale:D}=E,[z,A]=F,I=Ea(z,A);E.clock+=m;let B=E.clock%(12.8+k*1.31),K=mo(z,A)+fS/2,le=17.2+2.67*$i(.32*E.clock+k)+k*1.55,V=K+Ys((I-le)*.38,-1.29,1.29)+.2*$i(E.clock*1.21),ce=$i(V),oe=Ks(V),ge=0;for(let[ue,pe,,Ae]of U)se(ue,pe,Ae,7);for(let ue of r)ue!==E&&se(...ue.p,3.8,8);if(n(F,d.pos)<7.5){let ue=Ys(((z-_)*w+(A-M)*L)/(w*w+L*L||1),0,P);if(ue>0&&C>.05){se(_+w*ue,M+L*ue,3.7,8);let pe=((z-_)*L-(A-M)*w)/C,Ae=Math.sign(pe)||E.side,W=Ys((3.95-Math.abs(pe))*.48,0,1.48);ce+=Ae*L*ue*W,oe-=Ae*w*ue*W}}let we=Ys(((z-_)*b+(A-M)*S)/(x||1),0,1);se(v.x,v.z,3.95,8),we>0&&we<1&&se(_+b*we,M+S*we,2.34,6),I<13.65&&se(0,0,14.1,38);let Ve=mo(ce,oe),ae=D*(1.65+.13*E.speed),ve=z+ae*$i(Ve),he=A+ae*Ks(Ve),H=e.resolve(ve,he),ee=H[0]-ve,j=H[1]-he,q=Ea(ee,j);E.blocked=Ql(0,E.blocked-m);let G=Ve;if(q>.003){let ue=mo(ee,j);E.blocked||(E.side=Math.sign(Ig(Ve-ue))||E.side),E.blocked=.66,G=ue+E.side*1.34}E.alert=Ql(E.alert-m*.41,ge);let Q=E.alert>.25,ne=!Q&&B>8.2+k*1.31,_e=Ig(G-E.yaw),be=Ys(_e,-1,1)*(Q?6.3:3.1),Se=E.yaw+(ne?0:be*m),O=ne?0:Q?3.9+ap(1.7,E.alert*2):1.62+.21*$i(E.clock*1.35);E.speed+=(O*Ql(.12,Ks(_e))-E.speed)*(1-op(-m*(Q?11:6)));let De=z+$i(Se)*m*E.speed,Ce=A+Ks(Se)*m*E.speed,Fe=m*(P?Ys(C+2,7.4,11.4):7.4);for(let[ue,pe,Ae]of U)xe(ue,pe,Ae);for(let ue of r)ue!==E&&xe(...ue.p,1.11*(D+ue.scale));let me=Ea(De-z,Ce-A);me>Fe&&(De=z+(De-z)*Fe/me,Ce=A+(Ce-A)*Fe/me);let Ee=l(De,Ce,Se,D);n(Ee,F)<=Fe+m*.7+1e-4&&(E.p=Ee,E.yaw=Se);let ke=n(F,E.p)/(m||1),N=e.ground(...E.p)<(d.tide||0)*3-.37,T=$i(E.yaw)*.55*D,J=Ks(E.yaw)*.55*D,Te=(ue,pe)=>e.ground(E.p[0]+ue,E.p[1]+pe),Me=N?0:mo(Te(T,J)-Te(-T,-J),1.1*D),Ne=N?0:mo(Te(J,-T)-Te(-J,T),1.1*D);E.pitch+=(-Ys(Me,-.48,.48)-E.pitch)*(1-op(-16*m)),E.lean+=(Ys(Ne,-.27,.27)-E.lean)*(1-op(-14*m)),t(X,E.p),X.root.rotation.set(E.pitch,E.yaw,E.lean,"YXZ");let Ue=ke>2.94?"run":ke>.24?"walk":ne?"feed":"idle";X.update(m,Ue,dS,h)}}}var{min:lp,max:cp,sin:Lg,cos:Ng}=Math;function up(){return{boost:0,span:0,turn:0,flash:0,settle:0,pace:0,braced:0}}function Dg(i,e,t,n){return i.boost||i.settle||e.breath<16?!1:(e.breath-=16,i.turn=t,i.span=i.boost=.5+.04*e.rank.legs+.08*e.rank.wings,i.pace=(n?6.45:4.35)+.52*e.rank.legs,e.heading=t,!0)}function Ug(i,e,t,n){if(i.flash=cp(0,i.flash-t),i.settle=i.settle-t<1e-9?0:i.settle-t,!i.boost)return 0;let s=lp(i.boost,t);for(let o=s;o>0;o-=.026){let a=lp(o,.026)*i.pace;e.pos=n(e.pos,Lg(i.turn)*a,Ng(i.turn)*a)}i.boost-=s,i.boost<1e-9&&(i.boost=0,i.settle=cp(0,.26-(t-s)));let r=i.boost/i.span;return 4*r*(1-r)*(.43+.115*e.rank.legs)}function Fg(i,e){let t=ip(i,e);if(t<0||Ft(i.pos,e[t])>2.48||i.gen>=4||i.meals>=3)return null;let n=e[t],s=n[0]-i.pos[0],r=n[1]-i.pos[1],o=s||r?Math.atan2(s,r):i.heading,a=cp(.81,1.52-Ft(i.pos,n));return{i:t,p:n,a:o,side:[n[0]-a*Ng(o),n[1]+a*Lg(o)],elapsed:0}}function Og(i,e,t,n,s){return s||Ft(i.pos,e.p)>2.5||i.eaten.includes(e.i)?"stop":Ft(t,e.p)>1.85?"wait":(e.elapsed+=n,e.elapsed<1.65-1e-9?"eat":(i.eaten.push(e.i),i.meals++,i.hp=lp(100,i.hp+15),"done"))}function Bg(i,e,t,n,s,r){if(i.swam||i.rank.fins||i.won)return"follow";if(n&&s)return i.swam=!0,"learned";if(!i.route||!n||(r&&(e.waited=!0),e.waited))return"follow";let o=e.hesitate||0;return e.hesitate=o+t,e.hesitate>=2.8?(e.waited=!0,"follow"):o?"wait":"listen"}var{min:Eh,max:Qi,ceil:pS,atan2:kg,sin:nc,cos:Rh}=Math,Aa=(i,e)=>kg(e[0]-i[0],e[1]-i[1]),mS=(i,e,t)=>i+kg(nc(e-i),Rh(e-i))*t,zg=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite),Zs=i=>Number.isFinite(i)?Qi(0,i):0,Ra=(i,e)=>ln(i,e)<-.55,fp=1.05,Hg=.31;function ec(i,e,t){let n=Qi(1,pS(Ft(i,e)/.34));for(let s=1;s<=n;s++){let r=(e[0]-i[0])*s/n,o=(e[1]-i[1])*s/n,a=i[0]+r,l=i[1]+o;if(Ra(a,l))return!1;if(t){let[c,u]=t(i,r,o);if((a-c)**2+(l-u)**2>1e-4)return!1}}return!0}function dp(i,e,t){i.lastSeen=[...e],i.alert=t}function Ah(i){i.alert=0,i.lastSeen=null}function tc(i){i.attack=i.lunge=0,i.aim=null}function pp(i){if(i.route||i.hp<=0||Ra(...i.pos))return!1;let e=!1;for(let t of i.hunters)t.hp<=0||Ft(t.pos,i.pos)>14||!ec(t.pos,i.pos)||(dp(t,i.pos,5.5),e=!0);return e}function gS(i,e){let t=Aa(i.pos,e.pos),n=Ft(i.pos,e.pos)+.95;i.aim=[i.pos[0]+nc(t)*n,i.pos[1]+Rh(t)*n],i.delay=i.attack=fp,i.angle=t,i.behavior="crouch",i.action="brace"}function xS(i,e){i.action="idle",i.behavior="idle",i.death=Qi(0,Zs(i.death)-e),i.cool=Qi(0,Zs(i.cool)-e),i.stun=Qi(0,Zs(i.stun)-e),i.alert=Qi(0,Zs(i.alert)-e),(!i.alert||!zg(i.lastSeen)||Ft(i.lastSeen,i.pos)>24)&&Ah(i),i.attack=Zs(i.attack),i.lunge=Zs(i.lunge),!zg(i.aim)||Ft(i.aim,i.pos)>6.5||i.attack>fp||i.lunge>Hg?tc(i):i.attack&&(i.delay=fp),i.hp||(tc(i),Ah(i))}function hp(i,e,t,n,s){let r=Ft(i.pos,e);if(r<.24)return;let o=Aa(i.pos,e),a=Eh(r,n*t);i.angle=mS(i.angle,o,Eh(1,n*8));let l=nc(o-Aa(i.pos,[0,0]))<0?-1:1;for(let c of[0,l*.85,l*1.68,-l*1.68]){let u=s(i.pos,nc(o+c)*a,Rh(o+c)*a);if(!(Ft(u,i.pos)<a*.12)&&!(Ra(...u)&&!Ra(...i.pos))){i.pos=u,i.action=t>3?"run":"walk";return}}}function Gg(i,e,t,n,s,r){if(i.hp<=0)return null;let o=n.guard&&i.breath>2&&!e.boost;e.braced=o?Zs(e.braced)+t:0,e.bite=Qi(0,Zs(e.bite)-t),e.recover=Qi(0,Zs(e.recover)-t);let a=i.route||n.protected,l=Ra(...i.pos),c=n.moving&&n.speed&&!o,u=c?13:o||!n.moving?4:n.wading?9:6.5,h=null,f=1/0,d=null;n.feeding&&!a&&pp(i);function g(y,p){let m=y.hp;wg(i,y,p==="counter")&&(p==="bite"?(e.bite=.51,i.heading=Aa(i.pos,y.pos)):(y.stun=1.55,y.behavior="recover",e.recover=.45),y.hp?dp(y,i.pos,2.2):(y.death=1,tc(y),Ah(y)),r(p,y,!y.hp,m-y.hp))}for(let[y,p]of i.hunters.entries()){if(xS(p,t),p.hp<=0)continue;let m=br[y],_=Ft(p.pos,i.pos);Number.isFinite(p.angle)||(p.angle=Aa(p.pos,m));let M=Ft(m,p.pos)<18||_<3.05,v=!a&&!l&&M&&_<=u&&ec(p.pos,i.pos,s);if(a||!M?Ah(p):v&&dp(p,i.pos,2.2),(a||p.stun)&&tc(p),p.stun)p.behavior="recover";else if(p.attack)p.attack=Qi(0,p.attack-t),p.action="brace",p.behavior="crouch",p.attack||(p.lunge=Hg);else if(p.lunge){p.behavior="lunge",p.action="bite";let S=Eh(1,t/p.lunge),x=p.pos,w=[x[0]+(p.aim[0]-x[0])*S,x[1]+(p.aim[1]-x[1])*S];if(p.lunge=Qi(0,p.lunge-t),ec(x,w,s)?p.pos=w:p.lunge=0,!l&&Ft(p.pos,i.pos)<2.3&&ec(p.pos,i.pos,s)&&(p.lunge=0,!e.recover))if(o&&e.braced<=.55)g(p,"counter");else{e.recover=.94,e.flash=.24;let L=Eh(i.hp,o?4:Qi(7,17-3*i.rank.armor));if(i.hp-=L,r(o?"block":"hurt",p,!1,L),!i.hp)return null}p.lunge||(p.cool=1.15,tc(p))}else if(v&&_<=4.6&&!p.cool)gS(p,i),r("alert",p);else if(v){let S=_<5.25||c;p.behavior=S?"pursue":"stalk",_>2.28&&hp(p,i.pos,S?4.45:2.05,t,s)}else p.alert>0?(p.behavior="search",hp(p,p.lastSeen,2.25,t,s)):Ft(p.pos,m)>.36&&(p.behavior="return",hp(p,m,1.85,t,s));if(!p.hp||a||l)continue;let b=Ft(p.pos,i.pos);if(b<1.86&&!e.boost&&!p.attack&&!p.lunge){let S=b===0?p.angle+Math.PI:Aa(i.pos,p.pos),x=s(p.pos,(1.86-b)*nc(S),(1.86-b)*Rh(S));Ra(...x)||(p.pos=x)}(p.attack||p.lunge)&&(!d||p.attack<d.attack)&&(d=p),b<f&&(b<=3.05||v)&&ec(p.pos,i.pos,s)&&(f=b,h=p)}return n.bite&&!e.bite&&!e.boost&&!a&&(!h||f>3.05?r("miss"):i.breath<10?r("tired"):g(h,"bite")),d?.hp>0?d:h?.hp>0?h:null}var{sin:go,cos:ic,PI:xo,min:xp,max:oc,exp:_S}=Math,mp=i=>xp(1,oc(0,i)),Ia=i=>i.map(e=>new Be(e)),yS=Ia([7688249,4864038,9660231,5850928]),vS=Ia([13083767,9726790,11833961]),MS=Ia([9287859,12443611,15267565]),Vg=Ia([10319412,11896643,9275444,14658644]),bS=Ia([5534004,9346625,4486967]),[SS,wS,TS]=Ia([14334351,11705202,13744245]),Wg=0,sc=1,gp=2,rc=3,Ca=4;function ES(i,e){let t=new vl;t.setAttribute("position",new Qe([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let n=new Sl(new Float32Array(12*e),12);n.setUsage(Gi);for(let[o,a]of[["center",0],["ink",4],["drift",8]])t.setAttribute(o,new rs(n,4,a));let s=new Yn({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 center,ink,drift;
      varying vec4 shade;
      varying vec2 uvLocal;
      varying float type;
      void main(){
        vec4 p=modelViewMatrix*vec4(center.xyz,1.);
        vec2 projected=(mat3(modelViewMatrix)*drift.xyz).xy;
        float speed=length(projected);
        vec2 along=speed>.0001?projected/speed:vec2(0.,1.);
        vec2 across=vec2(along.y,-along.x);
        p.xy+=across*position.x*center.w+along*position.y*(center.w+speed);
        uvLocal=position.xy;
        type=drift.w;
        shade=ink;
        shade.a*=smoothstep(.4,1.4,-p.z);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec4 shade;
      varying vec2 uvLocal;
      varying float type;
      void main(){
        vec2 q=uvLocal;
        float r=length(q);
        vec3 color=shade.rgb;
        float alpha;
        if(type<.5){
          float corner=max(abs(q.x+.15*q.y),abs(q.y-.17*q.x));
          alpha=1.-smoothstep(.66,.83,max(corner,r*.84));
          color*=.86+.16*q.y;
        }else if(type<1.5){
          float drift=.058*sin(6.*q.x+3.*q.y)*sin(7.*q.y-3.*q.x);
          alpha=1.-smoothstep(.04,1.,r+drift);
        }else if(type<2.5){
          alpha=1.-smoothstep(.61,.98,r);
          color*=.69+.36*r+.16*q.y;
        }else{
          alpha=1.-smoothstep(.31,.98,r);
        }
        gl_FragColor=vec4(color,alpha*shade.a);
        #include <colorspace_fragment>
      }`}),r=new _t(t,s);return r.name="Silt, soil and spray",r.frustumCulled=!1,r.renderOrder=4,i.add(r),{buffer:n.array,finish(o){r.visible=o!==0,t.instanceCount=o,o&&(n.clearUpdateRanges(),n.addUpdateRange(0,12*o),n.needsUpdate=!0)}}}function AS(i,e){let t=new wt;t.setAttribute("position",new Qe([0,0,-1,-.38,.08,-.46,.43,.14,-.49,.05,.21,0,-.36,.2,.34,.35,.24,.41,-.08,.48,1],3)),t.setIndex([0,1,3,0,3,2,1,4,3,2,3,5,4,6,3,5,3,6]),t.computeVertexNormals();let n=new Sn(t,new Cn({side:Lt}),e);return n.instanceMatrix.setUsage(Gi),n.frustumCulled=!1,n.name="Windblown leaves",i.add(n),n}function RS(i,e,t){let n=new wt,s=new Ps(new Float32Array(e*(t+1)*3*7),7);s.setUsage(Gi),n.setAttribute("position",new rs(s,3,0)),n.setAttribute("color",new rs(s,4,3));let r=[];for(let a=0;a<e;a++)for(let l=0;l<t;l++)for(let c=0;c<2;c++){let u=(a*(t+1)+l)*3+c;r.push(u,u+1,u+3,u+1,u+4,u+3)}n.setIndex(r);let o=new _t(n,new Ht({vertexColors:!0,side:Lt,transparent:!0,depthWrite:!1,forceSinglePass:!0}));return o.frustumCulled=!1,o.name="Surface ripples",o.renderOrder=3,i.add(o),{buffer:s.array,finish(a){o.visible=a!==0,n.setDrawRange(0,a*t*12),a&&(s.clearUpdateRanges(),s.addUpdateRange(0,a*(t+1)*21),s.needsUpdate=!0)}}}function Xg(i,e){let t=new Kt;t.name="Shore effects",i.add(t);let n=22,s=Array.from({length:112},()=>({live:!1})),r=Array.from({length:16},()=>({live:!1})),o=Array.from({length:16},()=>({})),a=ES(t,s.length),l=AS(t,s.length),c=RS(t,r.length,n),u=new St,h=0,f=0,d=0,g=0,y=0,p=17,m=!1,_=1;function M(F=0,D=1){return p=Math.imul(p,1664525)+1013904223>>>0,F+(D-F)*(p/4294967296)}let v=F=>F[Math.floor(M()*F.length)];function b(){h=f=d=g=y=0,m=!1,_=1,p=17;for(let F of s)F.live=!1;for(let F of r)F.live=!1;a.finish(0),c.finish(0),l.count=0,t.visible=!1}function S(F,D){if(!Number.isFinite(D?.[0])||!Number.isFinite(D?.[1]))return;let z=o[xp(d,o.length-1)];z.kind=F,z.x=D[0],z.z=D[1],d=xp(o.length,d+1)}function x(F,D,z,A,I,B,K,le,V,ce,oe=0){let ge=s[h];h=(h+1)%s.length,ge.live=!0,ge.type=F,ge.color=D,ge.age=-oe,ge.life=ce,ge.x=z,ge.y=A,ge.z=I,ge.vx=go(B)*K,ge.vy=le,ge.vz=ic(B)*K,ge.size=V,ge.phase=M(0,2*xo),ge.spin=M(4,9),ge.drag=F===Ca?1.73:F===sc||F===rc?2.7:.41,ge.weight=F===Ca?3.25:F===rc?.64:F===sc?.46:9.81}function w(F,D,z,A,I){let B=r[f];f=(f+1)%r.length,B.live=!0,B.x=F,B.z=D,B.age=-I,B.life=M(.63,.94),B.a=z,B.span=M(2.5,3.46),B.speed=A*M(1.21,1.72)}function L(F,D,z,A){let I=e(F,D);if(I<g+.007){w(F,D,z,A,0),w(F,D,z+M(-.41,.41),A*.82,.098);for(let K=0;K<Math.ceil(11*A);K++){let le=z+M(-1.25,1.25);x(gp,v(MS),F,g+.018,D,le,M(.41,2.25)*A,M(.62,2.92)*A,M(.012,.039),.83,M(0,.055))}return}let B=I<.75;for(let K=0;K<Math.ceil(6*A);K++){let le=z+M(-.99,.99);x(Wg,v(B?vS:yS),F,I+.041,D,le,M(.67,2.44)*A,M(.8,2.14)*A,M(.013,.035),.62,M(0,.04))}if(I>g+.14)for(let K=0;K<3;K++)x(sc,B?SS:wS,F,I+.046,D,z+M(-.92,.92),M(.79,1.69)*A,M(.28,.59)*A,M(.16,.29)*A,M(.43,.78),K*.023);!B&&A>.79&&x(Ca,v(Vg),F,I+.055,D,z+M(-.8,.8),M(.81,1.69),M(1.14,1.64)*A,M(.047,.087),1.03)}function C(F,D,z,A,I,B){let K=go(y),le=ic(y);L(F+K*z+le*A*.263,D+le*z-K*A*.263,B,I)}function P(F,D,z){let A=z==="pickup",I=z==="victory",B=oc(g,e(F,D)),K=A?.21:I?1.62:.93;for(let le=0;le<(A?9:I?22:14);le++){let V=le%4===0,ce=F+M(-K,K),oe=D+M(-K,K),ge=oc(e(ce,oe),g,B),se=A?M(.49,.82):I?M(.51,1.56):M(.14,.58);x(V?Ca:rc,V?v(A?bS:Vg):TS,ce,ge+se,oe,A?M(-xo,xo):M(.66,1.87),M(.45,1.31),M(.13,.76),V?M(.044,.083):M(.009,.021),I?1.63:1.06,M(0,A?.14:I?.72:.44))}}function U({kind:F,x:D,z}){if(F==="splash"){if(m)return;_=-_,C(D,z,-.39,_,.67,y+xo-_*.72)}else if(F==="bound")for(let A of[-1,1])C(D,z,-.46,A,1.04,y+xo-A*.49);else if(F==="hit"||F==="hurt"||F==="counter"){let A=F==="hit"?y:y+xo;for(let I of[-1,1])C(D,z,F==="hit"?-.33:.38,I,F==="counter"?1.1:.86,A+I*.82)}else(F==="pickup"||F==="victory"||F==="evolve")&&P(D,z,F)}function k(F){let D=a.buffer,z=0,A=0;for(let I of s){if(!I.live||(I.age+=F,I.age<0))continue;if(I.age>=I.life){I.live=!1;continue}let B=I.age,K=B/I.life,le=I.phase+I.spin*B,V=(1-_S(-I.drag*B))/I.drag,ce=I.type===Ca||I.type===rc||I.type===sc,oe=I.x+I.vx*V+(ce?.55*(B-V):0),ge=I.z+I.vz*V+(ce?.18*(B-V):0),se=I.y+I.vy*V-I.weight*(B-V)/I.drag,we=oc(g,e(oe,ge));if(se<=we){I.live=!1;continue}let Ve=mp((1-K)*3)*mp((se-we)*14);if(I.type===Ca){u.position.set(oe,se,ge),u.rotation.set(.49*go(le),le,.65*ic(le*1.7)),u.scale.setScalar(I.size*Ve),u.updateMatrix(),l.setMatrixAt(A,u.matrix),l.setColorAt(A++,I.color);continue}let ae=I.type===sc,ve=ae?I.size*(.42+1.32*K):I.size,he=ae?.28*(1-K):I.type===gp?.71:I.type===rc?.62:.94,H=I.type===gp?.012:I.type===Wg?.003:0;D[z++]=oe,D[z++]=se,D[z++]=ge,D[z++]=ve,D[z++]=I.color.r,D[z++]=I.color.g,D[z++]=I.color.b,D[z++]=he*Ve,D[z++]=H*I.vx,D[z++]=H*(I.vy-I.weight*B),D[z++]=H*I.vz,D[z++]=I.type}return l.count=A,A&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0),a.finish(z/12),A+z}function E(F){let D=c.buffer,z=0,A=0;for(let I of r){if(!I.live||(I.age+=F,I.age<0))continue;if(I.age>=I.life){I.live=!1;continue}let B=I.age/I.life,K=.12+I.speed*B*(1.25-.25*B);for(let le=0;le<=n;le++){let V=le/n,ce=I.a+I.span*(V-.5),oe=go(ce),ge=ic(ce),se=K*(1+.029*go(ce*7+I.x)+.014*go(ce*16+I.z)),we=g-e(I.x+se*oe,I.z+se*ge),Ve=mp(we*8)*go(V*xo)*(1-B)*(.72+.27*ic(ce*5+B*3)),ae=.042+.056*(1-B);for(let ve=0;ve<3;ve++){let he=se+(ve-1)*ae;D[A++]=I.x+oe*he,D[A++]=g+.021,D[A++]=I.z+ge*he,D[A++]=ve===1?.87:.034,D[A++]=ve===1?.97:.22,D[A++]=ve===1?.92:.26,D[A++]=Ve*(ve===1?.63:ve===0?.19:0)}}z++}return c.finish(z),z}function X(F,D,z=!1){let A=oc(0,F);y=D.heading||0,g=3*(D.tide||0);for(let I=0;I<d;I++)U(o[I]);if(d=0,m&&!z)for(let I of[-1,1])C(D.pos[0],D.pos[1],.48,I,.92,y+I*1.21);m=z,t.visible=k(A)+E(A)>0}return b(),{burst:S,update:X,reset:b}}var{sin:Wt,PI:_o,exp:gA,min:CS,max:yp}=Math,IS=2*_o,Et=(i,e)=>i+Math.random()*(e-i),_p=i=>i[Math.floor(Math.random()*i.length)],qg=()=>Math.random()*2-1;function PS(i,e){let t=Math.ceil(e*14),n=i.createBuffer(1,t,e),s=i.createBuffer(1,t,e),r=n.getChannelData(0),o=s.getChannelData(0),a=0,l=0,c=0;for(let u=0;u<t;u++){let h=qg();a=.997*a+.095*h,l=.965*l+.28*h,c=.58*c+.89*h,r[u]=(a+l+c+.16*h)*.158,o[u]=h}return{air:n,water:s}}function LS(i,e,t){let n={tern:.51,wren:.19,dove:.71,contact:.68,young:.45,hurt:.33,growl:.83}[t],s=i.createBuffer(1,Math.ceil(n*e),e),r=s.getChannelData(0),o=0,a=0,l=0,c=.01;for(let u=0;u<r.length;u++){let h=u/r.length,f=u/e,d=Wt(_o*h),g=Wt(_o*h**.77),y=qg();a+=.016*(y-a),l+=.34*(y-l);let p,m,_,M;switch(t){case"wren":p=1790+975*Wt(_o*h**1.4)-690*h+46*Wt(158*f),m=d**1.25,_=.08,M=.036;break;case"tern":p=790+424*Wt(_o*h**.58)-157*h+27*Wt(62*f+h),m=g*(.83+.17*Wt(57*f)),_=.22,M=.08;break;case"dove":p=365+41*d-96*h+7*Wt(51*f),m=g**1.6,_=.14,M=.055;break;case"growl":p=72+21*Wt(_o*h**.72)-23*h+6*Wt(69*f)+4*Wt(112*f),m=g**.76*(.76+.13*Wt(113*f)+.11*Wt(67*f+.8)),_=1,M=.58;break;case"hurt":p=189+152*Wt(_o*h**.42)-85*h+12*Wt(67*f),m=g**1.4,_=.74,M=.38;break;default:{let x=t==="young";p=(x?347:193)*(1+.29*d+.12*Wt(6*h)-.17*h+.042*Wt(36*f)),m=g*(.84+.16*Wt(27*f)),_=x?.31:.49,M=.21}}o+=IS*p*(1+a*_*2.4)/e;let v=Wt(o)+_*(.81*Wt(2*o+.7)+.55*Wt(3*o-.37)+.27*Wt(5*o+.24)),b=t==="growl"?.48*Wt(.5*o)*Wt(4*o+l)+.22*Wt(7*o):0,S=m*(v+b+M*l*(.72+.25*Wt(o)));r[u]=S,c=yp(c,Math.abs(S))}for(let u=0;u<r.length;u++)r[u]/=c;return s}function Yg(i){let e=CS(24e3,i.sampleRate),{air:t,water:n}=PS(i,e),s=new Map,r=new Map,o=new Set,a=z=>{let A=i.createGain();return A.gain.value=z,A.connect(i.destination),A},l=a(0),c=a(0),u=a(.88),h=!0,f="quiet",d=1,g=0,y=0,p=0,m=0;function _(z,A,I,B){z.cancelScheduledValues(A),z.setTargetAtTime(I,A,B)}function M(z,A){for(let I of o)!A&&I.mix===u||(I.src.stop(z+.08),o.delete(I))}function v(z,A,I,B,K,le,V,ce,oe,ge=!1){if(o.size>=(ge?24:z===u?22:16))return;let se=i.createBufferSource(),we=i.createGain(),Ve=i.createStereoPanner();Ve.pan.value=le,Ve.connect(z),se.buffer=I,se.playbackRate.value=B;let ae;if(oe){let[ee,j,q]=oe;ae=i.createBiquadFilter(),ae.type="bandpass",ae.Q.value=q,ae.frequency.setValueAtTime(ee,A),ae.frequency.exponentialRampToValueAtTime(j,A+K),se.connect(ae).connect(we)}else se.connect(we);we.connect(Ve);let ve=we.gain;ve.setValueAtTime(0,A);for(let[ee,j]of ce)ve.linearRampToValueAtTime(V*j,A+K*ee);ve.linearRampToValueAtTime(0,A+K);let he={src:se,mix:z};o.add(he),se.onended=()=>{o.delete(he),se.disconnect(),ae?.disconnect(),we.disconnect(),Ve.disconnect()};let H=Et(0,yp(0,I.duration-K*B-.002));se.start(A,H),se.stop(A+K+.005)}let b=[[.13,.36],[.29,.86],[.39,1],[.55,.67],[.61,.74],[.78,.28],[.92,.08]],S=[[.18,.26],[.36,.82],[.4,1],[.54,.69],[.75,.35],[.92,.05]],x=[[.045,.88],[.12,1],[.28,.6],[.58,.23],[.85,.04]],w=[[.02,1],[.92,1]];function L(z,A,I,B,K,le,V,ce,oe=.83,ge=x){v(z,A,I,Et(.84,1.1),B,le,K,ge,[V,ce,oe])}function C(z,A,I,B,K,le=1){s.has(A)||s.set(A,LS(i,e,A));let V=s.get(A);v(z,I,V,le,V.duration/le,B,K,w,null,A==="growl"||A==="hurt")}function P(z,A){let I=Et(-.52,.52),B=Et(.83,1.15),K=Et(5.4,8.25);L(l,z,t,K,.151*B,I,Et(108,170),Et(225,342),.62,A?[[.04,.68],[.21,1],[.47,.76],[.71,.26],[.87,.09]]:b),L(l,z+K*.14,n,K*.58,.068*B,I*.56,1720,586,.61,S),L(l,z+K*.32,t,K*.61,.068*B,-I,1260,332,.8,S),g=z+K*Et(.49,.74)}function U(z){let A=_p([-1,1])*Et(.39,.81),I=Et(7.2,10.7);L(l,z,t,I,.077,A,Et(280,530),720,.76,b),L(l,z+.43,t,I*.73,.046,-A,1260,Et(1890,2970),.87,S),y=z+I*Et(.52,.79)}function k(z){let A=Et(-.85,.85),I=Et(.88,1.13),B=_p(["tern","wren","dove"]),K=B==="wren"?.024:B==="dove"?.048:.033;if(C(l,B,z,A,K,I),B==="wren"){let le=Et(.161,.29);C(l,B,z+le,A,K*.74,I*Et(.91,1.16)),Math.random()<.47&&C(l,B,z+le*1.87,A,K*.49,I*.9)}Math.random()<.36&&C(l,B,z+Et(.93,2.14),-A*.76,K*.48,I*Et(.8,1.04)),p=z+Et(5.1,13.4)}function E(z){let A=Et(4.3,7.1),I=Et(-.43,.43);L(c,z,t,A,.34,I,Et(90,130),Et(62,88),1.28,b),L(c,z+.21,t,A*.89,.17,-I,Et(237,319),126,2.7,S),f==="urgent"&&L(c,z+.37,n,A*.77,.082,-I,810,2020,.58,b),m=z+A*Et(.44,.61)}function X(z,A=!0){let I=i.currentTime;A!==h&&(h=A,_(u.gain,I,A?.88:0,.012),A||(M(I,!0),r.clear()));let B=A&&i.state==="running"?z:"quiet";if(B!==f){if(B==="quiet")_(l.gain,I,0,.014),_(c.gain,I,0,.014),M(I,!1);else{let K=f==="quiet";_(l.gain,I,B==="calm"?1.17:B==="urgent"?1.28:.98,.67),_(c.gain,I,B==="urgent"?.95:B==="chase"?.64:0,.56),K&&(P(I+.008,!0),y=I+.12,p=I+Et(1.8,5.6),m=I)}f=B}f!=="quiet"&&(I>=g&&P(I+.008,!1),I>=y&&U(I+.008),f==="calm"?I>=p&&k(I+.008):(I>=m&&E(I+.008),p=yp(p,I+3.7)))}function F(z){if(!h||i.state!=="running")return;let A=i.currentTime+.004;if(A<(r.get(z)??0))return;let I=Et(.92,1.08),B=Et(-.11,.11),K=.1;switch(z){case"step":{d=-d;let le=d*.09,V=Et(.8,1.16);L(u,A,t,.14,.359*V,le,264*I,103,.66),L(u,A+.013,n,.15,.134*V,le,1670*I,516,.84);break}case"splash":{d=-d;let le=d*.17;L(u,A,t,.285,.236,le,435*I,145,.56),L(u,A+.014,n,.32,.174,le,2500*I,643,.78),L(u,A+Et(.055,.108),n,.16,.082,-le*.61,2050,3610,.77),K=.14;break}case"feed":L(u,A,n,.115,.13,B,1630,390,.75),L(u,A+.081,t,.27,.17,B,631,261,.63),L(u,A+Et(.17,.23),n,.085,.093,B,2120,750,.98),K=.29;break;case"pickup":L(u,A,t,.149,.117,B,880,1900,.6),K=.21;break;case"bound":L(u,A,t,.32,.216,B,483,1380,.8,S),L(u,A+.016,n,.19,.086,-B,1550,602,.65),K=.22;break;case"young":C(u,"young",A,.27,.092,I),K=1.45;break;case"call":C(u,"contact",A,0,.156,I),C(u,"young",A+Et(.54,.81),_p([-.34,.34]),.071,I*1.07),K=1.02;break;case"alert":C(u,"growl",A,B,.242,I),L(u,A,t,.76,.178,B,587,235,1.12,S),K=.72;break;case"hurt":C(u,"hurt",A,B,.157,I),L(u,A+.018,t,.26,.162,B,751,251,.74),K=.29;break;case"counter":case"hit":L(u,A,t,.231,.51,B,372*I,96,.64),L(u,A+.009,n,.14,.197,B,1770*I,310,.76),z==="counter"&&L(u,A+.068,t,.29,.203,-B,932,188,.87),K=.18;break;case"miss":L(u,A,t,.202,.164,B,1520*I,382,.67,S),K=.19;break;case"evolve":L(u,A,t,1.12,.155,-.25,479,1295,.72,b),L(u,A+.11,n,.94,.074,.25,1790,812,.65,S),K=1.13;break;default:return}r.set(z,A+K)}function D(){X("quiet",!1)}return{update:X,cue:F,stop:D}}var{sin:vo,cos:Ch,PI:Jg,max:yo,min:Kg,abs:yA}=Math,vp=Jg*2,NS=Z,{clamp:jg}=Vs,Zg=["legs","armor","fins","wings"],DS=[16759127,16751188,5307356,16767604];function $g(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function US(){let i=document.createElement("canvas"),e=i.width=960,t=i.height=560,n=i.getContext("2d"),s=$g(7531),r=n.createLinearGradient(0,0,0,t);["#365754","#8bb99b","#ffdf92","#548f78","#10383e"].forEach((u,h)=>r.addColorStop(h/4,u)),n.fillStyle=r,n.fillRect(0,0,e,t);let o=n.createRadialGradient(693,104,0,693,104,361);o.addColorStop(0,"#fff5bd"),o.addColorStop(.43,"#ffe49699"),o.addColorStop(1,"#ffd67900"),n.fillStyle=o,n.fillRect(0,0,e,t);let a=(u,h,f,d,g,y=0)=>{n.fillStyle=g,n.beginPath(),n.ellipse(u,h,f,d,y,0,vp),n.fill()};n.save(),n.filter="blur(7px)";for(let u=0;u<3;u++){let h=["#5786774f","#2b64596b","#123f3d98"][u];for(let f=0;f<14;f++){let d=f%2?-20+s()*(605-u*225):e+20-s()*(605-u*225),g=9+s()*8+u*5;n.strokeStyle=h,n.lineWidth=g,n.beginPath(),n.moveTo(d,400),n.quadraticCurveTo(d+s()*110-55,220,d-40,-50),n.stroke();for(let y=0;y<5;y++)a(d-75+s()*139,-62+s()*156,65,41,h,s()*.8-.4)}for(let f=0;f<39;f++)a(s()*e,349+u*52+s()*67,129,31+s()*25,h,s()*.19-.09)}for(let u=0;u<7;u++){let h=530+s()*300;n.fillStyle="#ffeb9c17",n.beginPath(),n.moveTo(h,-30),n.lineTo(h-345,406),n.lineTo(h-253,406),n.lineTo(h+28,-30),n.fill()}n.restore();for(let u=0;u<120;u++){let h=s()*e,f=s()*t,d=s()>.6,g=d?4+s()*11:1+s()*2;a(h,f,g,g,d?"#fff4a919":"#fffac47b")}let l=n.createRadialGradient(e/2,211,165,e/2,211,534);l.addColorStop(0,"#0b242900"),l.addColorStop(1,"#03202ae3"),n.fillStyle=l,n.fillRect(0,0,e,t);let c=new qr(i);return c.colorSpace=sn,c}function FS(i){let e=$g(821),t=new Bi(1.37,1.19,.38,54,9),n=t.getAttribute("position"),s=new Be,r=[];for(let _=0;_<n.count;_++){let M=n.getX(_),v=n.getY(_)-.19,b=n.getZ(_),S=Math.atan2(b,M),x=1+.029*vo(3*S+.3)+.019*Ch(11*S)+.012*vo(19*S)+.016*vo(35*v);Math.hypot(M,b)>.9&&(v-=.015+.008*vo(13*S),M*=x,b*=x),n.setXYZ(_,M,v,b),s.setHex(v>-.048?5796675:v>-.104?4544068:v>-.19?2967618:1848887),s.multiplyScalar(.82+e()*.35),r.push(s.r,s.g,s.b)}t.setAttribute("color",new Qe(r,3)),t.computeVertexNormals();let o=new Cn({vertexColors:!0}),a=new _t(t,o);a.receiveShadow=!0,i.add(a);let l=new fl(0,1.31,74,13);l.rotateX(-Jg/2);let c=l.getAttribute("position"),u=[],h=new Be(11770983),f=new Be(7902805);for(let _=0;_<c.count;_++){let M=c.getX(_),v=c.getZ(_),b=Math.hypot(M,v),S=jg((b-.48)*1.7,0,1),x=1-.59*Math.exp(-6.3*M*M-2.5*v*v);s.copy(h).lerp(f,S).multiplyScalar(x*(.76+e()*.32)),u.push(s.r,s.g,s.b),c.setY(_,.001-S*(.007+e()*.009))}l.setAttribute("color",new Qe(u,3));let d=new _t(l,o);d.receiveShadow=!0,i.add(d);let g=new Sn(new hr(1,0),new Cn,174),y=new St,p=0;function m(_,M,v,b,S,x,w,L,C){y.position.set(_,v,M),y.rotation.set(w,L,0,"YXZ"),y.scale.set(b,S,x),y.updateMatrix(),g.setMatrixAt(p,y.matrix),g.setColorAt(p++,s.setHex(C))}for(let _=0;_<29;_++){let M=vp*_/29,v=1.14+.18*e(),b=Ch(M)*v,S=vo(M)*v;m(b,S,-.026,.061+e()*.092,.074,.09,0,-M,_%3?3629380:4084038);for(let x=0;x<4;x++){let w=.039+.052*e(),L=x*2.4;m(b+.035*vo(L),S+.035*Ch(L),w*.45,.023,w,.012,.42+e()*.83,L,x%2?5608790:9812569)}_%3===0&&m(b,S,.105,.029,.041,.027,.38,-M,_%2?16755780:16772524)}g.count=p,i.add(g)}function OS(i){i.add(new Jr(16774368,11853534,1.57));let e=new zi(16770227,2.47);e.position.set(3.5,5,3),e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-2,right:2,bottom:-2,top:2,near:.1,far:12}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.009,e.shadow.bias=-56e-5,i.add(e);let t=new zi(16763767,3.11);t.position.set(.24,2,-4);let n=new zi(10611966,.93);n.position.set(-3,.65,2),i.add(t,n)}function BS(){let i=new WeakMap,e={value:new Pt},t={value:new Be},n=[/^(Fl|Fr|Hl|Hr)(Upper|Lower|Hock|Foot)$/,/^(Ram|Shield|Plate)/,/^(Gill|Tip|Web)/,/^Sail/];function s(r){if(!r.isSkinnedMesh)return;let o=i.get(r.geometry);if(!o){let a=r.geometry.clone(),l=r.material.clone(),c=a.attributes.skinIndex,u=a.attributes.skinWeight,h=r.skeleton.bones.map(d=>n.findIndex(g=>g.test(d.name))),f=new Float32Array(c.count*4);for(let d=0;d<c.count;d++)for(let g=0;g<4;g++){let y=h[c.getComponent(d,g)];y>=0&&(f[4*d+y]+=u.getComponent(d,g))}a.setAttribute("traitLink",new on(f,4)),l.onBeforeCompile=d=>{d.uniforms.traitFocus=e,d.uniforms.traitLight=t,d.vertexShader=`attribute vec4 traitLink; varying vec4 marking;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
marking=traitLink;`),d.fragmentShader=`varying vec4 marking; uniform vec4 traitFocus; uniform vec3 traitLight;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=traitLight*dot(marking,traitFocus);`)},o={geometry:a,material:l},i.set(r.geometry,o)}r.geometry=o.geometry,r.material=o.material}return{highlight:s,glow(r,o){e.value.set(0,0,0,0).setComponent(r,1);let a=(.078+.233*Math.exp(-o*1.79)+.052*Ch(o*3.4))*(r===0?.61:1);t.value.setHex(DS[r]).multiplyScalar(a)}}}function zS(){let i=new NS,e=new qn,t=new tt,n=new tt;return(r,o)=>(e.makeEmpty(),r.parent.updateMatrixWorld(!0),r.traverseVisible(a=>{if(!a.isMesh)return;let l=a.geometry.attributes.position;if(a.isInstancedMesh)for(let c=0;c<a.count;c++){a.getMatrixAt(c,n),t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld).multiply(n);for(let u=0;u<l.count;u+=4)e.expandByPoint(i.fromBufferAttribute(l,u).applyMatrix4(t))}else{t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld);for(let c=0;c<l.count;c+=9)e.expandByPoint(a.getVertexPosition(c,i).applyMatrix4(t))}}),e)}function Qg(){let i=new fa({antialias:!0,alpha:!1,powerPreference:"low-power"});i.shadowMap.enabled=!0,i.shadowMap.type=jr;let e=new cr,t=new zs(-2,2,1,-1,.1,16);t.position.set(0,1.13,6),t.lookAt(0,0,0),t.updateMatrixWorld(),e.background=US();let n=new Kt;e.add(n),OS(e),FS(n);let s=BS(),r=zS(),o,a,l,c=null,u=0,h=0,f=0,d=0,g="",y="",p,m,_,M,v=null;function b(){l?.abort(),l=null,c=null,o=a=null}function S(C){b(),o=C,a=C.getContext("2d"),l=new AbortController;let P={signal:l.signal};C.style.touchAction="pan-y",C.style.cursor="grab",C.addEventListener("pointerdown",U=>{U.isPrimary&&(c={id:U.pointerId,start:U.clientX,angle:u},C.setPointerCapture(U.pointerId),C.style.cursor="grabbing")},P),C.addEventListener("pointermove",U=>{c?.id===U.pointerId&&(u=c.angle+(U.clientX-c.start)*vp/yo(1,C.clientWidth))},P),C.addEventListener("lostpointercapture",()=>{c=null,C.style.cursor="grab"},P)}function x(C){if(!C)return;n.remove(C.root);let P=new Set;C.root.traverse(U=>{U.isSkinnedMesh&&!P.has(U.skeleton)?(P.add(U.skeleton),U.skeleton.dispose()):U.isInstancedMesh&&U.dispose()})}function w(){b(),h=f=u=d=0,M=void 0,v=null}function L(C,P,U,k,E=!1){if(!C)return;let X=C.clientWidth,F=C.clientHeight;if(!X||!F)return;let D=Kg(2,yo(1.5,window.devicePixelRatio||1),960/X),z=Math.round(X*D),A=Math.round(F*D),I=Zg.concat("star").map(ae=>U[ae]||0).join(","),B=I!==g||y!==k,K=o!==C||C.width!==z||C.height!==A;if(d+=jg(Number(P)||0,0,.12),!K&&!B&&M===E&&d<1/24)return;let le=d;d=0,h+=le,o!==C&&S(C),K&&(C.width=z,C.height=A,i.setSize(z,A,!1),v=null),B&&(g=I,y=k,x(p),x(m),p=Ws("reed"),m=Ws("reed"),m.root.traverse(s.highlight),n.add(p.root,m.root),_={...U,[k]:Kg(3,(U[k]||0)+1)}),f=B||M!==E?0:f+le,M=E,p.update(le,"idle",U,h),m.update(le,"idle",_,h);let V=yo(0,Zg.indexOf(k)),ce=[1.05,.91,.94,1.13][V];n.rotation.y=ce+u+.079*vo(h*.71),s.glow(V,f),m.root.visible=!0;let oe=r(m.root,t);p.root.visible=E,m.root.visible=!E;let ge=z/A,se=yo(1.89,(oe.max.x-oe.min.x)/.85,(oe.max.y-oe.min.y)*ge/.745),we=(oe.max.x+oe.min.x)/2,Ve=(oe.max.y+oe.min.y)/2-se/ge*.045;if(!v||c||B)v={x:we,y:Ve,wide:se};else{let ae=1-Math.exp(-le*7);v.x+=(we-v.x)*ae,v.y+=(Ve-v.y)*ae,v.wide+=(se-v.wide)*ae}v.wide=yo(v.wide,yo(v.x-oe.min.x,oe.max.x-v.x)*2.15,yo(v.y-oe.min.y,oe.max.y-v.y)*ge*2.18),t.left=v.x-v.wide/2,t.right=v.x+v.wide/2,t.top=v.y+v.wide/ge/2,t.bottom=v.y-v.wide/ge/2,t.updateProjectionMatrix(),i.render(e,t),a.drawImage(i.domElement,0,0,z,A)}return{render:L,reset:w}}var bt=i=>document.getElementById(i),wp=i=>document.querySelectorAll(i),{sin:mi,cos:js,atan2:Er,hypot:Qs,PI:pc,min:Ai,max:An}=Math,kS=Z,Ei=(i,e)=>{bt(i).textContent!==e&&(bt(i).textContent=e)},zt=(i,e)=>{bt(i).hidden=!e},ix="tidekin.coast.v1",sx="tidekin.settings";function rx(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}function ox(i,e){try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}}var Xt={sound:!0,music:!0,guidance:0,quality:1,reverse:!1,sensitivity:1,...rx(sx)},$=Ma(),ns=rx(ix),Dt="title",At="",Gn=0,ax=0,lx=0,Ar=null,$s=null,uc,Ot,Na,Ci,ts,dn,Ri,Yt,Da,lc,cx,Ao=0,ys=.31,hc=5,Ua="",vs=0,Rr=0,Ct=null,Cr=0,Ir=0,Hn=0,Mo=0,Mp=0,bo=0,Ih,Zn=up(),Ms=!1,Ro,Oh,Sr,fc="",So=!1;function ri(i){Xt.sound&&Oh?.cue(i)}function To(i,e){Ro.burst(i,e),ri(i)}function Bh(){let i=At&&At!=="win"||Dt==="title"||document.hidden||!Xt.music?"quiet":Ms?"chase":$.route?"urgent":"calm";Oh?.update(i,Xt.sound)}var ac,Tp="",Zt={},Js={},es=null,La=null,wo=[0,0],ex=0,Ph=-1/0,Dh=(i,e,t)=>i+Er(mi(e-i),js(e-i))*t;function oi(i,e=3.5){Ei("notice",i),lx=e}function yn(){Dt!=="shore"||$.hp<=0||(ns=JSON.parse(JSON.stringify($)),ox(ix,ns)||oi("Storage unavailable. Keep this tab open to continue."),ax=5)}function ux(){!ac&&window.AudioContext&&(ac=new AudioContext,Oh=Yg(ac),Bh()),ac?.state==="suspended"&&ac.resume()}var HS=matchMedia("(pointer:coarse)");function Sp(){return HS.matches||innerWidth<=850}function Ep(){Ph=-1/0,Zt={},Js={},es=La=null,wo=[0,0],bt("stick").firstElementChild.style.transform=""}function hx(i){for(let e of["splash","toolbar","hud"])bt(e).inert=i}function Ii(i,e,t){hx(!0),At=i,Ep(),zt("modal",!0),bt("sheet").dataset.page=i;let n=i==="help"?"back":i==="map"?"close":"",s=n?'<button class="dismiss" aria-label="Close" data-go="'+n+'">\xD7</button>':"";bt("body").innerHTML=s+'<div class="section">Tidekin &nbsp; / &nbsp; '+(Dt==="title"?"THE LONG TIDE":"GENERATION "+$.gen)+'</div><h2 id="dialog-heading">'+e+"</h2>"+t,bt("sheet").scrollTop=0,bt("sheet").focus({preventScroll:!0})}function wr(){At==="win"&&(zt("hud",!0),zt("toolbar",!0),bt("modal").classList.remove("outlook")),At==="evolve"&&Sr&&Sr.reset(),So=!1,hx(!1),At="",zt("modal",!1),Ep()}function fx(){Tp=At,Ii("help","How to play",Ag(Dt==="title"&&ba(ns)?ns:$,Dt,Ci.fruit))}function Uh(){At!=="settings"&&(Tp=At),Ii("settings","Settings",ht("full","Fullscreen <span>"+(document.fullscreenElement?"Exit":"Enter")+"</span>")+ht("sound","Sound <span>"+(Xt.sound?"On":"Off")+"</span>")+ht("music","Coast ambience <span>"+(Xt.music?"On":"Off")+"</span>")+ht("guidance","Trail hints <span>"+["Brief","Always","On request"][Xt.guidance]+"</span>")+ht("quality","Graphics <span>"+["Low","Balanced","High"][Xt.quality]+"</span>")+ht("reverse","Invert vertical look <span>"+(Xt.reverse?"On":"Off")+"</span>")+ht("sense","Look sensitivity <span>"+Math.round(Xt.sensitivity*100)+"%</span>")+"<p>Autosaves on shore in this browser. Each device has a separate family.</p>"+ht("back","Done","",!0))}function cc(){Dt==="title"||At||(yn(),Ii("pause","Game paused",(Dt==="shore"?"<p>"+$l($,Ci.fruit)+"</p>":"")+ht("close","Resume","",!0)+(Dt==="shore"?$.route?ht("rest","Return to the pond"):ht("map","Map & adventures"):Dt!=="cell"?ht("leave","Return to shore"):"")+ht("help","How to play")+ht("settings","Settings")+ht("title","Return to title")))}function Ap(){if(Dt!=="shore")return;let i=Ta($,Ci.fruit),e=$.route?ht("close","Continue to "+wh($.route),"Follow the high ground and call Pip on the ridge.",!0):$.won?ht("ending","Story complete","Remember the crossing",!0):ht("main",$.track==="star"?"Return to the family story":"Follow the family story",$l($,Ci.fruit),!0);Ii("map","Your coast",'<div class="atlas"><div>'+e+rp($)+'<canvas id="chart" width="760" height="422" aria-label="Island map"></canvas></div><div>'+($.route?"<p>The low trails are flooding. Pip can swim. Stay close on the crossing.</p>":Rg($))+"</div></div>"+ht("close","Back to shore"));let t=bt("chart").getContext("2d");t.save(),t.translate(380,210);for(let s=-72;s<72;s++)for(let r=-72;r<72;r++){let o=ln(r,s);Qs(r,s)>70||(t.fillStyle=o<$.tide*3?"#166682":o<$.tide*3+.5?"#c6b682":o<3?"#397565":o<6?"#50816e":"#a7b397",t.fillRect(r*2.78,s*2.78,3,3))}t.textBaseline="middle",t.font="600 28px system-ui";function n(s,r,o,a=1){let[l,c]=s.map(u=>u*2.78);t.beginPath(),t.arc(l,c,9,0,pc*2),t.fillStyle=o,t.fill(),t.textAlign=a===1?"left":"right",t.strokeStyle="#09282b",t.lineWidth=5,t.strokeText(r,l+a*15,c),t.fillText(r,l+a*15,c)}n([0,-38],"Starfall","#e3c5ed"),n(va,"Village","#faf0bc"),n(_s.east,"Dawn Spires","#fff3cc"),n(_s.west,"Moonwood","#fff3cc",-1),i&&!$.route&&i[0]!==va&&n(i[0],i[2]==="Feed"?"Sunfruit":i[2],"#ffd062"),n($.pos,"You","#acfdec",-1),t.restore()}function zh(){yn();let i=$.meals>=3||$.huntMedal?"":Th($),e=i?i==="star"?"Lantern call":xs[si[i].reward][0]:"",t=i?Sa(i)+" \xB7 "+e:$.huntMedal?"A trait from an earlier season":"Pip has grown. Choose a trait to pass on.",n=Object.keys(xs).filter(s=>$.rank[s]<3);fc=n.find(s=>!$.rank[s])||n[0],So=!1,Ii("evolve","Generation "+($.gen+1)+" of 4",'<div class="growView"><div><canvas id="creature" aria-label="Drag to turn your creature"></canvas><div class="compare"><span>'+t+'</span><button id="compare">Hold to compare</button></div></div><div class="traits">'+n.map(s=>ht("pick-"+s,xs[s][0],xs[s][1])).join("")+ht("inherit","Evolve","",!0)+"</div></div>"),dx(fc),bt("compare").onpointerdown=s=>{s.currentTarget.setPointerCapture(s.pointerId),So=!0},bt("compare").onlostpointercapture=()=>{So=!1},bt("compare").onkeydown=s=>{["Enter","Space"].includes(s.code)&&(So=!0)},bt("compare").onkeyup=bt("compare").onblur=()=>{So=!1}}function dx(i){fc=i;for(let e of wp('.traits [data-go^="pick-"]'))e.setAttribute("aria-pressed",String(e.dataset.go==="pick-"+i));document.querySelector('[data-go="inherit"]').textContent="Pass on "+xs[i][0].toLowerCase()}function Rp(){let i=wh($.finish||"east");bo=0,Ro.reset(),zt("hud",!1),zt("toolbar",!1),bt("modal").classList.add("outlook"),Ii("win","Above the tide","<p>The low paths lie underwater. Here at "+i+', Pip answers your call. Your family is safe.</p><div class="grid">'+ht("title","Finish the story","",!0)+ht("roam","Explore the coast")+"</div>")}function GS(i){Gn+=i,bo+=i;let[e,t]=_s[$.finish]||_s.east,n=Er(-e,38-t),s=n+pc/2,r=mi(s),o=js(s);for(let[h,f,d,g]of[[Ri,-2.06,.19,.92],[dn,0,.39,1],[Yt,1.51,-.67,.58]])h.root.visible=!0,h.root.rotation.set(0,n+d,0),h.root.scale.setScalar(g),gi(h,[e+r*f,t+o*f]),h.update(i,h===dn&&bo<.94||h===Yt&&bo>.78&&bo<1.91?"sing":"idle",$.rank,Gn+f);for(let h of[...Da,...lc])h.root.visible=!1;let a=Ot.aspect<.85,l=An(5.5,6/Ot.aspect)+.85*(1-Math.exp(-bo*.39)),c=n+(e<0?.63:-.16)+.06*mi(bo*.18),u=ln(e,t);Ot.position.set(e-mi(c)*l,u+l*.41,t-js(c)*l),Ot.lookAt(e,u+(a?-1.74:-.01),t),Pp(1),Ci.update(Gn,{...$,tide:1}),xx()}function px(i,e){if(wa($)){zh();return}let t=i==="star"?"Lantern call":xs[si[i].reward][0];Ii("reward",Sa(i),"<p>"+(e?"Your family has learned "+t.toLowerCase()+".":"The family remembers this place.")+"</p><p>"+$l($,Ci.fruit)+"</p>"+ht($.won?"roam":"main",$.won?"Explore freely":"Follow the family story","",!0)+ht("map","View map"))}function mx(){Ii("escape","The Long Tide","<p>From the watchtower you see the tide turning. The low paths will flood first. Lead Pip to either ridge, then call your family together. You can swim if the water overtakes you.</p>"+ht("east","Dawn Spires","A low crossing by the red stone ridge. A good route for swimmers.")+ht("west","Moonwood","The higher forest trail stays dry longer.")+ht("close","Stay in the village"))}function mc(i){Dt=i,wr(),Zn=up(),Ms=!1,Ct=null,Ir=Hn=Mo=0,Cr=i==="shore"&&Xt.guidance!==2?9:0,Ro.reset(),bt("vignette").style.opacity="0",Ot.fov=49,Ot.updateProjectionMatrix(),zt("splash",i==="title"),zt("hud",i!=="title");let e=i==="cell"||i==="orbit",t=i==="shore";zt("sea",!e),zt("micro",e),zt("stats",t),zt("target",!1),zt("nav",!1),zt("objective",!0),zt("kb",!0),bt("hudbuttons").querySelector('[data-go="map"]').hidden=!t,document.querySelector('[data-go="pause"]').hidden=i==="title",bt("moves").classList.toggle("single",!t);for(let n of wp("#moves button:not(#primary)"))n.hidden=!t;if(zt("primary",!0),oi("",0),vs=0,i==="title"){let n=document.querySelector('[data-go="continue"]');n.hidden=!ba(ns),n.textContent=ns?.won&&!ns.track?"View completed story":"Continue family",document.querySelector('[data-go="shore"]').classList.toggle("sun",n.hidden)}}function Tr(i=!0){if(Ar&&$s){ts.add(dn.root);let n=new Set;$s.traverse(s=>{for(let r of[s.geometry,...Array.isArray(s.material)?s.material:[s.material]])r&&!n.has(r)&&(r.dispose(),n.add(r))})}Ar=$s=null,mc("shore"),i&&(Ao=$.heading-pc,ys=.32,hc=5.35),dn.root.rotation.set(0,$.heading,0);let[e,t]=$.pos;gi(dn,$.pos),Ri.root.rotation.y=Yt.root.rotation.y=$.heading,gi(Ri,Na.resolve(e-1.8,t+1.9)),gi(Yt,Na.resolve(e+1.6,t+2)),Ri.root.visible=Yt.root.visible=!0,yn(),wa($)&&zh()}function tx(i){if(i==="continue"){if(!ba(ns))return;$=JSON.parse(JSON.stringify(ns)),$.won&&($.route="",$.tide=0),Rr=0,($.star===3||$.route)&&($.track=""),Tr(),$.won&&!$.track?Rp():!At&&Xt.guidance!==2&&Ta($,Ci.fruit)&&Eo();return}if(ba(ns)&&At!=="replace"){Ii("replace","Start a new family?","<p>This replaces the family saved in this browser when you reach shore.</p>"+ht("new-"+i,"Start again")+ht("close","Keep my family","",!0));return}$=Ma(),Rr=0,i==="cell"?(mc(i),Ar=hg(bt("micro"))):Tr()}function bp(i){if($.track="",yn(),mc(i),i==="orbit"){Ar=pg(bt("micro"));return}$s=new cr,$s.background=new Be(8902374),gx($s),dn.root.scale.setScalar(1),Ar=vg(i,$s,Ot,dn)}async function VS(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw Error()}catch{Ii("full","Fullscreen unavailable","<p>Open the game in a standalone browser tab. On iPhone, choose Share and Add to Home Screen.</p>"+ht("close","Close"))}}function Pa(i){if(ux(),i==="full"){VS();return}if(i.startsWith("pick-")&&At==="evolve")dx(i.slice(5));else if(["cell","shore","continue"].includes(i))tx(i);else if(i.startsWith("new-"))tx(i.slice(4));else if(i==="pause")cc();else if(i==="settings")Uh();else if(i==="help")fx();else if(i==="back")wr(),Tp==="pause"&&cc();else if(i==="close")wr();else if(i==="map")Ap();else if(i==="title")yn(),Ar&&Dt!=="cell"&&Tr(),Ar=null,$=Ma(),mc("title");else if(i==="leave")Tr();else if(i==="main"||i==="star"||i==="roam")$.track=i==="star"&&$.star<3?"star":"",wr(),Eo(),yn();else if(i==="ending"&&$.won)Rp();else if(i==="lantern")!At&&Dt==="shore"&&Ip();else if(i.startsWith("replay-")&&$.trips.includes(i.slice(7))){let e=i.slice(7);Ii("replay","Replay "+si[e].name+"?","<p>You already finished this adventure. Replaying it is optional and won\u2019t advance the story.</p>"+ht("map","Back to map","",!0)+ht("again-"+e,"Replay adventure"))}else i.startsWith("again-")&&$.trips.includes(i.slice(6))?bp(i.slice(6)):si[i]&&!$.trips.includes(i)?bp(i):i==="orbit"&&$.towers===2&&!$.route?bp("orbit"):i==="rest"?($.route="",$.tide=0,$.pos=[0,17],$.hp=$.breath=100,Tr()):_s[i]&&Mg($,i)?(wr(),Eo(),ri("call"),yn()):i==="inherit"&&At==="evolve"?bg($,fc)&&(wr(),To("evolve",$.pos),Rr=2.35,Eo(),yn(),wa($)?zh():$.gen===4&&oi("Your family can now build watchtowers. Gather reeds by the village.")):["sound","music","reverse","quality","sense","guidance"].includes(i)&&(i==="sense"?Xt.sensitivity=Xt.sensitivity>=1.5?.5:Xt.sensitivity+.25:i==="guidance"?(Xt.guidance=(Xt.guidance+1)%3,Cr=0):Xt[i]=i==="quality"?(Xt[i]+1)%3:!Xt[i],ox(sx,Xt),Bh(),Fh(),Uh())}function Eo(){Cr=7;let i=dc()?.[0];i&&(Ao=Er($.pos[0]-i[0],$.pos[1]-i[1]),ys=.33)}function Fh(){let i=innerWidth,e=innerHeight,t=Ai(devicePixelRatio,[.75,1.2,1.8][Xt.quality],Math.sqrt(24e5/(i*e)));uc.setPixelRatio(t),uc.setSize(i,e,!1),Ot.aspect=i/e,Ot.updateProjectionMatrix(),bt("micro").width=Math.round(i*Ai(1.5,devicePixelRatio)),bt("micro").height=Math.round(e*Ai(1.5,devicePixelRatio))}function gx(i){let e=new Jr(16775924,11322546,1.83),t=new zi(16773064,2.36);t.position.set(24,44,20),i.add(t,e),i===ts&&(Ih={sky:e,star:t})}function gi(i,e,t=0){i.root.position.set(e[0],An(ln(...e),$.tide*3-.37*i.root.scale.x)+t,e[1])}function Fa(i,e,t,n=70){let s=i[0]+e,r=i[1]+t,o=Ai(1,n/An(.01,Qs(s,r)));s*=o,r*=o;for(let a=0;a<$.towers;a++){let l=a?3.1:-3.1,c=Qs(s-l,r-38);c<1.82&&(s=l+1.82*(s-l)/(c||1),r=38+1.82*(r-38)/(c||1))}return Na.resolve(s,r)}function WS(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(12,27,13,.72)"),s.addColorStop(.55,"rgba(12,27,13,.36)"),s.addColorStop(1,"rgba(12,27,13,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new _t(new vi(2*e,2.6*e,6,8),new Ht({map:new qr(t),transparent:!0,depthWrite:!1}));r.rotation.x=-pc/2,r.scale.set(.64,1,1),i.root.add(r);let o=r.geometry.attributes.position,a=new tt;r.updateMatrix(),i.shade=()=>{if(!i.root.visible)return;i.root.updateMatrix();let l=a.multiplyMatrices(i.root.matrix,r.matrix).elements;if(r.visible=l[9]>.2&&ln(l[12],l[14])>=$.tide*3-.03,!!r.visible){for(let c=0;c<o.count;c++){let u=o.getX(c),h=o.getY(c),f=ln(l[12]+u*l[0]+h*l[4],l[14]+u*l[2]+h*l[6]);o.setZ(c,(f+.023-l[13]-u*l[1]-h*l[5])/l[9])}o.needsUpdate=!0}}}function xx(){dn.shade(),Yt.shade(),Ri.shade(),Da.forEach(i=>i.shade()),lc.forEach(i=>i.shade()),uc.render(ts,Ot)}function nx(i,e,t,n,s,r,o=null){let a=i.root.position,l=Qs(e-a.x,t-a.z),c=Ai(l,n*Ai(11,1.25+l*2.4)),u=(e-a.x)/(l||1),h=(t-a.z)/(l||1),f=l>.18;i.root.scale.setScalar(s),f?gi(i,Fa([a.x,a.z],u*c,h*c)):gi(i,[a.x,a.z]);let d=o&&Qs(o[0]-a.x,o[1]-a.z)<=1.85;if(f||d){let y=d?Er(o[0]-a.x,o[1]-a.z):Er(u,h);i.root.rotation.y=Dh(i.root.rotation.y,y,1-Math.exp(-n*7))}let g=ln(a.x,a.z)<$.tide*3-.31;i.update(n,g?"swim":d?"feed":l>1.75?"run":f?"walk":"idle",r,Gn+(i===Yt?.71:1.39))}function dc(){return Ta($,Ci.fruit)}function Cp(i){return!!i&&Ft($.pos,i[0])<=(i[2]==="Feed"?2.48:2.95)}function Lh(){let i=Yt.root.position;return[i.x,i.z]}function XS(i,e){if(!i){Ap();return}if(!e){Eo();return}let t=i[2];if(Cr=Xt.guidance===2?0:6,t==="Feed"){Ct=Fg($,Ci.fruit),Ct&&ri("call");return}if(vs=.95,Ua="feed",t==="Sing"){if(Ua="sing",ri("call"),$.notes=0,$.rank.star=++$.star,$.hp=100,Rr=12,$.star===3){$.track="",yn(),px("star",!0);return}oi($.star===1?"Star feelers stir in the wind.":"Amber fins let you run farther.")}else if(t==="Gather")$.wood++,ri("feed"),oi("Carry the reeds back to the village.");else if(t==="Build")$.towers++,ri("step"),oi($.towers===1?"One more bundle for the tide mill.":"The watchtower looks out over both ridges.");else if(t==="Watch")vs=0,Hn=.001,Ao=0,ys=.32,oi("The birds are leaving the low ground.",3);else if(t==="Escape")mx();else if(t==="Call"){Ip();return}yn()}function Ip(){if(!(Ct||Hn||At)){if($.route&&Cp(dc())){if(Eg($,Lh())){ri("call"),yn(),Rp();return}oi("Wait for Pip to reach you, then call again.")}Ir>5||(Zn.hesitate&&!Zn.waited&&oi("Pip follows your voice.",1.5),Ir=6,Ua="sing",vs=1.12,ri("call"),$.star===3&&$.ward<=0&&($.ward=24,Rr=6,yn()))}}function qS(i,e,t){if(i==="alert"){ri("alert");return}if(i==="miss"||i==="tired"){i==="miss"?(Ua="bite",vs=.44,Zn.bite=.38,ri(i)):oi("You need to catch your breath.",1.5);return}if(i==="hurt"||i==="block"){Ct=null,To("hurt",$.pos);return}i==="bite"&&(Ua="bite",vs=.44),i==="counter"?To("counter",$.pos):To("hit",e.pos),t&&yn()}function YS(i,e){let t=Gg($,Zn,i,{...e,protected:Rr>0||Hn>0},Fa,qS);Ms=!!t;for(let[n,s]of $.hunters.entries()){let r=Da[n],o=Ft(s.pos,$.pos);r.root.visible=s.hp>0?o<36:s.death>0,r.root.visible&&(gi(r,s.pos),r.crouch??=0,r.crouch+=(+(s.behavior==="crouch")-r.crouch)*(1-Math.exp(-i*9)),r.root.rotation.set(.09*r.crouch,s.angle||0,s.hp?0:1.33*(1-s.death),"YXZ"),r.root.scale.setScalar(1.13*(s.hp?1:ji(s.death*3))),r.root.scale.y*=1-.16*r.crouch,r.update(i,s.action||"idle",{},Gn+n*.47))}zt("target",Ms),t&&Ei("target",t.behavior==="crouch"?"The Bankstalker crouches.":t.behavior==="recover"?"It pulls back.":"A Bankstalker is close.")}function KS(i){let[e,t]=$.pos,n=mi($.heading),s=js($.heading),r=Ir||Ms,o=r?1.18:1.72,a=r?-.88:Ct?0:.24+.42*mi(Gn*.82);nx(Ri,e-1.42*n+1.8*s,t-1.42*s-1.8*n,i,.92,$.rank);let l=Ct?.side||[e+a*n-o*s,t+a*s+o*n],c=f=>ln(...f)<$.tide*3-.31,u=Bg($,Zn,i,c($.pos),c(Lh()),Ir>0);if(u==="listen"||u==="wait"){u==="listen"&&(ri("young"),oi("Pip hesitates at the water. "+(Sp()?"Tap Call Pip.":"Press R to call."),2.8));let f=Lh();gi(Yt,f),Yt.root.rotation.y=Dh(Yt.root.rotation.y,Er(e-f[0],t-f[1]),1-Math.exp(-8*i)),Yt.update(i,"sing",$.rank,Gn)}else nx(Yt,...l,i,.53+$.meals*.1,$.rank,Ct?.p),u==="learned"&&(ri("young"),Ms||oi($.route?"Pip paddles after you.":"Pip has learned to swim beside you."),yn());for(let[f,d,g]of[[Ri,dn,1.75],[Yt,dn,1.38],[Yt,Ri,1.41]]){let y=f.root.position,p=d.root.position,m=Qs(y.x-p.x,y.z-p.z);m<g&&gi(f,Fa([p.x,p.z],g*(y.x-p.x)/(m||1),g*(y.z-p.z)/(m||1)))}if(!Ct)return;let h=Og($,Ct,Lh(),i,!1);if(h==="done"){To("feed",Ct.p),Ro.burst("pickup",Ct.p),Ct=null,Cr=Xt.guidance===2?0:5;let f=pp($);if(yn(),wa($)){zh();return}f&&oi("A Bankstalker has picked up the scent. Move quietly or cross the pond.",4)}else h==="stop"&&(Ct=null)}function ZS(i,e){if($.time+=i,$.ward=An(0,$.ward-i),Rr=An(0,Rr-i),vs=An(0,vs-i),Cr=An(0,Cr-i),Ir=An(0,Ir-i),Tg($,i),Hn&&(Hn+=i,Hn>=3.4)){Hn=0,$.charted=!0,yn(),mx();return}let t=dc(),n=e.x,s=e.y,r=t&&(Zt.ArrowUp||Zt.follow)&&!Zt.KeyW;r&&!Hn&&!Ct&&(Eo(),n=0,s=Ft($.pos,t[0])<1.6?0:1),Ct&&(Ct.brake=(Ct.brake||0)+i,(r||Ct.brake<.22)&&(n=0,s=0)),Hn&&(n=0,s=0,e={});let o=Ai(1,Qs(n,s)),a=ln(...$.pos)<$.tide*3-.31;Ct&&(o>.08||e.guard||e.bite||e.jump)&&(Ct=null);let l=o>.05&&e.speed&&$.breath>1&&!e.guard,c=o>.05?Ao+Er(n,-s):$.heading;e.jump&&!a&&!e.guard&&Dg(Zn,$,c,l)&&(To("bound",$.pos),vs=0);let u=Zn.boost>0,h=Ug(Zn,$,i,Fa);if(u||($.breath=ji($.breath+i*(l?-13+$.rank.legs+($.rank.star>1?3:0):e.guard?-4:14),0,100)),o>.05&&!u){let f=(3.65+$.rank.legs*.54)*(a?.64+.2*$.rank.fins:1)*(l?1.7+$.rank.wings*.09:e.guard?.48:1)*o;$.heading=Dh($.heading,c,1-Math.exp(-10*i)),$.pos=Fa($.pos,i*f*mi(c),i*f*js(c)),Mp-=i,Mp<0&&(Mp=l?.23:e.guard?.52:.37,a?To("splash",$.pos):e.guard||(ri("step"),l&&Ro.burst("splash",$.pos)))}else Ct&&($.heading=Dh($.heading,Ct.a,1-Math.exp(-7*i)));if(a&&($.hp=Ai(100,$.hp+i*(1.5+$.rank.fins))),t=dc(),e.tap&&!Ct&&!u&&XS(t,Cp(t)),e.call&&Ip(),!(Dt!=="shore"||At)){if(YS(i,{...e,speed:l,moving:o>.05||u,wading:a,feeding:!!Ct}),!$.hp){Ii("lost","Back to the pond","<p>Your family pulls you out of danger. Rest by the pond with Pip. Bankstalkers won\u2019t follow you into deep water.</p>"+ht("rest","Rejoin Pip","",!0));return}dn.root.rotation.y=$.heading,gi(dn,$.pos,h),dn.update(i,u?$.rank.wings?"glide":"jump":Ct?"feed":vs?Ua:e.guard?"brace":a?"swim":l?"run":o?"walk":"idle",$.rank,Gn),KS(i),!At&&(Ci.update(Gn,$),Pp($.tide),jS(i),JS(),(ax-=i)<=0&&yn())}}function Pp(i){let e=.12+.38*i;Ih.sky.intensity=1.73-e*.54,Ih.star.intensity=2.08-e*.64,Ih.star.color.setRGB(1,.87-.21*e,.65-.18*e),Na.update(Gn,i,e)}function JS(){let i=dc(),e=Cp(i),t=Xt.guidance===1||Cr>0,n=!!i&&t&&!Ct&&!Hn&&!Ms;if(zt("nav",n&&!e),zt("objective",!Hn&&(n||e||!!Ct)),zt("kb",!Hn&&(t||Ms||e)),Ct)Nh("Sharing sunfruit","Stay close while Pip eats.","","Feed");else if(i){Nh(...Cg($,i,e,Sp()),e?i[2]:"Follow");let r=i[0],o=Er(r[0]-$.pos[0],-(r[1]-$.pos[1]))+Ao;bt("bearing").style.transform="rotate("+(o-pc/2)+"rad)",Ei("meters",Math.round(Ft($.pos,r))+" m")}else Nh("","","","Map");let s=$.star===3&&$.ward<=0;zt("lantern",!Hn),bt("lantern").disabled=Ir>5||!!Ct,Ei("lantern",(Sp()?"":"R \xB7 ")+(s?"Lantern call":"Call Pip")),zt("health",$.hp<99||Ms),zt("breath",$.breath<97),bt("health").firstElementChild.style.width=$.hp+"%",bt("breath").firstElementChild.style.width=$.breath+"%",bt("vignette").style.opacity=String(Zn.flash>0?Zn.flash*1.6:$.hp<28?.16:0),Ei("kb",Ct?"Move to leave the fruit for later":Ms?"B  Brace    F  Bite    Shift  Run    Space  Bound":e?"E  "+i[2]+"     R  Call Pip     M  Map":"WASD  Move    Drag  Look    "+(i?"Q  Face goal    \u2191  Follow    ":"")+"M  Map    H  Help")}function jS(i){Mo+=(+!!Ct-Mo)*(1-Math.exp(-i*3));let e=ji(Hn/2.9),t=e*e*(3-2*e),n=Ao+.6*Mo,s=dn.root.position.clone();s.y=An(ln(...$.pos),$.tide*3-.37)+.96,s.y+=t*9.5-.27*Mo;let r=ji((1-Ot.aspect)*1.85),o=ji(.23*r+.26*Mo);s.x+=(Yt.root.position.x-s.x)*o,s.z+=(Yt.root.position.z-s.z)*o,s.z-=t*8;let a=new kS(mi(n)*js(ys),mi(ys),js(n)*js(ys)),l=(hc-.42*Mo+6*t)*An(1,Ai(2.04,.825/Ot.aspect));for(let h=1.1;h<l;h+=.32){let f=s.clone().addScaledVector(a,h),[d,g]=Fa([f.x,f.z],0,0,1/0);if(ln(f.x,f.z)>f.y-.25||Qs(f.x-d,f.z-g)>.015){l=An(1.65,h-.35);break}}Ot.position.copy(s).addScaledVector(a,l);let c=Ai(hc,3.86)*An(1,Ai(1.5,.71/Ot.aspect)),u=l<c?Math.sqrt(An(0,c*c-(l*js(ys))**2))-l*mi(ys):0;Zn.lift=An(u,(Zn.lift||0)*Math.exp(-i*5)),Ot.position.y+=Zn.lift,Ot.position.y=An(Ot.position.y,ln(Ot.position.x,Ot.position.z)+.55,$.tide*3+.55),Ot.lookAt(s)}function Nh(i,e,t,n){Ei("chapter",i),Ei("hint",e),Ei("count",t),Ei("primary",n)}function $S(i){let e=Ot.aspect<.8,t=Gn*.19;gi(dn,[0,17]),dn.root.rotation.set(0,-.93+.085*mi(t),0),dn.update(i,"idle",{legs:1},Gn),Yt.root.visible=!0,Yt.root.scale.setScalar(.49),gi(Yt,[-1.16,18.22]),Yt.root.rotation.set(0,1.98+.14*mi(t*2.7),0),Yt.update(i,"idle",{},Gn+.8);let s=dn.root.position.clone();s.y+=.54;let r=e?3.94/An(.38,Ot.aspect):An(3.48,7.21/Ot.aspect);Ot.position.set(.21+.32*mi(t),s.y+.79,17+r),Ot.lookAt(s.x-(e?.52:r*Ot.aspect*.22),s.y+(e?.04:0),17),Ci.update(Gn,{...$,eaten:[0,1,2,3,4]}),Pp(0),Ri.root.visible=!1,Da.forEach(o=>o.root.visible=!1)}function QS(i,e){let t=Ar.step(i,e);if(Nh(t.title,t.hint,t.progress,t.action),zt("primary",!t.returning),Ei("kb",t.returning?"Returning to shore\u2026":"WASD  Steer       Space  "+t.action+"       P  Pause"),t.done){let n=Dt;if(n==="cell")$=Ma(),$.rank.fins=t.gifts>0?1:0,Tr(),ri("call");else if(n==="orbit")Tr(),oi("The Long Tide follows the eclipse.");else{let s=Sg($,n,t.seeds||0);Tr(),At||px(n,s)}}}function _x(i){let e=Ai(.075,(i-ex)*.001)||.016;if(ex=i,!At||Dt==="title"){Gn+=e,(lx-=e)<=0&&Ei("notice","");let t={x:ji(wo[0]+!!Zt.KeyD-!!Zt.KeyA+!!Zt.ArrowRight-!!Zt.ArrowLeft,-1,1),y:ji(wo[1]+!!Zt.KeyW-!!Zt.KeyS+!!Zt.ArrowUp-!!Zt.ArrowDown,-1,1),tap:!!Js.act,held:!!Zt.act,jump:!!Js.jump,bite:!!Js.bite,guard:!!Zt.guard,speed:!!Zt.speed,call:!!Js.KeyR,rank:$.rank};Js={},Dt==="title"?$S(e):Dt==="shore"?ZS(e,t):QS(e,t),Dt==="shore"||Dt==="title"?(cx(e,Gn,Dt,$,Ot,Ri,Yt),Dt==="shore"&&Ro.update(e,$,Zn.boost>0),xx()):$s&&uc.render($s,Ot)}else if(At==="win")GS(e);else if(At==="evolve"){if(Sr!==!1)try{Sr||(Sr=Qg()),Sr.render(bt("creature"),e,$.rank,fc,So)}catch(t){console.warn("Evolution preview unavailable",t),Sr=!1}Sr===!1&&(zt("creature",!1),zt("compare",!1))}Bh(),requestAnimationFrame(_x)}function ew(){let i={KeyE:"act",Enter:"act",Space:"act",KeyF:"bite",ShiftLeft:"speed",ShiftRight:"speed",KeyB:"guard"},e=r=>r==="Space"&&Dt==="shore"?"jump":i[r]||r,t=r=>{Zt[r]||(Js[r]=!0),Zt[r]=!0};window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat)return;let o=r.code;if(!(r.target.closest?.("button[data-go]")&&["Space","Enter"].includes(o))){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(o)&&!At&&Dt!=="title"&&r.preventDefault(),o==="F2"){r.preventDefault(),At?At==="settings"&&wr():Uh();return}if(o==="Escape"||o==="KeyP"){At?["evolve","lost","win"].includes(At)||wr():cc();return}if(At==="evolve"&&r.target.id!=="compare"){if(/^Digit[1-4]$/.test(o)){let a=wp('.traits [data-go^="pick-"]')[Number(o.slice(-1))-1];a&&Pa(a.dataset.go)}o==="Enter"&&(r.preventDefault(),Pa("inherit"));return}if(!At){if(Dt==="title"){o==="Digit1"&&Pa("cell"),o==="Digit2"&&Pa("shore"),o==="Enter"&&ba(ns)&&r.target.tagName!=="BUTTON"&&Pa("continue");return}o==="KeyM"?Ap():o==="KeyH"?fx():o==="KeyQ"&&Dt==="shore"?Eo():t(e(o))}}}),onkeyup=r=>{Zt[e(r.code)]=!1,r.code==="Space"&&(Zt.jump=Zt.act=!1)},onblur=()=>{Ep(),cc(),Bh()},document.addEventListener("visibilitychange",()=>{document.hidden&&(yn(),cc())}),window.addEventListener("pagehide",()=>{yn(),Oh?.stop()}),document.addEventListener("fullscreenchange",()=>{Fh(),At==="settings"&&Uh()}),document.addEventListener("contextmenu",r=>r.preventDefault()),document.addEventListener("click",r=>{let o=r.target.closest("button[data-go]");o&&(!At||o.closest("#sheet"))&&(o.blur(),Pa(o.dataset.go))}),document.addEventListener("pointerdown",r=>{if(ux(),At||Dt==="title")return;let o=r.target.closest("button");if(o){o.dataset.bind&&(o.setPointerCapture(r.pointerId),o.id==="primary"&&Dt==="shore"&&o.textContent==="Follow"&&(Zt.follow=!0),o.dataset.bind==="speed"&&(r.timeStamp-Ph<320?(Js.jump=!0,Ph=-1/0):Ph=r.timeStamp),t(o.dataset.bind));return}if(r.target.closest("#stick")){La=r.pointerId,bt("stick").setPointerCapture(La),n(r);return}if(r.button===2){t("guard");return}es={x:r.clientX,y:r.clientY,id:r.pointerId,d:0}});function n(r){let o=bt("stick").getBoundingClientRect(),a=(r.clientX-o.left)/o.width*2-1,l=(r.clientY-o.top)/o.height*2-1,c=An(.59,Qs(a,l));wo=[a/c,-l/c],bt("stick").firstElementChild.style.transform="translate("+wo[0]*36+"px,"+-wo[1]*36+"px)"}document.addEventListener("pointermove",r=>{if(La===r.pointerId){n(r);return}if(es?.id!==r.pointerId)return;let o=r.clientX-es.x,a=r.clientY-es.y;es.x=r.clientX,es.y=r.clientY,es.d+=Math.abs(o)+Math.abs(a),Dt==="shore"&&!Hn&&(Ao-=o*.006*Xt.sensitivity,ys=ji(ys+a*.004*(Xt.reverse?-1:1),-.08,1.03))});function s(r){let o=r.target.closest("button");o?.dataset.bind&&(Zt[o.dataset.bind]=!1),o?.id==="primary"&&(Zt.follow=!1),r.button===2&&(Zt.guard=!1),La===r.pointerId&&(La=null,wo=[0,0],bt("stick").firstElementChild.style.transform=""),es?.id===r.pointerId&&(es.d<8&&r.type==="pointerup"&&(Js[Dt==="shore"?"bite":"act"]=!0),es=null)}document.addEventListener("pointerup",s),document.addEventListener("pointercancel",s),window.addEventListener("wheel",r=>{At||(hc=ji(hc+r.deltaY*.004,3.3,8))}),window.addEventListener("resize",Fh)}async function tw(){uc=new fa({canvas:bt("sea"),antialias:!0,powerPreference:"high-performance"}),Ot=new pn(49,1,.05,430),Fh(),ts=new cr,ts.background=new Be(12051434),ts.fog=new el(12706014,.016),gx(ts),Na=cg(ts),Ci=gg(ts,ln),Ro=Xg(ts,ln),await ag(),dn=Ws(),Ri=Ws(),Yt=Ws(),Da=br.map(()=>Ws("hunter")),lc=Array.from({length:3},()=>Ws("shell")),cx=Pg(lc,Na,gi,Ft);for(let i of[dn,Yt,Ri,...Da,...lc])ts.add(i.root),WS(i,1.04);ew(),mc("title"),zt("beginnings",!0),zt("loading",!1),requestAnimationFrame(_x)}tw().catch(i=>{console.error(i),Ei("loading","Could not load Tidekin. Use a browser with WebGL 2 and reload this page.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
