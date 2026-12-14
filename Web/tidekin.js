(()=>{var Km=0,If=1,Jm=2;var $r=1,jm=2,ra=3,cs=0,gn=1,Rt=2,Qr=0,oa=1,Al=2,Pf=3,Lf=4,$m=5;var eo=100,Qm=101,e0=102,t0=103,n0=104,i0=200,s0=201,r0=202,o0=203,Nf=204,Df=205,a0=206,l0=207,c0=208,u0=209,h0=210,f0=211,d0=212,p0=213,m0=214,Jc=0,jc=1,$c=2,Xo=3,Qc=4,eu=5,tu=6,nu=7,Rl=0,g0=1,x0=2,us=0,Uf=1,Ff=2,Of=3,Bf=4,kf=5,zf=6,Hf=7,bf="attached",_0="detached",Gf=300,to=301,aa=302,Mu=303,Su=304,Fi=1e3,vi=1001,qo=1002,ln=1003,wu=1004;var no=1005;var en=1006,la=1007;var $n=1008;var Qn=1009,Vf=1010,Wf=1011,ca=1012,Tu=1013,zi=1014,ui=1015,Hi=1016,Eu=1017,Au=1018,io=1020,Xf=35902,qf=35899,Yf=1021,Zf=1022,Si=1023,Ps=1026,Vs=1027,Ru=1028,Cu=1029,gr=1030,Iu=1031;var Pu=1033,Cl=33776,Il=33777,Pl=33778,Ll=33779,Lu=35840,Nu=35841,Du=35842,Uu=35843,Fu=36196,Ou=37492,Bu=37496,ku=37488,zu=37489,Nl=37490,Hu=37491,Gu=37808,Vu=37809,Wu=37810,Xu=37811,qu=37812,Yu=37813,Zu=37814,Ku=37815,Ju=37816,ju=37817,$u=37818,Qu=37819,eh=37820,th=37821,nh=36492,ih=36494,sh=36495,rh=36283,oh=36284,Dl=36285,ah=36286,y0=2200,v0=2201,b0=2202,Vr=2300,Wr=2301,Zc=2302,Mf=2303,zr=2400,Hr=2401,$a=2402,lh=2500,M0=2501,Kf=0,Ul=1,ua=2,S0=3200;var ha=0,w0=1,Ws="",rn="srgb",Xn="srgb-linear",Qa="linear",Dt="srgb";var Kc=7680;var T0=519,E0=512,A0=513,R0=514,Jf=515,C0=516,I0=517,jf=518,$f=519,Qf=35044,Gi=35048;var ed="300 es",bi=2e3,Yo=2001;function i_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function s_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function P0(){let i=Zo("canvas");return i.style.display="block",i}var cm={},Ko=null;function el(...i){let e="THREE."+i.shift();Ko?Ko("log",e,...i):console.log(e,...i)}function L0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=L0(i);let e="THREE."+i.shift();if(Ko)Ko("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=L0(i);let e="THREE."+i.shift();if(Ko)Ko("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gr(...i){let e=i.join(" ");e in cm||(cm[e]=!0,Ke(...i))}function N0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var D0={[Jc]:Jc,[$c]:tu,[Qc]:Qc,[Xo]:eu,[jc]:jc,[tu]:$c,[nu]:nu,[eu]:Xo},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],um=1234567,Ja=Math.PI/180,Xr=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function td(i,e){return(i%e+e)%e}function r_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function o_(i,e,t){return i!==e?(t-i)/(e-i):0}function ja(i,e,t){return(1-t)*i+t*e}function a_(i,e,t,n){return ja(i,e,1-Math.exp(-t*n))}function l_(i,e=1){return e-Math.abs(td(i,e*2)-e)}function c_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function u_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function h_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f_(i,e){return i+Math.random()*(e-i)}function d_(i){return i*(.5-Math.random())}function p_(i){i!==void 0&&(um=i);let e=um+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m_(i){return i*Ja}function g_(i){return i*Xr}function x_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function __(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function y_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(i,e){if(e.constructor===Float32Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sd(i,e){if(e.constructor===Float32Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xs={DEG2RAD:Ja,RAD2DEG:Xr,generateUUID:hs,clamp:mt,euclideanModulo:td,mapLinear:r_,inverseLerp:o_,lerp:ja,damp:a_,pingpong:l_,smoothstep:c_,smootherstep:u_,randInt:h_,randFloat:f_,randFloatSpread:d_,seededRandom:p_,degToRad:m_,radToDeg:g_,isPowerOfTwo:x_,ceilPowerOfTwo:__,floorPowerOfTwo:nd,setQuaternionFromProperEuler:y_,normalize:sd,denormalize:id},it=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(h!==x||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+x*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new K,hm=new on,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],v=s[4],b=s[7],M=s[2],S=s[5],_=s[8];return r[0]=o*x+a*y+l*M,r[3]=o*p+a*v+l*S,r[6]=o*g+a*b+l*_,r[1]=c*x+u*y+h*M,r[4]=c*p+u*v+h*S,r[7]=c*g+u*b+h*_,r[2]=f*x+d*y+m*M,r[5]=f*p+d*v+m*S,r[8]=f*g+d*b+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(e,t)),this}rotate(e){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-e)),this}translate(e,t){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jh=new st,fm=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dm=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v_(){let i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Wo(s.r),s.g=Wo(s.g),s.b=Wo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:Qa,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ft=v_();function Is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Io,iu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Io===void 0&&(Io=Zo("canvas")),Io.width=e.width,Io.height=e.height;let s=Io.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Io}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Is(t[n]/255)*255):t[n]=Is(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b_=0,Jo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($h(s[o].image)):r.push($h(s[o]))}else r=$h(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var M_=0,Qh=new K,mn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=en,o=$n,a=Si,l=Qn,c=i.DEFAULT_ANISOTROPY,u=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=hs(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Gf;mn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,M=(g+1)/2,S=(u+f)/4,_=(h+x)/4,w=(m+p)/4;return v>b&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=_/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},su=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tl=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ru=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,x,p)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Po.setFromMatrixColumn(e,0).length(),r=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S_,e,w_)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),sr.crossVectors(n,oi),sr.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),sr.crossVectors(n,oi)),sr.normalize(),Sc.crossVectors(oi,sr),s[0]=sr.x,s[4]=Sc.x,s[8]=oi.x,s[1]=sr.y,s[5]=Sc.y,s[9]=oi.y,s[2]=sr.z,s[6]=Sc.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],v=n[7],b=n[11],M=n[15],S=s[0],_=s[4],w=s[8],P=s[12],R=s[1],N=s[5],F=s[9],H=s[13],E=s[2],W=s[6],U=s[10],D=s[14],k=s[3],C=s[7],A=s[11],B=s[15];return r[0]=o*S+a*R+l*E+c*k,r[4]=o*_+a*N+l*W+c*C,r[8]=o*w+a*F+l*U+c*A,r[12]=o*P+a*H+l*D+c*B,r[1]=u*S+h*R+f*E+d*k,r[5]=u*_+h*N+f*W+d*C,r[9]=u*w+h*F+f*U+d*A,r[13]=u*P+h*H+f*D+d*B,r[2]=m*S+x*R+p*E+g*k,r[6]=m*_+x*N+p*W+g*C,r[10]=m*w+x*F+p*U+g*A,r[14]=m*P+x*H+p*D+g*B,r[3]=y*S+v*R+b*E+M*k,r[7]=y*_+v*N+b*W+M*C,r[11]=y*w+v*F+b*U+M*A,r[15]=y*P+v*H+b*D+M*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=l*d-c*f,v=a*d-c*h,b=a*f-l*h,M=o*d-c*u,S=o*f-l*u,_=o*h-a*u;return t*(x*y-p*v+g*b)-n*(m*y-p*M+g*S)+s*(m*v-x*M+g*_)-r*(m*b-x*S+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*a-n*o,v=t*l-s*o,b=t*c-r*o,M=n*l-s*a,S=n*c-r*a,_=s*c-r*l,w=u*x-h*m,P=u*p-f*m,R=u*g-d*m,N=h*p-f*x,F=h*g-d*x,H=f*g-d*p,E=y*H-v*F+b*N+M*R-S*P+_*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/E;return e[0]=(a*H-l*F+c*N)*W,e[1]=(s*F-n*H-r*N)*W,e[2]=(x*_-p*S+g*M)*W,e[3]=(f*S-h*_-d*M)*W,e[4]=(l*R-o*H-c*P)*W,e[5]=(t*H-s*R+r*P)*W,e[6]=(p*b-m*_-g*v)*W,e[7]=(u*_-f*b+d*v)*W,e[8]=(o*F-a*R+c*w)*W,e[9]=(n*R-t*F-r*w)*W,e[10]=(m*S-x*b+g*y)*W,e[11]=(h*b-u*S-d*y)*W,e[12]=(a*P-o*N-l*w)*W,e[13]=(t*N-n*P+s*w)*W,e[14]=(x*v-m*M-p*y)*W,e[15]=(u*M-h*v+f*y)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,x=o*u,p=o*h,g=a*h,y=l*c,v=l*u,b=l*h,M=n.x,S=n.y,_=n.z;return s[0]=(1-(x+g))*M,s[1]=(d+b)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(f+g))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(m+v)*_,s[9]=(p-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Po.set(s[0],s[1],s[2]).length(),a=Po.set(s[4],s[5],s[6]).length(),l=Po.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,u=1/a,h=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,t.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=bi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===bi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===bi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Po=new K,Li=new tt,S_=new K(0,0,0),w_=new K(1,1,1),sr=new K,Sc=new K,oi=new K,pm=new tt,mm=new on,ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var nl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T_=0,gm=new K,Lo=new on,ws=new tt,wc=new K,Ha=new K,E_=new K,A_=new on,xm=new K(1,0,0),_m=new K(0,1,0),ym=new K(0,0,1),vm={type:"added"},R_={type:"removed"},No={type:"childadded",child:null},ef={type:"childremoved",child:null},wt=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new ci,n=new on,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new st}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.premultiply(Lo),this}rotateX(e){return this.rotateOnAxis(xm,e)}rotateY(e){return this.rotateOnAxis(_m,e)}rotateZ(e){return this.rotateOnAxis(ym,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xm,e)}translateY(e){return this.translateOnAxis(_m,e)}translateZ(e){return this.translateOnAxis(ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wc.copy(e):wc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(Ha,wc,this.up):ws.lookAt(wc,Ha,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),Lo.setFromRotationMatrix(ws),this.quaternion.premultiply(Lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vm),No.child=e,this.dispatchEvent(No),No.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R_),ef.child=e,this.dispatchEvent(ef),ef.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vm),No.child=e,this.dispatchEvent(No),No.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,E_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,A_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wt.DEFAULT_UP=new K(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},C_={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function tf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=td(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tf(o,r,e+1/3),this.g=tf(o,r,e),this.b=tf(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=U0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=Wo(e.r),this.g=Wo(e.g),this.b=Wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ft.workingToColorSpace(Fn.copy(this),e),Math.round(mt(Fn.r*255,0,255))*65536+Math.round(mt(Fn.g*255,0,255))*256+Math.round(mt(Fn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=rn){ft.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(Tc);let n=ja(rr.h,Tc.h,t),s=ja(rr.s,Tc.s,t),r=ja(rr.l,Tc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ue;Ue.NAMES=U0;var il=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},sl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hr=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new K,Ts=new K,nf=new K,Es=new K,Do=new K,Uo=new K,bm=new K,sf=new K,rf=new K,of=new K,af=new Nt,lf=new Nt,cf=new Nt,ur=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ni.subVectors(s,t),Ts.subVectors(n,t),nf.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(Ts),l=Ni.dot(nf),c=Ts.dot(Ts),u=Ts.dot(nf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Es.x),l.addScaledVector(o,Es.y),l.addScaledVector(a,Es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return af.setScalar(0),lf.setScalar(0),cf.setScalar(0),af.fromBufferAttribute(e,t),lf.fromBufferAttribute(e,n),cf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(af,r.x),o.addScaledVector(lf,r.y),o.addScaledVector(cf,r.z),o}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),Ts.subVectors(e,t),Ni.cross(Ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Ni.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Do.subVectors(s,n),Uo.subVectors(r,n),sf.subVectors(e,n);let l=Do.dot(sf),c=Uo.dot(sf);if(l<=0&&c<=0)return t.copy(n);rf.subVectors(e,s);let u=Do.dot(rf),h=Uo.dot(rf);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Do,o);of.subVectors(e,r);let d=Do.dot(of),m=Uo.dot(of);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Uo,a);let p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return bm.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(bm,a);let g=1/(p+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Do,o).addScaledVector(Uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ec.copy(n.boundingBox)),Ec.applyMatrix4(e.matrixWorld),this.union(Ec)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),Ac.subVectors(this.max,Ga),Fo.subVectors(e.a,Ga),Oo.subVectors(e.b,Ga),Bo.subVectors(e.c,Ga),or.subVectors(Oo,Fo),ar.subVectors(Bo,Oo),Fr.subVectors(Fo,Bo);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Fr.z,Fr.y,or.z,0,-or.x,ar.z,0,-ar.x,Fr.z,0,-Fr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Fr.y,Fr.x,0];return!uf(t,Fo,Oo,Bo,Ac)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,Fo,Oo,Bo,Ac))?!1:(Rc.crossVectors(or,ar),t=[Rc.x,Rc.y,Rc.z],uf(t,Fo,Oo,Bo,Ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},As=[new K,new K,new K,new K,new K,new K,new K,new K],Di=new K,Ec=new qn,Fo=new K,Oo=new K,Bo=new K,or=new K,ar=new K,Fr=new K,Ga=new K,Ac=new K,Rc=new K,Or=new K;function uf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Or.fromArray(i,r);let a=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),l=e.dot(Or),c=t.dot(Or),u=n.dot(Or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var hn=new K,Cc=new it,I_=0,an=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.array)}};var rl=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ol=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},P_=new qn,Va=new K,hf=new K,Jn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Va,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(hf)),this.expandByPoint(Va.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},L_=0,yi=new tt,ff=new wt,ko=new K,ai=new qn,Wa=new qn,Mn=new K,bt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i_(e)?ol:rl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return ff.lookAt(e),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wa.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ai.min,Wa.min),ai.expandByPoint(Mn),Mn.addVectors(ai.max,Wa.max),ai.expandByPoint(Mn)):(ai.expandByPoint(Wa.min),ai.expandByPoint(Wa.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(ko.fromBufferAttribute(e,c),Mn.add(ko)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new K,l[P]=new K;let u=new K,h=new K,f=new K,d=new it,m=new it,x=new it,p=new K,g=new K;function y(P,R,N){c[P]=c[R]=c[N]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),h.sub(u),f.sub(u),m.sub(d),x.sub(d);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(F),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(F),a[P].add(p),a[R].add(p),a[N].add(p),l[P].add(g),l[R].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,R=v.length;P<R;++P){let N=v[P],F=N.start,H=N.count;for(let E=F,W=F+H;E<W;E+=3)y(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let b=new K,M=new K,S=new K,_=new K;function w(P){S.fromBufferAttribute(s,P),_.copy(S);let R=a[P];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(_,R);let F=M.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,u=new K,h=new K;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new an(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qf,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new K,os=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ch(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){el("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){el("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.data.array)}},df=new K,N_=new K,D_=new st,Ui=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=df.subVectors(n,t).cross(N_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(df),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||D_.getNormalMatrix(e),s=this.coplanarPoint(df).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},U_=0,On=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=oa,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Df,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kc,this.stencilZFail=Kc,this.stencilZPass=Kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Rs=new K,pf=new K,Ic=new K,Pc=new K,qr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rs.copy(this.origin).addScaledVector(this.direction,t),Rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pf.copy(e).add(t).multiplyScalar(.5),Ic.copy(t).sub(e).normalize(),Pc.copy(this.origin).sub(pf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ic),a=Pc.dot(this.direction),l=-Pc.dot(Ic),c=Pc.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pf).addScaledVector(Ic,f),d}intersectSphere(e,t){if(e.radius<0)return null;Rs.subVectors(e.center,this.origin);let n=Rs.dot(this.direction),s=Rs.dot(Rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,b=Math.abs(l),M=Math.abs(c),S=Math.abs(u),_,w,P,R,N,F,H,E,W,U,D,k;if(b>=M&&b>=S?(P=l,F=h,W=m,k=g,l>=0?(_=c,w=u,R=f,N=d,H=x,E=p,U=y,D=v):(_=u,w=c,R=d,N=f,H=p,E=x,U=v,D=y)):M>=S?(P=c,F=f,W=x,k=y,c>=0?(_=u,w=l,R=d,N=h,H=p,E=m,U=v,D=g):(_=l,w=u,R=h,N=d,H=m,E=p,U=g,D=v)):(P=u,F=d,W=p,k=v,u>=0?(_=l,w=c,R=h,N=f,H=m,E=x,U=g,D=y):(_=c,w=l,R=f,N=h,H=x,E=m,U=y,D=g)),P===0)return null;let C=_/P,A=w/P,B=1/P,Z=R-C*F,ce=N-A*F,q=H-C*W,he=E-A*W,ne=U-C*k,pe=D-A*k,ae=ne*he-pe*q,we=Z*pe-ce*ne,Te=q*ce-he*Z;if(s){if(ae<0||we<0||Te<0)return null}else if((ae<0||we<0||Te<0)&&(ae>0||we>0||Te>0))return null;let ie=ae+we+Te;if(ie===0)return null;let _e=B*(ae*F+we*W+Te*k);return(ie>0?_e<0:_e>0)?null:this.at(_e/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sm=new tt,Br=new qr,Lc=new Jn,wm=new K,Nc=new K,Dc=new K,Uc=new K,mf=new K,Fc=new K,Tm=new K,Oc=new K,pt=class extends wt{constructor(e=new bt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(mf.fromBufferAttribute(h,e),o?Fc.addScaledVector(mf,u):Fc.addScaledVector(mf.sub(t),u))}t.add(Fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(r),Br.copy(e.ray).recast(e.near),!(Lc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Lc,wm)===null||Br.origin.distanceToSquared(wm)>(e.far-e.near)**2))&&(Sm.copy(r).invert(),Br.copy(e.ray).applyMatrix4(Sm),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,M=v;b<M;b+=3){let S=a.getX(b),_=a.getX(b+1),w=a.getX(b+2);s=Bc(this,g,e,n,c,u,h,S,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=Bc(this,o,e,n,c,u,h,y,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,M=v;b<M;b+=3){let S=b,_=b+1,w=b+2;s=Bc(this,g,e,n,c,u,h,S,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=p,v=p+1,b=p+2;s=Bc(this,o,e,n,c,u,h,y,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function F_(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===cs,a),l===null)return null;Oc.copy(a),Oc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oc);return c<t.near||c>t.far?null:{distance:c,point:Oc.clone(),object:i}}function Bc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Nc),i.getVertexPosition(l,Dc),i.getVertexPosition(c,Uc);let u=F_(i,e,t,n,Nc,Dc,Uc,Tm);if(u){let h=new K;ur.getBarycoord(Tm,Nc,Dc,Uc,h),s&&(u.uv=ur.getInterpolatedAttribute(s,a,l,c,h,new it)),r&&(u.uv1=ur.getInterpolatedAttribute(r,a,l,c,h,new it)),o&&(u.normal=ur.getInterpolatedAttribute(o,a,l,c,h,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new K,materialIndex:0};ur.getNormal(Nc,Dc,Uc,f.normal),u.face=f,u.barycoord=h}return u}var Xa=new Nt,Em=new Nt,Am=new Nt,O_=new Nt,Rm=new tt,kc=new K,gf=new Jn,Cm=new tt,xf=new qr,al=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bf,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingBox.expandByPoint(kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingSphere.expandByPoint(kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gf.copy(this.boundingSphere),gf.applyMatrix4(s),e.ray.intersectsSphere(gf)!==!1&&(Cm.copy(s).invert(),xf.copy(e.ray).applyMatrix4(Cm),!(this.boundingBox!==null&&xf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Em.fromBufferAttribute(s.attributes.skinIndex,e),Am.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xa.copy(t),t.set(0,0,0,0)):(Xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Am.getComponent(r);if(o!==0){let a=Em.getComponent(r);Rm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(O_.copy(Xa).applyMatrix4(Rm),o)}}return t.isVector4&&(t.w=Xa.w),t.applyMatrix4(this.bindMatrixInverse)}},$o=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ns=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,u=ln,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Im=new tt,B_=new tt,ll=class i{constructor(e=[],t=[]){this.uuid=hs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:B_;Im.multiplyMatrices(a,t[r]),Im.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ns(t,e,e,Si,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ke("Skeleton: No bone found with UUID:",r),o=new $o),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ds=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zo=new tt,Pm=new tt,zc=[],Lm=new qn,k_=new tt,qa=new pt,Ya=new Jn,Sn=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zo),Lm.copy(e.boundingBox).applyMatrix4(zo),this.boundingBox.union(Lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zo),Ya.copy(e.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),e.ray.intersectsSphere(Ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zo),Pm.multiplyMatrices(n,zo),qa.matrixWorld=Pm,qa.raycast(e,zc);for(let o=0,a=zc.length;o<a;o++){let l=zc[o];l.instanceId=r,l.object=this,t.push(l)}zc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(s*this.count),s,this.count,Ru,ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kr=new Jn,z_=new it(.5,.5),Hc=new K,fr=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],v=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,d-u,g-m,M-y).normalize(),s[1].setComponents(c+o,d+u,g+m,M+y).normalize(),s[2].setComponents(c+a,d+h,g+x,M+v).normalize(),s[3].setComponents(c-a,d-h,g-x,M-v).normalize(),n)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,g-p,M-b).normalize();else if(s[4].setComponents(c-l,d-f,g-p,M-b).normalize(),t===bi)s[5].setComponents(c+l,d+f,g+p,M+b).normalize();else if(t===Yo)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=z_.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hc.x=s.normal.x>0?e.max.x:e.min.x,Hc.y=s.normal.y>0?e.max.y:e.min.y,Hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nm=new tt,ou=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fr),n[s].setFromProjectionMatrix(Nm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qo=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},au=new K,lu=new K,Dm=new tt,Za=new qr,Gc=new Jn,_f=new K,Um=new K,Yr=class extends wt{constructor(e=new bt,t=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)au.fromBufferAttribute(t,s-1),lu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=au.distanceTo(lu);e.setAttribute("lineDistance",new $e(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(s),Gc.radius+=r,e.ray.intersectsSphere(Gc)===!1)return;Dm.copy(s).invert(),Za.copy(e.ray).applyMatrix4(Dm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=c){let g=u.getX(x),y=u.getX(x+1),v=Vc(this,e,Za,l,g,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(d),g=Vc(this,e,Za,l,x,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=c){let g=Vc(this,e,Za,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Vc(this,e,Za,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(au.fromBufferAttribute(a,s),lu.fromBufferAttribute(a,r),t.distanceSqToSegment(au,lu,_f,Um)>n)return;_f.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_f);if(!(c<e.near||c>e.far))return{distance:c,point:Um.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fm=new K,Om=new K,cl=class extends Yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fm.fromBufferAttribute(t,s),Om.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fm.distanceTo(Om);e.setAttribute("lineDistance",new $e(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ul=class extends Yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ea=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bm=new tt,Sf=new qr,Wc=new Jn,Xc=new K,hl=class extends wt{constructor(e=new bt,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,e.ray.intersectsSphere(Wc)===!1)return;Bm.copy(s).invert(),Sf.copy(e.ray).applyMatrix4(Bm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let p=c.getX(m);Xc.fromBufferAttribute(h,p),km(Xc,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Xc.fromBufferAttribute(h,m),km(Xc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function km(i,e,t,n,s,r,o){let a=Sf.distanceSqToPoint(i);if(a<t){let l=new K;Sf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fl=class extends mn{constructor(e=[],t=to,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zr=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Us=class extends mn{constructor(e,t,n=zi,s,r,o,a=ln,l=ln,c,u=Ps,h=1){if(u!==Ps&&u!==Vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dl=class extends Us{constructor(e,t=zi,n=to,s,r,o=ln,a=ln,l,c=Ps){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pl=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ta=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function m(x,p,g,y,v,b,M,S,_,w,P){let R=b/_,N=M/w,F=b/2,H=M/2,E=S/2,W=_+1,U=w+1,D=0,k=0,C=new K;for(let A=0;A<U;A++){let B=A*N-H;for(let Z=0;Z<W;Z++){let ce=Z*R-F;C[x]=ce*y,C[p]=B*v,C[g]=E,c.push(C.x,C.y,C.z),C[x]=0,C[p]=0,C[g]=S>0?1:-1,u.push(C.x,C.y,C.z),h.push(Z/_),h.push(1-A/w),D+=1}}for(let A=0;A<w;A++)for(let B=0;B<_;B++){let Z=f+B+W*A,ce=f+B+W*(A+1),q=f+(B+1)+W*(A+1),he=f+(B+1)+W*A;l.push(Z,ce,he),l.push(ce,q,he),k+=6}a.addGroup(d,k,P),d+=k,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bi=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function y(){let b=new K,M=new K,S=0,_=(t-e)/n;for(let w=0;w<=r;w++){let P=[],R=w/r,N=R*(t-e)+e;for(let F=0;F<=s;F++){let H=F/s,E=H*l+a,W=Math.sin(E),U=Math.cos(E);M.x=N*W,M.y=-R*n+p,M.z=N*U,h.push(M.x,M.y,M.z),b.set(W,_,U).normalize(),f.push(b.x,b.y,b.z),d.push(H,1-R),P.push(m++)}x.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let R=x[P][w],N=x[P+1][w],F=x[P+1][w+1],H=x[P][w+1];(e>0||P!==0)&&(u.push(R,N,H),S+=3),(t>0||P!==r-1)&&(u.push(N,F,H),S+=3)}c.addGroup(g,S,0),g+=S}function v(b){let M=m,S=new it,_=new K,w=0,P=b===!0?e:t,R=b===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let N=m;for(let F=0;F<=s;F++){let E=F/s*l+a,W=Math.cos(E),U=Math.sin(E);_.x=P*U,_.y=p*R,_.z=P*W,h.push(_.x,_.y,_.z),f.push(0,R,0),S.x=W*.5+.5,S.y=U*.5*R+.5,d.push(S.x,S.y),m++}for(let F=0;F<s;F++){let H=M+F,E=N+F;b===!0?u.push(E,E+1,H):u.push(E+1,E,H),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cu=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new K,b=new K,M=new K;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],b),d(t[S+2],M),l(v,b,M,y)}function l(y,v,b,M){let S=M+1,_=[];for(let w=0;w<=S;w++){_[w]=[];let P=y.clone().lerp(b,w/S),R=v.clone().lerp(b,w/S),N=S-w;for(let F=0;F<=N;F++)F===0&&w===S?_[w][F]=P:_[w][F]=P.clone().lerp(R,F/N)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){let R=Math.floor(P/2);P%2===0?(f(_[w][R+1]),f(_[w+1][R]),f(_[w][R])):(f(_[w][R+1]),f(_[w+1][R+1]),f(_[w+1][R]))}}function c(y){let v=new K;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function u(){let y=new K;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=p(y)/2/Math.PI+.5,M=g(y)/Math.PI+.5;o.push(b,1-M)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],b=o[y+2],M=o[y+4],S=Math.max(v,b,M),_=Math.min(v,b,M);S>.9&&_<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function m(){let y=new K,v=new K,b=new K,M=new K,S=new it,_=new it,w=new it;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),v.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),S.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),M.copy(y).add(v).add(b).divideScalar(3);let N=p(M);x(S,R+0,y,N),x(_,R+2,v,N),x(w,R+4,b,N)}}function x(y,v,b,M){M<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=M/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var dr=class i extends cu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mi=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let y=g*f-o;for(let v=0;v<c;v++){let b=v*h-r;m.push(b,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,b=y+c*(g+1),M=y+1+c*(g+1),S=y+1+c*g;d.push(v,b,S),d.push(b,M,S)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ml=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new K,m=new it;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let y=g+p,v=y,b=y+n+1,M=y+n+2,S=y+1;a.push(v,b,S),a.push(b,M,S)}}this.setIndex(a),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var pr=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new K,f=new K,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],v=g/n,b=o+v*a,M=e*Math.cos(b),S=Math.sqrt(e*e-M*M),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let P=w/t,R=s+P*r;h.x=-S*Math.cos(R),h.y=M,h.z=S*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(P+_,1-v),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=u[g][y+1],b=u[g][y],M=u[g+1][y],S=u[g+1][y+1];(g!==0||o>0)&&d.push(v,b,S),(g!==n-1||l<Math.PI)&&d.push(b,M,S)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function so(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zm(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=so(i[t]);for(let s in n)e[s]=n[s]}return e}function zm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var F0={clone:so,merge:Bn},G_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G_,this.fragmentShader=V_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=H_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uu=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fs=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends Fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gl=class extends On{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cn=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hu=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fu=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function W_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Hm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function X_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},du=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zr,endingEnd:zr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hr:r=e,a=2*t-n;break;case $a:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hr:o=e,l=2*n-t;break;case $a:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*p+(1.5+d)*x+.5*m,b=d*p-d*x;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+y*o[c+M]+v*o[l+M]+b*o[h+M];return r}},xl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},pu=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mu=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=d*f+m*2,y=h[g],v=h[g+1],b=e*f+m*2,M=u[b],S=u[b+1],_=Y_(n,t,y,M,s);r[m]=O0(_,x,v,S,p)}return r}};function O0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function q_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Y_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=O0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=q_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ka(e.settings)&&(n.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case Zc:t=this.InterpolantFactoryMethodSmooth;break;case Mf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Zc;case this.InterpolantFactoryMethodBezier:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ka(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ka(this.settings)&&(Vm(this.settings.inTangents,e),Vm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&s_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Wr;var Os=class extends jn{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Vr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var Bs=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Bs.prototype.ValueTypeName="number";var gu=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},ks=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gu(this.times,this.values,this.getValueSize(),e)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends jn{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Vr;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};mr.prototype.ValueTypeName="vector";var Kr=class{constructor(e="",t=-1,n=[],s=lh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(K_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=W_(l);l=Hm(l,1,u),c=Hm(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Bs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Z_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bs;case"vector":case"vector2":case"vector3":case"vector4":return mr;case"color":return _l;case"quaternion":return ks;case"bool":case"boolean":return Os;case"string":return zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function K_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Z_(i.type);if(i.times===void 0){let n=[],s=[];X_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ka(i.settings)&&(t.settings={inTangents:cr(i.settings.inTangents,Float32Array),outTangents:cr(i.settings.outTangents,Float32Array)}),t}var rs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},B0=new xu,ls=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs={},wf=class extends Error{constructor(e,t){super(e),this.response=t}},na=class extends ls{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Cs[e]!==void 0){Cs[e].push({onLoad:t,onProgress:n,onError:s});return}Cs[e]=[],Cs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Cs[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,p=new ReadableStream({start(g){y();function y(){h.read().then(({done:v,value:b})=>{if(v)g.close();else{x+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let S=0,_=u.length;S<_;S++){let w=u[S];w.onProgress&&w.onProgress(M)}g.enqueue(b),y()}},v=>{g.error(v)})}}});return new Response(p)}else throw new wf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{rs.add(`file:${e}`,c);let u=Cs[e];delete Cs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Cs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Cs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ho=new WeakMap,_u=class extends ls{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ho.get(o);h===void 0&&(h=[],Ho.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Zo("img");function l(){u(),t&&t(this);let h=Ho.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ho.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),rs.remove(`image:${e}`);let f=Ho.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}Ho.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var yl=class extends ls{constructor(e){super(e)}load(e,t,n,s){let r=new mn,o=new _u(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Jr=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},jr=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yf=new tt,Xm=new K,qm=new K,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xm),qm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Yo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qc=new K,Yc=new on,ss=new K,vl=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qc,Yc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qc,Yc,ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qc,Yc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qc,Yc,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new K,Ym=new it,Zm=new it,pn=class extends vl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,Ym,Zm),t.subVectors(Zm,Ym)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tf=class extends ia{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bl=class extends Jr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ef=class extends ia{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},Ml=class extends Jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends vl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Af=class extends ia{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Sl=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vf=new WeakMap,wl=class extends ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{vf.has(o)===!0?(s&&s(vf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return rs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),vf.set(l,c),rs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Go=-90,Vo=1,sa=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Go,Vo,e,t);s.layers=this.layers,this.add(s);let r=new pn(Go,Vo,e,t);r.layers=this.layers,this.add(r);let o=new pn(Go,Vo,e,t);o.layers=this.layers,this.add(o);let a=new pn(Go,Vo,e,t);a.layers=this.layers,this.add(a);let l=new pn(Go,Vo,e,t);l.layers=this.layers,this.add(l);let c=new pn(Go,Vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yu=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){on.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;on.multiplyQuaternionsFlat(e,o,e,t,e,n),on.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},od="\\[\\]\\.:\\/",J_=new RegExp("["+od+"]","g"),ad="[^"+od+"]",j_="[^"+od.replace("\\.","")+"]",$_=/((?:WC+[\/:])*)/.source.replace("WC",ad),Q_=/(WCOD+)?/.source.replace("WCOD",j_),e1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),t1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),n1=new RegExp("^"+$_+Q_+e1+t1+"$"),i1=["material","materials","bones","map"],Rf=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J_,"")}static parseTrackName(e){let t=n1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Rf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:zr,endingEnd:zr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=v0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case M0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case lh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===b0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===y0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Hr,s.endingEnd=Hr):(e?s.endingStart=this.zeroSlopeAtStart?Hr:zr:s.endingStart=$a,t?s.endingEnd=this.zeroSlopeAtEnd?Hr:zr:s.endingEnd=$a)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},s1=new Float32Array(1),Tl=class extends Oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,m=u[d];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;m=new vu(Bt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xl(new Float32Array(2),new Float32Array(2),1,s1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Kr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=lh),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new bu(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Kr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var El=class extends Ls{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Cf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ld(i,e,t,n){let s=r1(n);switch(t){case Yf:return i*e;case Ru:return i*e/s.components*s.byteLength;case Cu:return i*e/s.components*s.byteLength;case gr:return i*e*2/s.components*s.byteLength;case Iu:return i*e*2/s.components*s.byteLength;case Zf:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case Pu:return i*e*4/s.components*s.byteLength;case Cl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nu:case Uu:return Math.max(i,16)*Math.max(e,8)/4;case Lu:case Du:return Math.max(i,8)*Math.max(e,8)/2;case Fu:case Ou:case ku:case zu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bu:case Nl:case Hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ju:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $u:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rh:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dl:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r1(i){switch(i){case Qn:case Vf:return{byteLength:1,components:1};case ca:case Wf:case Hi:return{byteLength:2,components:1};case Eu:case Au:return{byteLength:2,components:4};case zi:case Tu:case ui:return{byteLength:4,components:1};case Xf:case qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function og(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a1(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var l1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p1=`#ifdef USE_AOMAP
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
#endif`,m1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g1=`#ifdef USE_BATCHING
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
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P1=`#define PI 3.141592653589793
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
} // validated`,L1=`vec3 transformedNormal = objectNormal;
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
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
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
}`,K1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q1=`#ifdef USE_ENVMAP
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
#endif`,ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sy=`PhysicalMaterial material;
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
#endif`,ry=`uniform sampler2D dfgLUT;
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
}`,oy=`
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,my=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xy=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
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
#endif`,My=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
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
#endif`,Py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qy=`float getShadowMask() {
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
}`,Yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform float backgroundBlurriness;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Iv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Nv=`#define TOON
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
}`,Dv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,kv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:l1,alphahash_pars_fragment:c1,alphamap_fragment:u1,alphamap_pars_fragment:h1,alphatest_fragment:f1,alphatest_pars_fragment:d1,aomap_fragment:p1,aomap_pars_fragment:m1,batching_pars_vertex:g1,batching_vertex:x1,begin_vertex:_1,beginnormal_vertex:y1,bsdfs:v1,iridescence_fragment:b1,bumpmap_pars_fragment:M1,clipping_planes_fragment:S1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:E1,color_fragment:A1,color_pars_fragment:R1,color_pars_vertex:C1,color_vertex:I1,common:P1,defaultnormal_vertex:L1,displacementmap_pars_vertex:N1,displacementmap_vertex:D1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:O1,colorspace_pars_fragment:B1,envmap_fragment:k1,envmap_common_pars_fragment:z1,envmap_pars_fragment:H1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:Q1,envmap_vertex:V1,fog_vertex:W1,fog_pars_vertex:X1,fog_fragment:q1,fog_pars_fragment:Y1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:K1,lights_lambert_fragment:J1,lights_lambert_pars_fragment:j1,lights_pars_begin:$1,lights_toon_fragment:ey,lights_toon_pars_fragment:ty,lights_phong_fragment:ny,lights_phong_pars_fragment:iy,lights_physical_fragment:sy,lights_physical_pars_fragment:ry,lights_fragment_begin:oy,lights_fragment_maps:ay,lights_fragment_end:ly,lightprobes_pars_fragment:cy,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:fy,logdepthbuf_vertex:dy,map_fragment:py,map_pars_fragment:my,map_particle_fragment:gy,map_particle_pars_fragment:xy,metalnessmap_fragment:_y,metalnessmap_pars_fragment:yy,morphinstance_vertex:vy,morphcolor_vertex:by,morphnormal_vertex:My,morphtarget_pars_vertex:Sy,morphtarget_vertex:wy,normal_fragment_begin:Ty,normal_fragment_maps:Ey,normal_pars_fragment:Ay,normal_pars_vertex:Ry,normal_vertex:Cy,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Py,clearcoat_normal_fragment_maps:Ly,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Dy,opaque_fragment:Uy,packing:Fy,premultiplied_alpha_fragment:Oy,project_vertex:By,dithering_fragment:ky,dithering_pars_fragment:zy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Wy,shadowmap_vertex:Xy,shadowmask_pars_fragment:qy,skinbase_vertex:Yy,skinning_pars_vertex:Zy,skinning_vertex:Ky,skinnormal_vertex:Jy,specularmap_fragment:jy,specularmap_pars_fragment:$y,tonemapping_fragment:Qy,tonemapping_pars_fragment:ev,transmission_fragment:tv,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:ov,background_vert:av,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:uv,cube_vert:hv,cube_frag:fv,depth_vert:dv,depth_frag:pv,distance_vert:mv,distance_frag:gv,equirect_vert:xv,equirect_frag:_v,linedashed_vert:yv,linedashed_frag:vv,meshbasic_vert:bv,meshbasic_frag:Mv,meshlambert_vert:Sv,meshlambert_frag:wv,meshmatcap_vert:Tv,meshmatcap_frag:Ev,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Iv,meshphysical_vert:Pv,meshphysical_frag:Lv,meshtoon_vert:Nv,meshtoon_frag:Dv,points_vert:Uv,points_frag:Fv,shadow_vert:Ov,shadow_frag:Bv,sprite_vert:kv,sprite_frag:zv},Ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ds={basic:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Bn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Bn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Bn([Ve.points,Ve.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Bn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Bn([Ve.common,Ve.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Bn([Ve.sprite,Ve.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Bn([Ve.common,Ve.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Bn([Ve.lights,Ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ds.physical={uniforms:Bn([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var uh={r:0,b:0,g:0},Hv=new tt,ag=new st;ag.set(-1,0,0,0,1,0,0,0,1);function Gv(i,e,t,n,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let b=y.backgroundBlurriness>0;v=e.get(v,b)}return v}function m(y){let v=!1,b=d(y);b===null?p(o,a):b&&b.isColor&&(p(b,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let b=d(v);b&&b.isCubeTexture?(c===void 0&&(c=new pt(new ta(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:so(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ag),c.material.toneMapped=ft.getTransfer(b.colorSpace)!==Dt,(u!==b||h!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new pt(new Mi(2,2),new Yn({name:"BackgroundMaterial",uniforms:so(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ft.getTransfer(b.colorSpace)!==Dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(uh,rd(i)),t.buffers.color.setClear(uh.r,uh.g,uh.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:x,dispose:g}}function Vv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(N,F,H,E,W){let U=!1,D=h(N,E,H,F);r!==D&&(r=D,c(r.object)),U=d(N,E,H,W),U&&m(N,E,H,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(N,F,H,E),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,F,H,E){let W=E.wireframe===!0,U=n[F.id];U===void 0&&(U={},n[F.id]=U);let D=N.isInstancedMesh===!0?N.id:0,k=U[D];k===void 0&&(k={},U[D]=k);let C=k[H.id];C===void 0&&(C={},k[H.id]=C);let A=C[W];return A===void 0&&(A=f(l()),C[W]=A),A}function f(N){let F=[],H=[],E=[];for(let W=0;W<t;W++)F[W]=0,H[W]=0,E[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:E,object:N,attributes:{},index:null}}function d(N,F,H,E){let W=r.attributes,U=F.attributes,D=0,k=H.getAttributes();for(let C in k)if(k[C].location>=0){let B=W[C],Z=U[C];if(Z===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),B===void 0||B.attribute!==Z||Z&&B.data!==Z.data)return!0;D++}return r.attributesNum!==D||r.index!==E}function m(N,F,H,E){let W={},U=F.attributes,D=0,k=H.getAttributes();for(let C in k)if(k[C].location>=0){let B=U[C];B===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(B=N.instanceColor));let Z={};Z.attribute=B,B&&B.data&&(Z.data=B.data),W[C]=Z,D++}r.attributes=W,r.attributesNum=D,r.index=E}function x(){let N=r.newAttributes;for(let F=0,H=N.length;F<H;F++)N[F]=0}function p(N){g(N,0)}function g(N,F){let H=r.newAttributes,E=r.enabledAttributes,W=r.attributeDivisors;H[N]=1,E[N]===0&&(i.enableVertexAttribArray(N),E[N]=1),W[N]!==F&&(i.vertexAttribDivisor(N,F),W[N]=F)}function y(){let N=r.newAttributes,F=r.enabledAttributes;for(let H=0,E=F.length;H<E;H++)F[H]!==N[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function v(N,F,H,E,W,U,D){D===!0?i.vertexAttribIPointer(N,F,H,W,U):i.vertexAttribPointer(N,F,H,E,W,U)}function b(N,F,H,E){x();let W=E.attributes,U=H.getAttributes(),D=F.defaultAttributeValues;for(let k in U){let C=U[k];if(C.location>=0){let A=W[k];if(A===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(A=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(A=N.instanceColor)),A!==void 0){let B=A.normalized,Z=A.itemSize,ce=e.get(A);if(ce===void 0)continue;let q=ce.buffer,he=ce.type,ne=ce.bytesPerElement,pe=he===i.INT||he===i.UNSIGNED_INT||A.gpuType===Tu;if(A.isInterleavedBufferAttribute){let ae=A.data,we=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Te=A.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let ie=0;ie<C.locationSize;ie++)g(C.location+ie,ae.meshPerAttribute);N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<C.locationSize;ie++)p(C.location+ie);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ie=0;ie<C.locationSize;ie++)v(C.location+ie,Z/C.locationSize,he,B,we*ne,(Te+Z/C.locationSize*ie)*ne,pe)}else{if(A.isInstancedBufferAttribute){for(let ae=0;ae<C.locationSize;ae++)g(C.location+ae,A.meshPerAttribute);N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let ae=0;ae<C.locationSize;ae++)p(C.location+ae);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ae=0;ae<C.locationSize;ae++)v(C.location+ae,Z/C.locationSize,he,B,Z*ne,Z/C.locationSize*ae*ne,pe)}}else if(D!==void 0){let B=D[k];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(C.location,B);break;case 3:i.vertexAttrib3fv(C.location,B);break;case 4:i.vertexAttrib4fv(C.location,B);break;default:i.vertexAttrib1fv(C.location,B)}}}}y()}function M(){P();for(let N in n){let F=n[N];for(let H in F){let E=F[H];for(let W in E){let U=E[W];for(let D in U)u(U[D].object),delete U[D];delete E[W]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let H in F){let E=F[H];for(let W in E){let U=E[W];for(let D in U)u(U[D].object),delete U[D];delete E[W]}}delete n[N.id]}function _(N){for(let F in n){let H=n[F];for(let E in H){let W=H[E];if(W[N.id]===void 0)continue;let U=W[N.id];for(let D in U)u(U[D].object),delete U[D];delete W[N.id]}}}function w(N){for(let F in n){let H=n[F],E=N.isInstancedMesh===!0?N.id:0,W=H[E];if(W!==void 0){for(let U in W){let D=W[U];for(let k in D)u(D[k].object),delete D[k];delete W[U]}delete H[E],Object.keys(H).length===0&&delete n[F]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Wv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Si&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Qn&&_!==ui&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,maxSamples:M,samples:S}}function qv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ui,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,v=y*4,b=g.clippingState||null;l.value=b,b=u(m,f,v,d);for(let M=0;M!==v;++M)b[M]=t[M];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Bl=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ta(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Qr});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=en),new sa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},k0=256,Yv=3,Zv=20,lg=256,cg=16,Kv=3,Jv=new K,jv=new Ue,fh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sa(1,10,null),this._boxMesh=new pt(new ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Jv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(jv));let p=new sa(n,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(k0,nd(e))}_fromTexture(e,t){e.mapping===to||e.mapping===aa?this._setSize(e.image.length===0?k0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=z0(e,!1,!1),n=Math.log2(e)-Yv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=z0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===to||e.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=H0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$v(),this._integrationMaterial=Qv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Kv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(lg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function z0(i,e,t){return new Bl(i,{minFilter:$n,generateMipmaps:e,type:Hi,colorSpace:Xn,depthBuffer:t})}function kl(i,e,t){return new Yn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:gn,blending:Qr,depthTest:!1,depthWrite:!1})}function $v(){return kl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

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
	`)}function Qv(){return kl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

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
	`)}function eb(){return kl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zv}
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
	`)}function H0(){return kl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G0(){return kl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Mu||d===Su)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Bl(m.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Mu||d===Su,x=d===to||d===aa;if(m||x){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new fh(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new fh(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===Mu?f.mapping=to:d===Su&&(f.mapping=aa),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function nb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function ib(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,v=p.count>=65535?ol:rl,b=new v(Math.ceil(y/3)*6,1),M=b.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,P=0;w<y;w+=3){let R=_[w+0],N=_[w+1],F=_[w+2];M[P++]=R,M[P++]=N,M[P++]=N,M[P++]=F,M[P++]=F,M[P++]=R}}else{g=p.version;for(let _=0,w=0;_<y;_+=3){let P=_+0,R=_+1,N=_+2;M[w++]=P,M[w++]=R,M[w++]=R,M[w++]=N,M[w++]=N,M[w++]=P}}b.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,b)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function sb(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function rb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ob(i,e,t){let n=new WeakMap,s=new Nt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*M*4*h),_=new tl(S,b,M,h);_.type=ui,_.needsUpdate=!0;let w=v*4;for(let R=0;R<h;R++){let N=p[R],F=g[R],H=y[R],E=b*M*4*R;for(let W=0;W<N.count;W++){let U=W*w;d===!0&&(s.fromBufferAttribute(N,W),S[E+U+0]=s.x,S[E+U+1]=s.y,S[E+U+2]=s.z,S[E+U+3]=0),m===!0&&(s.fromBufferAttribute(F,W),S[E+U+4]=s.x,S[E+U+5]=s.y,S[E+U+6]=s.z,S[E+U+7]=0),x===!0&&(s.fromBufferAttribute(H,W),S[E+U+8]=s.x,S[E+U+9]=s.y,S[E+U+10]=s.z,S[E+U+11]=H.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new it(b,M)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ab(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var lb={[Uf]:"LINEAR_TONE_MAPPING",[Ff]:"REINHARD_TONE_MAPPING",[Of]:"CINEON_TONE_MAPPING",[Bf]:"ACES_FILMIC_TONE_MAPPING",[zf]:"AGX_TONE_MAPPING",[Hf]:"NEUTRAL_TONE_MAPPING",[kf]:"CUSTOM_TONE_MAPPING"};function cb(i,e,t,n,s,r){let o=new li(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new bt;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let h=new uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pt(u,h),d=new Hs(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,v=[],b=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),l!==null&&l.setSize(M,S);for(let _=0;_<v.length;_++){let w=v[_];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let S=o.width,_=o.height;v.length>0&&a===null&&(a=new li(S,_,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new li(S,_,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Us(S,_),r===!0&&(c.format=Vs,c.type=io)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<v.length;P++){let R=v[P];R.setSize&&R.setSize(S,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,S){if(p||M.toneMapping===us&&v.length===0)return!1;if(y=S,S!==null){let _=S.width,w=S.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=us,!0},this.hasRenderPass=function(){return b},this.end=function(M,S){M.toneMapping=g,p=!0;let _=o,w=a;for(let P=0;P<v.length;P++){let R=v[P];R.enabled!==!1&&(R.render(M,w,_,S),R.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,h.defines={},ft.getTransfer(m)===Dt&&(h.defines.SRGB_TRANSFER="");let P=lb[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(y),M.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var ug=new mn,hg=new Us(1,1),fg=new dl(1),dg=new tl,pg=new ru,mg=new fl,V0=[],W0=[],X0=new Float32Array(16),q0=new Float32Array(9),Y0=new Float32Array(4);function pa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=V0[s];if(r===void 0&&(r=new Float32Array(s),V0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dh(i,e){let t=W0[e];t===void 0&&(t=new Int32Array(e),W0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ub(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Y0.set(n),i.uniformMatrix2fv(this.addr,!1,Y0),_n(t,n)}}function mb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;q0.set(n),i.uniformMatrix3fv(this.addr,!1,q0),_n(t,n)}}function gb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;X0.set(n),i.uniformMatrix4fv(this.addr,!1,X0),_n(t,n)}}function xb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function bb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function ph(i){return i.version===0&&(i.compareFunction=$f,i.needsUpdate=!0),i}function Tb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ph(hg):r=ug,t.setTexture2D(e||r,s)}function Eb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pg,s)}function Ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ph(fg):r=mg,t.setTextureCube(e||r,s)}function Rb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dg,s)}function Cb(i){switch(i){case 5126:return ub;case 35664:return hb;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return xb;case 35667:case 35671:return _b;case 35668:case 35672:return yb;case 35669:case 35673:return vb;case 5125:return bb;case 36294:return Mb;case 36295:return Sb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}function Ib(i,e){i.uniform1fv(this.addr,e)}function Pb(i,e){let t=pa(e,this.size,2);i.uniform2fv(this.addr,t)}function Lb(i,e){let t=pa(e,this.size,3);i.uniform3fv(this.addr,t)}function Nb(i,e){let t=pa(e,this.size,4);i.uniform4fv(this.addr,t)}function Db(i,e){let t=pa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ub(i,e){let t=pa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fb(i,e){let t=pa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ob(i,e){i.uniform1iv(this.addr,e)}function Bb(i,e){i.uniform2iv(this.addr,e)}function kb(i,e){i.uniform3iv(this.addr,e)}function zb(i,e){i.uniform4iv(this.addr,e)}function Hb(i,e){i.uniform1uiv(this.addr,e)}function Gb(i,e){i.uniform2uiv(this.addr,e)}function Vb(i,e){i.uniform3uiv(this.addr,e)}function Wb(i,e){i.uniform4uiv(this.addr,e)}function Xb(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ph(hg):o=ug;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function qb(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pg,r[o])}function Yb(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ph(fg):o=mg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Zb(i,e,t){let n=this.cache,s=e.length,r=dh(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dg,r[o])}function Kb(i){switch(i){case 5126:return Ib;case 35664:return Pb;case 35665:return Lb;case 35666:return Nb;case 35674:return Db;case 35675:return Ub;case 35676:return Fb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return kb;case 35669:case 35673:return zb;case 5125:return Hb;case 36294:return Gb;case 36295:return Vb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return Zb}}var hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}},fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kb(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},cd=/(\w+)(\])?(\[|\.)?/g;function Z0(i,e){i.seq.push(e),i.map[e.id]=e}function Jb(i,e,t){let n=i.name,s=n.length;for(cd.lastIndex=0;;){let r=cd.exec(n),o=cd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Z0(t,c===void 0?new hd(a,i,e):new fd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new dd(a),Z0(t,h)),t=h}}}var fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Jb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function K0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jb=37297,$b=0;function Qb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var J0=new st;function eM(i){ft._getMatrix(J0,ft.workingColorSpace,i);let e=`mat3( ${J0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Qa:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function j0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qb(i.getShaderSource(e),a)}else return r}function tM(i,e){let t=eM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nM={[Uf]:"Linear",[Ff]:"Reinhard",[Of]:"Cineon",[Bf]:"ACESFilmic",[zf]:"AgX",[Hf]:"Neutral",[kf]:"Custom"};function iM(i,e){let t=nM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hh=new K;function sM(){ft.getLuminanceCoefficients(hh);let i=hh.x.toFixed(4),e=hh.y.toFixed(4),t=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ol).join(`
`)}function oM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function aM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ol(i){return i!==""}function $0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(i){return i.replace(lM,cM)}function cM(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(t)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(i){return i.replace(uM,hM)}function hM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var fM={[$r]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function dM(i){return fM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pM={[aa]:"ENVMAP_MODE_REFRACTION"};function mM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gM={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function xM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=mM(t),h=xM(t),f=rM(t),d=oM(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ol).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ol).join(`
`),p.length>0&&(p+=`
`)):(x=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ol).join(`
`),p=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==us?"#define TONE_MAPPING":"",t.toneMapping!==us?ut.tonemapping_pars_fragment:"",t.toneMapping!==us?iM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,tM("linearToOutputTexel",t.outputColorSpace),sM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ol).join(`
`)),o=pd(o),o=$0(o,t),o=Q0(o,t),a=pd(a),a=$0(a,t),a=Q0(a,t),o=eg(o),a=eg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,v=g+p+a,b=K0(s,s.VERTEX_SHADER,y),M=K0(s,s.FRAGMENT_SHADER,v);s.attachShader(m,b),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(M)||"",E=N.trim(),W=F.trim(),U=H.trim(),D=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,M);else{let C=j0(s,b,"vertex"),A=j0(s,M,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+E+`
`+C+`
`+A)}else E!==""?Ke("WebGLProgram: Program Info Log:",E):(W===""||U==="")&&(k=!1);k&&(R.diagnostics={runnable:D,programLog:E,vertexShader:{log:W,prefix:x},fragmentShader:{log:U,prefix:p}})}s.deleteShader(b),s.deleteShader(M),_=new fa(s,m),w=aM(s,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,jb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$b++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=M,this}var yM=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}};function vM(i){return i===gr||i===Nl||i===Dl}function bM(i,e,t,n,s,r){let o=new nl,a=new md,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,P,R,N,F){let H=R.fog,E=N.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||W,U),k=f[_.type],C=n.precision;_.precision!==null&&(C=n.getMaxPrecision(_.precision),C!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",C,"instead."));let A=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,B=A!==void 0?A.length:0,Z=0;E.morphAttributes.position!==void 0&&(Z=1),E.morphAttributes.normal!==void 0&&(Z=2),E.morphAttributes.color!==void 0&&(Z=3);let ce,q,he,ne;if(k){let Ge=ds[k];ce=Ge.vertexShader,q=Ge.fragmentShader}else{ce=_.vertexShader,q=_.fragmentShader;let Ge=a.getVertexShaderStage(_),Ft=a.getFragmentShaderStage(_);a.update(_,Ge,Ft),he=Ge.id,ne=Ft.id}let pe=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),we=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,ie=!!_.map,_e=!!_.matcap,le=!!D,z=le&&D.isPMREMTexture===!0,Q=!!_.aoMap,j=!!_.lightMap,X=!!_.bumpMap&&_.wireframe===!1,G=!!_.normalMap,ee=!!_.displacementMap,se=!!_.emissiveMap,ye=!!_.metalnessMap,Me=!!_.roughnessMap,Se=_.anisotropy>0,O=_.clearcoat>0,Fe=_.diffuseRoughness>0,Ie=_.dispersion>0,Be=_.retroreflectivity>0,xe=_.iridescence>0,ge=_.sheen>0,Ae=_.transmission>0,He=Se&&!!_.anisotropyMap,L=O&&!!_.clearcoatMap,T=O&&!!_.clearcoatNormalMap,J=O&&!!_.clearcoatRoughnessMap,Ee=Fe&&!!_.diffuseRoughnessMap,be=xe&&!!_.iridescenceMap,De=xe&&!!_.iridescenceThicknessMap,Oe=ge&&!!_.sheenColorMap,ue=ge&&!!_.sheenRoughnessMap,me=!!_.specularMap,Re=!!_.specularColorMap,V=!!_.specularIntensityMap,ve=Ae&&!!_.transmissionMap,de=Ae&&!!_.thicknessMap,Ce=!!_.gradientMap,Pe=!!_.alphaMap,Ne=_.alphaTest>0,je=!!_.alphaHash,ct=!!_.extensions,Le=us;_.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Le=i.toneMapping);let et=z?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,at={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:q,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:C,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:we,instancingColor:we&&N.instanceColor!==null,instancingMorph:we&&N.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ie,matcap:_e,envMap:le,envMapMode:le&&D.mapping,envMapPMREM:z,envMapMaxLod:z?et.length-1:null,envMapSize:z?et[0].width:null,aoMap:Q,lightMap:j,bumpMap:X,normalMap:G,displacementMap:ee,emissiveMap:se,normalMapObjectSpace:G&&_.normalMapType===w0,normalMapTangentSpace:G&&_.normalMapType===ha,packedNormalMap:G&&_.normalMapType===ha&&vM(_.normalMap.format),metalnessMap:ye,roughnessMap:Me,anisotropy:Se,anisotropyMap:He,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:Fe,diffuseRoughnessMap:Ee,dispersion:Ie,retroreflection:Be,iridescence:xe,iridescenceMap:be,iridescenceThicknessMap:De,sheen:ge,sheenColorMap:Oe,sheenRoughnessMap:ue,specularMap:me,specularColorMap:Re,specularIntensityMap:V,transmission:Ae,transmissionMap:ve,thicknessMap:de,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===oa&&_.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ne,alphaHash:je,combine:_.combine,mapUv:ie&&d(_.map.channel),aoMapUv:Q&&d(_.aoMap.channel),lightMapUv:j&&d(_.lightMap.channel),bumpMapUv:X&&d(_.bumpMap.channel),normalMapUv:G&&d(_.normalMap.channel),displacementMapUv:ee&&d(_.displacementMap.channel),emissiveMapUv:se&&d(_.emissiveMap.channel),metalnessMapUv:ye&&d(_.metalnessMap.channel),roughnessMapUv:Me&&d(_.roughnessMap.channel),anisotropyMapUv:He&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:be&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:De&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(_.sheenRoughnessMap.channel),specularMapUv:me&&d(_.specularMap.channel),specularColorMapUv:Re&&d(_.specularColorMap.channel),specularIntensityMapUv:V&&d(_.specularIntensityMap.channel),transmissionMapUv:ve&&d(_.transmissionMap.channel),thicknessMapUv:de&&d(_.thicknessMap.channel),alphaMapUv:Pe&&d(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(G||Se),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!E.attributes.uv&&(ie||Pe),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&G===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Z,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:ie&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===Dt,decodeVideoTextureEmissive:se&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===Dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rt,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(w,_),g(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let w=f[_.type],P;if(w){let R=ds[w];P=F0.clone(R.uniforms)}else P=_.uniforms;return P}function v(_,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new _M(i,w,_,s),c.push(P),u.set(w,P)),P}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:S}}function MM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function SM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ig(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,p,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=p,y.group=g),e++,y}function l(f,d,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let v=a(f,d,m,x,p,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):t.push(v)}function c(f,d,m,x,p,g){let y=a(f,d,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||SM),n.length>1&&n.sort(d||ng),s.length>1&&s.sort(d||ng)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function wM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ig,i.set(n,[o])):s>=r.length?(o=new ig,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function TM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Ue};break;case"SpotLight":t={position:new K,direction:new K,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var AM=0;function RM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CM(i){let e=new TM,t=EM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,y=0,v=0,b=0,M=0,S=0,_=0,w=0,P=0,R=0;c.sort(RM);for(let F=0,H=c.length;F<H;F++){let E=c[F],W=E.color,U=E.intensity,D=E.distance,k=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===gr?k=E.shadow.map.texture:k=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=W.r*U,h+=W.g*U,f+=W.b*U;else if(E.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(E.sh.coefficients[C],U);R++}else if(E.isSunLight){let C=e.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let A=E.shadow,B=t.get(E);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=k;let Z=A.getViewportCount();for(let ce=0;ce<Z;ce++)n.sunShadowMatrix[x+ce]=A.getMatrix(ce),n.sunShadowCascade[x+ce]=A._cascadeData[ce];x+=Z,m++}n.sun[d]=C,d++}else if(E.isDirectionalLight){let C=e.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let A=E.shadow,B=t.get(E);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=E.shadow.matrix,M++}n.directional[p]=C,p++}else if(E.isSpotLight){let C=e.get(E);C.position.setFromMatrixPosition(E.matrixWorld),C.color.copy(W).multiplyScalar(U),C.distance=D,C.coneCos=Math.cos(E.angle),C.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),C.decay=E.decay,n.spot[y]=C;let A=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,A.updateMatrices(E),E.castShadow&&P++),n.spotLightMatrix[y]=A.matrix,E.castShadow){let B=t.get(E);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=k,_++}y++}else if(E.isRectAreaLight){let C=e.get(E);C.color.copy(W).multiplyScalar(U),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),n.rectArea[v]=C,v++}else if(E.isPointLight){let C=e.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),C.distance=E.distance,C.decay=E.decay,E.castShadow){let A=E.shadow,B=t.get(E);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,B.shadowCameraNear=A.camera.near,B.shadowCameraFar=A.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=E.shadow.matrix,S++}n.point[g]=C,g++}else if(E.isHemisphereLight){let C=e.get(E);C.skyColor.copy(E.color).multiplyScalar(U),C.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[b]=C,b++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==v||N.hemiLength!==b||N.numSunShadows!==m||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==_||N.numSpotMaps!==w||N.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,N.sunLength=d,N.directionalLength=p,N.pointLength=g,N.spotLength=y,N.rectAreaLength=v,N.hemiLength=b,N.numSunShadows=m,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=_,N.numSpotMaps=w,N.numLightProbes=R,n.version=AM++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let b=c[y];if(b.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function sg(i){let e=new CM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function IM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sg(i),e.set(s,[a])):r>=o.length?(a=new sg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LM=`uniform sampler2D shadow_pass;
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
}`,NM=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],DM=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],rg=new tt,Fl=new K,ud=new K;function UM(i,e,t){let n=new fr,s=new it,r=new it,o=new Nt,a=new hu,l=new fu,c={},u=t.maxTextureSize,h={[cs]:gn,[gn]:cs,[Rt]:Rt},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:PM,fragmentShader:LM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let g=this.type;this.render=function(S,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===jm&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Qr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=g!==this.type;H&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(W=>W.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,W=S.length;E<W;E++){let U=S[E],D=U.shadow;if(D===void 0){Ke("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let k=D.getFrameExtents();s.multiply(k),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,D.mapSize.y=r.y));let C=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=C,D.map===null||H===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ra){if(U.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new li(s.x,s.y,{format:gr,type:Hi,minFilter:en,magFilter:en,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Us(s.x,s.y,ui),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=Ps,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln}else U.isPointLight?(D.map=new Bl(s.x),D.map.depthTexture=new dl(s.x,zi)):(D.map=new li(s.x,s.y),D.map.depthTexture=new Us(s.x,s.y,zi)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=Ps,this.type===$r?(D.map.depthTexture.compareFunction=C?jf:Jf,D.map.depthTexture.minFilter=en,D.map.depthTexture.magFilter=en):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let A=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,w);let B=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let Z=0;Z<A;Z++){let ce=D.getCamera(Z);if(U.isPointLight){let q=D.camera,he=D.matrix,ne=U.distance||q.far;ne!==q.far&&(q.far=ne,q.updateProjectionMatrix()),Fl.setFromMatrixPosition(U.matrixWorld),q.position.copy(Fl),ud.copy(q.position),ud.add(NM[Z]),q.up.copy(DM[Z]),q.lookAt(ud),q.updateMatrixWorld(),he.makeTranslation(-Fl.x,-Fl.y,-Fl.z),rg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(rg,q.coordinateSystem,q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(D.map),i.clear());let q=D.getViewport(Z);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(o)}n=D.getFrustum(Z),b(_,w,ce,U,B,this.type)}D.isPointLightShadow!==!0&&this.type===ra&&y(D,w),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,N)};function y(S,_){let w=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new li(s.x,s.y,{format:gr,type:Hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,w,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,w,d,x,null)}function v(S,_,w,P){let R=null,N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,H=_.uuid,E=c[F];E===void 0&&(E={},c[F]=E);let W=E[H];W===void 0&&(W=R.clone(),E[H]=W,_.addEventListener("dispose",M)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,P===ra?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=w}return R}function b(S,_,w,P,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ra)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let E=e.update(S),W=S.material;if(Array.isArray(W)){let U=E.groups;for(let D=0,k=U.length;D<k;D++){let C=U[D],A=W[C.materialIndex];if(A&&A.visible){let B=v(S,A,P,N);S.onBeforeShadow(i,S,_,w,E,B,C),i.renderBufferDirect(w,null,E,B,S,C),S.onAfterShadow(i,S,_,w,E,B,C)}}}else if(W.visible){let U=v(S,W,P,N);S.onBeforeShadow(i,S,_,w,E,U,null),i.renderBufferDirect(w,null,E,U,S,null),S.onAfterShadow(i,S,_,w,E,U,null)}}let H=S.children;for(let E=0,W=H.length;E<W;E++)b(H[E],_,w,P,R,N)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let P=c[w],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function FM(i,e){function t(){let V=!1,ve=new Nt,de=null,Ce=new Nt(0,0,0,0);return{setMask:function(Pe){de!==Pe&&!V&&(i.colorMask(Pe,Pe,Pe,Pe),de=Pe)},setLocked:function(Pe){V=Pe},setClear:function(Pe,Ne,je,ct,Le){Le===!0&&(Pe*=ct,Ne*=ct,je*=ct),ve.set(Pe,Ne,je,ct),Ce.equals(ve)===!1&&(i.clearColor(Pe,Ne,je,ct),Ce.copy(ve))},reset:function(){V=!1,de=null,Ce.set(-1,0,0,0)}}}function n(){let V=!1,ve=!1,de=null,Ce=null,Pe=null;return{setReversed:function(Ne){if(ve!==Ne){let je=e.get("EXT_clip_control");Ne?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ve=Ne;let ct=Pe;Pe=null,this.setClear(ct)}},getReversed:function(){return ve},setTest:function(Ne){Ne?ae(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Ne){de!==Ne&&!V&&(i.depthMask(Ne),de=Ne)},setFunc:function(Ne){if(ve&&(Ne=D0[Ne]),Ce!==Ne){switch(Ne){case Jc:i.depthFunc(i.NEVER);break;case jc:i.depthFunc(i.ALWAYS);break;case $c:i.depthFunc(i.LESS);break;case Xo:i.depthFunc(i.LEQUAL);break;case Qc:i.depthFunc(i.EQUAL);break;case eu:i.depthFunc(i.GEQUAL);break;case tu:i.depthFunc(i.GREATER);break;case nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Ne}},setLocked:function(Ne){V=Ne},setClear:function(Ne){Pe!==Ne&&(Pe=Ne,ve&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){V=!1,de=null,Ce=null,Pe=null,ve=!1}}}function s(){let V=!1,ve=null,de=null,Ce=null,Pe=null,Ne=null,je=null,ct=null,Le=null;return{setTest:function(et){V||(et?ae(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(et){ve!==et&&!V&&(i.stencilMask(et),ve=et)},setFunc:function(et,at,Ge){(de!==et||Ce!==at||Pe!==Ge)&&(i.stencilFunc(et,at,Ge),de=et,Ce=at,Pe=Ge)},setOp:function(et,at,Ge){(Ne!==et||je!==at||ct!==Ge)&&(i.stencilOp(et,at,Ge),Ne=et,je=at,ct=Ge)},setLocked:function(et){V=et},setClear:function(et){Le!==et&&(i.clearStencil(et),Le=et)},reset:function(){V=!1,ve=null,de=null,Ce=null,Pe=null,Ne=null,je=null,ct=null,Le=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,v=null,b=null,M=null,S=null,_=null,w=new Ue(0,0,0),P=0,R=!1,N=null,F=null,H=null,E=null,W=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(C)[1]),D=k>=1):C.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),D=k>=2);let A=null,B={},Z=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),q=new Nt().fromArray(Z),he=new Nt().fromArray(ce);function ne(V,ve,de,Ce){let Pe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(V,Ne),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<de;je++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ve+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ne}let pe={};pe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Xo),X(!1),G(If),ae(i.CULL_FACE),Q(Qr);function ae(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function we(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Te(V,ve){return f[V]!==ve?(i.bindFramebuffer(V,ve),f[V]=ve,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ve),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function ie(V,ve){let de=m,Ce=!1;if(V){de=d.get(ve),de===void 0&&(de=[],d.set(ve,de));let Pe=V.textures;if(de.length!==Pe.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,je=Pe.length;Ne<je;Ne++)de[Ne]=i.COLOR_ATTACHMENT0+Ne;de.length=Pe.length,Ce=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(de)}function _e(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let le={[eo]:i.FUNC_ADD,[Qm]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};le[t0]=i.MIN,le[n0]=i.MAX;let z={[i0]:i.ZERO,[s0]:i.ONE,[r0]:i.SRC_COLOR,[Nf]:i.SRC_ALPHA,[h0]:i.SRC_ALPHA_SATURATE,[c0]:i.DST_COLOR,[a0]:i.DST_ALPHA,[o0]:i.ONE_MINUS_SRC_COLOR,[Df]:i.ONE_MINUS_SRC_ALPHA,[u0]:i.ONE_MINUS_DST_COLOR,[l0]:i.ONE_MINUS_DST_ALPHA,[f0]:i.CONSTANT_COLOR,[d0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(V,ve,de,Ce,Pe,Ne,je,ct,Le,et){if(V===Qr){p===!0&&(we(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),V!==$m){if(V!==g||et!==R){if((y!==eo||M!==eo)&&(i.blendEquation(i.FUNC_ADD),y=eo,M=eo),et)switch(V){case oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFunc(i.ONE,i.ONE);break;case Pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",V);break}else switch(V){case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pf:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",V);break}v=null,b=null,S=null,_=null,w.set(0,0,0),P=0,g=V,R=et}return}Pe=Pe||ve,Ne=Ne||de,je=je||Ce,(ve!==y||Pe!==M)&&(i.blendEquationSeparate(le[ve],le[Pe]),y=ve,M=Pe),(de!==v||Ce!==b||Ne!==S||je!==_)&&(i.blendFuncSeparate(z[de],z[Ce],z[Ne],z[je]),v=de,b=Ce,S=Ne,_=je),(ct.equals(w)===!1||Le!==P)&&(i.blendColor(ct.r,ct.g,ct.b,Le),w.copy(ct),P=Le),g=V,R=!1}function j(V,ve){V.side===Rt?we(i.CULL_FACE):ae(i.CULL_FACE);let de=V.side===gn;ve&&(de=!de),X(de),V.blending===oa&&V.transparent===!1?Q(Qr):Q(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ce=V.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),se(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(V){N!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),N=V)}function G(V){V!==Km?(ae(i.CULL_FACE),V!==F&&(V===If?i.cullFace(i.BACK):V===Jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),F=V}function ee(V){V!==H&&(D&&i.lineWidth(V),H=V)}function se(V,ve,de){V?(ae(i.POLYGON_OFFSET_FILL),(E!==ve||W!==de)&&(E=ve,W=de,o.getReversed()&&(ve=-ve,de=-de),i.polygonOffset(ve,de))):we(i.POLYGON_OFFSET_FILL)}function ye(V){V?ae(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Me(V){V===void 0&&(V=i.TEXTURE0+U-1),A!==V&&(i.activeTexture(V),A=V)}function Se(V,ve,de){de===void 0&&(A===null?de=i.TEXTURE0+U-1:de=A);let Ce=B[de];Ce===void 0&&(Ce={type:void 0,texture:void 0},B[de]=Ce),(Ce.type!==V||Ce.texture!==ve)&&(A!==de&&(i.activeTexture(de),A=de),i.bindTexture(V,ve||pe[V]),Ce.type=V,Ce.texture=ve)}function O(){let V=B[A];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Be(){try{i.texSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function xe(){try{i.texSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function He(){try{i.texStorage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function L(){try{i.texStorage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function T(){try{i.texImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function J(){try{i.texImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ee(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function be(V,ve){h[V]!==ve&&(i.pixelStorei(V,ve),h[V]=ve)}function De(V){q.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),q.copy(V))}function Oe(V){he.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),he.copy(V))}function ue(V,ve){let de=c.get(ve);de===void 0&&(de=new WeakMap,c.set(ve,de));let Ce=de.get(V);Ce===void 0&&(Ce=i.getUniformBlockIndex(ve,V.name),i.uniformBlockBinding(ve,Ce,Ce),de.set(V,Ce))}function me(V,ve,de){let Pe=c.get(ve).get(V);l[Pe]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,de),l[Pe]=de)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},A=null,B={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,v=null,b=null,M=null,S=null,_=null,w=new Ue(0,0,0),P=0,R=!1,N=null,F=null,H=null,E=null,W=null,q.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:we,bindFramebuffer:Te,drawBuffers:ie,useProgram:_e,setBlending:Q,setMaterial:j,setFlipSided:X,setCullFace:G,setLineWidth:ee,setPolygonOffset:se,setScissorTest:ye,activeTexture:Me,bindTexture:Se,unbindTexture:O,compressedTexImage2D:Fe,compressedTexImage3D:Ie,texImage2D:T,texImage3D:J,pixelStorei:be,getParameter:Ee,updateUBOMapping:ue,uniformBlockBinding:me,texStorage2D:He,texStorage3D:L,texSubImage2D:Be,texSubImage3D:xe,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ae,scissor:De,viewport:Oe,reset:Re}}function OM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return p?new OffscreenCanvas(L,T):Zo("canvas")}function y(L,T,J){let Ee=1,be=He(L);if((be.width>J||be.height>J)&&(Ee=J/Math.max(be.width,be.height)),Ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let De=Math.floor(Ee*be.width),Oe=Math.floor(Ee*be.height);f===void 0&&(f=g(De,Oe));let ue=T?g(De,Oe):f;return ue.width=De,ue.height=Oe,ue.getContext("2d").drawImage(L,0,0,De,Oe),Ke("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+De+"x"+Oe+")."),ue}else return"data"in L&&Ke("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),L;return L}function v(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,T,J,Ee,be,De=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Oe;Ee&&(Oe=e.get("EXT_texture_norm16"),Oe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8),J===i.UNSIGNED_SHORT&&Oe&&(ue=Oe.R16_EXT),J===i.SHORT&&Oe&&(ue=Oe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8),J===i.UNSIGNED_SHORT&&Oe&&(ue=Oe.RG16_EXT),J===i.SHORT&&Oe&&(ue=Oe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Oe&&(ue=Oe.RGB16_EXT),J===i.SHORT&&Oe&&(ue=Oe.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){let me=De?Qa:ft.getTransfer(be);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=me===Dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Oe&&(ue=Oe.RGBA16_EXT),J===i.SHORT&&Oe&&(ue=Oe.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(L,T){let J;return L?T===null||T===zi||T===io?J=i.DEPTH24_STENCIL8:T===ui?J=i.DEPTH32F_STENCIL8:T===ca&&(J=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zi||T===io?J=i.DEPTH_COMPONENT24:T===ui?J=i.DEPTH_COMPONENT32F:T===ca&&(J=i.DEPTH_COMPONENT16),J}function w(L,T){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){let T=new WeakRef(L);n.get(L).__ref=T,m.add(T),x.register(L,T,T)}function R(L){let T=n.get(L).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function N(L){H(L.target)}function F(L){E(L.target)}function H(L){L.removeEventListener("dispose",N),R(L),U(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function E(L){L.removeEventListener("dispose",F),R(L),k(L)}function W(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?E(T):H(T))}m.clear(),h.clear()}function U(L){let T=n.get(L);if(T.__webglInit===void 0)return;let J=L.source,Ee=d.get(J);if(Ee){let be=Ee[T.__cacheKey];be.usedTimes--,be.usedTimes===0&&D(L),Object.keys(Ee).length===0&&d.delete(J)}n.remove(L)}function D(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let J=L.source,Ee=d.get(J);delete Ee[T.__cacheKey],o.memory.textures--}function k(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&H(J),L.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(T.__webglFramebuffer[be]))for(let De=0;De<T.__webglFramebuffer[be].length;De++)i.deleteFramebuffer(T.__webglFramebuffer[be][De]);else i.deleteFramebuffer(T.__webglFramebuffer[be]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[be])}else{if(Array.isArray(T.__webglFramebuffer))for(let be=0;be<T.__webglFramebuffer.length;be++)i.deleteFramebuffer(T.__webglFramebuffer[be]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let be=0;be<T.__webglColorRenderbuffer.length;be++)T.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[be]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Ee=L.textures;for(let be=0,De=Ee.length;be<De;be++){let Oe=n.get(Ee[be]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),o.memory.textures--),n.remove(Ee[be])}n.remove(L)}let C=0;function A(){C=0}function B(){return C}function Z(L){C=L}function ce(){let L=C;return L>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function q(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function he(L,T){let J=n.get(L);if(L.isVideoTexture&&ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let Ee=L.image;if(Ee===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{j(J,L,T);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function ne(L,T){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){j(J,L,T);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function pe(L,T){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){j(J,L,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function ae(L,T){let J=n.get(L);if(L.version>0&&J.__version!==L.version){X(J,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let we={[Fi]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},Te={[ln]:i.NEAREST,[wu]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},ie={[E0]:i.NEVER,[$f]:i.ALWAYS,[A0]:i.LESS,[Jf]:i.LEQUAL,[R0]:i.EQUAL,[jf]:i.GEQUAL,[C0]:i.GREATER,[I0]:i.NOTEQUAL};function _e(L,T){if(T.type===ui&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===la||T.magFilter===no||T.magFilter===$n||T.minFilter===en||T.minFilter===la||T.minFilter===no||T.minFilter===$n)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,we[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,we[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,we[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Te[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Te[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==no&&T.minFilter!==$n||T.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function le(L,T){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",N),P(T));let Ee=T.source,be=d.get(Ee);be===void 0&&(be={},d.set(Ee,be));let De=q(T);if(De!==L.__cacheKey){be[De]===void 0&&(be[De]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),be[De].usedTimes++;let Oe=be[L.__cacheKey];Oe!==void 0&&(be[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&D(T)),L.__cacheKey=De,L.__webglTexture=be[De].texture}return J}function z(L,T,J){return Math.floor(Math.floor(L/J)/T)}function Q(L,T,J,Ee){let De=L.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,Ee,T.data);else{De.sort((V,ve)=>V.start-ve.start);let Oe=0;for(let V=1;V<De.length;V++){let ve=De[Oe],de=De[V],Ce=ve.start+ve.count,Pe=z(de.start,T.width,4),Ne=z(ve.start,T.width,4);de.start<=Ce+1&&Pe===Ne&&z(de.start+de.count-1,T.width,4)===Pe?ve.count=Math.max(ve.count,de.start+de.count-ve.start):(++Oe,De[Oe]=de)}De.length=Oe+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let V=0,ve=De.length;V<ve;V++){let de=De[V],Ce=Math.floor(de.start/4),Pe=Math.ceil(de.count/4),Ne=Ce%T.width,je=Math.floor(Ce/T.width),ct=Pe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Ne,je,ct,Le,J,Ee,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function j(L,T,J){let Ee=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ee=i.TEXTURE_3D);let be=le(L,T),De=T.source;t.bindTexture(Ee,L.__webglTexture,i.TEXTURE0+J);let Oe=n.get(De);if(De.version!==Oe.__version||be===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Le=ft.getPrimaries(ft.workingColorSpace),et=T.colorSpace===Ws?null:ft.getPrimaries(T.colorSpace),at=T.colorSpace===Ws||Le===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let me=y(T.image,!1,s.maxTextureSize);me=Ae(T,me);let Re=r.convert(T.format,T.colorSpace),V=r.convert(T.type),ve=S(T.internalFormat,Re,V,T.normalized,T.colorSpace,T.isVideoTexture);_e(Ee,T);let de,Ce=T.mipmaps,Pe=T.isVideoTexture!==!0,Ne=Oe.__version===void 0||be===!0,je=De.dataReady,ct=w(T,me);if(T.isDepthTexture)ve=_(T.format===Vs,T.type),Ne&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,ve,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ve,me.width,me.height,0,Re,V,null));else if(T.isDataTexture)if(Ce.length>0){Pe&&Ne&&t.texStorage2D(i.TEXTURE_2D,ct,ve,Ce[0].width,Ce[0].height);for(let Le=0,et=Ce.length;Le<et;Le++)de=Ce[Le],Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,de.width,de.height,Re,V,de.data):t.texImage2D(i.TEXTURE_2D,Le,ve,de.width,de.height,0,Re,V,de.data);T.generateMipmaps=!1}else Pe?(Ne&&t.texStorage2D(i.TEXTURE_2D,ct,ve,me.width,me.height),je&&Q(T,me,Re,V)):t.texImage2D(i.TEXTURE_2D,0,ve,me.width,me.height,0,Re,V,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Pe&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,ve,Ce[0].width,Ce[0].height,me.depth);for(let Le=0,et=Ce.length;Le<et;Le++)if(de=Ce[Le],T.format!==Si)if(Re!==null)if(Pe){if(je)if(T.layerUpdates.size>0){let at=ld(de.width,de.height,T.format,T.type);for(let Ge of T.layerUpdates){let Ft=de.data.subarray(Ge*at/de.data.BYTES_PER_ELEMENT,(Ge+1)*at/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Ge,de.width,de.height,1,Re,Ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,de.width,de.height,me.depth,Re,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ve,de.width,de.height,me.depth,0,de.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,de.width,de.height,me.depth,Re,V,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ve,de.width,de.height,me.depth,0,Re,V,de.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Pe&&Ne&&t.texStorage2D(i.TEXTURE_2D,ct,ve,Ce[0].width,Ce[0].height);for(let Le=0,et=Ce.length;Le<et;Le++)de=Ce[Le],T.format!==Si?Re!==null?Pe?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ve,de.width,de.height,0,de.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,de.width,de.height,Re,V,de.data):t.texImage2D(i.TEXTURE_2D,Le,ve,de.width,de.height,0,Re,V,de.data)}else if(T.isDataArrayTexture)if(Pe){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,ve,me.width,me.height,me.depth),je)if(T.layerUpdates.size>0){let Le=ld(me.width,me.height,T.format,T.type);for(let et of T.layerUpdates){let at=me.data.subarray(et*Le/me.data.BYTES_PER_ELEMENT,(et+1)*Le/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,me.width,me.height,1,Re,V,at)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Re,V,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,me.width,me.height,me.depth,0,Re,V,me.data);else if(T.isData3DTexture)Pe?(Ne&&t.texStorage3D(i.TEXTURE_3D,ct,ve,me.width,me.height,me.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Re,V,me.data)):t.texImage3D(i.TEXTURE_3D,0,ve,me.width,me.height,me.depth,0,Re,V,me.data);else if(T.isFramebufferTexture){if(Ne)if(Pe)t.texStorage2D(i.TEXTURE_2D,ct,ve,me.width,me.height);else{let Le=me.width,et=me.height;for(let at=0;at<ct;at++)t.texImage2D(i.TEXTURE_2D,at,ve,Le,et,0,Re,V,null),Le>>=1,et>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Le=i.canvas;if(Le.hasAttribute("layoutsubtree")||Le.setAttribute("layoutsubtree","true"),me.parentNode!==Le){Le.appendChild(me),h.add(T),Le.onpaint=et=>{let at=et.changedElements;for(let Ge of h)at.includes(Ge.image)&&(Ge.needsUpdate=!0)},Le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,me);else{let at=i.RGBA,Ge=i.RGBA,Ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,at,Ge,Ft,me)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Pe&&Ne){let Le=He(Ce[0]);t.texStorage2D(i.TEXTURE_2D,ct,ve,Le.width,Le.height)}for(let Le=0,et=Ce.length;Le<et;Le++)de=Ce[Le],Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Re,V,de):t.texImage2D(i.TEXTURE_2D,Le,ve,Re,V,de);T.generateMipmaps=!1}else if(Pe){if(Ne){let Le=He(me);t.texStorage2D(i.TEXTURE_2D,ct,ve,Le.width,Le.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,V,me)}else t.texImage2D(i.TEXTURE_2D,0,ve,Re,V,me);v(T)&&T.mipmapsAutoUpdate===!0&&b(Ee),Oe.__version=De.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function X(L,T,J){if(T.image.length!==6)return;let Ee=le(L,T),be=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let De=n.get(be);if(be.version!==De.__version||Ee===!0){t.activeTexture(i.TEXTURE0+J);let Oe=ft.getPrimaries(ft.workingColorSpace),ue=T.colorSpace===Ws?null:ft.getPrimaries(T.colorSpace),me=T.colorSpace===Ws||Oe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,V=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let Ge=0;Ge<6;Ge++)!Re&&!V?ve[Ge]=y(T.image[Ge],!0,s.maxCubemapSize):ve[Ge]=V?T.image[Ge].image:T.image[Ge],ve[Ge]=Ae(T,ve[Ge]);let de=ve[0],Ce=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),Ne=S(T.internalFormat,Ce,Pe,T.normalized,T.colorSpace),je=T.isVideoTexture!==!0,ct=De.__version===void 0||Ee===!0,Le=be.dataReady,et=w(T,de);_e(i.TEXTURE_CUBE_MAP,T);let at;if(T.isDepthTexture){if(Ne=_(T.format===Vs,T.type),ct)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,de.width,de.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ne,de.width,de.height,0,Ce,Pe,null)}else if(Re){je&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Ne,de.width,de.height);for(let Ge=0;Ge<6;Ge++){at=ve[Ge].mipmaps;for(let Ft=0;Ft<at.length;Ft++){let vn=at[Ft];T.format!==Si?Ce!==null?je?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,0,0,vn.width,vn.height,Ce,vn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,Ne,vn.width,vn.height,0,vn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,0,0,vn.width,vn.height,Ce,Pe,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,Ne,vn.width,vn.height,0,Ce,Pe,vn.data)}}}else{if(at=T.mipmaps,je&&ct){at.length>0&&et++;let Ge=He(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Ne,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(V){je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,ve[Ge].width,ve[Ge].height,Ce,Pe,ve[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ne,ve[Ge].width,ve[Ge].height,0,Ce,Pe,ve[Ge].data);for(let Ft=0;Ft<at.length;Ft++){let nr=at[Ft].image[Ge].image;je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,0,0,nr.width,nr.height,Ce,Pe,nr.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,Ne,nr.width,nr.height,0,Ce,Pe,nr.data)}}else{je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ce,Pe,ve[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ne,Ce,Pe,ve[Ge]);for(let Ft=0;Ft<at.length;Ft++){let vn=at[Ft];je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,0,0,Ce,Pe,vn.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,Ne,Ce,Pe,vn.image[Ge])}}}v(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),De.__version=be.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function G(L,T,J,Ee,be,De){let Oe=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),me=S(J.internalFormat,Oe,ue,J.normalized,J.colorSpace),Re=n.get(T),V=n.get(J);if(V.__renderTarget=T,!Re.__hasExternalTextures){let ve=Math.max(1,T.width>>De),de=Math.max(1,T.height>>De);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,De,me,ve,de,T.depth,0,Oe,ue,null):t.texImage2D(be,De,me,ve,de,0,Oe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,be,V.__webglTexture,0,Be(T)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,be,V.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(L,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let Ee=T.depthTexture,be=Ee&&Ee.isDepthTexture?Ee.type:null,De=_(T.stencilBuffer,be),Oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),De,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),De,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,De,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,L)}else{let Ee=T.textures;for(let be=0;be<Ee.length;be++){let De=Ee[be],Oe=r.convert(De.format,De.colorSpace),ue=r.convert(De.type),me=S(De.internalFormat,Oe,ue,De.normalized,De.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),me,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,me,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(L,T,J){let Ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let be=n.get(T.depthTexture);be.__renderTarget=T;let De=Ee?T.depthTexture.image[0]:T.depthTexture.image;(!be.__webglTexture||De.width!==T.width||De.height!==T.height)&&(De.width=T.width,De.height=T.height,T.depthTexture.needsUpdate=!0),Ee?ae(T.depthTexture,0):he(T.depthTexture,0);let Oe=be.__webglTexture,ue=Be(T),me=Ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Re=T.depthTexture.format===Vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ps)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,me,Oe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,me,Oe,0);else if(T.depthTexture.format===Vs)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,me,Oe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,me,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(L){let T=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Ee=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ee){let be=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ee.removeEventListener("dispose",be)};Ee.addEventListener("dispose",be),T.__depthDisposeCallback=be}T.__boundDepthTexture=Ee}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let Ee=0;Ee<6;Ee++)se(T.__webglFramebuffer[Ee],L,Ee);else L.texture.mipmaps.length>0?se(T.__webglFramebuffer[0],L,0):se(T.__webglFramebuffer,L,0);else if(J){T.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Ee]),T.__webglDepthbuffer[Ee]===void 0)T.__webglDepthbuffer[Ee]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[Ee],L,!1);else{let be=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=T.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,De)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,L,!1);else{let be=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(L,T,J){let Ee=n.get(L);T!==void 0&&G(Ee.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ye(L)}function Se(L){let T=L.texture,J=n.get(L),Ee=n.get(T);L.addEventListener("dispose",F),P(L);let be=L.textures,De=L.isWebGLCubeRenderTarget===!0,Oe=be.length>1;if(Oe||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=T.version,o.memory.textures++),De){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let me=0;me<T.mipmaps.length;me++)J.__webglFramebuffer[ue][me]=i.createFramebuffer()}else J.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)J.__webglFramebuffer[ue]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ue=0,me=be.length;ue<me;ue++){let Re=n.get(be[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&xe(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ue=0;ue<be.length;ue++){let me=be[ue];J.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ue]);let Re=r.convert(me.format,me.colorSpace),V=r.convert(me.type),ve=S(me.internalFormat,Re,V,me.normalized,me.colorSpace,L.isXRRenderTarget===!0),de=Be(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ve,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,J.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),_e(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)G(J.__webglFramebuffer[ue][me],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else G(J.__webglFramebuffer[ue],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);v(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let ue=0,me=be.length;ue<me;ue++){let Re=be[ue],V=n.get(Re),ve=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,V.__webglTexture),_e(ve,Re),G(J.__webglFramebuffer,L,Re,i.COLOR_ATTACHMENT0+ue,ve,0),v(Re)&&b(ve)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ee.__webglTexture),_e(ue,T),T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)G(J.__webglFramebuffer[me],L,T,i.COLOR_ATTACHMENT0,ue,me);else G(J.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ue,0);v(T)?b(ue):T.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ye(L)}function O(L){let T=L.textures;for(let J=0,Ee=T.length;J<Ee;J++){let be=T[J];if(v(be)&&be.mipmapsAutoUpdate===!0){let De=M(L),Oe=n.get(be).__webglTexture;t.bindTexture(De,Oe),b(De),t.unbindTexture()}}}let Fe=[];function Ie(L){if(L.samples>0){if(xe(L)===!1){let T=L.textures,J=L.width,Ee=L.height,be=i.COLOR_BUFFER_BIT,De=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(L),ue=T.length>1;if(ue)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Re]);let V=n.get(T[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,J,Ee,0,0,J,Ee,be,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Fe.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Re]);let V=n.get(T[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Be(L){return Math.min(s.maxSamples,L.samples)}function xe(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ge(L){let T=o.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function Ae(L,T){let J=L.colorSpace,Ee=L.format,be=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==Xn&&J!==Ws&&(ft.getTransfer(J)===Dt?(Ee!==Si||be!==Qn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",J)),T}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=A,this.getTextureUnits=B,this.setTextureUnits=Z,this.setTexture2D=he,this.setTexture2DArray=ne,this.setTexture3D=pe,this.setTextureCube=ae,this.rebindTextures=Me,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=G,this.useMultisampledRTT=xe,this.dispose=W}function BM(i,e){function t(n,s=Ws){let r,o=ft.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Au)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vf)return i.BYTE;if(n===Wf)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Tu)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Yf)return i.ALPHA;if(n===Zf)return i.RGB;if(n===Si)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Vs)return i.DEPTH_STENCIL;if(n===Ru)return i.RED;if(n===Cu)return i.RED_INTEGER;if(n===gr)return i.RG;if(n===Iu)return i.RG_INTEGER;if(n===Pu)return i.RGBA_INTEGER;if(n===Cl||n===Il||n===Pl||n===Ll)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lu||n===Nu||n===Du||n===Uu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Du)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fu||n===Ou||n===Bu||n===ku||n===zu||n===Nl||n===Hu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fu||n===Ou)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ku)return r.COMPRESSED_R11_EAC;if(n===zu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nl)return r.COMPRESSED_RG11_EAC;if(n===Hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===Yu||n===Zu||n===Ku||n===Ju||n===ju||n===$u||n===Qu||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ku)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ju)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ju)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$u)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nh||n===ih||n===sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nh)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===oh||n===Dl||n===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:kM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new xd,g={},y=t.getContextAttributes(),v=null,b=null,M=[],S=[],_=new it,w=null,P=null,R=new pn;R.viewport=new Nt;let N=new pn;N.viewport=new Nt;let F=[R,N],H=new yu,E=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let he=M[q];return he===void 0&&(he=new jo,M[q]=he),he.getTargetRaySpace()},this.getControllerGrip=function(q){let he=M[q];return he===void 0&&(he=new jo,M[q]=he),he.getGripSpace()},this.getHand=function(q){let he=M[q];return he===void 0&&(he=new jo,M[q]=he),he.getHandSpace()};function U(q){let he=S.indexOf(q.inputSource);if(he===-1)return;let ne=M[he];ne!==void 0&&(ne.update(q.inputSource,q.frame,c||o),ne.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let q=0;q<M.length;q++){let he=S[q];he!==null&&(S[q]=null,M[q].disconnect(he))}E=null,W=null,p.reset();for(let q in g)delete g[q];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,b=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,pe=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Vs:Ps,pe=y.stencil?io:zi);let we={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new li(f.textureWidth,f.textureHeight,{format:Si,type:Qn,depthTexture:new Us(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new li(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(q){for(let he=0;he<q.removed.length;he++){let ne=q.removed[he],pe=S.indexOf(ne);pe>=0&&(S[pe]=null,M[pe].disconnect(ne))}for(let he=0;he<q.added.length;he++){let ne=q.added[he],pe=S.indexOf(ne);if(pe===-1){for(let we=0;we<M.length;we++)if(we>=S.length){S.push(ne),pe=we;break}else if(S[we]===null){S[we]=ne,pe=we;break}if(pe===-1)break}let ae=M[pe];ae&&ae.connect(ne)}}function C(q,he){he===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(he.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let he=q.near,ne=q.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),H.near=N.near=R.near=he,H.far=N.far=R.far=ne,(E!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),E=H.near,W=H.far),H.layers.mask=q.layers.mask|6,R.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let pe=q.parent,ae=H.cameras;C(H,pe);for(let we=0;we<ae.length;we++)C(ae[we],pe);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),A(q,H,pe)};function A(q,he,ne){ne===null?q.matrix.copy(he.matrixWorld):(q.matrix.copy(ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(he.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(he.projectionMatrix),q.projectionMatrixInverse.copy(he.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(q){return g[q]};let B=null;function Z(q,he){if(u=he.getViewerPose(c||o),m=he,u!==null){let ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let pe=!1;ne.length!==H.cameras.length&&(H.cameras.length=0,pe=!0);for(let ie=0;ie<ne.length;ie++){let _e=ne[ie],le=null;if(d!==null)le=d.getViewport(_e);else{let Q=h.getViewSubImage(f,_e);le=Q.viewport,ie===0&&(e.setRenderTargetTextures(b,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(b))}let z=F[ie];z===void 0&&(z=new pn,z.layers.enable(ie),z.viewport=new Nt,F[ie]=z),z.matrix.fromArray(_e.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(_e.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(le.x,le.y,le.width,le.height),ie===0&&(H.matrix.copy(z.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),pe===!0&&H.cameras.push(z)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let ie=h.getDepthInformation(ne[0]);ie&&ie.isValid&&ie.texture&&p.init(ie,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let ie=0;ie<ne.length;ie++){let _e=ne[ie].camera;if(_e){let le=g[_e];le||(le=new pl,g[_e]=le);let z=h.getCameraImage(_e);le.sourceTexture=z}}}}for(let ne=0;ne<M.length;ne++){let pe=S[ne],ae=M[ne];pe!==null&&ae!==void 0&&ae.update(pe,he,c||o)}B&&B(q,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}let ce=new og;ce.setAnimationLoop(Z),this.setAnimationLoop=function(q){B=q},this.dispose=function(){}}},HM=new tt,gg=new st;gg.set(-1,0,0,0,1,0,0,0,1);function GM(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,rd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,v,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,b=y.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(HM.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VM(i,e,t,n){let s={},r={};function o(y,v){let b=v.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,v){let b=s[y.id];b===void 0&&(m(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",p));let M=v.program;n.updateUBOMapping(y,M);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=i.createBuffer(),b=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],b=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,_=b.length;S<_;S++){let w=b[S];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)u(w[P],S,P,M);else u(w,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,b,M){if(f(y,v,b,M)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){let R=_[P],N=x(R,!0);h(R,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function h(y,v,b){typeof y=="number"||typeof y=="boolean"?v[b]=y:y.isMatrix3?(v[b]=y.elements[0],v[b+1]=y.elements[1],v[b+2]=y.elements[2],v[b+3]=0,v[b+4]=y.elements[3],v[b+5]=y.elements[4],v[b+6]=y.elements[5],v[b+7]=0,v[b+8]=y.elements[6],v[b+9]=y.elements[7],v[b+10]=y.elements[8],v[b+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-b),b):y.toArray(v,b)}function f(y,v,b,M){let S=y.value,_=v+"_"+b;if(Array.isArray(S)){M[_]===void 0&&(M[_]=[]);let w=M[_],P=!1;for(let R=0;R<S.length;R++)d(S[R],w,R)===!0&&(P=!0);return P}return d(S,M,_)}function d(y,v,b){if(v[b]===void 0)return typeof y=="number"||typeof y=="boolean"?v[b]=y:ArrayBuffer.isView(y)?v[b]=y.slice():v[b]=y.clone(),!0;{let M=v[b];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return v[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function m(y){let v=y.uniforms,b=0,M=16;for(let _=0,w=v.length;_<w;_++){let P=Array.isArray(v[_])?v[_]:[v[_]];for(let R=0,N=P.length;R<N;R++){let F=P[R],H=Array.isArray(F.value)?F.value:[F.value],E=Array.isArray(v[_])||Array.isArray(F.value),W=b;for(let D=0,k=H.length;D<k;D++){let C=H[D],A=x(C,E),B=b%M,Z=B%A.boundary,ce=B+Z;b+=Z,ce!==0&&M-ce<A.storage&&(b+=M-ce),D===0&&(W=b),b+=A.storage}let U=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new U((b-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let S=b%M;return S>0&&(b+=M-S),y.__size=b,y.__cache={},this}function x(y,v){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let v=y.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var WM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function XM(){return fs===null&&(fs=new Ns(WM,16,16,gr,Hi),fs.name="DFG_LUT",fs.minFilter=en,fs.magFilter=en,fs.wrapS=vi,fs.wrapT=vi,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var da=class{constructor(e={}){let{canvas:t=P0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([Pu,Iu,Cu]),g=new Set([Qn,zi,ca,io,Eu,Au]),y=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,S=null,_=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,H=null,E=null,W=null;this._outputColorSpace=rn;let U=0,D=0,k=null,C=-1,A=null,B=new Nt,Z=new Nt,ce=null,q=new Ue(0),he=0,ne=t.width,pe=t.height,ae=1,we=null,Te=null,ie=new Nt(0,0,ne,pe),_e=new Nt(0,0,ne,pe),le=!1,z=new fr,Q=new ou,j=!1,X=!1,G=new tt,ee=new K,se=new Nt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Se(){return k===null?ae:1}let O=n;function Fe(I,Y){return t.getContext(I,Y)}let Ie,Be,xe,ge,Ae,He,L,T,J,Ee,be,De,Oe,ue,me,Re,V,ve,de,Ce,Pe,Ne,je;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),O===null){let Y="webgl2";if(O=Fe(Y,I),O===null)throw Fe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(I){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),nt("WebGLRenderer: "+I.message),I}function ct(){Ie=new nb(O),Ie.init(),Pe=new BM(O,Ie),Be=new Xv(O,Ie,e,Pe),xe=new FM(O,Ie),Be.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),H=O.createFramebuffer(),E=O.createFramebuffer(),W=O.createFramebuffer(),ge=new rb(O),Ae=new MM,He=new OM(O,Ie,xe,Ae,Be,Pe,ge),L=new tb(R),T=new a1(O),Ne=new Vv(O,T),J=new ib(O,T,ge,Ne),Ee=new ab(O,J,T,Ne,ge),ve=new ob(O,Be,He),me=new qv(Ae),be=new bM(R,L,Ie,Be,Ne,me),De=new GM(R,Ae),Oe=new wM,ue=new IM(Ie),V=new Gv(R,L,xe,Ee,m,l),Re=new UM(R,Ee,Be),je=new VM(O,ge,Be,xe),de=new Wv(O,Ie,ge),Ce=new sb(O,Ie,ge),ge.programs=be.programs,R.capabilities=Be,R.extensions=Ie,R.properties=Ae,R.renderLists=Oe,R.shadowMap=Re,R.state=xe,R.info=ge}x!==Qn&&(P=new cb(x,t.width,t.height,a,s,r));let Le=new _d(R,O);this.xr=Le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=Ie.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ie.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(I){I!==void 0&&(ae=I,this.setSize(ne,pe,!1))},this.getSize=function(I){return I.set(ne,pe)},this.setSize=function(I,Y,fe=!0){if(Le.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=I,pe=Y,t.width=Math.floor(I*ae),t.height=Math.floor(Y*ae),fe===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(ne*ae,pe*ae).floor()},this.setDrawingBufferSize=function(I,Y,fe){ne=I,pe=Y,ae=fe,t.width=Math.floor(I*fe),t.height=Math.floor(Y*fe),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(x===Qn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(ie)},this.setViewport=function(I,Y,fe,re){I.isVector4?ie.set(I.x,I.y,I.z,I.w):ie.set(I,Y,fe,re),xe.viewport(B.copy(ie).multiplyScalar(Se()).round())},this.getScissor=function(I){return I.copy(_e)},this.setScissor=function(I,Y,fe,re){I.isVector4?_e.set(I.x,I.y,I.z,I.w):_e.set(I,Y,fe,re),xe.scissor(Z.copy(_e).multiplyScalar(Se()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(I){xe.setScissorTest(le=I)},this.setOpaqueSort=function(I){we=I},this.setTransparentSort=function(I){Te=I},this.getClearColor=function(I){return I.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,fe=!0){let re=0;if(I){let oe=!1;if(k!==null){let ze=k.texture.format;oe=p.has(ze)}if(oe){let ze=k.texture.type,Xe=g.has(ze),ke=V.getClearColor(),We=V.getClearAlpha(),Ze=ke.r,ot=ke.g,xt=ke.b;Xe?(y[0]=Ze,y[1]=ot,y[2]=xt,y[3]=We,O.clearBufferuiv(O.COLOR,0,y)):(v[0]=Ze,v[1]=ot,v[2]=xt,v[3]=We,O.clearBufferiv(O.COLOR,0,v))}else re|=O.COLOR_BUFFER_BIT}Y&&(re|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&O.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),V.dispose(),Oe.dispose(),ue.dispose(),He.dispose(),Ae.dispose(),L.dispose(),Ee.dispose(),J.dispose(),Ne.dispose(),je.dispose(),be.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Qp),Le.removeEventListener("sessionend",em),Nr.stop()};function et(I){I.preventDefault(),el("WebGLRenderer: Context Lost."),N=!0}function at(){el("WebGLRenderer: Context Restored."),N=!1;let I=ge.autoReset,Y=Re.enabled,fe=Re.autoUpdate,re=Re.needsUpdate,oe=Re.type;ct(),ge.autoReset=I,Re.enabled=Y,Re.autoUpdate=fe,Re.needsUpdate=re,Re.type=oe}function Ge(I){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ft(I){let Y=I.target;Y.removeEventListener("dispose",Ft),vn(Y)}function vn(I){nr(I),Ae.remove(I)}function nr(I){let Y=Ae.get(I).programs;Y!==void 0&&(Y.forEach(function(fe){be.releaseProgram(fe)}),I.isShaderMaterial&&be.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,fe,re,oe,ze){Y===null&&(Y=ye);let Xe=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,ke=e_(I,Y,fe,re,oe);xe.setMaterial(re,Xe);let We=fe.index,Ze=1;if(re.wireframe===!0){if(We=J.getWireframeAttribute(fe),We===void 0)return;Ze=2}let ot=fe.drawRange,xt=fe.attributes.position,qe=ot.start*Ze,_t=(ot.start+ot.count)*Ze;ze!==null&&(qe=Math.max(qe,ze.start*Ze),_t=Math.min(_t,(ze.start+ze.count)*Ze)),We!==null?(qe=Math.max(qe,0),_t=Math.min(_t,We.count)):xt!=null&&(qe=Math.max(qe,0),_t=Math.min(_t,xt.count));let un=_t-qe;if(un<0||un===1/0)return;Ne.setup(oe,re,ke,fe,We);let Vt,zt=de;if(We!==null&&(Vt=T.get(We),zt=Ce,zt.setIndex(Vt)),oe.isMesh)re.wireframe===!0?(xe.setLineWidth(re.wireframeLinewidth*Se()),zt.setMode(O.LINES)):zt.setMode(O.TRIANGLES);else if(oe.isLine){let Nn=re.linewidth;Nn===void 0&&(Nn=1),xe.setLineWidth(Nn*Se()),oe.isLineSegments?zt.setMode(O.LINES):oe.isLineLoop?zt.setMode(O.LINE_LOOP):zt.setMode(O.LINE_STRIP)}else oe.isPoints?zt.setMode(O.POINTS):oe.isSprite&&zt.setMode(O.TRIANGLES);if(oe.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))zt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Nn=oe._multiDrawStarts,Ye=oe._multiDrawCounts,Vn=oe._multiDrawCount,Lt=We?T.get(We).bytesPerElement:1,Dr=Ae.get(re).currentProgram.getUniforms();for(let Dn=0;Dn<Vn;Dn++)Dr.setValue(O,"_gl_DrawID",Dn),zt.render(Nn[Dn]/Lt,Ye[Dn])}else if(oe.isInstancedMesh)zt.renderInstances(qe,un,oe.count);else if(fe.isInstancedBufferGeometry){let Nn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ye=Math.min(fe.instanceCount,Nn);zt.renderInstances(qe,un,Ye)}else zt.render(qe,un)};function $p(I,Y,fe,re){F!==null&&I.isNodeMaterial&&F.setObject(re,I),j===!0&&me.setState(I,fe,!1),I.transparent===!0&&I.side===Rt&&I.forceSinglePass===!1?(I.side=gn,I.needsUpdate=!0,za(I,Y,re),I.side=cs,I.needsUpdate=!0,za(I,Y,re),I.side=Rt):za(I,Y,re)}this.compile=function(I,Y,fe=null){fe===null&&(fe=I),F!==null&&F.renderStart(I,Y,fe),S=ue.get(fe),S.init(Y),w.push(S),fe.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(S.pushLight(oe),oe.castShadow&&S.pushShadow(oe))}),I!==fe&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(S.pushLight(oe),oe.castShadow&&S.pushShadow(oe))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),X=this.localClippingEnabled,j=me.init(this.clippingPlanes,X),j===!0&&me.setGlobalState(this.clippingPlanes,Y),F!==null&&Re.render(S.state.shadowsArray,fe,Y);let re=new Set;return I.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let ze=oe.material;if(ze)if(Array.isArray(ze))for(let Xe=0;Xe<ze.length;Xe++){let ke=ze[Xe];$p(ke,fe,Y,oe),re.add(ke)}else $p(ze,fe,Y,oe),re.add(ze)}),S=w.pop(),F!==null&&F.renderEnd(),re},this.compileAsync=function(I,Y,fe=null){let re=this.compile(I,Y,fe);return new Promise(oe=>{function ze(){if(re.forEach(function(Xe){let We=Ae.get(Xe).currentProgram;(We===void 0||We.isReady())&&re.delete(Xe)}),re.size===0){oe(I);return}setTimeout(ze,10)}Ie.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Zh=null;function $x(I){Zh&&Zh(I)}function Qp(){Nr.stop()}function em(){Nr.start()}let Nr=new og;Nr.setAnimationLoop($x),typeof self<"u"&&Nr.setContext(self),this.setAnimationLoop=function(I){Zh=I,Le.setAnimationLoop(I),I===null?Nr.stop():Nr.start()},Le.addEventListener("sessionstart",Qp),Le.addEventListener("sessionend",em),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(I,Y);let fe=Le.enabled===!0&&Le.isPresenting===!0,re=P!==null&&(k===null||fe)&&P.begin(R,k);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(Y),Y=Le.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,Y,k),S=ue.get(I,w.length),S.init(Y),S.state.textureUnits=He.getTextureUnits(),w.push(S),G.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Q.setFromArrayCamera(Y):z.setFromProjectionMatrix(G,bi,Y.reversedDepth),X=this.localClippingEnabled,j=me.init(this.clippingPlanes,X),M=Oe.get(I,_.length),M.init(),_.push(M),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Xe=R.xr.getDepthSensingMesh();Xe!==null&&Kh(Xe,Y,-1/0,R.sortObjects)}Kh(I,Y,0,R.sortObjects),M.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(we,Te),Me=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Me&&V.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),j===!0&&me.beginShadows();let oe=S.state.shadowsArray;if(Re.render(oe,I,Y),j===!0&&me.endShadows(),(re&&P.hasRenderPass())===!1){let Xe=M.opaque,ke=M.transmissive;if(S.setupLights(),Y.isArrayCamera){let We=Y.cameras;if(ke.length>0)for(let Ze=0,ot=We.length;Ze<ot;Ze++){let xt=We[Ze];nm(Xe,ke,I,xt)}Me&&V.render(I);for(let Ze=0,ot=We.length;Ze<ot;Ze++){let xt=We[Ze];tm(M,I,xt,xt.viewport)}}else ke.length>0&&nm(Xe,ke,I,Y),Me&&V.render(I),tm(M,I,Y)}k!==null&&D===0&&(He.updateMultisampleRenderTarget(k),He.updateRenderTargetMipmap(k)),re&&P.end(R),I.isScene===!0&&I.onAfterRender(R,I,Y),Ne.resetDefaultState(),C=-1,A=null,w.pop(),w.length>0?(S=w[w.length-1],He.setTextureUnits(S.state.textureUnits),j===!0&&me.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,F!==null&&F.renderEnd()};function Kh(I,Y,fe,re){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)fe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let Xe=Y.isArrayCamera?Q:z;if(!I.frustumCulled||I.intersectsFrustum(Xe)){re&&se.setFromMatrixPosition(I.matrixWorld).applyMatrix4(G);let ke=Ee.update(I),We=I.material;We.visible&&M.push(I,ke,We,fe,se.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let Xe=Y.isArrayCamera?Q:z;if(!I.frustumCulled||I.intersectsFrustum(Xe)){let ke=Ee.update(I),We=I.material;if(re&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),se.copy(I.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),se.copy(ke.boundingSphere.center)),se.applyMatrix4(I.matrixWorld).applyMatrix4(G)),Array.isArray(We)){let Ze=ke.groups;for(let ot=0,xt=Ze.length;ot<xt;ot++){let qe=Ze[ot],_t=We[qe.materialIndex];_t&&_t.visible&&M.push(I,ke,_t,fe,se.z,qe,Y)}}else We.visible&&M.push(I,ke,We,fe,se.z,null,Y)}}}let ze=I.children;for(let Xe=0,ke=ze.length;Xe<ke;Xe++)Kh(ze[Xe],Y,fe,re)}function tm(I,Y,fe,re){let{opaque:oe,transmissive:ze,transparent:Xe}=I;S.setupLightsView(fe),j===!0&&me.setGlobalState(R.clippingPlanes,fe),re&&xe.viewport(B.copy(re)),oe.length>0&&bc(oe,Y,fe),ze.length>0&&bc(ze,Y,fe),Xe.length>0&&bc(Xe,Y,fe),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function nm(I,Y,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[re.id]===void 0){let qe=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[re.id]=new li(1,1,{generateMipmaps:!0,type:qe?Hi:Qn,minFilter:$n,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ze=S.state.transmissionRenderTarget[re.id],Xe=re.viewport||B;ze.setSize(Xe.z*R.transmissionResolutionScale,Xe.w*R.transmissionResolutionScale);let ke=R.getRenderTarget(),We=R.getActiveCubeFace(),Ze=R.getActiveMipmapLevel();R.setRenderTarget(ze),R.getClearColor(q),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Me&&V.render(fe);let ot=R.toneMapping;R.toneMapping=us;let xt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),S.setupLightsView(re),j===!0&&me.setGlobalState(R.clippingPlanes,re),bc(I,fe,re),He.updateMultisampleRenderTarget(ze),He.updateRenderTargetMipmap(ze),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let _t=0,un=Y.length;_t<un;_t++){let Vt=Y[_t],{object:zt,geometry:Nn,material:Ye,group:Vn}=Vt;if(Ye.side===Rt&&zt.layers.test(re.layers)){let Lt=Ye.side;Ye.side=gn,Ye.needsUpdate=!0,im(zt,fe,re,Nn,Ye,Vn),Ye.side=Lt,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(He.updateMultisampleRenderTarget(ze),He.updateRenderTargetMipmap(ze))}R.setRenderTarget(ke,We,Ze),R.setClearColor(q,he),xt!==void 0&&(re.viewport=xt),R.toneMapping=ot}function bc(I,Y,fe){let re=Y.isScene===!0?Y.overrideMaterial:null;for(let oe=0,ze=I.length;oe<ze;oe++){let Xe=I[oe],{object:ke,geometry:We,group:Ze}=Xe,ot=Xe.material;ot.allowOverride===!0&&re!==null&&(ot=re),ke.layers.test(fe.layers)&&im(ke,Y,fe,We,ot,Ze)}}function im(I,Y,fe,re,oe,ze){F!==null&&oe.isNodeMaterial&&F.setObject(I,oe),I.onBeforeRender(R,Y,fe,re,oe,ze),I.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(R,Y,fe,re,I,ze),oe.transparent===!0&&oe.side===Rt&&oe.forceSinglePass===!1?(oe.side=gn,oe.needsUpdate=!0,R.renderBufferDirect(fe,Y,re,oe,I,ze),oe.side=cs,oe.needsUpdate=!0,R.renderBufferDirect(fe,Y,re,oe,I,ze),oe.side=Rt):R.renderBufferDirect(fe,Y,re,oe,I,ze),I.onAfterRender(R,Y,fe,re,oe,ze)}function sm(I){let Y=0;for(let fe of I)fe.texture!==null&&Y++;return Y}function za(I,Y,fe){Y.isScene!==!0&&(Y=ye);let re=Ae.get(I),oe=S.state.lights,ze=S.state.shadowsArray,Xe=oe.state.version,ke=be.getParameters(I,oe.state,ze,Y,fe,S.state.lightProbeGridArray),We=be.getProgramCacheKey(ke),Ze=re.programs;re.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,re.fog=Y.fog;let ot=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;re.envMap=L.get(I.envMap||re.environment,ot),re.envMapRotation=re.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Ze===void 0&&(I.addEventListener("dispose",Ft),Ze=new Map,re.programs=Ze,re.programVariants=new Map);let xt=Ze.get(We);if(xt!==void 0){if(re.currentProgram===xt&&re.lightsStateVersion===Xe)return om(I,ke),xt}else ke.uniforms=be.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,fe,ke),I.onBeforeCompile(ke,R),xt=be.acquireProgram(ke,We),Ze.set(We,xt),re.uniforms=ke.uniforms;let qe=re.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qe.clippingPlanes=me.uniform),om(I,ke),re.needsLights=n_(I),re.lightsStateVersion=Xe,re.needsLights&&(qe.ambientLightColor.value=oe.state.ambient,qe.lightProbe.value=oe.state.probe,qe.sunLights.value=oe.state.sun,qe.sunLightShadows.value=oe.state.sunShadow,qe.directionalLights.value=oe.state.directional,qe.directionalLightShadows.value=oe.state.directionalShadow,qe.spotLights.value=oe.state.spot,qe.spotLightShadows.value=oe.state.spotShadow,qe.rectAreaLights.value=oe.state.rectArea,qe.ltc_1.value=oe.state.rectAreaLTC1,qe.ltc_2.value=oe.state.rectAreaLTC2,qe.pointLights.value=oe.state.point,qe.pointLightShadows.value=oe.state.pointShadow,qe.hemisphereLights.value=oe.state.hemi,qe.sunShadowMatrix.value=oe.state.sunShadowMatrix,qe.sunShadowCascade.value=oe.state.sunShadowCascade,qe.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,qe.spotLightMatrix.value=oe.state.spotLightMatrix,qe.spotLightMap.value=oe.state.spotLightMap,qe.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=sm(S.state.lightProbeGridArray),re.currentProgram=xt,re.uniformsList=null,xt}function Qx(I,Y,fe,re,oe){let ze=Ae.get(I),Xe=ze.currentProgram.id+","+re+","+oe,ke=ze.programVariants.get(Xe);return ke===void 0?(ke=za(I,Y,fe),ze.programVariants.set(Xe,ke)):(ze.currentProgram=ke,ze.uniformsList=null,ze.outputColorSpace=re,ze.toneMapping=oe),ke}function rm(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=fa.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function om(I,Y){let fe=Ae.get(I);fe.outputColorSpace=Y.outputColorSpace,fe.batching=Y.batching,fe.batchingColor=Y.batchingColor,fe.instancing=Y.instancing,fe.instancingColor=Y.instancingColor,fe.instancingMorph=Y.instancingMorph,fe.skinning=Y.skinning,fe.morphTargets=Y.morphTargets,fe.morphNormals=Y.morphNormals,fe.morphColors=Y.morphColors,fe.morphTargetsCount=Y.morphTargetsCount,fe.numClippingPlanes=Y.numClippingPlanes,fe.numIntersection=Y.numClipIntersection,fe.vertexAlphas=Y.vertexAlphas,fe.vertexTangents=Y.vertexTangents,fe.toneMapping=Y.toneMapping}function e_(I,Y,fe,re,oe){Y.isScene!==!0&&(Y=ye),He.resetTextureUnits();let ze=Y.fog,Xe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Y.environment:null,ke=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ft.workingColorSpace,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ze=L.get(re.envMap||Xe,We),ot=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,xt=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),qe=!!fe.morphAttributes.position,_t=!!fe.morphAttributes.normal,un=!!fe.morphAttributes.color,Vt=us;re.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let zt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Nn=zt!==void 0?zt.length:0,Ye=Ae.get(re),Vn=S.state.lights;if(j===!0&&(X===!0||I!==A)){let Jt=I===A&&re.id===C;me.setState(re,I,Jt)}let Lt=!1,Dr=!1;re.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Vn.state.version||oe.isBatchedMesh&&Ye.batching===!1||!oe.isBatchedMesh&&Ye.batching===!0||oe.isBatchedMesh&&Ye.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&Ye.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&Ye.instancing===!1||!oe.isInstancedMesh&&Ye.instancing===!0||oe.isSkinnedMesh&&Ye.skinning===!1||!oe.isSkinnedMesh&&Ye.skinning===!0||oe.isInstancedMesh&&Ye.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Ye.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Ye.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Ye.instancingMorph===!1&&oe.morphTexture!==null||Ye.envMap!==Ze||re.fog===!0&&Ye.fog!==ze||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==me.numPlanes||Ye.numIntersection!==me.numIntersection)||Ye.vertexAlphas!==ot||Ye.vertexTangents!==xt||Ye.morphTargets!==qe||Ye.morphNormals!==_t||Ye.morphColors!==un||Ye.morphTargetsCount!==Nn||Ye.numLightProbeGrids!==sm(S.state.lightProbeGridArray)?Lt=!0:(Ye.outputColorSpace!==ke||Ye.toneMapping!==Vt)&&(Dr=!0):(Lt=!0,Ye.__version=re.version);let Dn=Ye.currentProgram;(Lt===!0||Dr===!0)&&(Dn=Dr===!0?Qx(re,Y,oe,ke,Vt):za(re,Y,oe),F&&re.isNodeMaterial&&F.onUpdateProgram(re,Dn,Ye));let Mc=!1,ir=!1,Ur=!1,Et=Dn.getUniforms(),Rn=Ye.uniforms;if(xe.useProgram(Dn.program)&&(Mc=!0,ir=!0,Ur=!0),re.id!==C&&(C=re.id,ir=!0),Mc||A!==I){xe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Et.setValue(O,"projectionMatrix",I.projectionMatrix),Et.setValue(O,"viewMatrix",I.matrixWorldInverse);let bn=Et.map.cameraPosition;bn!==void 0&&bn.setValue(O,ee.setFromMatrixPosition(I.matrixWorld)),Be.logarithmicDepthBuffer&&Et.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Et.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),A!==I&&(A=I,ir=!0,Ur=!0)}if(Ye.needsLights&&(Vn.state.sunShadowMap.length>0&&Et.setValue(O,"sunShadowMap",Vn.state.sunShadowMap,He),Vn.state.directionalShadowMap.length>0&&Et.setValue(O,"directionalShadowMap",Vn.state.directionalShadowMap,He),Vn.state.spotShadowMap.length>0&&Et.setValue(O,"spotShadowMap",Vn.state.spotShadowMap,He),Vn.state.pointShadowMap.length>0&&Et.setValue(O,"pointShadowMap",Vn.state.pointShadowMap,He)),oe.isSkinnedMesh){Et.setOptional(O,oe,"bindMatrix"),Et.setOptional(O,oe,"bindMatrixInverse");let Jt=oe.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(O,"boneTexture",Jt.boneTexture,He))}oe.isBatchedMesh&&(Et.setOptional(O,oe,"batchingTexture"),Et.setValue(O,"batchingTexture",oe._matricesTexture,He),Et.setOptional(O,oe,"batchingIdTexture"),Et.setValue(O,"batchingIdTexture",oe._indirectTexture,He),Et.setOptional(O,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Et.setValue(O,"batchingColorTexture",oe._colorsTexture,He));let Pi=fe.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&ve.update(oe,fe,Dn),(ir||Ye.receiveShadow!==oe.receiveShadow)&&(Ye.receiveShadow=oe.receiveShadow,Et.setValue(O,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Y.environment!==null&&(Rn.envMapIntensity.value=Y.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=XM()),ir){if(Et.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ye.needsLights&&t_(Rn,Ur),ze&&re.fog===!0&&De.refreshFogUniforms(Rn,ze),De.refreshMaterialUniforms(Rn,re,ae,pe,S.state.transmissionRenderTarget[I.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Jt=b,bn=0;for(let Ss of S.state.lightProbeGridArray)Ss.texture!==null&&(Jt.textures[bn]=Ss.texture,Jt.min[bn]=Ss.boundingBox.min,Jt.max[bn]=Ss.boundingBox.max,Jt.resolution[bn]=Ss.resolution,bn++);for(let Ss in Jt)Jt[Ss].length=bn;Rn.probesSH.value=Jt.textures,Rn.probesMin.value=Jt.min,Rn.probesMax.value=Jt.max,Rn.probesResolution.value=Jt.resolution}fa.upload(O,rm(Ye),Rn,He)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(fa.upload(O,rm(Ye),Rn,He),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Et.setValue(O,"center",oe.center),Et.setValue(O,"modelViewMatrix",oe.modelViewMatrix),Et.setValue(O,"normalMatrix",oe.normalMatrix),Et.setValue(O,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){let Jt=re.uniformsGroups;for(let bn=0,Ss=Jt.length;bn<Ss;bn++){let lm=Jt[bn];je.update(lm,Dn),je.bind(lm,Dn)}}return Dn}function t_(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function n_(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,Y,fe){let re=Ae.get(I);re.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ae.get(I.texture).__webglTexture=Y,Ae.get(I.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let fe=Ae.get(I);fe.__webglFramebuffer=Y,fe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,fe=0){k=I,U=Y,D=fe;let re=null,oe=!1,ze=!1;if(I){let ke=Ae.get(I);if(ke.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(O.FRAMEBUFFER,ke.__webglFramebuffer),B.copy(I.viewport),Z.copy(I.scissor),ce=I.scissorTest,xe.viewport(B),xe.scissor(Z),xe.setScissorTest(ce),C=-1;return}else if(ke.__webglFramebuffer===void 0)He.setupRenderTarget(I);else if(ke.__hasExternalTextures)He.rebindTextures(I,Ae.get(I.texture).__webglTexture,Ae.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ot=I.depthTexture;if(ke.__boundDepthTexture!==ot){if(ot!==null&&Ae.has(ot)&&(I.width!==ot.image.width||I.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(I)}}let We=I.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let Ze=Ae.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ze[Y])?re=Ze[Y][fe]:re=Ze[Y],oe=!0):I.samples>0&&He.useMultisampledRTT(I)===!1?re=Ae.get(I).__webglMultisampledFramebuffer:Array.isArray(Ze)?re=Ze[fe]:re=Ze,B.copy(I.viewport),Z.copy(I.scissor),ce=I.scissorTest}else B.copy(ie).multiplyScalar(ae).floor(),Z.copy(_e).multiplyScalar(ae).floor(),ce=le;if(fe!==0&&(re=H),xe.bindFramebuffer(O.FRAMEBUFFER,re)&&xe.drawBuffers(I,re),xe.viewport(B),xe.scissor(Z),xe.setScissorTest(ce),oe){let ke=Ae.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ke.__webglTexture,fe)}else if(ze){let ke=Y;for(let We=0;We<I.textures.length;We++){let Ze=Ae.get(I.textures[We]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+We,Ze.__webglTexture,fe,ke)}}else if(I!==null&&fe!==0){let ke=Ae.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,fe)}C=-1};function am(I){let Y=Ae.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=Be.textureFormatReadable(I.format),Y.__typeReadable=Be.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,fe,re,oe,ze,Xe,ke=0){if(!(I&&I.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(We=We[Xe],Array.isArray(We)&&(We=We[0])),We){xe.bindFramebuffer(O.FRAMEBUFFER,We);try{let Ze=I.textures[ke],ot=Ze.format,xt=Ze.type;I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let qe=am(Ze);if(qe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-re&&fe>=0&&fe<=I.height-oe&&O.readPixels(Y,fe,re,oe,Pe.convert(ot),Pe.convert(xt),ze)}finally{let Ze=k!==null?Ae.get(k).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(I,Y,fe,re,oe,ze,Xe,ke=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(We=We[Xe],Array.isArray(We)&&(We=We[0])),We)if(Y>=0&&Y<=I.width-re&&fe>=0&&fe<=I.height-oe){xe.bindFramebuffer(O.FRAMEBUFFER,We);let Ze=I.textures[ke],ot=Ze.format,xt=Ze.type;I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let qe=am(Ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.bufferData(O.PIXEL_PACK_BUFFER,ze.byteLength,O.STREAM_READ),O.readPixels(Y,fe,re,oe,Pe.convert(ot),Pe.convert(xt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let un=k!==null?Ae.get(k).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,un);let Vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await N0(O,Vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ze),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_t),O.deleteSync(Vt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,fe=0){let re=Math.pow(2,-fe),oe=Math.floor(I.image.width*re),ze=Math.floor(I.image.height*re),Xe=Y!==null?Y.x:0,ke=Y!==null?Y.y:0;He.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,fe,0,0,Xe,ke,oe,ze),xe.unbindTexture()},this.copyTextureToTexture=function(I,Y,fe=null,re=null,oe=0,ze=0){let Xe,ke,We,Ze,ot,xt,qe,_t,un,Vt=I.isCompressedTexture?I.mipmaps[ze]:I.image;if(fe!==null)Xe=fe.max.x-fe.min.x,ke=fe.max.y-fe.min.y,We=fe.isBox3?fe.max.z-fe.min.z:1,Ze=fe.min.x,ot=fe.min.y,xt=fe.isBox3?fe.min.z:0;else{let Et=Math.pow(2,-oe);Xe=Math.floor(Vt.width*Et),ke=Math.floor(Vt.height*Et),I.isDataArrayTexture?We=Vt.depth:I.isData3DTexture?We=Math.floor(Vt.depth*Et):We=1,Ze=0,ot=0,xt=0}re!==null?(qe=re.x,_t=re.y,un=re.z):(qe=0,_t=0,un=0);let zt=Pe.convert(Y.format),Nn=Pe.convert(Y.type),Ye;Y.isData3DTexture?(He.setTexture3D(Y,0),Ye=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(He.setTexture2DArray(Y,0),Ye=O.TEXTURE_2D_ARRAY):(He.setTexture2D(Y,0),Ye=O.TEXTURE_2D),xe.activeTexture(O.TEXTURE0),xe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),xe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),xe.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let Vn=xe.getParameter(O.UNPACK_ROW_LENGTH),Lt=xe.getParameter(O.UNPACK_IMAGE_HEIGHT),Dr=xe.getParameter(O.UNPACK_SKIP_PIXELS),Dn=xe.getParameter(O.UNPACK_SKIP_ROWS),Mc=xe.getParameter(O.UNPACK_SKIP_IMAGES);xe.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),xe.pixelStorei(O.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,xt);let ir=I.isDataArrayTexture||I.isData3DTexture,Ur=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Et=Ae.get(I),Rn=Ae.get(Y),Pi=Ae.get(Et.__renderTarget),Jt=Ae.get(Rn.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,Pi.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let bn=0;bn<We;bn++)ir&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ae.get(I).__webglTexture,oe,xt+bn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ae.get(Y).__webglTexture,ze,un+bn)),O.blitFramebuffer(Ze,ot,Ze+Xe,ot+ke,qe,_t,qe+Xe,_t+ke,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(oe!==0||I.isRenderTargetTexture||Ae.has(I)){let Et=Ae.get(I),Rn=Ae.get(Y);xe.bindFramebuffer(O.READ_FRAMEBUFFER,E),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let Pi=0;Pi<We;Pi++)ir?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,oe,xt+Pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,oe),Ur?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rn.__webglTexture,ze,un+Pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rn.__webglTexture,ze),oe!==0?O.blitFramebuffer(Ze,ot,Ze+Xe,ot+ke,qe,_t,qe+Xe,_t+ke,O.COLOR_BUFFER_BIT,O.NEAREST):Ur?O.copyTexSubImage3D(Ye,ze,qe,_t,un+Pi,Ze,ot,Xe,ke):O.copyTexSubImage2D(Ye,ze,qe,_t,Ze,ot,Xe,ke);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ur?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Ye,ze,qe,_t,un,Xe,ke,We,zt,Nn,Vt.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(Ye,ze,qe,_t,un,Xe,ke,We,zt,Vt.data):O.texSubImage3D(Ye,ze,qe,_t,un,Xe,ke,We,zt,Nn,Vt):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ze,qe,_t,Xe,ke,zt,Nn,Vt.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ze,qe,_t,Vt.width,Vt.height,zt,Vt.data):O.texSubImage2D(O.TEXTURE_2D,ze,qe,_t,Xe,ke,zt,Nn,Vt);xe.pixelStorei(O.UNPACK_ROW_LENGTH,Vn),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Dr),xe.pixelStorei(O.UNPACK_SKIP_ROWS,Dn),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,Mc),ze===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&O.generateMipmap(Ye),xe.unbindTexture()},this.initRenderTarget=function(I){Ae.get(I).__webglFramebuffer===void 0&&He.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?He.setTextureCube(I,0):I.isData3DTexture?He.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?He.setTexture2DArray(I,0):He.setTexture2D(I,0),xe.unbindTexture()},this.resetState=function(){U=0,D=0,k=null,xe.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function yd(i,e){if(e===Kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ua||e===Ul){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ua)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function mh(i){let e=new Map,t=new Map,n=i.clone();return xg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function xg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)xg(i.children[n],e.children[n],t)}var gh=class extends ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new xh(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xh(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Gs.extractUrlBase(e);o=Gs.resolveURL(c,this.path)}else o=Gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new na(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mg){try{o[dt.KHR_BINARY_GLTF]=new Hd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new wd;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Gd(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new Vd;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new Wd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function qM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sd=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ki(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ml(u),c.distance=h;break;case"spot":c=new bl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ps(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},wd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,rn))}return Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ed=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(r,r)}return Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,rn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,rn)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Bd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},kd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},xh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},zd=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==wi.TRIANGLES&&c.mode!==wi.TRIANGLE_STRIP&&c.mode!==wi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let m of h){let x=new tt,p=new K,g=new on,y=new K(1,1,1),v=new Sn(m.geometry,m.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,x.compose(p,g,y));let b=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];v.instanceColor=new Ds(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(b===null){let _=v.geometry;b=new bt,b.name=_.name;for(let w in _.attributes)b.setAttribute(w,_.attributes[w]);for(let w in _.morphAttributes)b.morphAttributes[w]=_.morphAttributes[w];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let w of _.groups)b.addGroup(w.start,w.count,w.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),v.geometry=b}let S=l[M];b.setAttribute(M,new Ds(S.array,S.itemSize,S.normalized))}wt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Mg="glTF",zl=12,_g={JSON:1313821514,BIN:5130562},Hd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-zl,r=new DataView(e,zl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===_g.JSON){let c=new Uint8Array(e,zl+o,a);this.content=n.decode(c)}else if(l===_g.BIN){let c=zl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=qd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=qd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=ma[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let x=d.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}h(d)},a,c,Xn,f)})})}},Vd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},_h=class extends as{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,x=m-c,p=-2*d+3*f,g=d-f,y=1-p,v=g-f+h;for(let b=0;b!==a;b++){let M=o[x+b+a],S=o[x+b+l]*u,_=o[m+b+a],w=o[m+b]*u;r[b]=y*M+v*S+p*_+g*w}return r}},YM=new on,Xd=class extends _h{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return YM.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yg={9728:ln,9729:en,9984:wu,9985:la,9986:no,9987:$n},vg={33071:vi,33648:qo,10497:Fi},vd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ZM={CUBICSPLINE:void 0,LINEAR:Wr,STEP:Vr},bd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function KM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cs})),i.DefaultMaterial}function oo(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ps(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function JM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function jM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $M(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Md(t.attributes):e=i.indices+":"+Md(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Md(i.targets[n]);return e}function Md(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Yd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function QM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eS=new tt,Zd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new yl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new na(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return oo(r,a,s),ps(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=vd[s.type],a=ma[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new an(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=vd[s.type],c=ma[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(d&&d!==h){let g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(y);v||(x=new c(a,g*d,s.count*d/u),v=new Ls(x,d/u),t.cache.add(y,v)),p=new os(v,l,f%d/u,m)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),p=new an(x,l,m);if(s.sparse!==void 0){let g=vd.SCALAR,y=ma[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,M=new y(o[1],v,s.sparse.count*g),S=new c(o[2],b,s.sparse.count*l);a!==null&&(p=new an(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,w=M.length;_<w;_++){let P=M[_];if(p.setX(P,S[_*l]),l>=2&&p.setY(P,S[_*l+1]),l>=3&&p.setZ(P,S[_*l+2]),l>=4&&p.setW(P,S[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=yg[f.magFilter]||en,u.minFilter=yg[f.minFilter]||$n,u.wrapS=vg[f.wrapS]||Fi,u.wrapT=vg[f.wrapT]||Fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ln&&u.minFilter!==en,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let g=new mn(p);g.needsUpdate=!0,d(g)}),t.load(Gs.resolveURL(f,r.path),x,void 0,m)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),ps(f,o),f.userData.mimeType=o.mimeType||QM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ea,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Qo,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Fs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,rn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Rt);let u=r.alphaMode||bd.OPAQUE;if(u===bd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===bd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let h=r.emissiveFactor;a.emissive=new Ue().setRGB(h[0],h[1],h[2],Xn)}return r.emissiveTexture!==void 0&&o!==Ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,rn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ps(h,r),t.associations.set(h,{materials:e}),r.extensions&&oo(s,h,r),h})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return bg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=$M(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=bg(new bt,c,t),c.mode===wi.TRIANGLE_STRIP?f=f.then(d=>yd(d,Ul)):c.mode===wi.TRIANGLE_FAN&&(f=f.then(d=>yd(d,ua))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?KM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let x=u[d],p=o[d],g,y=c[d];if(p.mode===wi.TRIANGLES||p.mode===wi.TRIANGLE_STRIP||p.mode===wi.TRIANGLE_FAN||p.mode===void 0){let v=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&b?new al(x,y):new pt(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===wi.LINES)g=new cl(x,y);else if(p.mode===wi.LINE_STRIP)g=new Yr(x,y);else if(p.mode===wi.LINE_LOOP)g=new ul(x,y);else if(p.mode===wi.POINTS)g=new hl(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&jM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ps(g,r),p.extensions&&oo(s,g,p),t.assignFinalMaterial(g),h.push(g)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&oo(s,h[0],r),h[0];let f=new Zt;r.extensions&&oo(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(Xs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ps(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new tt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ll(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],x=d.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],x=h[3],p=h[4],g=[];for(let v=0,b=f.length;v<b;v++){let M=f[v],S=d[v],_=m[v],w=x[v],P=p[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=n._createAnimationTracks(M,S,_,w,P);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let y=new Kr(r,void 0,g);return ps(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,eS)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,m=h[0];u.pivot=new K().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new $o:c.length>1?u=new Zt:c.length===1?u=c[0]:u=new wt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ps(u,r),r.extensions&&oo(n,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Zt;n.name&&(r.name=s.createUniqueName(n.name)),ps(r,n),n.extensions&&oo(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(mh(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof On||f instanceof mn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}xr[r.path]===xr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(xr[r.path]){case xr.weights:u=Bs;break;case xr.rotation:u=ks;break;case xr.translation:case xr.scale:u=mr;break;default:n.itemSize===1?u=Bs:u=mr;break}let h=s.interpolation!==void 0?ZM[s.interpolation]:Wr,f=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let x=new u(l[d]+"."+xr[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Yd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ks?Xd:_h;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tS(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new K(l[0],l[1],l[2]),new K(c[0],c[1],c[2])),a.normalized){let u=Yd(ma[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new K,l=new K;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Yd(ma[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function bg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=qd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),ps(i,e),tS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?JM(i,e.targets,t):i})}var wn=K,_r=on,Mh=tt,{clamp:Sg,smoothstep:Ti}=Xs,wg=Math.PI*2,nS=["reed","hunter","shell"],Tg=new Map,iS={reed:{ReedHide:4748901,ReedSaddle:2440772,ReedScale:8562315,ReedCopper:14185791,ReedHorn:7362636,ReedBelly:12893845},hunter:{HunterHide:11095870,HunterScute:4267812,HunterHorn:14786907,HunterBelly:15053697},shell:{ReedHide:9074760,ReedSaddle:6508612,ReedScale:11112792,ReedCopper:13996105,ReedHorn:4929576,ReedBelly:14536857}};function sS(i,e){let t=i.material,n=iS[e][t.name];if(n===void 0)return;t.color.setHex(n),t.roughness=.64;let s=i.geometry.attributes.position,r=new Float32Array(s.count*3),o=i.geometry.attributes.skinIndex,a=e==="reed"&&i.isSkinnedMesh&&t.name==="ReedCopper"?i.skeleton.bones.map(c=>/^(Gill|Web)/.test(c.name)):null,l=new Ue(4361865);for(let c=0;c<s.count;c++){let u=s.getX(c),h=s.getY(c),f=s.getZ(c),d=Math.sin(.34*u+.21*h+.42*Math.sin(f*.58)),m=Math.sin(2.4*h-u*1.13+.79*f),x=.86+.1*d+.075*m+.16*Ti(h,9,49);a&&a[o.getX(c)]?(r[3*c]=x*l.r/t.color.r,r[3*c+1]=x*l.g/t.color.g,r[3*c+2]=x*l.b/t.color.b):(r[3*c]=x,r[3*c+1]=x,r[3*c+2]=x+.025)}i.geometry.setAttribute("color",new an(r,3)),t.vertexColors=!0}var yh;async function Eg(){if(!yh){let i=new gh;yh=Promise.all(nS.map(async e=>{let t=await i.loadAsync("./assets/"+e+".glb");t.scene.traverse(n=>{n.isMesh&&sS(n,e)}),Tg.set(e,t)})).catch(e=>{throw yh=null,e})}await yh}var Kd=[],rS=new Ht({vertexColors:!0,side:Rt});function oS(i){if(Kd[i])return Kd[i];let e=new bt,t=[],n=[],s=[],r=32,o=12,a=new Ue;for(let l=0;l<=r;l++)for(let c=0;c<o;c++){let u=l/r,h=wg*c/o,f=Math.cos(h),d=Math.sin(h),m=Math.sin(Math.PI*u),x=Math.abs(f),p=u-.07*x,g=Math.hypot((u-.68)*9,x*1.38),y,v,b,M,S;if(i===0?(M=57,y=1.8-u+3.15*Ti(u,.73,.89),y*=1-Ti(u,.93,1),v=.89*y,b=16.8*u*u-6*m,S=u>.94?14221309:u>.83||.51<u&&u<.59?4194296:u>.76?16757829:Math.cos(u*59)>.4?606039:829108):(M=i===1?48:44,y=i===1?(5.5+3*u)*m:1.3*(1-u)+5.1*Math.pow(Math.sin(Math.PI*Ti(u,.3,1)),.75),v=1.25*m,b=(i===1?2.2*m:5.3*u*u-2*m)+.34*y*f*f,S=g<.48||x>.97||u>.94?6619122:g<.96||u<.17||p>.32&&p<.39?1188940:g<1.12||p>.79?16772251:i===1?15964704:16729942),t.push(M*u,(y+.035)*f,b+(v+.035)*d),a.setHex(S).multiplyScalar(.89+.22*d+.19*x),n.push(a.r,a.g,a.b),l>0){let _=(l-1)*o+c,w=(l-1)*o+(c+1)%o;s.push(_,w,w+o,_,w+o,_+o)}}return e.setAttribute("position",new $e(t,3)),e.setAttribute("color",new $e(n,3)),e.setIndex(s),Kd[i]=e,e}var _a=new wn(0,1,0),Jd=new wn(1,0,0),Qd=new wn(-1,0,0),ga=new wn(0,0,1),xa=new wn,vh=new wn,bh=new wn,aS=new Mh;function Gl(i,e,t,n=!1){return xa.copy(e).normalize(),n?(vh.crossVectors(t,xa).normalize(),bh.crossVectors(xa,vh)):(bh.crossVectors(xa,t).normalize(),vh.crossVectors(bh,xa)),i.setFromRotationMatrix(aS.makeBasis(xa,vh,bh))}function lS(i,e){let t=["Head","Chest","Tip"].map((l,c)=>{let u=new Sn(oS(c),rS,[2,8,9][c]);return u.instanceMatrix.setUsage(Gi),u.frustumCulled=!1,u.visible=!1,i[l].add(u),{batch:u,mount:e[l]}}),n=new wn,s=new wn,r=new wn,o=new _r,a=new Mh;return(l,c,u)=>{for(let h=0;h<3;h++){let{batch:f,mount:d}=t[h],m=Ti(l,h,h+1);if(f.visible=m>.005,!!f.visible){for(let x=0;x<f.count;x++){let p=x%2?1:-1,g=Math.sin(c*4.2+.4*x),y=1;if(h===0)n.set(60.2,68.8,6.1*p),s.set(-.055-.07*g,1+.26*u,p*(.96+.08*g)),Gl(o,s,Qd,!0);else if(h===1){let v=Math.floor(x*.5),b=.12+.35*v+.052*g+.11*u;y=1-.045*v,n.set(20-1.8*v,52.2+2*v,10.7*p),s.set(.047,Math.sin(b),p*Math.cos(b)),Gl(o,s,_a)}else{let v=x-4,b=v*(.265+.013*g+.016*u);n.set(-106+.6*Math.abs(v),36,v*.11),y=1-.05*Math.abs(v),s.set(-.39-.067*g,Math.cos(b),Math.sin(b)),Gl(o,s,Qd,!0)}n.sub(d.position).applyQuaternion(d.inverse),o.premultiply(d.inverse),r.set(y*(1+.13*u),1,1).multiplyScalar(m),f.setMatrixAt(x,a.compose(n,o,r))}f.instanceMatrix.needsUpdate=!0}}}}function cS(i){let e={},t={},n=[];return i.updateMatrixWorld(!0),i.traverse(s=>{if(s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1),!s.isBone)return;let r=s.getWorldQuaternion(new _r),o=s.getWorldPosition(new wn);e[s.name]=s,t[s.name]={position:o,rotation:r,inverse:r.clone().invert()},n.push({part:s,p:s.position.clone(),q:s.quaternion.clone(),s:s.scale.clone()})}),{bones:e,bind:t,animated:n}}function uS(i,e,t){let n=new Tl(i),s={};for(let a of e){let l=a.name.replace(/^(Reed12|Shell07|Hunter06)/i,"").toLowerCase();s[l]=n.clipAction(a)}let r,o;return(a,l)=>{for(let u of t)u.part.position.copy(u.p),u.part.quaternion.copy(u.q),u.part.scale.copy(u.s);let c=s[l]||l==="feed"&&s.bite||l==="bite"&&s.feed||s.idle;if(c){if(r!==c){let u=f=>f==="walk"||f==="run",h=r&&u(o)&&u(l)?r.time/r.getClip().duration:0;c.reset().setEffectiveWeight(1).play(),c.time=h*c.getClip().duration,r&&c.crossFadeFrom(r,l==="bite"?.075:.15,!1),r=c,o=l}c.timeScale=l==="run"?2.5:l==="walk"?1.88:1,n.update(a);for(let u of t)u.p.copy(u.part.position),u.q.copy(u.part.quaternion),u.s.copy(u.part.scale)}}}var jd=new Map,hS=new Fs({vertexColors:!0,roughness:.72,side:Rt});function fS(i){if(jd.has(i))return jd.get(i);let e=[],t=[],n=[],s=new Ue,r=i==="fluke",o=r?24:12,a=r?17:9,l=i==="hip"?3:2;for(let u of[-1,1])for(let h=0;h<l;h++){if(r&&h===1&&u<0)continue;let f=e.length/3;for(let d=0;d<=a;d++){let m=d/a,x=Math.sin(m*Math.PI);for(let p=0;p<o;p++){let g=wg*p/o,y=Math.cos(g),v=Math.sin(g),b,M,S,_;if(r){let w=Math.cos(16*y+2.2*m),P=(6.8*(1-m)+10.8*x**.73)*(1+.032*w),R=1.95*(1-m)+.77*x;h===0?(b=P*y-18*m*m,M=12*m*m+.86*x+v*R*(1+.2*w)+P*y*.29,S=.32+27*m+.88*y*x):(b=4+P*y*.91-14*m,M=22.5*m+.17*P*y,S=-v*R*(1+.17*w));let N=m+.11*y+.04*w;_=N>.92||y>.91?14334073:N>.75?2113091:N>.66?9093033:N>.27?3769990:2709844,s.setHex(_).multiplyScalar(.91+.12*v+.09*w)}else{let w=i==="hip",P=(w?20:14)-h*(w?1.4:3.6),R=(6.1*(1-m)+3.8*x)*(w?1:.91),N=v*(3.2*(1-m)+2.25*x);b=(w?7:3.7)-h*(w?9.3:8.4)-10*m*m+R*y,M=-h*(w?1.07:2.2)+6.5*x+3.6*m-6.3*m*m+N,S=3+P*m;let F=m-.12*y;_=F>.97?14400137:F>.8?12423772:F>.65||y<-.83?4340530:y>.84?10848352:7297858,s.setHex(_).multiplyScalar(.99+.16*v+.12*Math.cos(y*8))}if(e.push(b,M,u*S),t.push(s.r,s.g,s.b),d>0){let w=f+(d-1)*o+p,P=f+(d-1)*o+(p+1)%o;u>0?n.push(w,P,w+o,P,P+o,w+o):n.push(w,w+o,P,P,w+o,P+o)}}}}let c=new bt;return c.setAttribute("position",new $e(e,3)),c.setAttribute("color",new $e(t,3)),c.setIndex(n),c.computeVertexNormals(),jd.set(i,c),c}function $d(i,e,t,n,s,r){let o=new pt(fS(t),hS);return o.name=t,o.position.set(n,s,r).sub(e.position).applyQuaternion(e.inverse),o.quaternion.copy(e.inverse),o.visible=!1,o.castShadow=o.receiveShadow=!0,i.add(o),o}function Hl(i,e,t,n){return i<=1?e*i:i<=2?e+(t-e)*(i-1):t+(n-t)*(i-2)}function dS(i,e,t){let n=lS(e,t),s=$d(e.Pelvis,t.Pelvis,"hip",-23,57,0),r=$d(e.Tail1,t.Tail1,"tail",-44,50,0),o=$d(e.Tip,t.Tip,"fluke",-96,33,0),a=["L","R"].map((M,S)=>{let _=S?-1:1,w=new wn(-32,-2.3,_*47),P=w.clone().normalize().add(new wn(-68,46.1,_*20).normalize()),R=Gl(new _r,P,w).invert();return{sign:_,from:R,sail:e["Sail"+M],gill:e["Gill"+M],horn:e["Ram"+M],shield:e["Shield"+M],fan:e["Fan"+M]}}),l=["Fl","Fr","Hl","Hr"].map((M,S)=>{let _=["Upper","Lower","Hock","Foot"].map(R=>e[M+R]),w=_.map((R,N)=>N===3?new wn(10,-1,0).normalize():t[_[N+1].name].position.clone().sub(t[R.name].position).normalize()),P=[];for(let R=_[0].parent;R?.isBone;R=R.parent)P.unshift(R);return{chain:_,axes:w,torso:P,sign:S%2===0?1:-1,front:S<2,web:e["Web"+M]}}),c=[e.PlateHip,e.PlateBack,e.PlateChest],u=[e.Tail1,e.Tail2,e.Tail3,e.Tip],h=new wn,f=new wn,d=new _r,m=new _r,x=new _r,p=new _r,g=new _r,y=new wn;function v(M,S,_){y.copy(S).applyQuaternion(t[M.name].inverse),M.quaternion.multiply(x.setFromAxisAngle(y,_))}function b(M,S,_,w,P,R){let{chain:N,axes:F,front:H,sign:E}=M;d.copy(t[N[0].parent.name].rotation);let W=P+(E>0?0:Math.PI)+(H?0:Math.PI+.4),U=Math.cos(W),D=Math.sin(W),k=1-Ti(R,.26,.52),C=Ti(R,.53,.8);function A(B,Z,ce,q,he=0){h.set(Z,ce,q*E).normalize();let ne=N[B];m.setFromUnitVectors(F[B],h).multiply(t[ne.name].rotation),he&&m.premultiply(g.setFromAxisAngle(h,he*E)),x.copy(d).invert().multiply(m),ne.quaternion.slerp(x,S),d.copy(m)}w?H?(A(0,-.24+.32*k+.43*C,-.69,.47),A(1,.91,-.23-.26*C,.16),A(2,-.52+.54*C+.39*k,-.81,.08),A(3,.85,-.51+.36*C,.14)):(A(0,.71-.96*k,-.74,.58),A(1,-.96,-.17-.18*k,.11),A(2,.51-.94*k,-.85,.11),A(3,.42-.86*k,-.71,.18)):_?H?(A(0,-.64,-.64,.44),A(1,.96,-.17,-.2),A(2,-.68,-.73,.04),A(3,.62,-.79,.04)):(A(0,-.17,-.87,.47),A(1,-.98,-.1,-.15),A(2,-.89,-.46,-.04),A(3,-.55,-.83,.04)):H?(A(0,-.32+.34*U,-.63-.05*D,.69+.24*D),A(1,.75+.36*U,-.29-.19*D,.36-.22*U+.44*D),A(2,-.28+.67*U,-.7-.2*D+.14*U,.43+.35*D),A(3,.59+.4*U,-.52-.18*D,.5+.35*D,.17-.38*D)):(A(0,.16+.34*U,-.5+.08*D,.83+.11*D),A(1,-.88+.33*U,-.2-.11*D,.17+.255*D),A(2,-.53+.58*U,-.52-.08*D,.42+.19*D),A(3,-.86+.54*U,-.7-.08*D,.62+.32*D,.17-.38*D))}return(M,S,_,w)=>{let{legs:P,fins:R,wings:N,armor:F,star:H}=M,{swim:E,glide:W,sing:U}=S,D=S.jump*(1-Ti(w,.78,1)),k=Math.max(E,W,D),C=W>E&&W>=D,A=D>=E&&D>=W&&D>.005,B=_*7.1,Z=Math.sin(_*3.7),ce=Math.sin(_*4.4),q=Math.sin(_*14.26+.85*ce),he=1+Hl(P,.183,.319,.43),ne=Hl(F,.65,.89,1.08),pe=Hl(R,.711,.959,1.14);s.visible=r.visible=ne>.005,s.scale.set(.68+.32*ne,ne,ne),r.scale.set(.66+.34*ne,ne,ne),o.visible=pe>.005,o.scale.set(.41+.59*pe,pe,pe*(1+.075*E*Math.sin(B)));let ae=.048*Z+.12*E*Math.cos(B);o.quaternion.copy(t.Tip.inverse).multiply(x.setFromAxisAngle(Qd,ae));let we=Ti(w,.07,.36)*(1-Ti(w,.56,.92));for(let Te of a){let ie=Te.sign,_e=.018+pe;Te.gill.scale.setScalar(_e+E*(.98-.78*_e)),v(Te.gill,Jd,ie*(.04*Z+.11*E+.08*U)),Te.horn.scale.setScalar(.012+ne),Te.shield.scale.setScalar(.014+ne),Te.fan.scale.setScalar((1+.077*R)*(1-.17*W)),v(Te.fan,_a,ie*(.29*U+.055*U*q-.18*W)),v(Te.fan,ga,.13*U+.035*Z);let le=.016+Hl(N,.607,.883,1.102),z=Math.max(W,E*.88,D*we*.83),Q=le+E*.17*(1-le);if(Q+=(1.78+.115*N-Q)*W,Te.sail.scale.setScalar(Q*(1+.1*D*we)),v(Te.sail,Jd,ie*le*(.045+.057*Z)*(1-z)),z>.001){let j=.23+.084*Math.sin(_*3.2+.37*ie)+.16*D;h.set(-.4-.31*E,j,ie),f.set(1,.1+.035*Z,0),Gl(x,h,f).multiply(Te.from);let X=t[Te.sail.name];p.copy(X.inverse).multiply(x).multiply(X.rotation),x.identity().slerp(p,z),Te.sail.quaternion.multiply(x)}}for(let Te of c)Te.scale.set(1+.035*F,1+.35*F,1+.24*F);for(let Te of l){let[ie,,,_e]=Te.chain,le=1+(he-1)*.34;ie.scale.setScalar(le),m.identity();for(let z of Te.torso)m.multiply(z.quaternion);y.copy(ga).applyQuaternion(x.copy(m).invert()),ie.position.addScaledVector(y,Te.sign*(Te.front?4:17)*(he-1));for(let z=0;z<3;z++){m.multiply(Te.chain[z].quaternion),y.copy(_a).applyQuaternion(x.copy(m).invert());let Q=Te.chain[z+1].position;Q.addScaledVector(y,Q.dot(y)*(he/le-1))}_e.scale.set(1+.067*R+.22*E,1+.021*P+.12*E,1),Te.web.scale.setScalar(.014+pe+E*(1-.83*pe)),k>.005&&b(Te,k,C,A,B,w)}e.Tip.scale.set(1+.11*pe+.16*E,1+.043*R+.048*H,1+.19*pe);for(let Te=0;Te<u.length;Te++){let ie=B-.76*(Te+1);v(u[Te],_a,(.12+.052*Te)*E*Math.sin(ie)+.05*W*Math.sin(_*3-.63*Te)),v(u[Te],ga,(Te===0?-.14:-.023)*k+.02*Z*k)}v(e.Tip,Jd,.14*E*R*Math.cos(B-2.4)),v(e.Pelvis,_a,.079*E*Math.sin(B)),v(e.Spine,_a,-.104*E*Math.sin(B)),v(e.Neck,ga,U*(.22+.045*ce)-.14*k),v(e.Head,ga,U*(.13+.019*q)+.063*k),v(e.Jaw,ga,U*(-.24-.113*q)-.025*E),n(H,_,U)}}function pS(i,e,t){let n=i==="hunter",s=i==="shell",r=n?12.9:s?10.1:14.35,o=n?4.6:s?4.8:5.35,a=n?3.4:3.15;return Object.values(e).filter(l=>/Foot$|_toes$/.test(l.name)).map(l=>{let c=[[-3.5,.14,0],[2,0,0],[r,.08,0],[r-2.55,.11,o],[r-2.55,.11,-o],[r*.54,.02,o*.92],[r*.54,.02,-o*.92]];return{bone:l,points:c.map(([u,h,f])=>new wn(u,h-a,f).applyQuaternion(t[l.name].inverse))}})}function qs(i="reed"){let e=Tg.get(i);if(!e)throw new Error("Call loadAnimals() before creating a "+i);let t=mh(e.scene),{bones:n,bind:s,animated:r}=cS(t),o=uS(t,e.animations,r),a=i==="reed"?dS(t,n,s):null,l=new Zt,c=new Zt;l.add(c),c.add(t);let u=2.5/{reed:197.83,hunter:222,shell:156}[i];c.rotation.y=-Math.PI/2,c.scale.setScalar(u);let h=pS(i,n,s),f=new Mh,d=new Mh,m={legs:0,fins:0,wings:0,armor:0,star:0},x={swim:0,glide:0,sing:0,jump:0},p=0,g="",y=0;function v(b,M="idle",S={},_){let w=Sg(Number.isFinite(b)?b:0,0,.12);p+=w;let P=Number.isFinite(_)?_:p,R=!g;y=M===g?y+w:0,g=M;let N=R?1:-Math.expm1(-w*4.2),F=R?1:-Math.expm1(-w*15);for(let E in m){let W=Sg(Number(S?.[E])||0,0,3);m[E]+=(W-m[E])*N}for(let E in x)x[E]+=(+(M===E)-x[E])*F;o(w,M),a&&a(m,x,P,M==="jump"?y:1),t.position.y=0,c.updateMatrixWorld(!0),d.copy(t.matrixWorld).invert();let H=1/0;for(let{bone:E,points:W}of h){f.multiplyMatrices(d,E.matrixWorld);let U=f.elements;for(let D of W)H=Math.min(H,U[1]*D.x+U[5]*D.y+U[9]*D.z+U[13])}if(Number.isFinite(H)){let E=Math.max(x.swim,x.glide,x.jump*(1-Ti(y,.77,1))),W=Math.max(0,H+1.1)*Ti(H,.1,4),U=.36-H+(M==="run"?W:0),D=a?43*Hl(m.legs,.183,.319,.43):0;t.position.y=Math.max(U,Xs.lerp(U,D,E))}}return{root:l,update:v}}var yr=Math.PI,tn=yr*2,{sin:Mt,cos:Gt,abs:ms,hypot:Sh,floor:vr,min:Xl,max:lo,sqrt:mS,atan2:np}=Math,ya=i=>lo(0,Xl(1,i)),Wl=(i,e,t)=>i+(e-i)*t;function In(i,e,t){let n=ya((t-i)/(e-i));return n*n*(3-2*n)}var Vl=(i,e,t)=>Math.exp(-(i*i+e*e)/(t*t));function gs(i,e){let t=Math.imul(i,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/4294967296}function ql(i,e){let t=vr(i),n=vr(e),s=In(0,1,i-t),r=In(0,1,e-n);return Wl(Wl(gs(t,n),gs(t+1,n),s),Wl(gs(t,n+1),gs(t+1,n+1),s),r)}function ao(i,e){let t=ms(i+1.14*Mt(e*.21)+.33*Gt(e*.62)),n=ms(e-1.12*Mt(i*.28)+.52*Gt(i*.48)),s=ms(e+.66*(ms(i)-24))+lo(0,23-ms(i));return Xl(n,t,s,ms(Sh(i,e)-13.7)*1.45)}function gS(i,e,t){if(t<=9)return-3*(1-In(1,9,t));let n=ql(.073*i,.073*e)-.46,s=ql(.24*i,.24*e)-.5,r=1.48+.93*Mt(i*.114+.48*Gt(e*.19))*Mt(e*.168)+.82*Gt(.22*e+.108*i)+1.82*n+.44*s,o=In(.25,5,ao(i,e)),a=9.8*Vl(ms(i)-55,e+19,13.6)+5.2*Vl(i+13,e+57,16)+4.6*Vl(i-28,e-52,12),l=Vl(i-33,e-3,10),c=Vl(i+34,e-1,9),u=.49+.24*n+.12*s+In(12,26,t)*(lo(.04,r)*(.57+.49*o)*(1-.81*l)+a+1.48*c),h=70.3+1.36*(1+Mt(np(e,i)*9+n*2));return u*In(9,11,t)-(u+3.3)*In(h,h+5,t)}var Vi=152,Ys=tn/Vi,Wi=[0,2,4,6,7,8,8.6,9,9.45,10,10.5];for(let i=11;i<=83;i++)Wi.push(i);var tp=Wi.map(i=>Float32Array.from({length:Vi},(e,t)=>gS(i*Gt(t*Ys),i*Mt(t*Ys),i))),Ag=1/Mt(Ys);function nn(i,e){let t=(np(e,i)+tn)%tn,n=Xl(Vi-1,vr(t/Ys)),s=(n+1)%Vi,r=lo(0,(i*Mt((n+1)*Ys)-e*Gt((n+1)*Ys))*Ag),o=lo(0,(e*Gt(n*Ys)-i*Mt(n*Ys))*Ag),a=r+o;if(a>=83)return-3.3;let l;if(a>=11)l=vr(a);else for(l=0;a>=Wi[l+1];)++l;let c=tp[l],u=tp[l+1],h=(a-Wi[l])/(Wi[l+1]-Wi[l]);if(l&&o<=Wi[l]*(1-h)){let d=o/Wi[l];return c[n]*(1-h-d)+c[s]*d+u[n]*h}let f=r/Wi[l+1];return u[n]*f+u[s]*(h-f)+c[s]*(1-h)}var rt=(i,e,t)=>new K(i,e,t),ep=rt(0,1,0);var $t=(i,e,t=0)=>rt(i*Gt(e),t,i*Mt(e)),ei=(i,e,t=0)=>rt(i,nn(i,e)+t,e),yt=(i,e)=>i.clone().add(e),Yl=i=>new Ue(i),kn=(i,e,t)=>Yl(i).lerp(Yl(e),ya(t)),ti=class{p=[];c=[];face(e,t,n,s,r=s,o=s){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let a of[s,r,o]){let l=a.isColor?a:Yl(a);this.c.push(l.r,l.g,l.b)}}join(e,t){for(let n=0;n<e.length;n++){let s=(n+1)%e.length,[r,o]=e[n],[a,l]=e[s],[c,u]=t[s],[h,f]=t[n];this.face(r,h,a,o,f,l),this.face(h,c,a,f,u,l)}}rod(e,t,n,s,r,o=r,a=7){let l=t.clone().sub(e).normalize(),c=rt(0,0,0).crossVectors(ms(l.y)>.91?rt(0,0,1):ep,l).normalize(),u=c.clone().cross(l),h=(x,p,g)=>Array.from({length:a},(y,v)=>{let b=v*tn/a;return[yt(x,c.clone().multiplyScalar(p*Gt(b))).addScaledVector(u,p*Mt(b)),Yl(g).multiplyScalar(.9+.1*Gt(v*7))]}),f=e.distanceTo(t),d=h(e.clone().addScaledVector(l,-Xl(.13*f,.31*n)),n,r),m=h(t.clone().addScaledVector(l,Xl(.13*f,.31*s)),s,o);this.join(d,m)}tuft(e,t,n,s,r,o,a=7,l=0){let c;for(let u=0;u<=3;u++){let h=[];for(let f=0;f<a;f++){let d=f*tn/a+.29*u+l,m=!u||u===3?0:.85+.15*Mt(4*d+l),x=yt(e,rt(t*m*Gt(d),n*((u-1.5)*.61+.22*m*Mt(3*d)),s*m*Mt(d))),p=kn(r,o,u/3+.13*Mt(19*d));h.push([x,p])}if(u===2)this.join(c,h);else if(u)for(let f=0;f<a;f++){let d=(f+1)%a;u===1?this.face(c[f][0],h[d][0],h[f][0],c[f][1],h[d][1],h[f][1]):this.face(c[f][0],h[f][0],c[d][0],c[f][1],h[f][1],c[d][1])}c=h}}blade(e,t,n,s,r,o,a=3){let l=t.clone().cross(ep).normalize(),c=e,u=e;for(let h=1;h<=a;h++){let f=h/a,d=Mt(f*yr),m=e.clone().addScaledVector(t,f).addScaledVector(ep,s*d),x=m.clone().addScaledVector(l,-n*d),p=m.clone().addScaledVector(l,n*d),g=kn(r,o,(h-1)/a),y=kn(r,o,f);h>1&&this.face(c,x,u,g,y,g),h<a&&this.face(x,p,u,y,y,g),c=x,u=p}}geometry(){let e=new bt;return e.setAttribute("position",new $e(this.p,3)),e.setAttribute("color",new $e(this.c,3)),e.computeVertexNormals(),e}};function xS(){let i=[],e=[],t=[];for(let s=0;s<Wi.length;s++)for(let r=0;r<Vi;r++){let o=Wi[s],a=r*Ys,l=o*Gt(a),c=o*Mt(a),u=tp[s][r];i.push(l,u,c);let h=ql(l*.095,c*.095),f=ql(l*.55,c*.55),d=.45*h+.3*f+.25*gs(r,s),m=kn(13014112,16772017,d+.13),x=kn(615794,8510149,In(4,9,o)),p=kn(3305540,10861638,d);p.lerp(kn(8542521,15048773,d),In(19,49,l)*.89),p.lerp(kn(1589072,3967079,d),In(17,39,-l)*.92),p.lerp(kn(1791054,7186506,d),In(16,38,-c)*.88),p.lerp(kn(5675073,14333257,d),In(20,43,c)*.76),p.lerp(kn(7626833,12629376,d),In(5.2,10,u)*.74);let g=1-In(.63,2.41,ao(l,c)+.9*(f-.5));p.lerp(kn(11236161,15386236,d),g*.87);let y=m.clone().lerp(p,In(11.2,16.35,o+2*(h-.5)));if(y.lerp(m,In(68,74,o+2*d)),y.lerp(x,1-In(7,9.35,o)),y.multiplyScalar(.87+.19*f+.14*gs(73*r,s)),e.push(y.r,y.g,y.b),s){let v=(s-1)*Vi+r,b=(s-1)*Vi+(r+1)%Vi;s>1&&t.push(v,b,v+Vi),t.push(v+Vi,b,b+Vi)}}let n=new bt;return n.setAttribute("position",new $e(i,3)),n.setAttribute("color",new $e(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function _S(i,e,t,n){let r=new Uint8Array(262144);for(let f=0;f<256;f++)for(let d=0;d<256;d++){let m=(d+f*256)*4;r[m]=Math.round(ya((nn((d+.5)*.625-80,(f+.5)*.625-80)+4)/20)*255),r[m+1]=gs(d,f)*255,r[m+2]=gs(d+34,f+93)*255,r[m+3]=255}let o=new Ns(r,256,256);o.wrapS=o.wrapT=Fi,o.minFilter=o.magFilter=en,o.needsUpdate=!0;let a={field:{value:o},clock:e,flood:t,night:n},l=`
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
  `,c=new pt(new pr(1,24,14),new Yn({side:gn,depthWrite:!1,uniforms:a,vertexShader:`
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
      }`}));c.frustumCulled=!1,c.renderOrder=-1e3,i.add(c);let u=new Mi(520,520);u.rotateX(-yr/2);let h=new pt(u,new Yn({uniforms:a,transparent:!0,side:Rt,vertexShader:`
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
      }`}));h.renderOrder=2,h.frustumCulled=!1,i.add(h)}function Rg(i){let e=new Zt;e.name="Tidekin island",i.add(e);let t=1517719;function n(z=0,Q=1){return t=Math.imul(t,1664525)+1013904223>>>0,Wl(z,Q,t/4294967296)}let s={value:0},r={value:0},o={value:0};_S(e,s,r,o);let a=new Cn({vertexColors:!0,side:Rt}),l=new Ht({vertexColors:!0,side:Rt}),c=new ti,u=new ti,h=new ti,f=new ti,d=new ti;function m(z,Q=a){let j=z instanceof ti?z.geometry():z,X=new pt(j,Q);return X.receiveShadow=!0,e.add(X),X}let x=xS(),p=[],g=x.attributes.position;for(let z=0;z<g.count;z++)p.push(g.getX(z)*.155,g.getZ(z)*.155);x.setAttribute("uv",new $e(p,2));let y=new Uint8Array(16384*4);for(let z=0;z<16384;z++){let Q=z%128,j=vr(z/128),X=193+vr(30*gs(Q,j)+31*ql(.15*Q,.15*j));y.set([X,X,X,255],4*z)}let v=new Ns(y,128,128);v.wrapS=v.wrapT=Fi,v.generateMipmaps=!0,v.magFilter=en,v.minFilter=$n,v.needsUpdate=!0;let b=a.clone();b.map=v,m(x,b);function M(z,Q,j=0,X=!1){if(!Q.length)return;let G=a.clone();j&&(G.customProgramCacheKey=()=>"breeze"+j,G.onBeforeCompile=ye=>{ye.uniforms.breeze=s,ye.vertexShader=`uniform float breeze;
`+ye.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 root=instanceMatrix[3].xyz;
          float arc=sin(breeze*1.58+root.x*.44+root.z*.37)+.35*sin(breeze*3.06+root.z);
          transformed.x+=arc*max(0.,position.y)*WAVE;
          transformed.z+=arc*max(0.,position.y)*WAVE*.32;
        `.replaceAll("WAVE",j.toFixed(4)))});let ee=new Sn(z.geometry(),G,Q.length),se=new wt;Q.forEach(([ye,Me,Se,O],Fe)=>{se.rotation.y=Se,se.scale.setScalar(Me),se.position.copy(ye),se.updateMatrix(),ee.setMatrixAt(Fe,se.matrix),ee.setColorAt(Fe,Yl(O))}),ee.receiveShadow=!0,ee.castShadow=X,e.add(ee)}let S=[],_=[],w=[],P=[[0,17,5],[41,0,5],[-41,0,5],[0,-38,5],[0,38,6],[54,-19,5],[-54,-19,5],[-14,-16,3],[15,-22,3],[0,10,4],[-34,-18,4],[34,18,4]];for(let[z,Q]of[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5],[-10,21],[12,27]])P.push([z,Q,1.66]);function R(z,Q,j){return P.every(([X,G,ee])=>(z-X)**2+(Q-G)**2>(ee+j)**2)&&S.every(([X,G,ee])=>(z-X)**2+(Q-G)**2>(ee+j+.8)**2)}function N(z,Q,j,X=.36){function G(ee,se,ye){let Me=z+Gt(ee)*se,Se=Q+Mt(ee)*se*.89;_.push(Me,nn(Me,Se)+.04,Se),w.push(.018,.034,.021,ye)}for(let ee=0;ee<8;ee++)G(0,0,X),G(ee*yr/4,j,0),G((ee+1)*yr/4,j,0)}function F(z,Q,j){S.push([z,Q,j]),N(z,Q,j*1.87,.54)}function H(z,Q){for(let j=0;j<3;j++){let X=!1;for(let[G,ee,se]of S){let ye=z-G,Me=Q-ee,Se=se+.36,O=ye*ye+Me*Me;if(O>=Se*Se)continue;let Fe=(Se+.005)/(mS(O)||1);z=G+(O?ye*Fe:Se+.005),Q=ee+Me*Fe,X=!0}if(!X)break}return[z,Q]}function E(z,Q,j,X,G,ee,se,ye=1){let Se=n(0,tn),O;for(let Fe=0;Fe<5;Fe++){let Ie=[],Be=[0,.38,.74,.95,1][Fe];for(let xe=0;xe<7;xe++){let ge=Se+xe*tn/7,Ae=[1.3,.96,.77,.48,.018][Fe]*j*(1+ye*.16*Gt(xe*3+Se)),He=yt(Q,$t(Ae,ge,X*Be+ye*X*.026*Gt(xe*7.97)*Be));He.addScaledVector(se,Be*Be),Ie.push([He,kn(G,ee,Be*.97+.11*Mt(xe*4+Se))])}O&&z.join(O,Ie),O=Ie}}for(let z=0;z<66;z++){let Q=z*2.39996,j=n(95,151),X=ya((j-95)/60),G=kn(7382696,11783893,X),ee=kn(5279378,11321034,X);E(d,$t(j,Q,-8),n(6,18),n(15,38)+10*Mt(9*Q),G,ee,$t(3,Q))}m(d,new Ht({vertexColors:!0,side:Rt,fog:!1}));for(let z=0;z<20;z++){let Q=z*2.39996,j=n(7,18),X=43+j*Gt(Q),G=j*Mt(Q),ee=n(1.25,3.01);if(!R(X,G,ee*1.23)||ao(X,G)<2.2||Sh(X-45,ms(G)-5.8)<ee*1.23+2.75)continue;let se=ei(X,G,-1.95),ye=n(5,14);F(X,G,ee*1.23),E(c,se,ee,ye,8404528,16758612,$t(1.2,Q));let Me=yt(se,$t(1.2,Q,ye-.5));E(c,Me,ee*.37,n(1,3),16175964,16772546,$t(.38,Q))}function W(z,Q,j,X,G){let ee=G?0:X,se=G?X:0,ye=ei(z-ee,Q-se,-1.2),Me=ei(z+ee,Q+se,-1.2),Se=lo(ye.y,Me.y)+j;F(ye.x,ye.z,1.72),F(Me.x,Me.z,1.72);let O=Ie=>rt(z-ee*Gt(Ie),Wl(Ie<yr/2?ye.y:Me.y,Se,Mt(Ie)),Q-se*Gt(Ie)+.52*Mt(Ie)),Fe;for(let Ie=0;Ie<=26;Ie++){let Be=yr*Ie/26,xe=O(Be),ge=O(Be+.004).sub(O(Be-.004)).normalize(),Ae=rt(0,0,0).crossVectors(ge,G?rt(1,0,0):rt(0,0,1)).normalize(),He=Ae.clone().cross(ge),L=[];for(let T=0;T<10;T++){let J=T*tn/10+.31*Be,Ee=(1.6-.99*Mt(Be))*(1+.085*Mt(J*4+.73*Ie)+.047*Gt(Ie*3.2)),be=xe.clone().addScaledVector(Ae,Ee*Gt(J)).addScaledVector(He,Ee*Mt(J));L.push([be,kn(G?8927528:4141860,G?16368497:9925699,.28+.31*Mt(Be)+.18*Gt(4*J)+.11*Mt(3.1*Ie))])}if(Fe&&u.join(Fe,L),Fe=L,Ie>=6&&Ie<=20&&Ie%2===0){u.tuft(xe,1.3,.62,1.35,2514234,G?12375888:9167227,6);let T=xe.clone().add(rt(.15,-n(.71,2.58),0));u.rod(xe,T,.062,.032,4487484,10672219,4),f.tuft(T,.12,.25,.12,16089916,16772225,5)}}}W(45,0,10.3,5.8,!0),W(0,-46,10.4,5.7,!1);function U(z,Q,j,X){if(!R(z,Q,j*1.32))return;F(z,Q,j*1.25);let G=ei(z,Q,-.66),ee=G;for(let se=1;se<=5;se++){let ye=yt(G,$t(j*.52,se*1.08,1.68*se*j));u.rod(ee,ye,(1.28-se*.146)*j,(1.19-se*.146)*j,3746110,X?5589073:8537909,8),ee=ye}for(let se=0;se<6;se++){let ye=se*2.39996+z,Me=yt(G,$t(j*1.97,ye));Me.y=nn(Me.x,Me.z)-.24,u.rod(yt(G,rt(0,2.41*j,0)),Me,.52*j,.11*j,6372909,4932391,5);let Se=yt(G,$t(2.06*j,ye,j*(5.69+se*.4))),O=yt(G,$t(3.17*j,ye+.19,j*(7.11+.48*se)));u.rod(yt(G,rt(0,(4.3+se*.5)*j,0)),Se,.59*j,.32*j,4400694,6703417,5),u.rod(Se,O,.35*j,.09*j,6703417,9524533,5);let Fe=X?1255769:7611982,Ie=X?se%2?3648941:6065327:se%2?16744310:16757372;u.tuft(O,3.06*j,1.97*j,3.06*j,Fe,Ie,8,ye),u.tuft(yt(O,$t(j*1.5,ye,1.37*j)),2.22*j,1.34*j,2.05*j,Fe,Ie,6,ye);let Be=yt(O,rt(.14,-n(1.45,3.4)*j,.14));u.rod(O,Be,.053,.022,1461323,7974253,4),f.tuft(Be,.15,.35,.15,X?511743:16740180,X?12910580:16772502,5)}}for(let[z,Q,j]of[[-34,8,1.52],[-39,-9,1.1],[-50,1,1.95],[-44,12,1.36],[-27,-5,1.24]])U(z,Q,j,!0);for(let[z,Q,j]of[[-9,-29,1.14],[9,-34,1.33],[13,-45,1.64],[-12,-43,1.49],[-5,-55,1.64]])U(z,Q,j,!1);for(let z of[-1,1])for(let Q=0;Q<7;Q++){let j=tn*Q/7,X=z*(54+Gt(j)*6.6),G=-19+Mt(j)*6.6;if(!R(X,G,1)||X*z<52)continue;let ee=ei(X,G,-1.2),se=n(3.41,5.07);F(X,G,.81),E(c,ee,1,se,5002583,12824976,$t(.05,j)),f.tuft(yt(ee,rt(0,se+.13,0)),.26,.61,.26,z>0?16292642:1694437,16777147,5)}for(let z=0;z<8;z++){let Q=tn*z/8+.16,j=Gt(Q)*11.26,X=38+Mt(Q)*9.7;if(!R(j,X,2.02)||ms(j)<3)continue;let G=ei(j,X,-.32);F(j,X,2.48),u.rod(yt(G,rt(0,-1.86,0)),yt(G,rt(0,.31,0)),1.87,1.96,4404005,7294519,12);let ee=np(38-X,-j);u.rod(G,yt(G,rt(0,3.36,0)),1.85,1.75,8407085,14788185,12);for(let Me=0;Me<9;Me++){let Se=yt(G,$t(1.83,ee+yr/9+Me*tn/9,-.47));u.rod(Se,yt(Se,rt(0,3.93,0)),.1,.086,4927514,7950902,5)}for(let Me=0;Me<3;Me++){let Se=2.72-.81*Me,O=2.85+Me*.67,Fe=Me===1?z%2?954760:12208947:11428400;u.rod(yt(G,rt(0,O,0)),yt(G,rt(0,O+.92,0)),Se,lo(.11,Se-1.18),Fe,16764519,14)}let se=yt(G,$t(1.81,ee,1.37));u.rod(yt(se,rt(0,-1.31,0)),yt(se,rt(0,.77,0)),.62,.54,2170660,6895399,8),u.tuft(yt(se,rt(0,.72,0)),.69,.63,.69,4663082,6567213,8);let ye=yt(G,rt(0,4.93,0));u.rod(ye,yt(ye,rt(0,1.77,0)),.12,.067,5846817,9656375),f.face(yt(ye,rt(0,1.75,0)),yt(ye,rt(1.62,1.17,0)),yt(ye,rt(0,.81,0)),z%2?16740670:3464647),f.tuft(yt(se,$t(.71,ee,1)),.19,.35,.19,16745776,16772992,6)}function D(z,Q,j,X){let G=ei(z,Q,-.1),ee=yt(G,rt(.15*j,1.77*j,.07*j));u.rod(G,ee,.098*j,.053*j,1067569,11979073,5);for(let se=0;se<8;se++){let ye=tn*se/8;h.blade(G,$t(j*1.46,ye,.45*j),.29*j,.58*j,870713,8637257),h.blade(ee,$t(j*1.22,ye,.25*j),.28*j,.31*j,X,16763847),h.blade(ee,$t(j*.83,ye+.39,.59*j),.26*j,.12*j,16756277,X)}f.tuft(yt(ee,rt(0,.31*j,0)),.31*j,.29*j,.31*j,16750388,16773240,6),N(z,Q,j*1.31)}for(let[z,Q,j,X]of[[0,-38,1.49,15880358],[-14,-16,.97,1231037],[15,-22,1.04,16156468]]){for(let G of[-1,1]){let ee=z+G*3.28,se=Q-.92;S.every(([ye,Me,Se])=>Sh(ee-ye,se-Me)>Se+1.73)&&(F(ee,se,.63*j),D(ee,se,j,X))}for(let G=0;G<6;G++){let ee=z+(G%2?1:-1)*n(3.4,6),se=Q+n(-3.5,3.5),ye=j*n(.37,.56);S.every(([Me,Se,O])=>Sh(ee-Me,se-Se)>O+ye+1)&&D(ee,se,ye,X)}}let k=new ti,C=new ti,A=new ti,B=new ti,Z=new ti,ce=[],q=[],he=[],ne=[],pe=[],ae=rt(.52,2.54,.15),we=rt(.67,4.49,0);k.rod(rt(0,-.41,0),ae,.34,.23,5978152,10775861,6),k.rod(ae,we,.26,.18,8736811,11897160,6);for(let z=0;z<13;z++){let Q=z*2.39996;k.blade(we,$t(2.37-.056*z,Q,.21*z-1.43),.47,1.01,1199158,z%3?10274886:5290596,5)}C.rod(rt(0,-.5,0),rt(0,4.7,0),.48,.29,5059114,9002298,7);for(let z=0;z<4;z++){let Q=z*2.39996;C.tuft($t(z===3?0:1.12,Q,3.7+z*.69),1.93,1.85,1.92,1461318,z%2?10080086:6798681,6,Q)}for(let z=0;z<7;z++){let Q=z*2.39996;A.blade(rt(0,-.025,0),$t(.64-.068*z,Q,.23+.084*z),.13,.14,2117680,z%2?12311379:7386961,2)}for(let z=0;z<5;z++){let Q=tn*z/5;B.blade(rt(0,.28,0),$t(.25,Q,.17),.12,.055,16753214,16774082,2)}B.rod(rt(0,-.05,0),rt(0,.35,0),.041,.038,1001259,11786050,3),Z.tuft(rt(0,.17,0),.76,.63,.57,4932935,13088659,5);for(let[z,Q,j]of[[-7.6,11,1.14],[8.1,12,.89],[-12,4,1],[12,3,1.21],[-8,-9.4,1.29],[7,-10.7,1.12]])R(z,Q,.49)&&(F(z,Q,.45*j),ce.push([ei(z,Q),j,n(0,tn),16777215]));for(let z=0;z<308;z++){let Q=n(0,tn),j=n(19,69),X=j*Gt(Q),G=j*Mt(Q),ee=n(.82,1.67);if(!R(X,G,1.28*ee)||ao(X,G)<3.56||gs(vr(X/6),vr(G/6))<.19)continue;let se=j<29||X>22||G>33;F(X,G,(se?.53:.67)*ee);let ye=X<-22?8965887:G<-23?16765865:X>29?16764799:15990748;if((se?ce:q).push([ei(X,G),ee,n(0,tn),ye]),ce.length+q.length>=134)break}for(let z=0;z<337;z++){let Q=n(0,tn),j=n(10,68),X=j*Gt(Q),G=j*Mt(Q);if(ao(X,G)<1.82||!R(X,G,.52))continue;let ee=n(.45,1.49);for(let se=0;se<4;se++){let ye=X+n(-.91,.91),Me=G+n(-.88,.88),Se=ye<-20?9168624:ye>20?16757580:16777215;he.push([ei(ye,Me),n(.41,.84)*ee,n(0,tn),Se]),(se===1||se===2)&&ne.push([ei(ye,Me),n(.74,1.65)*ee,Q,se===1?16738648:16768375])}}for(let z=0;z<273;z++){let Q=n(0,tn),j=z%3?n(8.1,11.66):n(14,66),X=j*Gt(Q),G=j*Mt(Q);if(ao(X,G)<1.42||!R(X,G,.3))continue;let ee=n(.11,.53);pe.push([ei(X,G),ee,n(0,tn),z%2?16773835:12762295]),N(X,G,ee*.94)}for(let z=0;z<580;z++){let Q=n(0,tn),j=z<240?n(11.1,21):n(18,53),X=Gt(Q)*j,G=Mt(Q)*j;if(ao(X,G)<1.51||!R(X,G,.09))continue;let ee=n(.27,.64);for(let se=0;se<3;se++){let ye=X+n(-.37,.37),Me=G+n(-.31,.31);he.push([ei(ye,Me),ee*n(.7,1.26),se*2.4+Q,se===1?16770688:11399065])}z%3===1&&ne.push([ei(X,G),ee*1.73,Q,16759966])}M(k,ce,.019,!0),M(C,q,.009,!0),M(A,he,.14),M(B,ne,.12),M(Z,pe),m(c).castShadow=!0,m(u).castShadow=!0,m(h),m(f,l);let Te=new bt;Te.setAttribute("position",new $e(_,3)),Te.setAttribute("color",new $e(w,4)),m(Te,new Ht({side:Rt,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));let ie=new ti;for(let z=0;z<13;z++){let Q=$t(n(16,49),n(0,tn),n(11,21));for(let j of[-1,1]){let X=yt(Q,rt(.62*j,.32,.09));ie.face(Q,X,yt(Q,rt(0,.02,.31)),4478036,16771788,12437170),ie.face(X,yt(Q,rt(1.23*j,.21,.13)),yt(X,rt(0,0,.17)),16774099)}}let _e=m(ie,l);function le(z,Q=0,j=0){o.value=ya(j),s.value=z,r.value=3*ya(Q),_e.rotation.y=z*.083,_e.position.y=Mt(z*.83)*.67}return{group:e,ground:nn,resolve:H,update:le}}var{sin:Qe,cos:gt,atan2:Zl,min:Zs,max:fi,sqrt:yS,hypot:Eh,PI:co,exp:uo,abs:vS}=Math,hi=2*co,ip=[[-315,-99],[128,156],[399,-94],[-405,80],[-139,-171],[382,110],[130,-180],[-415,-61],[-85,192]],Cg=[[161,-72],[-219,135],[-26,-191]],ho=i=>Zs(1,fi(0,i)),wh=i=>ho(i)**2*(3-2*ho(i)),sp=(i,e)=>[e*gt(i),e*Qe(i)],Kl=(i,e)=>Eh(i.x-e.x,i.y-e.y),rp=1.92;function op(i){let e=Eh(i.x/572,i.y/237);e>1&&(i.x/=e,i.y/=e)}function Th(i,e,t){return i+(e-i)*t}function bS(i){let e=i.createElement("canvas"),t=e.width=512,n=e.height=320,s=e.getContext("2d"),r=s.createImageData(t,n);for(let o=0;o<n;o++)for(let a=0;a<t;a++){let l=a*.056,c=o*.071,u=l+.63*Qe(1.52*c+.41*gt(2*l))+.39*Qe(.63*l-.72*c),h=c+.93*gt(.61*l+.54*Qe(c*2))+.41*gt(1.53*l-.36*c),f=vS(Qe(u*1.63)+gt(h*2.19)+.3*gt(2*u+h)),d=uo(-f*9)+.18*uo(-f*2),m=4*(o*t+a);r.data[m]=78,r.data[m+1]=237,r.data[m+2]=231,r.data[m+3]=Zs(255,18+d*146+17*Qe(.65*u-h))}return s.putImageData(r,0,0),e}function Ig(i){let e=i.getContext("2d"),t=bS(i.ownerDocument||document),n={x:-130,y:20,vx:0,vy:0,angle:0},s=[[235,-5],[-270,92],[67,-167]].map(([X,G])=>({x:X,y:G,homeX:X,homeY:G,angle:co,cool:2,warn:0,dash:0})),r=7362,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=Array.from({length:222},()=>{let X=hi*o(),G=yS(o());return[gt(X)*G*617,Qe(X)*G*273,1+o()*2.5,hi*o()]}),l=[],c=[],u=ip.map(([X,G])=>({x:X,y:G})),h={x:0,y:0},f=0,d=0,m=0,x=0,p=0,g=0,y=0,v=1,b=0,M=!1,S=!1,_=!1,w=!1,P=!1,R=!1,N=0,F=[],H,E,W,U,D,k;function C(){H=i.width||1,E=i.height||1,k=E>H*1.12,U=H*.5,D=E*(k?.458:.466),W=k?Zs(H*.94/548,E*.568/1236):Zs(H*.965/1236,E*.6/554)}function A(X,G,ee,se=1){for(let ye=0;ye<ee;ye++){let Me=o()*hi,Se=o()*114+28;l.push({x:X.x,y:X.y,vx:Se*gt(Me),vy:Se*Qe(Me),r:(2+o()*3)*se,life:.66+o()*.53,color:G})}}function B(){for(let X of s)Object.assign(X,{x:X.homeX,y:X.homeY,warn:0,dash:0,cool:2.36})}function Z(){for(let G=0;G<3;G++){let ee=Zs(2,d)*3+G,se=u[ee],ye=.39*f+G*2.15;se.x=ip[ee][0]+19*gt(ye)+6*gt(.8*f-G),se.y=ip[ee][1]+19*Qe(ye)+6*Qe(.8*f-G)}let X=Zs(d,2);h.x=Cg[X][0]+9*gt(.61*f+X),h.y=Cg[X][1]+9*Qe(.61*f+X)}function ce(X,G){f+=X,x=fi(0,x-X),b=fi(0,b-X),y=fi(0,y-X);for(let xe=l.length-1;xe>=0;xe--){let ge=l[xe];ge.x+=ge.vx*X,ge.y+=ge.vy*X,ge.vx*=uo(-X*2.31),ge.vy*=uo(-X*2.31),(ge.life-=X)<=0&&l.splice(xe,1)}if(d===3)return;if(p>0){p=fi(0,p-X),p||(d++,F.length=0,v=1,_=!1,S=!1,c.length=0,x=0,P=!1,B(),A(n,"#b5ffe8",22,1.2));return}Z();let ee=G.x||0,se=-(G.y||0),ye=k?se:ee,Me=k?-ee:se,Se=Eh(ye,Me);g=fi(0,g-X),(v>.38||!G.held&&!g&&v>.08)&&(S=!1),M=!!(G.held||g)&&Se>.04&&!S,v=ho(v+X*(M?-.53:.19)),v||(S=!0);let O=(M?151:79)/fi(1,Se),Fe=ye*O+12*Qe(.011*n.y+.42*f)+5*Qe(.013*n.x+.67*f),Ie=Me*O+9*gt(.009*n.x-.47*f);n.vx=Th(n.vx,Fe,1-uo(-7.75*X)),n.vy=Th(n.vy,Ie,1-uo(-7.75*X)),n.x+=n.vx*X,n.y+=n.vy*X,op(n);let Be=Zl(n.vy,n.vx)-n.angle;Eh(n.vx,n.vy)>7&&(n.angle+=Zl(Qe(Be),gt(Be))*(1-uo(-X*10))),(!c.length||f-c[0].birth>.036)&&(c.unshift({x:n.x,y:n.y,birth:f}),c.length>25&&c.pop()),!(m&1<<d)&&Kl(n,h)<39&&(m|=1<<d,v=1,S=!1,_=!0,b=1.92,N++,A(h,"#64caff",8));for(let xe=0;xe<3;xe++){if(F.includes(xe))continue;let ge=u[d*3+xe];if(!(Kl(n,ge)>39)&&(F.push(xe),y=.74,v=Zs(1,v+.34),A(ge,"#ffdd77",7),F.length===3)){p=rp,M=!1,g=0,n.vx=0,n.vy=0;return}}for(let xe=0;xe<=d;xe++){let ge=s[xe];if(ge.cool-=X,ge.dash>0)ge.x+=gt(ge.angle)*252*X,ge.y+=Qe(ge.angle)*252*X,ge.dash=fi(0,ge.dash-X);else if(ge.warn>0)ge.warn=fi(0,ge.warn-X),ge.warn||(ge.dash=.74,ge.cool=4.6);else{let Ae=Kl(n,ge),He=ge.cool<=0&&Ae<221&&x<=0,L=He?n.x:ge.homeX+104*gt(f*.53+2.1*xe),T=He?n.y:ge.homeY+90*Qe(f*.53+2.1*xe);ge.angle=Zl(T-ge.y,L-ge.x);let J=He?44:34;ge.x+=gt(ge.angle)*J*X,ge.y+=Qe(ge.angle)*J*X,He&&Ae<169&&(ge.warn=.95)}if(op(ge),x<=0&&Kl(ge,n)<38){R=_,w=!_&&!P&&F.length>0,w&&(F.pop(),P=!0);let Ae=Zl(n.y-ge.y,n.x-ge.x);ge.x-=72*gt(Ae),ge.y-=72*Qe(Ae),op(ge),n.vx=228*gt(Ae),n.vy=228*Qe(Ae),ge.cool=5,ge.warn=ge.dash=0,x=4.8,A(n,_?"#64d6ff":"#ff8c9b",19),_=!1,y=0}}}function q(X){e.fillStyle=X,e.fill()}function he(X,G=1){e.strokeStyle=X,e.lineWidth=G,e.stroke()}function ne(X,G,ee,se,ye=ee,Me=0){e.beginPath(),e.ellipse(X,G,ee,ye,Me,0,hi),q(se)}function pe(X,G,ee,se,ye=1,Me=ee,Se=0){e.beginPath(),e.ellipse(X,G,ee,Me,Se,0,hi),he(se,ye)}function ae(X,G,ee,se,ye){let Me=e.createRadialGradient(X,G,0,X,G,ee);Me.addColorStop(0,se),ye&&Me.addColorStop(.39,ye),Me.addColorStop(1,"rgba(0,0,0,0)"),ne(X,G,ee,Me)}function we(X,G,ee,se){ne(X,G,ee,se),pe(X,G,ee,"#8ce8e662",fi(.6,ee*.061)),ne(X-ee*.37,G-ee*.54,ee*.26,"#f0ffffa8",ee*.11,-.49),ne(X+ee*.45,G+ee*.58,ee*.1,"#c2fffb78")}function Te(){let X=e.createRadialGradient(U*.88,D,.01,U,D,fi(H,E)*.78);X.addColorStop(0,"#087877"),X.addColorStop(.38,"#044151"),X.addColorStop(.75,"#012338"),X.addColorStop(1,"#011421"),e.fillStyle=X,e.fillRect(0,0,H,E),e.save(),e.globalCompositeOperation="screen",e.globalAlpha=.24,e.drawImage(t,-H*(.19+.066*Qe(f*.087)),-E*(.19+.07*gt(f*.093)),H*1.42,E*1.42),e.globalAlpha=.13,e.drawImage(t,-H*(.28+.05*Qe(f*.14)),-E*(.34+.13*Qe(f*.11)),H*1.9,E*1.9),e.globalAlpha=1,ae(H*.22,E*.18,H*.54,"#70f5dc31","#128a9e13"),e.restore()}function ie(){e.save(),e.scale(1,.423);let X=e.createRadialGradient(0,0,371,0,0,682);X.addColorStop(0,"#109d930a"),X.addColorStop(.59,"#0b918812"),X.addColorStop(.72,"#66edd32a"),X.addColorStop(.79,"#88fff536"),X.addColorStop(.81,"#113f593d"),X.addColorStop(1,"#00293100"),ne(0,0,686,X);for(let G=0;G<5;G++){e.beginPath();for(let ee=0;ee<=156;ee++){let se=hi*ee/156,ye=591+7*G+(2+G)*Qe(7*se+f*.76)+4*gt(9*se-f*.53+1.2*G);e.lineTo(ye*gt(se),ye*Qe(se))}he(G===1?"#90fbe875":"#94ffe524",G===1?2:1.5)}e.restore();for(let G=0;G<a.length;G++){let[ee,se,ye,Me]=a[G],Se=f*.37+Me,O=ee+19*gt(Se)+8*Qe(Se*1.83),Fe=se+12*Qe(Se);G<24?(e.globalAlpha=.36,we(O,Fe,ye*3.36,"#5cd8e73a"),e.globalAlpha=1):(e.globalAlpha=.22+.16*gt(Se*2.7),ne(O,Fe,ye,"#aeffef",ye*.38,Me+.12*Qe(Se)))}e.globalAlpha=1;for(let G=0;G<27;G++){let ee=G*2.39996+f*.004,se=653+47*Qe(8*G),ye=se*gt(ee),Me=se*.43*Qe(ee);e.save(),e.translate(ye,Me),e.rotate(Zl(.43*gt(ee),-Qe(ee))),e.globalAlpha=.36,ae(0,0,49,"#2cf1cc56");for(let Se=0;Se<6;Se++){let O=Se*8.5-22,Fe=3*Qe(.81*Se+f+G);ne(O,Fe,4.4,"#51d89a8e",7.1),pe(O,Fe,4.2,"#a9ffc963",1,7)}e.restore()}}function _e(X,G,ee){let se=f*2.41+ee,ye=Qe(se)*.5+.5,Me=G?"#a1ecff":"#ffe58d",Se=G?"#177dff":"#f98716";e.save(),e.translate(X.x,X.y),e.globalCompositeOperation="screen",ae(0,0,54+ye*9,G?"#1986ffda":"#ffa625bd",G?"#307cff54":"#ffb72f60"),pe(0,0,22+ye*4,G?"#a6e7ff87":"#ffd87573",1.22),e.restore(),e.save(),e.translate(X.x,X.y),e.rotate(.36*f+ee);let O=G?4:7;for(let Fe=0;Fe<O;Fe++){let Ie=hi*Fe/O,Be=11.1+2*Qe(1.7*se+Fe),[xe,ge]=sp(Ie,Be);ne(xe,ge,G?11:7.8,Se,G?5.47:6.9,Ie),pe(xe,ge,G?11:7.8,Me,1.37,G?5.47:6.9,Ie),ne(xe-1,ge-1,4.6,Me),ne(xe-2.1,ge-2,1.98,"#ffffff")}ne(0,0,8,Me),ne(-1,-1,5.46,"#fffde0");for(let Fe=0;Fe<7;Fe++){let[Ie,Be]=sp(Fe*2.39996+se*.19,28+4*Qe(se+Fe));ne(Ie,Be,1.31+.6*gt(Fe+se),Me)}e.restore()}function le(X,G){let ee=f*1.74+G*2.13;e.save(),e.translate(X.x,X.y),e.rotate(X.angle);let se=X.warn?1-X.warn/.95:0,ye=X.dash?Qe(co*X.dash/.74):0;ae(0,0,47+se*9,"#b6205c92","#df546432"),e.scale(1-.24*se+.26*ye,1+.16*se-.14*ye);for(let Se=0;Se<12;Se++){let O=hi*Se/12+ee*.16,Fe=35.5+4.2*Qe(ee*2.8+3*Se),Ie=Fe*gt(O)-9,Be=Fe*Qe(O);e.beginPath(),e.moveTo(16*gt(O-.22),16*Qe(O-.22)),e.quadraticCurveTo(28*gt(O+.29),28*Qe(O+.29),Ie,Be),e.quadraticCurveTo(22*gt(O+.29),22*Qe(O+.29),16*gt(O+.31),16*Qe(O+.31)),q(Se%2?"#cc205e":"#ff558d"),he("#ff98b3b3",1),ne(Ie,Be,2.58,"#ffb4c6")}let Me=e.createRadialGradient(-6,-6,1,0,0,24);Me.addColorStop(0,"#f9559e"),Me.addColorStop(.56,"#94154f"),Me.addColorStop(1,"#ff73a2"),ne(0,0,23,Me,20),pe(0,0,23,"#ffe1f1",1.46,20);for(let Se=0;Se<8;Se++){let O=hi*Se/8-ee*.69;ne(16*gt(O),13*Qe(O),2.25,"#ffadc2c8")}ne(4,0,11,"#55103f",9),pe(4,0,11,X.warn?"#ffefbc":"#ff5e8c",2.8,9),ne(8,0,4,X.warn?"#ffffff":"#ff63a7",6),e.restore()}function z(X,G,ee=!1){let se=f+G;e.save(),e.scale(X,X);let ye=d===0?"#64ffcb":d===1?"#8bf6fc":"#79ffd2",Me=Qe(se*5.5),Se=M?17:8,O=d?3:1;for(let ge=0;ge<O;ge++){let Ae=ge===0?0:ge===1?-1:1,He=Ae?48:82;e.beginPath();for(let L=0;L<=24;L++){let T=L/24,J=-26-T*He,Ee=Qe(se*Se-T*8.42+G)*(1+T*12)+Ae*(11+13*T),be=4.3*(1-T)+.61;e.lineTo(J,Ee-be)}for(let L=24;L>=0;L--){let T=L/24;e.lineTo(-26-T*He,Qe(se*Se-T*8.42+G)*(1+T*12)+Ae*(11+13*T)+4.3*(1-T)+.61)}e.closePath(),q(Ae?"#43e3d78f":"#4ef2d6e0"),he("#b8fff5be",1.24)}!ee&&y>0&&pe(0,0,43+(1-y/.74)*54,"#fff2b660",1.89),!ee&&_&&(pe(0,0,51+Me*2,"#71cdffc0",2.46,40),ae(0,0,79,"#025bfe40","#26a9ff34")),ae(0,0,72,x>3.8?"#ff4e8444":"#24fddb5c","#41dfb549");function Fe(ge,Ae=1){let He=1+.043*gt(3*ge+2.92*se)+.059*Qe(2*ge-se*3.28)+.019*Qe(ge*7+f*4);return[Ae*He*(38*gt(ge)+4),Ae*He*(27+3*gt(ge))*Qe(ge)]}for(let ge=0;ge<28;ge++){let Ae=hi*ge/28,[He,L]=Fe(Ae),[T,J]=Fe(Ae+.14*Qe(7*se+ge*.4),1.25+.065*Me);e.beginPath(),e.moveTo(He,L),e.quadraticCurveTo(Th(He,T,.5)+1.8*Qe(se*4),Th(L,J,.5),T,J),he("#a7ffea9c",1.13),d>1&&ge%2===0&&ne(T,J,1.68,ye)}let Ie=e.createRadialGradient(3,-7,1,4,0,42);Ie.addColorStop(0,"#48ddbe97"),Ie.addColorStop(.64,"#107584c7"),Ie.addColorStop(.92,"#7fffe2df"),Ie.addColorStop(1,"#ffffff");for(let ge=0;ge<2;ge++){e.beginPath();for(let Ae=0;Ae<=66;Ae++){let[He,L]=Fe(Ae*hi/66,ge?.87:1);e.lineTo(He,L)}e.closePath(),ge||q(Ie),he(x>3.85?"#ffc3be":ge?"#9cfffaa6":ye,ge?1.51:3)}for(let ge=0;ge<33;ge++){let Ae=ge*2.3999+se*.34,[He,L]=Fe(Ae,.51+.22*Qe(ge*1.92+f*.86));ne(He,L,1.8+Qe(ge*4+f),ge%4?"#beffe1ae":"#fff5a8")}for(let ge=0;ge<5;ge++){let Ae=ge*hi/5+se*.58,[He,L]=Fe(Ae,.655),T=Ae+Qe(se*2+ge)*.42;ne(He,L,6.1,"#104e62bf",3.38,T+co/2),pe(He,L,6.1,"#83dfeb",1,3.38,T+co/2);for(let J=-1;J<=1;J++)ne(He-2.83*J*Qe(T),L+2.83*J*gt(T),1.12,"#65ffcb")}let Be=4+2.71*Qe(se*2),xe=2.83*gt(se*1.67);we(Be,xe,13.07,"#132d5aea"),pe(Be,xe,13.11,ye,1.7);for(let ge=0;ge<3;ge++){let Ae=hi*ge/3+se,[He,L]=sp(Ae,6.16);ne(Be+He,xe+L,4.12,F.length>ge?"#ffe68a":"#7fafaeba"),ne(Be+He-1.24,xe+L-1.12,1.59,"#ffffffc7")}e.beginPath(),e.ellipse(2,0,33,23,.04,3.85,5.28),he("#efffffc7",2.71),e.restore()}function Q(){e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",Te(),e.save(),e.translate(U,D),k&&e.rotate(co/2),e.scale(W,W),e.lineCap=e.lineJoin="round",ie();for(let G of c){let ee=ho(1-(f-G.birth)/.89);ne(G.x,G.y,(M?18:12)*ee,M?"#74ffe02f":"#89fede14")}if(!p&&d<3){for(let G=0;G<3;G++)F.includes(G)||_e(u[d*3+G],!1,G);m&1<<d||_e(h,!0,4)}if(d<3){e.globalAlpha=p?ho(p/rp):1;for(let G=0;G<=d;G++)le(s[G],G);e.globalAlpha=1}for(let G of l)e.globalAlpha=ho(G.life),ne(G.x,G.y,G.r*ho(G.life*2),G.color);e.globalAlpha=1,e.save(),e.translate(n.x,n.y),e.rotate(n.angle);let X=1+.074*d+.032*F.length+.12*y;if(p){let G=1-p/rp,ee=wh((G-.19)/.69),se=Qe(G*co);ae(0,0,147*se+.05,"#edffdcce","#86ffe295"),e.save(),e.translate(0,18*ee),e.rotate(ee*.27),z(X*(1+.14*se),0),e.restore(),e.save(),e.globalAlpha=wh(G/.34)*(1-wh((G-.72)/.28)),e.translate(14*ee,-84*ee),e.rotate(-ee*.62),z(fi(.03,X*wh(G/.54)*.93),1.48,!0),e.restore(),pe(0,0,38+120*ee,"#b8ffe36e",2.3)}else z(X,0);e.restore(),e.restore()}Z();function j(X,G={}){C(),G.tap&&!S&&!p&&d<3&&(g=.46);let ee=Zs(.12,fi(0,X));for(;ee>1e-7;){let Ie=Zs(.016666666666666666,ee);ce(Ie,G),ee-=Ie}Z(),Q();let se=1/0,ye=[0,0];if(d<3&&!p)for(let Ie=0;Ie<3;Ie++){if(F.includes(Ie))continue;let Be=u[d*3+Ie],xe=Kl(Be,n);if(xe>=se)continue;se=xe;let ge=(Be.x-n.x)*W,Ae=(Be.y-n.y)*W;ye=k?[-Ae,ge]:[ge,Ae]}let Me=d===3,Se=Me?"Ready for shore":["First light","The shallows","Open water"][d],O=Me?"Your first lineage is ready.":p?d===2?"Your young are ready for shore.":"Your cell is dividing.":x>3.3?w?"You lost a meal. Find another cluster.":R?"The blue plankton softened the sting.":P?"Your membrane has grown tougher.":"Your membrane is recovering.":b>0?"Blue plankton helps your family grow fins.":s.some((Ie,Be)=>Be<=d&&Ie.warn>0)?"The pink tendrils pull in. Swim aside.":S?"Drift for a moment to rest.":_?"Feed on the golden clusters.":f<6?"Swim to the golden clusters. Avoid pink tendrils.":"Golden clusters feed you. Blue plankton protects you.",Fe=Me||p?"":F.length+" / 3 meals";return{title:Se,hint:O,action:"Swim",progress:Fe,aim:ye,done:Me,gifts:N,mask:m,meals:d*3+F.length}}return{step:j}}var{PI:Ei,sin:Ln,cos:fo,abs:po,atan2:Jl,hypot:jl,min:Pn,max:Tn,floor:ap,sqrt:MS,exp:zn}=Math,br=2*Ei,qi=i=>Pn(1,Tn(0,i)),cn=i=>qi(i)**2*(3-2*qi(i)),sn=(i,e,t)=>i+(e-i)*t,ni=[{name:"Orra",type:"Ocean world",x:-225,y:126,r:137,color:"#72f2ed",news:"Salt water has reached the delta."},{name:"Cinder",type:"Volcanic moon",x:-552,y:-532,r:78,color:"#ff9961",news:"The Long Tide follows this eclipse."},{name:"Halcyon",type:"Ringed giant",x:479,y:-435,r:162,color:"#ffdaa2",news:"The rings reveal the flood path."},{name:"Rime",type:"Ice moon",x:631,y:442,r:82,color:"#abceff",news:"The ice splits at the peak of the tide."}];function $l(i,e){let t=Math.imul(i,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/2147483648-1}function Pg(i,e){let t=ap(i),n=ap(e),s=cn(i-t),r=cn(e-n);return sn(sn($l(t,n),$l(t+1,n),s),sn($l(t,n+1),$l(t+1,n+1),s),r)}function Xi(i,e,t=4){let n=0,s=.65;for(let r=0;r<t;r++){n+=s*Pg(i,e);let o=1.82*i-1.1*e+3.71;e=1.1*i+1.82*e+16.4,i=o,s*=.52}return n}function Lg(i,e,t,n){let s=i.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d"),o=r.createImageData(e,t);for(let a=0;a<t;a++)for(let l=0;l<e;l++)n(o.data,4*(a*e+l),2*(l+.5)/e-1,2*(a+.5)/t-1);return r.putImageData(o,0,0),s}function SS(i){return Lg(i,466,336,(e,t,n,s)=>{let r=n*2.12+.34*s,o=s*2.73+.63*n,a=Xi(r*1.7,o*1.43),l=Xi(r*3+a*1.32,o*3-a*.54,6),c=Xi(r*9+l,o*9-l,3),u=s+.32*n+.18*a+.14*Ln(r*2.11)-.18,h=zn(-16*u*u),f=h*qi(.38+l+.51*c)+.22*qi(.46+.72*a),d=1-.68*cn((-c-.22)*2.1)*h,m=cn(.45-.75*n+a),x=zn(-33*(u+.027*l)**2)*cn(.2+1.4*l),p=zn(-3*((n-.67)**2+(s+.34)**2));e[t]=5+f*d*(84-71*m)+89*x+46*p,e[t+1]=11+f*d*(32+110*m)+68*x+15*p,e[t+2]=30+f*d*(83+60*m)+84*x+31*p,e[t+3]=255})}function wS(i,e,t){let n=Math.round([412,212,392,206][e]*t),s=[[89,201,255],[255,96,36],[255,208,151],[176,219,255]][e];return Lg(i,n,n,(r,o,a,l)=>{let c=a*a+l*l;if(c>=1)return;let u=MS(1-c),h=a*(1.34-.41*u),f=l*(1.34-.41*u),d=-.694*a-.53*l+.484*u,m=cn((d+.071)*3.55),x=.115+.94*Tn(0,d)**.69+.092*m,p=Xi(3*h+9.01*e,3*f-1.27),g=Xi(9*h+.54*p,9*f-.91*p,4),y=Xi(53*h,54*f,3),v,b,M,S=0;if(e===0){let P=Xi(2.95*h+.46*g+1.65,2.7*f+.29*p-2.06,7)-.105,R=cn(P*51+.45),N=cn((P+.21)*5.7),F=cn((po(f+.13*h)+.12*p-.908)*11),H=cn((P+.33*y-.34)*3.84),E=sn(0,1,qi(.42+.28*p+.15*y));v=sn(5+16*N,59+41*p+83*H,R),b=sn(37+41*E+100*N,121+35*g+22*H,R),M=sn(92+53*E+55*N,70+33*g+44*H,R);let W=h-.26,U=f+.21,D=5.74*zn(-17*(W*W+U*U)),k=W*fo(D)-U*Ln(D)+.09*g,C=W*Ln(D)+U*fo(D)+.14*p,A=Xi(k*5.35,C*12.46,6),B=qi(F+.84*cn((A+.27*y-.13)*1.71)+.18*cn((A+.19)*1.25));v=sn(v,246,B),b=sn(b,249,B),M=sn(M,237,B);let Z=zn(-73*((a+.37)**2+(l+.26)**2))*(1-R)*(1-B);v+=119*Z,b+=97*Z,M+=83*Z,S=R*(1-m)*cn((Pg(h*147,f*147)+g-.69)*3.5)*(1-B)}else if(e===1){let P=po(Xi(5.6*h+.67*p,5.6*f+1.2*g,5)+.08*y),R=zn(-P*23)*cn((g+.47)*1.81),N=.39+.28*p+.23*g+.22*y;v=82+144*N,b=32+59*N,M=38+42*N,S=1.81*R+.53*zn(-P*7)}else if(e===2){let P=l+.16*a,R=a-.24,N=(P-.21)*1.88,F=6.9*zn(-23*(R*R+N*N)),H=(R*Ln(F)+N*fo(F))/1.88+.21+.052*g+.024*y,E=Xi(h*2+2,H*24,5),W=.5+.5*Ln(H*36+1.71*E),U=.41+.21*Ln(H*82)+.29*p+.23*E,D=cn((W+.3*E-.42)*2);v=158+64*U+37*D,b=78+93*U+51*D,M=58+83*U+47*D;let k=cn((Ln(17*H+3.11)+E-.7)*2.16);v=sn(v,110,k),b=sn(b,171,k),M=sn(M,176,k)}else{let P=po(Xi(h*5+.32*p,f*6+.57*p,5)),R=qi(.86+.36*p+.28*g+.27*y-.74*zn(-P*28));v=31+204*R,b=87+161*R,M=164+90*R}let _=(1-u)**3*(.12+.81*m),w=.39*(1-m);r[o]=v*x+_*s[0]+255*S,r[o+1]=b*x+_*s[1]+132*S+9*w,r[o+2]=M*x+_*s[2]+19*S+37*w,r[o+3]=255*qi((1-c)*n*.33)})}function Ng(i){let e=i.getContext("2d"),t=i.ownerDocument||document,n=qi(Pn(i.width,i.height)/666)*.41+.59,s=SS(t),r=ni.map((ie,_e)=>wS(t,_e,n)),o={x:0,y:0,vx:0,vy:0,heading:2.63},a={x:-68,y:39},l=[],c=new Set,u=72013,h=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=Array.from({length:700},()=>[h(),h(),h(),br*h()]),d=Array.from({length:245},()=>[h()*br,1.22+h()*.66,.26+.92*h()]),m,x,p,g,y,v,b=0,M=0,S=0,_=-1,w=0,P=0,R=0,N=null,F=!1,H=1.49,E=4.85;function W(){m=Tn(1,i.width),x=Tn(1,i.height),p=Pn(m/519,x/548),v=Pn(m/480,x/604),g=m*.5,y=x*.458}let U=ie=>jl(ie.x-o.x,ie.y-o.y)-ie.r;function D(){let ie=1/0,_e=-1;for(let le=0;le<4;le++){let z=U(ni[le]);!c.has(le)&&z<ie&&(ie=z,_e=le)}return _e}function k(){N={x:o.x,y:o.y},S=.001}function C(ie,_e){if(b+=ie,P=Tn(0,P-ie),w=Tn(0,w-ie),S){S=Pn(E,S+ie);let Se=cn(S/(E-.41)),O=ni[0],Fe=sn(N.x,O.x,Se),Ie=sn(N.y,O.y-O.r*.71,Se);o.x=Fe+146*Ln(Se*Ei),o.y=Ie-221*Ln(Se*Ei);let Be=Ei*fo(Se*Ei),ge=Jl(O.y-O.r*.71-N.y-221*Be,O.x-N.x+146*Be)-o.heading;o.heading+=Jl(Ln(ge),fo(ge))*(1-zn(-ie*5.61)),a.x=sn(a.x,o.x,1-zn(-ie*4)),a.y=sn(a.y,o.y+O.r*.28,1-zn(-ie*4)),F=S>=E;return}if(M>0){M=Tn(0,M-ie),M||(_=R,c.add(_),w=1.65,R=D(),P=0,R<0&&k());return}let le=_e.x||0,z=-(_e.y||0),Q=jl(le,z),X=113*(.44+.56*cn((U(ni[R])-29)/104))/Tn(1,Q);if(o.vx=sn(o.vx,X*le,1-zn(-ie*7.4)),o.vy=sn(o.vy,X*z,1-zn(-ie*7.4)),Q>.01){let Se=Jl(z,le)-o.heading;o.heading+=Jl(Ln(Se),fo(Se))*(1-zn(-ie*11))}o.x=Tn(-946,Pn(946,o.x+o.vx*ie)),o.y=Tn(-862,Pn(812,o.y+o.vy*ie));for(let[Se,O]of ni.entries()){let Fe=jl(o.x-O.x,o.y-O.y);if(Fe<O.r+29){let Ie=(o.x-O.x)/Tn(.01,Fe),Be=(o.y-O.y)/Tn(.01,Fe);o.x=O.x+Ie*(O.r+29),o.y=O.y+Be*(O.r+29);let xe=Pn(0,o.vx*Ie+o.vy*Be);if(o.vx-=Ie*xe,o.vy-=Be*xe,c.has(Se)&&xe<0){let ge=o.vy*Ie-o.vx*Be,Ae=Pn(-xe,Tn(0,72-po(ge)))*(ge<0?-1:1);o.vx-=Be*Ae,o.vy+=Ie*Ae}}}(!l.length||b-l[0].t>.045)&&(l.unshift({x:o.x,y:o.y,t:b}),l.length>23&&l.pop());let G=D();G!==R&&U(ni[G])+19<U(ni[R])&&(R=G);let ee=ni[R],se=U(ee),ye=Pn(.36,101/(ee.r+se)),Me=1-zn(-ie*4.31);a.x=sn(a.x,o.x+(ee.x-o.x)*ye,Me),a.y=sn(a.y,o.y+(ee.y-o.y)*ye,Me),se<=91&&(P>0||_e.held)&&(P=0,M=H,o.vx=o.vy=0)}function A(ie,_e,le,z,Q=le,j=0){e.fillStyle=z,e.beginPath(),e.ellipse(ie,_e,le,Q,j,0,br),e.fill()}function B(ie,_e,le,z,Q=1,j=0,X=br){e.strokeStyle=z,e.lineWidth=Q,e.beginPath(),e.arc(ie,_e,le,j,X),e.stroke()}function Z(ie,_e,le,z){let Q=e.createRadialGradient(ie,_e,0,ie,_e,le);Q.addColorStop(0,z+"d3"),Q.addColorStop(.29,z+"58"),Q.addColorStop(1,z+"00"),A(ie,_e,le,Q)}function ce(ie,_e){e.beginPath();for(let le=0;le<_e.length;le+=2)e.lineTo(_e[le],_e[le+1]);e.closePath(),e.fillStyle=ie,e.fill()}function q(){e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.drawImage(s,(-.145-91e-6*a.x)*m,(-.149-91e-6*a.y)*x,m*1.3,x*1.3),e.globalCompositeOperation="screen";let ie=z=>z-ap(z);for(let z=0;z<f.length;z++){let[Q,j,X,G]=f[z],ee=.013+.109*X**4,se=ie(Q-a.x*ee*p/m)*m,ye=ie(j-a.y*ee*p/x)*x,Me=(.31+1.27*X**3)*v,Se=z%5===0?"#ffcd99":z%4===0?"#85baff":"#e2faff";e.globalAlpha=.45+.39*Ln(1.53*b+G),z%26===0&&(Z(se,ye,12*Me,Se),A(se,ye,.56*Me,Se,6*Me),A(se,ye,5*Me,Se,.57*Me)),A(se,ye,Me,Se)}let _e=m*(.84-57e-6*a.x),le=x*(.23-69e-6*a.y);e.globalAlpha=.87,Z(_e,le,172*v,"#e76c34"),Z(_e,le,41*v,"#ffa94d"),A(_e,le,46*v,"#ffb4706e",1.39*v),A(_e,le,8.36*v,"#fff2b6"),A(_e,le,7.4*v,"#fffef4"),e.globalAlpha=1,e.globalCompositeOperation="source-over"}function he(ie,_e){e.save(),e.rotate(-.21),e.scale(1,.274);for(let le=0;le<43;le++){let z=(1.227+le*.016)*ie;if(le>=24&&le<27||le===31||le===6)continue;let Q=le<7?"#ffe3ac":le>26?"#71d5dc":"#f5c49a";e.globalAlpha=.19+.59*$l(le,191)**2,B(0,0,z,Q,(le===23?.024:.0164)*ie,_e?0:Ei,_e?Ei:br)}e.globalAlpha=.64;for(let[le,z,Q]of d){let j=le+b*.149/z;_e===Ln(j)>0&&A(ie*z*fo(j),ie*z*Ln(j),Q,"#ffedce",Q*2)}e.restore()}function ne(ie){let _e=ni[ie],le=_e.r;e.save(),e.translate(_e.x,_e.y),ie===2&&he(le,!1);let z=e.createRadialGradient(0,0,le*.79,0,0,le*1.38);if(z.addColorStop(0,_e.color+"bd"),z.addColorStop(.35,_e.color+"59"),z.addColorStop(.48,_e.color+"17"),z.addColorStop(1,_e.color+"00"),A(0,0,le*1.38,z),e.drawImage(r[ie],-le,-le,le*2,le*2),B(0,0,le*.996,_e.color+"7a",1.63,Ei*.85,1.63*Ei),ie===2&&he(le,!0),!S){let Q=ie===R,j=c.has(ie),X=U(_e)<=91,G=j?"#69f8cb":Q?"#ffdb87":"#b4e8fb",ee=le+12+2.26*Ln(b*1.9);Q&&(e.setLineDash([1.3,5]),B(0,0,le+91,X?"#aaf9de9c":"#f5d79e6d",1.35),e.setLineDash([]));for(let se=0;se<4;se++){let ye=se*Ei*.5+.47+(Q?b*.12:0);B(0,0,ee,G,Q?2.04:1.05,ye,ye+(Q?.53:.23))}if(j&&(A(0,-le-16,10.8,"#071928"),B(0,-le-16,11,G,1.6),e.beginPath(),e.moveTo(-5,-le-16),e.lineTo(-1,-le-12),e.lineTo(5,-le-20),e.lineWidth=2,e.strokeStyle=G,e.stroke()),Q&&M){let se=1-M/H;e.save(),e.beginPath(),e.arc(0,0,le,0,br),e.clip();let ye=sn(-le,le,se),Me=e.createLinearGradient(0,ye-le*.67,0,ye);Me.addColorStop(0,"#69fff000"),Me.addColorStop(1,"#8ffff578"),e.fillStyle=Me,e.fillRect(-le,ye-le*.67,le*2,le*.67),e.fillStyle="#defffb",e.fillRect(-le,ye-1.5,2*le,3);for(let Se=-3;Se<=3;Se++)e.beginPath(),e.ellipse(0,0,po(Se)*le*.277+.1,le,.17,0,br),e.strokeStyle="#85fad746",e.lineWidth=.84,e.stroke();e.restore(),B(0,0,le+7,"#acffda",3.6,-Ei/2,br*se-Ei/2)}}e.restore()}function pe(){if(e.save(),e.translate(o.x,o.y),M){let le=1-M/H;for(let z=0;z<3;z++){let Q=(3*le+z)/5;B(0,0,16+Q*179,"#82ffc670",1.54)}}e.rotate(o.heading);let ie=S?1:qi(jl(o.vx,o.vy)/90),_e=1.18+.034*Ln(b*3.1);e.scale(_e,_e),Z(-11,0,37,"#29d6e3");for(let le of[-1,1]){e.save(),e.scale(1,le);let z=15+ie*26+Ln(b*27)*2;ce("#19bef075",[-9,4,-z,7,-9,10]),ce("#affffc",[-11,5,-z*.8,7,-11,8.8]),ce("#085069",[-16,1,12,1,-7,19,-18,21,-11,11]),ce("#dff7ea",[14,2,-9,18,-15,19,-6,7]),ce("#ef9c40",[8,3,-14,18,-6,8]),ce("#277888",[-11,5,8,6,-6,10,-15,10]),A(-11,7,4,"#99f9ff",1.59),A(-14,17,1.13,"#fff9d0"),e.restore()}ce("#4b87a0",[-12,-4,7,-6,25,0,7,6,-12,4]),ce("#fffbdd",[-6,-3,7,-5,25,0,2,0]),ce("#e99e49",[-8,-2,10,0,-8,3,-17,0]),A(7,0,7,"#09374f",3.56),A(9,-.9,3.6,"#69efe9",1.32),e.restore()}function ae(ie,_e,le){let z=ie.x-o.x,Q=ie.y-o.y,j=jl(z,Q),X=Jl(Q,z),G=z/j,ee=Q/j,se=Pn(G>0?(m*.88-_e)/G:(m*.12-_e)/G,ee>0?(x*.691-le)/ee:(x*.228-le)/ee),ye=Pn(Tn(66*v,se),Pn(141*v,(j-ie.r)*p*.62)),Me=_e+G*ye,Se=le+ee*ye,O=U(ie)<=91,Fe=O?"#81ffe0":"#ffdb8c";O||(e.save(),e.translate(Me,Se),e.rotate(X),e.scale(v,v),Z(0,0,20,"#ffc548"),ce(Fe,[-8,-8,10,0,-8,8,-4,0]),e.restore());let Ie=O?"Scan "+ie.name:ie.name+" \xB7 "+Math.ceil((U(ie)-91)*8)+" km",Be=Tn(10,14.3*v);e.font="600 "+Be+"px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle";let xe=e.measureText(Ie).width+Be*1.46,ge=Tn(xe*.5+6,Pn(m-xe*.5-6,Me)),Ae=Tn(x*.208,Pn(x*.703,(O?le:Se)+(Q<0?-1:1)*(O?51:28)*v));e.fillStyle="#051624d9",e.beginPath(),e.roundRect(ge-xe/2,Ae-Be,xe,Be*2,Be*.88),e.fill(),e.fillStyle=Fe,e.fillText(Ie,ge,Ae)}function we(){q();let ie=cn((S-2.53)/2.25),_e=p*(1+ie*3.81);if(e.save(),e.translate(g,y),e.scale(_e,_e),e.translate(-a.x,-a.y),e.lineCap="round",!S){for(let le=1;le<l.length;le++){let z=l[le],Q=l[le-1];e.globalAlpha=.49*qi(1-(b-z.t)),e.strokeStyle="#6bfbe5",e.lineWidth=1.25+2.81*(1-le/l.length),e.beginPath(),e.moveTo(z.x,z.y),e.lineTo(Q.x,Q.y),e.stroke()}e.globalAlpha=1}for(let le=0;le<4;le++){let z=ni[le],Q=z.r*2.2;po(z.x-a.x)<m/(2*_e)+Q&&po(z.y-a.y)<x*.64/_e+Q&&ne(le)}S&&(e.globalAlpha=1-cn((S-3.37)/.73)),pe(),e.restore(),!M&&!S&&ae(ni[R],g+(o.x-a.x)*p,y+(o.y-a.y)*p),S>3.31&&(e.fillStyle="rgba(189,246,239,"+cn((S-3.31)/1.54)+")",e.fillRect(0,0,m,x))}function Te(ie,_e={}){W(),_e.tap&&!M&&!S&&(P=.33);let le=Pn(.12,Tn(0,ie));for(;le>1e-7&&!F;){let G=Pn(le,.016666666666666666);C(G,_e),le-=G}we();let z=ni[R],Q=!!z&&!M&&U(z)<=91,j=S?"Return to Orra":M?z.name:"Planetary survey",X=S?S<1.71?ni[_].news:"Survey complete \xB7 returning to the coast":M?"Reading "+z.name+" \xB7 "+z.type.toLowerCase():Q?"In range \xB7 scan "+z.name+" now":w?ni[_].news:_e.held?"Scan armed \xB7 fly into the ring around "+z.name:"Fly to "+z.name+" \xB7 tap or hold Scan inside the ring";return{title:j,hint:X,progress:c.size+" / 4",action:"Scan",done:F,ready:Q,aim:M||S?[0,0]:[(z.x-o.x)*p,(z.y-o.y)*p]}}return{step:Te}}var{PI:Zi,sin:Ct,cos:fn,min:Dg,max:Ah,sqrt:TS}=Math,Ai=2*Zi,ht=(i=0,e=0,t=0)=>new K(i,e,t),ES=ht(0,1,0),vt=(i,e,t,n)=>ht(i.x+e,i.y+t,i.z+n),qt=(i,e,t,n=0)=>vt(i,e*fn(t),n,e*Ct(t)),Yi=(i,e=1)=>new Ue(i).multiplyScalar(e),Ki=class{positions=[];colors=[];face(e,t,n,s,r=s,o=s){this.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let a of[s,r,o]){let l=a.isColor?a:Yi(a);this.colors.push(l.r,l.g,l.b)}}join(e,t,n=!0){for(let s=0;s<e.length-(n?0:1);s++){let r=(s+1)%e.length,[o,a]=e[s],[l,c]=e[r],[u,h]=t[r],[f,d]=t[s];o.equals(l)||this.face(o,f,l,a,d,c),u.equals(f)||this.face(l,f,u,c,d,h)}}pole(e,t,n,s,r,o=r,a=7,l=!1){let c=t.clone().sub(e).normalize(),u=ht().crossVectors(c.y**2>.96?ht(0,0,1):ES,c).normalize(),h=u.clone().cross(c),f=(m,x,p)=>Array.from({length:a},(g,y)=>{let v=Ai*y/a;return[m.clone().addScaledVector(u,x*fn(v)).addScaledVector(h,x*Ct(v)),Yi(p,.89+.11*fn(y*2.4))]}),d=f(t,s,o);if(this.join(f(e,n,r),d),l)for(let m=0;m<a;m++)this.face(t,d[(m+1)%a][0],d[m][0],o)}bulb(e,t,n=10,s=0){let r;for(let[o,a,l]of t){let c=Array.from({length:n},(u,h)=>{let f=Ai*h/n,d=s?fn(f*s):0;return[qt(e,a*(1+.07*d),f,o),Yi(l,.97+.09*d)]});r&&this.join(r,c),r=c}}blade(e,t,n,s,r,o,a,l,c=0,u=5){let h;for(let f=0;f<=u;f++){let d=f/u,m=f===u?0:Ct(d*Zi),x=t+c*d,p=r*m**.68,g=qt(e,n*d,x,s*d+o*m),y=Yi(a).lerp(Yi(l),d*d*.46+d*.54),v=M=>qt(g,M*p,x+Zi/2,-p*(.36+M*c)),b=[[v(-1),Yi(y,.66)],[g,Yi(y,1.17)],[v(1),Yi(y,.82)]];h&&this.join(h,b,!1),h=b}}geometry(){let e=new bt;return e.setAttribute("position",new $e(this.positions,3)),e.setAttribute("color",new $e(this.colors,3)),e.computeVertexNormals(),e}};function AS(){let i=new Ki,e=new Ki,t=ht(0,-.085,0),n=ht(-.033,.225,.017),s=ht(.046,.558,-.014);i.pole(t,n,.054,.042,4864294,7885111,7),i.pole(n,s,.043,.021,7950644,7569721,6);function r(o,a,l,c,u){let h=qt(o,l,a,c);i.pole(o,h,.017,.006,4412203,8884799,5);for(let f=-1;f<=1;f+=2){let d=o.clone().lerp(h,f<0?.58:.72);i.blade(d,a+f*.83,.225,.035+.052*Ct(u),.071,.071,2181939,f>0?8760144:7381589,f*.17,4)}i.blade(h,a,.183,.05+.083*fn(u*4),.063,.05,4158522,12044132,-.17,4)}for(let o=0;o<8;o++){let a=2.39996*o,l=t.clone().lerp(n,.58+.14*Ct(a));o%2===0&&(i.pole(l,qt(t,.124,a),.028,.023,5914406,7950903,5),i.blade(l,a,.273,.075,.081,.069,1525292,7509578,.12,4)),r(n,a,.31+.053*fn(3*a),.106+.09*Ct(5*a),o)}for(let o=0;o<3;o++){let a=o*Ai/3+.18,l=n.clone().lerp(s,.21+o*.24),c=qt(l,.19,a+.14,.19),u=qt(c,.116,a,.175);i.pole(l,c,.028,.018,7424052,6845233,6),i.pole(c,u,.019,.009,5927465,8488497,5),r(c,a+1.24,.19,.095,o+5),i.blade(u,a+2.15,.212,.074,.069,.066,3695152,10272074,.2),i.blade(u,a-1.4,.161,.097,.053,.042,4221746,12110179,-.27);for(let h=0;h<3;h++){let f=a+(h-1)*1.55,d=.092+.013*fn(o*2+h),m=qt(u,h===1?.219:.155,f,-.044-.024*h-.019*fn(o+h)),x=vt(m,0,-d*.95,0);i.pole(u,m,.009,.006,7373609,7635257,4);let p=(o+h)%3,g=[10958107,10566420,11554581][p],y=[15291940,16087830,16750116][p],v=[16750376,16757550,16763475][p];e.bulb(x,[[-1.09*d,0,g],[-.67*d,.74*d,g],[-.18*d,d,y],[.48*d,.94*d,v],[.91*d,.58*d,v],[.98*d,0,y]],10,5);for(let b=0;b<4;b++){let M=b*Zi/2+f;e.face(qt(m,.022,M-.88,.005),qt(m,.022,M+.88,.005),qt(m,d*.69,M,-d*.12),5073192,5793841,8425772)}}}return r(s,2.31,.13,.264,14),r(s,.56,.095,.206,15),{bush:i,fruit:e}}function RS(i){let e=new Ki,[t,n,s]=[[1131388,2287824,12320754],[10167874,16748067,16772501],[6627975,16730524,16768502]][i],r=Yi(n,1.57);for(let o=0;o<11;o++){let a=o*Ai/11;e.blade(ht(),a,1.05+.13*Ct(3*a),.13+.12*fn(5*a),.29,.16,t,r,.18,7),e.blade(ht(0,.036,0),a+.26,.78,.42+.16*Ct(a*4),.204,.028,r,s,-.12,6),e.blade(ht(0,.058,0),a,.48,.63+.078*fn(6*a),.139,-.029,t,r,.092);let l=qt(ht(),.32,a,.67+.085*Ct(4*a));e.pole(ht(0,.15,0),l,.013,.019,15033893,16767561,4),e.bulb(l,[[-.065,0,15705378],[0,.044,16764206],[.06,0,16775813]],6)}return e.bulb(ht(),[[.05,0,t],[.29,.27,r],[.51,.19,16747799],[.69,.143,Yi(16760099,2)],[.86,0,Yi(16776621,2)]],12,6),e}function CS(){let i=new Ki,e=ht(),t=ht(0,0,.097),n=ht(.222,.035,.159),s=ht(.149,.02,-.129),r=ht(.137,.036,.189),o=ht(.176,.027,.003),a=ht(.152,.03,.091);return i.face(e,t,r,15100213,16758339,16775852),i.face(e,r,o,16744757,16777162,16772485),i.face(r,n,o,16580592,5701605,16774050),i.face(e,o,s,15106396,16774050,4390890),i.face(e,s,ht(.043,0,-.087),16768360,6881279,16773792),i.face(vt(a,.027,.005,0),vt(a,-.024,.005,.03),vt(a,-.01,.005,-.037),3625088),i.pole(ht(.007,0,-.074),t,.011,.016,6699081,16755788,4),i.pole(t,ht(.041,.044,.154),.004,.001,16768132,16777215,3),i}function IS(){let i=new Ki,e=ht();for(let t=0;t<13;t++){let n=t*2.39996,s=.166*TS(t/12),r=qt(e,s*1.17,n,-.13),o=qt(e,s,n,.76),a=qt(e,s*2.16+.04,n,1.38+.32*Ct(n*3+.2));i.pole(r,o,.062,.054,9394209,16763990,6),i.pole(o,a,.054,.033,12681783,16770450,6,!0),i.blade(o,n,s*2.6+.18,.37,.061,.13,8750127,16373616,.26),t%3===0&&i.bulb(a,[[-.13,.044,11552290],[.045,.065,16421937],[.19,0,16771969]],6)}for(let t of[.26,.77]){i.pole(ht(0,t-.08,0),ht(0,t+.08,0),.259,.25,1132124,3786690,12);for(let n of[-.065,.06])i.pole(ht(0,t+n-.012,0),ht(0,t+n+.015,0),.263,.263,15713885,16772012,12)}return i}function PS(i,e,t,n,s){let r=new Ki,o=new Ki,a=ht(),l=ht(0,n,0),c=s?1144972:11288112,u=s?6483921:16756555,h=6895651,f=12153145,d=15973729,m=(g,y)=>qt(a,1.52-.44*y,g*Zi/2+Zi/4,n*y),x=(g,y,v,b=h,M=v)=>r.pole(g,y,v,M,b,f,6,!0);for(let g=0;g<4;g++){let y=g*Zi/2+Zi/4,v=m(g,0);v.y=i(e+v.x,t+v.z)-i(e,t)-.18,x(v,m(g,1),.19,h,.124),r.pole(v,vt(v,0,.56,0),.265,.239,4208698,9790281,8,!0);for(let b=0;b<2;b++){let M=.21+b*.39,S=M+.34;x(m(g,M),m(g+1,S),.073),x(m(g,S),m(g+1,M),.073),x(m(g,M),m(g+1,M),.091);let _=m(g,M);r.pole(vt(_,0,-.071,0),vt(_,0,.074,0),.219,.21,c,u,7)}x(m(g,.68),qt(l,1.69,y,-.12),.096)}for(let g of[-1,1])x(ht(g*.32,.12,-1.18),vt(l,g*.32,.53,-1.31),.05);for(let g=.25;g<n;g+=.38){let y=-1.18-.13*g/n;x(ht(-.36,g,y),ht(.36,g,y),.044,f)}r.pole(vt(l,0,-.46,0),vt(l,0,-.15,0),1.24,1.79,h,f,12),r.pole(vt(l,0,-.16,0),l,1.82,1.82,c,d,12,!0);for(let g=0;g<12;g++){let y=Ai*g/12,v=Ai*(g+1)/12,b=qt(l,1.68,y);x(b,vt(b,0,.78,0),.051),x(vt(b,0,.69,0),qt(l,1.68,v,.69),.05,f),!(g===8||g===9)&&r.face(qt(l,1.83,y,-.13),qt(l,1.83,v,-.13),qt(l,1.93,(y+v)*.5,-.73),c,c,u)}let p;if(s){r.pole(l,vt(l,0,1.94,0),1.11,.83,h,f,10,!0),r.pole(vt(l,0,1.81,0),vt(l,0,2.97,0),1.45,.18,c,u,10,!0),x(vt(l,0,2.22,0),vt(l,0,3.44,0),.092),p=vt(l,0,1.51,-2.18),r.pole(vt(l,0,1.51,0),p,.18,.19,h,d,8,!0);for(let y of[-1,1])x(vt(l,y*.65,.12,-1.11),vt(p,0,-.04,.34),.074);let g=(y,v,b=0)=>ht(y*fn(v),y*Ct(v),b);for(let y=0;y<5;y++){let v=Ai*y/5;o.pole(a,g(2.12,v),.071,.035,h,d,6,!0);let b=g(.46,v),M=g(2.05,v),S=g(1.93,v+.38,.11),_=g(.75,v+.23,.08);o.face(b,M,_,c,u,1402256),o.face(_,M,S,1402256,u,16772275),o.face(M,g(2.18,v+.18,.042),S,16766308)}o.pole(ht(0,0,-.21),ht(0,0,.18),.231,.28,d,c,10,!0),o.pole(ht(0,0,-.248),ht(0,0,-.2),.167,.188,u,d,10,!0)}else{r.pole(l,vt(l,0,.54,0),1.1,.75,h,d,10,!0);for(let y=0;y<6;y++){let v=qt(l,1.08,Ai*y/6);x(v,vt(v,0,2.64,0),.09,h,.064)}p=vt(l,0,1.43,0),o.bulb(a,[[-.89,0,c],[-.56,.54,15954968],[.21,.68,16765501],[.65,.31,16773783],[.89,0,16777215]],12,6);for(let y=0;y<6;y++){let v=Ai*y/6;o.pole(qt(a,.59,v,-.49),qt(a,.72,v,.26),.026,.022,d,16776159,5)}for(let y=0;y<2;y++){let v=vt(l,0,2.34+y*.71,0);r.pole(vt(v,0,-.09,0),v,1.83-.5*y,1.94-.5*y,h,d,12),r.pole(v,vt(v,0,.99,0),1.94-.5*y,.63-.49*y,c,u,12,!0)}let g=vt(l,0,5.32,0);x(vt(l,0,3.73,0),g,.072),r.face(g,vt(g,-1.46,-.41,.27),vt(g,0,-.89,0),d,2606773,1468032)}return{frame:r,moving:o,hub:p}}function Ug(i,e){let t=[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5]],n=[[-14,-16,1],[15,-22,1.1],[0,-38,1.36]],s=[[-10,21],[12,27]],r=new Zt;r.name="Sunfruit and lantern groves",i.add(r);let o=new Cn({vertexColors:!0,side:Rt}),a=new Ht({vertexColors:!0,side:Rt}),l=(C,A,B=0)=>ht(C,e(C,A)+B,A),c=new wt;function u(C,A,B=o,Z=0){let ce=C.geometry(),q=Z?new Sn(ce,B,Z):new pt(ce,B);return q.name=A,Z&&(q.instanceMatrix.setUsage(Gi),q.frustumCulled=!1),q.receiveShadow=B===o,r.add(q),q}function h(C,A,B,Z,ce,q,he,ne,pe,ae=pe,we=pe){c.position.set(B,Z,ce),c.rotation.set(q,he,ne,"YXZ"),c.scale.set(pe,ae,we),c.updateMatrix(),C.setMatrixAt(A,c.matrix)}let f=new Ki,d=[],m=[];function x(C,A,B){let Z=(ce,q,he)=>{d.push(ce,e(ce,q)+.034,q),m.push(.012,.029,.015,he)};for(let ce=0;ce<12;ce++){Z(C,A,.57);for(let q of[ce*Ai/12,(ce+1)*Ai/12])Z(C+B*fn(q),A+B*.94*Ct(q),0)}}function p(C,A,B,Z){let ce=l(C,A,.035);for(let q=0;q<12;q++){let he=B+q*2.39996,ne=q>=7,pe=(ne?.32:.61)*Z*(1+.22*Ct(he*5)),ae=(ne?.39:.145)*Z+.065*Ct(he*3),we=Ah(ae,e(C+pe*fn(he),A+pe*Ct(he))-ce.y+.09);f.blade(ce,he,pe,we,(ne?.096:.142)*Z,.143*Z,ne?1332277:933428,ne?12245328:q%2?4632679:10142775,.12*fn(he),4)}x(C,A,.75*Z)}let g=AS(),y=u(g.bush,"Sunfruit shrubs",o,t.length),v=u(g.fruit,"Ripe sunfruit",o,t.length),b={value:0},M=o.clone();M.onBeforeCompile=C=>{C.uniforms.stemTime=b,C.vertexShader=`uniform float stemTime;
`+C.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      float t=stemTime*1.48+dot(origin.xz,vec2(.38,.27));
      float breeze=sin(t)+.35*sin(1.92*t+origin.x);
      float lift=max(0.,position.y);
      transformed.x+=.034*lift*lift*breeze;
      transformed.z+=.012*lift*breeze;
      transformed.y+=.035*lift*length(position.xz)*sin(3.13*t+position.x*6.+position.z*4.);
    `)},y.material=v.material=M;let S=t.map(([C,A],B)=>{let Z=1.07+.078*Ct(B*2.74+1),ce=l(C,A);return x(C,A,.77*Z),{point:ce,size:Z,yaw:B*2.39996,spent:!1,flex:0}}),_=n.map(([C,A,B],Z)=>{p(C,A,Z,1.92*B);let ce=l(C,A,-.12),q=vt(ce,-.12*B,.79*B,.085*B),he=vt(ce,0,1.78*B,0);f.pole(ce,q,.128*B,.083*B,1922100,6792005),f.pole(q,vt(he,0,.095,0),.087*B,.13*B,6792005,8566598);for(let pe=0;pe<6;pe++)f.blade(q,pe*Ai/6,.89*B,.49*B,.162*B,.14*B,1268799,8243578,.25);let ne=u(RS(Z),"Star blossom "+(Z+1));return ne.position.copy(he),{petals:ne,top:he,s:B,open:0}});u(f,"Star blossom foliage");let w=[];function P(C,A,B,Z){let ce=m.length;x(C,A,B),w.push({start:ce,end:m.length,active:Z,shown:!0})}s.forEach(([C,A],B)=>P(C,A,.84,Z=>(Z.wood??0)===B));for(let C=0;C<2;C++){let A=C?3.1:-3.1;P(A,38,2.62,B=>B.towers>C);for(let B=0;B<4;B++){let Z=B*Zi/2+Zi/4;P(A+1.52*fn(Z),38+1.52*Ct(Z),.74,ce=>ce.towers>C)}}let R=new bt;R.setAttribute("position",new $e(d,3)),R.setAttribute("color",new $e(m,4));let N=new pt(R,new Ht({transparent:!0,depthWrite:!1,vertexColors:!0,side:Rt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));N.name="Plant contact shadows",r.add(N);let F=u(CS(),"Lantern moths",a,30),H=new Ki;H.bulb(ht(),[[-1,0,11699531],[0,.74,15121525],[1,0,15654321]],5);let E=u(H,"Golden pollen",o,36),W=u(IS(),"Gathering bundle"),U=[-3.1,3.1].map((C,A)=>{let Z=l(C,38),ce=PS(e,C,38,6.81-Z.y,!!A),q=u(ce.frame,A?"Tide mill":"Lantern tower");q.position.copy(Z),q.castShadow=!0;let he=u(ce.moving,A?"Woven rotor":"Lantern",A?o:a);return q.add(he),he.position.copy(ce.hub),{tower:q,rotor:he,height:0}}),D;function k(C,A={}){let B=D===void 0?1/0:Ah(0,Dg(.15,C-D));D=C;let Z=3*(A.tide||0),ce=0,q=0,he=0;for(let ae=0;ae<S.length;ae++){let we=S[ae],{point:Te,size:ie,yaw:_e}=we,le=!!A.eaten?.includes(ae);le&&!we.spent&&(we.flex=1),we.spent=le,we.flex*=Math.exp(-5.8*B);let z=we.flex*.078*Ct((1-we.flex)*10);h(y,ae,Te.x,Te.y,Te.z,z,_e,-z*.57,ie),le||h(v,q++,Te.x,Te.y,Te.z,z,_e,-z*.57,ie)}b.value=C,y.instanceMatrix.needsUpdate=!0;for(let ae=0;ae<_.length;ae++){let we=_[ae],{petals:Te,top:ie,s:_e}=we,le=A.star>ae;we.open+=(Number(le)-we.open)*(1-Math.exp(-B*3.2));let z=we.open,Q=_e*(.98+.33*z+.021*Ct(2*C+ae));Te.scale.set(Q,_e*(1.31-.19*z),Q),Te.rotation.set(.19+.07*Ct(C*1.33+ae),ae*1.13+.32*z,.063*fn(C*1.51+ae));for(let j=0;j<5;j++){let X=j*2.4+ae*.85,G=C*(.73+.054*j)+X,ee=_e*(1.13+.34*z+.28*Ct(2.43*G)),se=ie.x+fn(G)*ee,ye=ie.z+Ct(G)*ee,Me=Ah(Z,ie.y)+_e*(1.14+.22*Ct(G*4.7)+.14*j)+.052*Ct(13*G),Se=.17+.93*Ct(C*(24+1.2*j)+X),O=.72+.12*Ct(X)+.18*z;for(let Fe=-1;Fe<=1;Fe+=2)h(F,he++,se,Me,ye,.14*fn(3*G),-G,Fe*Se,O*Fe,O,O)}if(z>.003)for(let j=0;j<12;j++){let X=(C*.31+j*.412)%1,G=C*.84+j*2.4,ee=_e*(.23+.28*X);h(E,ce++,ie.x+ee*fn(G)+1.76*X,ie.y+_e*(.72+.63*X+.19*Ct(G*2)),ie.z+ee*Ct(G)+.61*X,G,C,0,.026*z*Ct(Zi*X))}}let ne=s[A.wood??0];if(W.visible=!!ne,ne){let[ae,we]=ne,Te=e(ae,we);W.position.set(ae,Te,we),W.rotation.set(.037*fn(2*C),.31,.079+.035*Ct(2.1*C))}for(let ae=0;ae<2;ae++){let we=U[ae],{tower:Te,rotor:ie}=we,_e=A.towers>ae;we.height=_e?Dg(1,we.height+B*1.2):0;let le=we.height;Te.visible=_e,Te.scale.y=Ah(.001,le*le*(3-2*le)),ae?ie.rotation.z=C*.61:(ie.rotation.y=C*.57,ie.scale.setScalar(1+.049*Ct(C*3.77)+.018*Ct(C*7.31)))}let pe=R.attributes.color;for(let ae of w){let we=ae.active(A);if(ae.shown!==we){ae.shown=we;for(let Te=ae.start+3;Te<ae.end;Te+=4)pe.array[Te]=we?m[Te]:0;pe.needsUpdate=!0}}v.count=q,F.count=he,E.count=ce,v.instanceMatrix.needsUpdate=F.instanceMatrix.needsUpdate=E.instanceMatrix.needsUpdate=!0}return k(0),D=void 0,{update:k,fruit:t,group:r}}var En=Math.PI,Ji=2*En,{sin:Je,cos:Qt,abs:Mr,min:Ql,max:Sr}=Math,te=(i=0,e=0,t=0)=>new K(i,e,t),LS=te(0,1,0),GE=te(0,0,1),di=(i,e=0,t=1)=>Ql(t,Sr(e,i)),xs=(i,e)=>1-Math.exp(-e*i),mo=i=>di(i)**2*(3-2*di(i)),va=(i,e,t)=>i+Math.atan2(Je(e-i),Qt(e-i))*t,ii=(i,e=te())=>{let t=new Zt;return t.position.copy(e),i.add(t),t};function Ma(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function NS(){let i=[],e=[];for(let n=0;n<=9;n++){let s=n/9,r=.018+Je(En*s)**.74;for(let o=-1;o<=1;o++)i.push(o*r,s,.19*Mr(o)*r+.3*s*s-Je(En*s)*.13);if(n<9)for(let o=0;o<2;o++){let a=3*n+o;e.push(a,a+1,a+3,a+3,a+1,a+4)}}let t=new bt;return t.setAttribute("position",new $e(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function DS(){let i={egg:new pr(1,12,8),chip:new dr(1,0),crown:new dr(1,1),stem:new Bi(1,1,1,7),taper:new Bi(.33,1,1,7),spike:new Bi(.015,1,1,8),leaf:NS()},e=new Cn({side:Rt}),t=new Ht({side:Rt});return function(s,r=!1){let o={};function a(h,f,d,m,x=0,p=0,g=0){let y=x?.isQuaternion?x:new on().setFromEuler(new ci(x,p,g,"YXZ")),v=typeof m=="number"?te(m,m,m):m,b=[new tt().compose(d,y,v),new Ue(f)];(o[h]??=[]).push(b)}function l(h,f,d,m,x="stem"){let p=d.clone().sub(f);p.lengthSq()<1e-7||a(x,h,f.clone().lerp(d,.5),te(m,p.length(),m),new on().setFromUnitVectors(LS,p.normalize()))}function c(h,f,d,m,x,p){a("leaf",h,f,te(p,x,p),m,d)}function u(){for(let[h,f]of Object.entries(o)){if(!f.length)continue;let d=new Sn(i[h],r?t:e,f.length);for(let m=0;m<f.length;m++)d.setMatrixAt(m,f[m][0]),d.setColorAt(m,f[m][1]);s.add(d),f.length=0}}return{add:a,rod:l,leaf:c,flush:u}}}function cp(i,e,t,n,s,r,o){i.background=new Ue(n),i.fog=new sl(n,r,o);let a=new pr(1,28,22),l=[],c=a.getAttribute("position"),u=new Ue(t),h=new Ue(s),f=new Ue(n);for(let m=0;m<c.count;m++){let x=c.getY(m),p=f.clone().lerp(x>0?u:h,di(Mr(x)*1.62)**.74);l.push(p.r,p.g,p.b)}a.setAttribute("color",new $e(l,3));let d=new pt(a,new Ht({side:gn,vertexColors:!0,fog:!1,depthWrite:!1}));return d.scale.setScalar(Ql(e.far*.83,Sr(90,o*1.4))),d.renderOrder=-10,i.add(d),()=>d.position.copy(e.position)}function up(i,e,t,n,s,r,o,a=0,l=0){i.update(e,t,n,s),i.root.position.copy(r),i.root.rotation.set(a,o,l,"YXZ")}function hp(i){let e=Math.tan((i.fov||54)*En/360);return di(.51/e*Sr(1,1.04/i.aspect),.88,1.94)}function fp(i){let e=0;return(t,n,s)=>(e=s&&n.held?e+t:0,!s||!n.tap&&e<i?!1:(e=0,!0))}function dp(i,e,t){return{title:i,hint:e,progress:"Complete",action:"Done",returning:!0,done:t}}function ba(i,e,t,n,s,r){for(let o=0;o<s;o++)i.leaf(n[o%n.length],e,Ji*o/s,r+.14*Je(o*2.4),t,t*.27)}function pp(i,e,t,n,s,r,o){let a=ii(i,t),l=e(a,!0),c=Ma(o);for(let u=0;u<s;u++){let h=te(c()-.5,c()-.5,c()-.5).multiply(n);l.add("chip",r,h,.014+c()*.032)}return l.flush(),u=>{a.position.y=t.y+.74*Je(u*.54),a.rotation.y=.043*u}}function Bg(i,e,t){let n=ii(i),s=e(n,!0);for(let o=0;o<24;o++){let a=o*Ji/24;s.add("chip",o%3?t:16775631,te(Je(a),.17*Je(5*a),Qt(a)),te(.035,.052,.035),0,a)}s.flush();let r=2;return n.visible=!1,{start(o){r=0,n.position.copy(o),n.visible=!0},update(o){n.visible&&(r+=o,n.scale.setScalar(.56+mo(r/.8)*1.85),n.position.y+=o*1.45,n.rotation.y+=o,n.visible=r<.89)}}}function US(i){let e=new Mi(122,122,86,86),t=e.getAttribute("position"),n=[],s=new Ue(14795409),r=new Ue(2459020);e.rotateX(-En/2);for(let a=0;a<t.count;a++){let l=t.getX(a),c=t.getZ(a),u=Je(c*.93+l*.32+1.1*Qt(.61*l)),h=.7*Je(.25*l+Je(.4*c))+.3*Qt(c*.47)+.17*u;t.setY(a,h);let f=r.clone().lerp(s,di(.57-h*.42+u*.14));n.push(f.r,f.g,f.b)}e.setAttribute("color",new $e(n,3)),e.computeVertexNormals();let o=new pt(e,new Cn({vertexColors:!0}));o.position.set(-7,-1,12),i.add(o)}function lp(i,e,t,n,s){let r=ii(i),o=e(r),a=ii(r),l=e(a),c=Ma(14031+s);for(let u=0;u<n;u++){let h=te((u%4-1.5)*.95,c()*1.45,(u/4|0)*1.42+c()*.51),f=u%3===0?16738128:16761149;o.add("egg",f,h,te(.085,.18,.31)),o.add("egg",1652038,h.clone().add(te(0,0,.11)),te(.091,.185,.058)),o.add("egg",16774862,h.clone().add(te(0,0,-.11)),te(.086,.18,.035));for(let d of[-1,1])o.add("chip",6176,h.clone().add(te(.062*d,.04,.215)),.035),o.leaf(1681304,h.clone().add(te(.026*d,0,.015)),d*2.6,1.65,.18,.036),l.add("chip",f,h.clone().add(te(0,d*.07,-.369)),te(.024,.061,.16),d*.62)}return o.flush(),l.flush(),u=>{let h=s+u*.35;r.position.copy(t).add(te(5.4*Je(h),.67*Je(2*h),4.4*Qt(h))),r.rotation.y=Math.atan2(5.4*Qt(h),-4.4*Je(h)),r.rotation.z=.09*Je(h),a.position.x=.061*Je(14*u+s)}}function FS(i,e,t,n){let s=ii(i,t),r=e(s),o=ii(s),a=e(o),l=e(o,!0),c=[[16729712,16755582],[10579421,15773183],[16746275,16767075],[1690273,9437161]];r.rod(1338985,te(0,-5.8,0),te(),.21,"taper");for(let h=0;h<13;h++)r.leaf(h%2?4045209:1478277,te(0,-4.9+h*.33,0),h*2.4,1,.95+(12-h)*.057,.28);ba(a,te(),1.65,c[n],12,1.16),ba(a,te(0,.25,0),1.21,c[n].slice().reverse(),9,.78),l.add("egg",n===3?13238271:16772490,te(0,.59,0),te(.34,.57,.34));for(let h=0;h<10;h++){let f=h*Ji/10,d=te(.53*Qt(f),.9+.12*Je(3*f),.53*Je(f));a.rod(16758594,te(),d,.033,"taper"),l.add("chip",16775881,d,.09)}r.flush(),a.flush(),l.flush();let u=0;return(h,f,d,m)=>{u+=(+d-u)*xs(4,f);let x=(d?1:m?.85:.63)+u*.37;o.rotation.y=h*.27,o.scale.set(x,.95+.12*Je(2*h+n),x),o.rotation.z=.11*Je(h+n),o.position.y=.13*Qt(h*1.84+n)}}function OS(i,e,t,n){let s=cp(i,e,8448226,1535628,672351,7,40);US(i);let r=Ma(321),o=n(i),a=n(i,!0),l=te(4,2.75,-1.6),c=[l,te(4,3.4,19),te(-15,4.1,28),te(-25,2.7,8),l],u=c.slice(1).map((N,F)=>FS(i,n,N,F)),h=["rain bells","ember fans","storm lilies","blue spring"],f=[lp(i,n,te(-1,3,9),12,0),lp(i,n,te(-7,4,23),9,4),lp(i,n,te(-21,2,10),9,9)],d=pp(i,n,te(-9,4,12),te(50,10,48),275,9825765,4),m=Bg(i,n,16774069);for(let N=0;N<78;N++){let F=Ji*N/78,H=N%3===0?6:23+r()*5,E=te(-10+Je(F)*H,-1,14+Qt(F)*H),W=1+r()*4;o.add("crown",N%2?3765625:4350070,E,te(1.6+r(),W,1.7+r()),.1,F,.1);for(let k=0;k<4;k++){let C=E.clone().add(te(r()*2-1,W*.79,r()*2-1));o.leaf(k%2?2800288:5614960,C,k*2.4,.23+r()*.65,1+r()*2,.28),o.add("chip",8020142,C,te(.33,.8,.33),0,0,k*.21)}if(N%2)continue;let U=E.clone().add(te(0,W*.8,0)),D=N%4?16735573:15439924;for(let k=-2;k<=2;k++){let C=U.clone().add(te(.34*k,.85+r()*.44,r()*.7-.35));o.rod(D,U,C,.11,"taper");for(let A of[-1,1]){let B=C.clone().add(te(.29*A,.35+r()*.3,.12));o.rod(D,C,B,.06,"taper"),a.add("chip",16762516,B,.063)}}}for(let N=0;N<40;N++){let F=Ji*N/40,H=6+r()*4,E=te(-10+Je(F)*H,r()*.55-1.3,13+Qt(F)*H);o.add("egg",15495515,E,te(.55,.18,.58),.25,F,.1),o.add("egg",16764017,E.clone().add(te(.17,.16,0)),te(.47,.13,.42),.25,F,.2)}o.flush(),a.flush();let x=new Ht({color:8519663,transparent:!0,opacity:.045,blending:Al,depthWrite:!1}),p=new Bi(.46,1.85,18,10,1,!0);for(let N=0;N<16;N++){let F=new pt(p,x);F.position.set(8-r()*38,7,r()*34),F.rotation.z=-.32,i.add(F)}let g=te(0,3,2.65),y=g.clone(),v=fp(.52),b=0,M=0,S=Math.atan2(4,16.35),_=S,w=0,P=0,R=0;return{step(N,F){M+=N;let H=c[b+1],E=H?H.clone().sub(g):te(),W=H?H.clone().sub(y).setY(0).normalize():te(Je(S),0,Qt(S)),U=te(-W.z,0,W.x),D=E.dot(W),k=H&&E.length()<3.35;F.tap&&!k&&(P=.72),P=Sr(0,P-N);let C=F.held||P>0,A=di(F.y+(C?1:0),-1,1);if(H){S=va(S,Math.atan2(W.x,W.z),xs(3.7,N));let we=di(D*.35+.26,.6,3.5);w=di(w+F.x*6.3*N,-we,we),Mr(F.x)<.1&&(w*=Math.exp(-1.65*N));let Te=H.clone().sub(y).setY(0).length(),ie=di(D-A*N*(C?8.6:5.55),2.45,Te),_e=g.y;g.copy(H).addScaledVector(W,-ie).addScaledVector(U,w),g.y=_e+(H.y+.3*Je(M*1.37)-_e)*xs(2,N),_=va(_,S-F.x*.42+(A<-.1?En:0),xs(6,N)),k=g.distanceTo(H)<3.35}else R+=N;up(t,N,"swim",F.rank,M,g,_,.06*Je(M*2.91),.18*F.x);let B=hp(e),Z=te(Je(S),0,Qt(S));e.position.copy(g).addScaledVector(Z,-5.35*B),e.position.y+=2.51*B;let ce=g.clone().addScaledVector(Z,3.3);ce.y+=.94,e.lookAt(ce),s(),v(N,F,k)&&(m.start(H.clone().add(te(0,.45,0))),y.copy(g),b++,w=0,P=0),u.forEach((we,Te)=>we(M,N,Te<b,Te===b)),f.forEach(we=>we(M)),d(M),m.update(N);let q=c[b+1];if(!q)return dp("Undertow","Gardens restored \u2022 Returning to shore",R>=1.1);let he=g.distanceTo(q),ne=he<3.35,pe=b===3,ae=pe?"Return":"Bloom";return{title:"Undertow",hint:ne?(F.held?"Keep holding ":"Tap ")+ae+(pe?" to finish":" to wake the "+h[b]):"Hold Swim to reach the "+h[b]+" \u2022 "+Math.ceil(he)+" m",progress:pe?"Final swim":b+" / 3 gardens",action:ne?ae:"Swim",done:!1}}}}function BS(i,e){let t=ii(i),n=e(t),s=e(t,!0);n.add("egg",1398900,te(),te(.91,.34,1.25)),n.add("egg",13041650,te(0,-.12,.04),te(.9,.26,1.2));let r=[];for(let h of[-1,1]){n.add("egg",729139,te(h*.54,.17,.84),te(.13,.125,.18)),s.add("chip",15989202,te(h*.56,.26,.89),.062),n.rod(3779237,te(h*.29,0,.9),te(h*.57,.12,1.55),.14,"taper");let f=ii(t,te(h*.46,.04,.1)),d=e(f),m=e(f,!0);for(let x=0;x<12;x++){let p=x/11,g=1.03-.91*p,y=te(h*1.97*p,-.12*p,-.22*p-.53*p*p);d.add("egg",x%3?2330525:4042662,y,te(.27,.205-.13*p,g)),x%2===0&&m.add("egg",10289123,y.clone().add(te(0,.18-.107*p,g*.31)),te(.081,.037,.104))}d.flush(),m.flush(),r.push({side:f,s:h})}n.flush(),s.flush();let o=[],a=t,l=new Bi(.065,.09,.55,7),c=new Cn({color:2196894});for(let h=0;h<6;h++){a=ii(a,te(0,0,h?-.52:-1.06));let f=new pt(l,c);f.position.z=-.27,f.rotation.x=En/2,a.add(f),o.push(a)}let u=e(a,!0);return u.add("egg",16768134,te(0,0,-.58),te(.15,.09,.33)),u.flush(),(h,f,d)=>{t.position.copy(h),t.rotation.set(.1*Je(2*f),En-mo(d*.75)*En,.24*Qt(f*1.3));for(let{side:m,s:x}of r)m.rotation.z=x*.46*Je(3.28*f);o.forEach((m,x)=>{m.rotation.y=.16*Je(f*3.3-x*.5),m.rotation.x=.087*Qt(f*3-x*.4)})}}function kS(i,e){let t=e(i),n=Ma(820);for(let a=0;a<108;a++){let l=a%2?1:-1,c=a>34,u=l*((c?32:17)+n()*(c?29:7)),h=n()*171-15,f=n()*3.5+1.6,d=n()*(c?25:16)+7;t.add("taper",a%2?8934477:8542805,te(u,d*.38,h),te(f*1.3,d*1.21,f*1.23));for(let m=0;m<5;m++){let x=[10575681,11432784,12615764,16759671,5732427][m];t.add("crown",x,te(u,d*(.19+m*.192),h),te(f*(1.3-m*.13),d*.25,f*(1.4-m*.15)))}for(let m=0;m<6;m++){let x=m*2.39996;t.add("crown",m%2?5410921:10929251,te(u+f*.59*Je(x),d*1.14,h+f*.53*Qt(x)),te(f*.47,f*.32,f*.48))}}for(let a=0;a<118;a++){let l=te(n()*61-30,.16,n()*151-16);t.add("chip",10086877,l,te(1+n()*3,.083,.35))}t.flush();let s=new pt(new Mi(270,280),new gl({color:1346967,shininess:74,specular:13762559}));s.rotation.x=-En/2,s.position.z=53,i.add(s);let r=ii(i),o=e(r,!0);for(let a=0;a<34;a++){let l=te(n()*91-45,21+n()*15,n()*144);for(let c=0;c<5;c++)o.add("crown",16773084,l.clone().add(te(c*3,Je(En*c/4)*1.2,0)),te(4.5,1.3+n(),3))}return o.flush(),a=>{r.position.x=1.2*Je(a*.37)}}function zS(i,e){let o=[],a=[],l=new Ue;function c(v,b,M,S){o.push(...v,...b,...M),l.setHex(S);for(let _=0;_<3;_++)a.push(l.r,l.g,l.b)}function u(v,b,M,S,_,w,P){let R=[];for(let N=0;N<=8;N++){let F=N*Ji/8;R.push([v+S*Qt(F),b+_*Je(F),M]),N!==0&&(c(R[N-1],R[N],[v,b,M+w],P),c(R[N],R[N-1],[v,b,M-w],P))}}let h=[],f=Ma(883);e.forEach((v,b)=>{let M=b%2?4:5;for(let S=0;S<M;S++)h.push({p:v,phase:S*Ji/M+b*.49,spin:(b%2?1:-1)*(.95+f()*.25),span:.89+.29*f(),radius:3.9+1.8*f(),rise:f()*1.8})});let d=new Cn({side:Rt,vertexColors:!0});function m(v){let b=new bt;b.setAttribute("position",new $e(o,3)),b.setAttribute("color",new $e(a,3)),b.computeVertexNormals(),o.length=a.length=0;let M=new Sn(b,d,h.length);return M.name=v,M.instanceMatrix.setUsage(Gi),M.frustumCulled=!1,i.add(M),M}u(0,0,0,.145,.147,.51,16773849),u(0,.076,.324,.117,.122,.203,16773849),u(0,.14,.337,.115,.076,.178,1455943),u(0,.083,.481,.06,.044,.221,16752183);for(let v of[-1,1])c([0,.019,-.205],[v*.088,.038,-.21],[v*.198,.09,-.84],16773849),c([0,.019,-.205],[v*.198,.09,-.84],[0,.037,-.49],10929862);let x=m("Windways terns"),p=[-1,1].map(v=>{let b=[[.06,.02,.14,-.18],[.56,.19,.18,-.13],[.84,.149,.095,-.16],[1.08,.12,-.05,-.255],[1.31,.13,-.32,-.335]];for(let M=1;M<b.length;M++){let[S,_,w,P]=b[M-1],[R,N,F,H]=b[M],E=[v*S,_,w],W=[v*S,_-.055,P],U=[v*R,N,F],D=[v*R,N-.055,H];c(E,U,W,M<4?16773849:1455943),c(W,U,D,M<3?10929862:1455943)}return m("Tern wing")}),g=new wt,y=new tt;return(v,b,M)=>{let S=0;for(let{p:_,phase:w,spin:P,span:R,radius:N,rise:F}of h){if(_.z<M.z-7||_.z>M.z+86)continue;let H=v*P+w,E=N+.43*Je(v*.76+w),W=_.x+Qt(H)*E,U=_.z+Je(H)*E*.88,D=mo((7-Math.hypot(W-b.x,U-b.z))/5),k=_.y+.16+F+.58*Je(H+w)+D*3,C=mo((6-Math.hypot(W-M.x,U-M.z))/4);g.position.set(W,k+Sr(0,M.y+2.7-k)*C,U);let A=Math.atan2(-Je(H)*P,.88*Qt(H)*P);g.rotation.set(-.11*Qt(H+w)-.14*D,A,Math.sign(P)*.38+.12*Je(H),"YXZ"),g.scale.setScalar(R),g.updateMatrix(),x.setMatrixAt(S,g.matrix);let B=Je(v*9.4+w)*(.032+.27*mo((Je(H*1.63)-.4)/.6)+.13*D);for(let Z=0;Z<2;Z++)y.makeRotationZ((Z?1:-1)*B).premultiply(g.matrix),p[Z].setMatrixAt(S,y);S++}for(let _ of[x,...p])_.count=S,_.instanceMatrix.needsUpdate=!0}}function HS(i,e,t,n){let s=cp(i,e,3054279,16767404,8832954,20,91),r=kS(i,n),o=[te(0,12,18),te(-4,14,34),te(1,16,51),te(5,12,68),te(-2,14,85),te(-5,15,101)],a=zS(i,o),l=BS(i,n),c=pp(i,n,te(0,12,55),te(28,8,112),215,16774859,132),u=te(0,12,0),h=te(-4,15,113),f=fp(.62),d=0,m=0,x=0,p=0,g=0,y=0,v=0;return{step(b,M){d+=b;let S=o[m]||h,_=S.z-u.z;o[m]&&M.tap&&(g=1.24),g=Sr(0,g-b);let w=g>0||M.held,P=S.x-u.x;v=o[m]&&_<=3.91&&Math.hypot(P,S.y-u.y)>=2.14&&Mr(M.x)<.1?v+b:0;let N=v>.65&&w,F=!o[m]||N?di(P*2,-5,5):-M.x*6.4;if(x+=(F-x)*xs(7,b),y)y+=b,u.z+=b*4.3;else{u.x=di(u.x+x*b,-11,11),Mr(M.x)<.08&&Mr(P)<1.65&&(u.x+=P*xs(2.35,b));let D=S.y+(w||!o[m]?.12:-3.26)+.28*Je(d*1.87);u.y+=(D-u.y)*xs(w?2.2:1.08,b);let k=Math.hypot(S.x-u.x,S.y-u.y)<2.14,C=5.5+di(M.y,-1,1)*2.3,A=o[m]?S.z-(k?0:3.9):S.z-3.5;u.z+=Sr(0,Ql(b*C,A-u.z)),o[m]&&u.z>=S.z-.002&&k&&(m++,v=0,g=Sr(g,.52)),f(b,M,!o[m]&&h.z-u.z<4.35)&&(y=.001)}p+=(x*.066-p)*xs(6,b),up(t,b,"glide",M.rank,d,u,x*.039,.035*Je(d*3)+(w?-.083:.08),-p),r(d),c(d);let H=h.clone();y?(H.x+=3.5*Je(y*1.8),H.y+=1.75*Je(y*1.12),H.z+=y*4.32):H.y+=.42*Je(d*2.3),l(H,d,y);let E=hp(e);if(e.position.set(u.x*.76,u.y+2.46*E,u.z-6.3*E),S=o[m]||h,e.lookAt(u.x*.65+S.x*.35,u.y+.42,u.z+6),s(),a(d,u,e.position),y)return dp("Windways","Windray freed \u2022 Returning to shore",y>=2.2);if(!o[m]){let D=h.z-u.z<4.35;return{title:"Windways",progress:"Rescue",action:D?"Free ray":"Glide",done:!1,hint:D?M.held?"Keep holding to free the windray":"Tap Free ray to finish":"Glide toward the windray beyond the flock"}}let W=S.x-u.x,U;return v>.65?U=M.held?"Keep holding Lift and let the wind carry you":"Stop steering and hold Lift to catch the updraft":Mr(W)>1.51?U="Steer "+(W>0?"left":"right")+" toward the seabirds and hold Lift":u.y<S.y-1?U="Hold Lift to climb toward the circling seabirds":u.y>S.y+1.62?U="Glide down toward the lower flock":U="Follow the circling seabirds \u2022 hold Lift",{title:"Windways",hint:U,progress:Math.ceil(h.z-u.z)+" m to ray",action:"Lift",done:!1}}}}function Fg(i,e,t){let n=ii(i),s=e(n),r=ii(n,te(0,.59,.2)),o=e(r);n.scale.setScalar(t),s.add("egg",1671062,te(0,.41,0),te(.29,.28,.43)),s.add("egg",16764259,te(0,.36,.14),te(.253,.254,.39)),o.add("egg",16748328,te(0,.1,0),te(.253,.25,.26)),o.add("egg",16773831,te(0,.04,.12),te(.21,.17,.18)),o.rod(16751126,te(0,.098,.17),te(0,.042,.57),.145,"spike");for(let l=-2;l<=2;l++)o.leaf(l%2?16761656:16077629,te(l*.038,.25,0),En+l*.43,.88,.42-l*l*.032,.084);let a=[];for(let l of[-1,1]){let c=ii(n,te(l*.21,.54,0)),u=e(c);o.add("egg",74812,te(l*.207,.14,.145),te(.052,.08,.07)),o.add("chip",16776952,te(l*.236,.173,.188),.021),s.rod(14510371,te(l*.14,.026,0),te(l*.1,.31,0),.037),s.add("egg",16286251,te(l*.14,.036,.069),te(.056,.037,.137)),s.leaf(1402233,te(l*.07,.49,-.17),En+l*.22,1.8,1.14,.095),s.add("egg",16758338,te(l*.295,.239,-1.2),te(.065,.033,.08)),u.add("egg",965536,te(l*.32,0,0),te(.45,.11,.24));for(let h=0;h<7;h++){let f=te(l*(.14+h*.085),0,0),d=te(l*(.29+h*.136),-.03,-.49+h*.06);u.rod(h%2?1127518:2581911,f,d,.084,"spike"),u.add("chip",11862002,f.clone().lerp(d,.54).add(te(0,.052,0)),.04)}u.flush(),a.push({s:l,side:c})}return o.flush(),s.flush(),(l,c,u,h)=>{n.position.copy(l),n.rotation.y=u;for(let{side:f,s:d}of a)f.rotation.order="YXZ",f.rotation.y=d*(1-h)*1.3,f.rotation.z=d*(-.24+(h*.87+.068)*Je(13*c));r.rotation.y=Je(2.67*c)*.3,r.rotation.x=Je(4.2*c)*.14}}function Og(i,e,t,n){let s=r=>e.clone().add(te(0,-r,0));i.add("taper",7818040,s(12),te(.69*t,22.5,.69*t)),i.add("stem",7688249,s(.63),te(.96*t,1.07,.96*t)),i.add("stem",7317063,s(.1),te(t,.2,t)),i.add("stem",11585888,s(.04),te(t*.8,.092,t*.8));for(let r=0;r<18;r++){let o=r*Ji/18,a=te(Je(o),0,Qt(o)),l=e.clone().addScaledVector(a,t*.93),c=l.clone().add(te(0,-.42,0));if(i.add("crown",r%3===0?5411399:3505237,c,te(.81,.46,.85)),i.rod(8144948,s(3.4),c,.41,"taper"),i.leaf(r%2?2392416:8432717,c,o,1.77,1.15,.42),r%3===0){let u=c.clone().add(te(.45,-2-n()*3,.4));i.rod(4752221,c,u,.068);for(let h=1;h<=5;h++)i.leaf(6860628,c.clone().lerp(u,h/5),o+h*2.4,2.51,.48,.15)}r%3===1&&(i.add("egg",r%2?16739398:16763459,l.clone().add(te(0,.16,0)),te(.124,.24,.122)),ba(i,l,.42,[16745313,16764759],5,.98))}}function GS(i,e,t,n){let s=cp(i,e,3904715,16767904,14527625,13,59),r=Ma(78045),o=n(i),a=n(i,!0),l=[te(0,0,0),te(0,1,8),te(-1,1.95,16),te(1.2,2.36,24),te(1.35,3.55,32),te(-.6,4.18,40),te(.5,5.1,48)],c={2:1,4:-1,5:1},u={};for(let E=0;E<l.length;E++){let W=l[E];if(Og(o,W,E===6?3.5:2.48,r),!c[E])continue;let U=W.clone().add(te(-c[E]*6.33,.45,0));Og(o,U,2.19,r);let D=ii(i,U),k=n(D,!0),C=n(D);C.add("egg",16751383,te(),te(.39,.67,.39)),C.rod(5214536,te(0,-1.45,0),te(0,-.29,0),.116,"taper"),ba(C,te(0,-1.29,0),.9,[4558656,9553991],7,.81),k.add("chip",16771206,te(0,.24,-.25),te(.27,.35,.25)),ba(C,te(0,-.45,0),.67,[16751906,16763977],8,1.18),ba(C,te(0,.5,0),.52,[4632184,12109632],5,.92),C.flush(),k.flush(),u[E]={q:U,sprout:D}}for(let E=0;E<106;E++){let W=te((E%2?1:-1)*(12.5+r()*29),-4+r()*16,r()*95-14),U=1.4+r()*3.9;o.add("taper",5849660,W.clone().add(te(0,-19,0)),te(U*.66,38,U*.65));for(let D=0;D<6;D++){let k=D*Ji/6;o.add("crown",D%2?2456168:4754776,W.clone().add(te(U*Je(k)*.74,r()*1.6,U*Qt(k)*.74)),te(U*.85,.49*U,U*.85))}o.add("crown",E%3?7708227:13737026,W.clone().add(te(0,U*.46,0)),te(U,.7*U,U)),a.add("crown",E%2?16768950:16772561,te(r()*60-30,-9-r()*4,r()*77-13),te(9,5,5))}let h=l[6].clone().add(te(-.89,0,1.48));for(let E=0;E<15;E++){let W=Ji*E/15;o.add("egg",E%2?11956280:9986873,h.clone().add(te(.86*Je(W),.15,.86*Qt(W))),te(.46,.16,.12),0,W,.14*Je(E))}o.flush(),a.flush();let f=Fg(i,n,1.22),d=Fg(i,n,1.53),m=Bg(i,n,16768873),x=pp(i,n,te(0,4,23),te(28,16,56),210,16771207,17),p=l[0].clone(),g=te(),y=te(),v=fp(.53),b=!1,M=0,S=0,_=0,w=!1,P=!1,R=0,N=0,F=0,H=0;return{step(E,W){M+=E;let U=S+1;if(w&&U<6&&_>.77&&W.tap&&(b=!0),!w&&!N){let he=v(E,W,!0)||b;if(b=!1,S===6)he&&(N=.001,m.start(h));else{Mr(W.x)>.33&&(H=Math.sign(W.x));let ne=c[U]&&c[U]===H;y.copy(ne?u[U].q:l[U]),F=va(F,Math.atan2(y.x-p.x,y.z-p.z),xs(7,E)),he&&(P=!!ne,w=!0,g.copy(p),_=0)}}if(w){_=Ql(1,_+E);let he=_*.72+.28*mo(_);p.lerpVectors(g,y,he),p.y+=_*(1-_)*11.2,F=va(F,Math.atan2(y.x-g.x,y.z-g.z),xs(15,E)),_>=1&&(S=U,w=!1,P&&(R++,u[U].sprout.visible=!1),m.start(p),H=0)}N&&(N+=E);for(let[he,{q:ne,sprout:pe}]of Object.entries(u))pe.position.y=ne.y+1.32,pe.rotation.z=.052*Je(2.1*M+Number(he)),pe.rotation.y=.6*Je(1.84*M);let D=mo(N/1.51),k=h.clone().add(te(-5+Qt(M)*3,4+.86*Je(M*2),3+Je(M)*3));k.lerp(h.clone().add(te(-1.24,0,0)),D),f(h,M,va(En,-En/2,D),.18+.14*Je(M*1.33)),d(k,M,va(M+En,En/2,D),1-D),up(t,E,w?"jump":"idle",W.rank,M,p,F,w?-.23*Je(_*Ji):0);let C=hp(e),A=w?g.y+(y.y-g.y)*_:p.y,B=w?y:l[Ql(S+1,6)];e.position.set(p.x*.96,A+4.65*C,p.z-6.2*C);let Z=di(e.aspect*.2,.09,.32);if(e.lookAt(p.x+(B.x-p.x)*Z,A+.65+(w?.85*Je(En*_):0),p.z+3),s(),x(M),m.update(E),N)return{...dp("Cloudroot","Fern is safe \u2022 Returning to shore",N>=2.34),progress:"Home \u2022 "+R+" seeds",seeds:R};let ce=c[S+1],q="Tap Jump for the next crown, or hold to chain jumps";return w?q=P?"Landing on an amber seed":"Landing on crown "+U+" of 6":S===6?q=W.held?"Keep holding to call Fern":"Tap Call to reunite Fern with her parent":ce&&(q=H===ce?"Amber route selected \u2022 tap Jump":"Tap Jump, or steer "+(ce>0?"right":"left")+" first for a seed"),{title:"Cloudroot",progress:(S===6?"Nest":S+" / 6")+" \u2022 "+R+" seeds",seeds:R,hint:q,action:S===6?"Call":"Jump",done:!1}}}}function kg(i,e,t,n){n.root.parent!==e&&e.add(n.root);let s={reef:OS,wind:HS,cloud:GS}[i];if(!s)throw new RangeError("Unknown expedition "+i);let r=s(e,t,n,DS()),o;return{step(a,l={}){return o?.done||(o=r.step(a,{x:0,y:0,...l})),o}}}var pi=["legs","fins","armor","wings"],xp=["trails","water","hunters","heights"],zg={reef:1,wind:3,cloud:0},ec=i=>i.reduce((e,t)=>e+t,0),_p=()=>[12,12,12,12],Hg=()=>[0,0,0,0],Gg=i=>Math.imul(i,1664525)+1013904223>>>0;function yp(i=Math.floor(Math.random()*4294967296)){return{seed:i>>>0,born:_p(),exposure:Hg(),records:[]}}function gp(i,e){return Array.isArray(i)&&i.length===pi.length&&i.every(e)}var mp=i=>gp(i,e=>Number.isInteger(e)&&e>=1)&&ec(i)===48;function VS(i){return i&&Number.isInteger(i.seed)&&i.seed>=0&&i.seed<=4294967295&&mp(i.born)&&gp(i.exposure,e=>Number.isFinite(e)&&e>=0&&e<=30)&&Array.isArray(i.records)&&i.records.length<=3&&i.records.every(e=>e&&Number.isInteger(e.gen)&&e.gen>=2&&e.gen<=4&&pi.includes(e.followed)&&(!e.sibling||pi.includes(e.sibling))&&[...xp,"mixed"].includes(e.habitat)&&mp(e.born)&&mp(e.young)&&gp(e.survivors,(t,n)=>Number.isInteger(t)&&t>=0&&t<=e.born[n]))}function tc(i){return VS(i.population)||(i.population=yp(i.time*1e3+i.gen*9137>>>0)),i.gen<4&&!pi.some((e,t)=>i.rank[e]<3&&i.population.born[t]>=2)&&(i.population.born=_p()),i.population}function Vg(i,e,t,n,s=0){if(i.gen>=4||i.won)return;let r=(i.population||tc(i)).exposure,o=t?1:n>=1.6?3:0;e>0&&(r[o]=Math.min(o===0?14:30,r[o]+e*(t?1.36:o===3?1.16:.47))),s>0&&(r[2]=Math.min(30,r[2]+s*5))}function vp(i){let e=(i.population||tc(i)).exposure,t=Math.max(...e);return t<.35?"mixed":xp[e.indexOf(t)]}var WS=[[.88,.39,.48,.61],[.4,.91,.43,.54],[.6,.49,.92,.54],[.56,.44,.38,.9]];function XS(i){let e=ec(i);if(!e)return _p();let t=i.map(o=>44*o/e),n=t.map(o=>1+Math.floor(o)),s=pi.map((o,a)=>a).sort((o,a)=>t[a]%1-t[o]%1),r=48-ec(n);for(let o=0;o<r;o++)n[s[o]]++;return n}function bp(i,e=""){let t=tc(i),n=t.exposure.slice();Object.hasOwn(zg,e)&&(n[zg[e]]+=52);let s=Math.max(...n)<.35?0:ec(n),r=pi.map((x,p)=>s?(n.reduce((g,y,v)=>g+y*WS[v][p],0)+1.2)/(s+2):.6),o=t.born.map((x,p)=>Math.round(x*r[p])),a=pi.map((x,p)=>p).filter(x=>o[x]&&i.rank[pi[x]]<3);a.sort((x,p)=>r[p]-r[x]||o[p]-o[x]);let l=a.shift(),c=Gg(t.seed)/4294967296*ec(a.map(x=>o[x])),u=a.find(x=>(c-=o[x])<0),h=[l,u].filter(x=>x!==void 0).map(x=>pi[x]),f=Math.max(...n),d=n.indexOf(f),m=f<.35||r[d]<Math.max(...r)?"mixed":xp[d];return{options:h,habitat:m,born:t.born.slice(),survivors:o,young:XS(o)}}function Mp(i){let e=i.population?.records?.at(-1);if(!e?.sibling||e.gen!==i.gen)return i.rank;let t={...i.rank};return t[e.followed]=Math.max(0,t[e.followed]-1),t[e.sibling]=Math.min(3,t[e.sibling]+1),t}function Wg(i,e,t){let{options:n,...s}=bp(i,t);if(!n.includes(e))return!1;let r=i.population;return r.records.push({...s,gen:i.gen+1,followed:e,sibling:n.find(o=>o!==e)||""}),r.seed=Gg(r.seed),r.born=s.young.slice(),r.exposure=Hg(),i.rank[e]++,!0}var _s={reef:{name:"Undertow",at:[0,10],tip:"Restore three coral gardens"},wind:{name:"Windways",at:[34,18],tip:"Follow the seabirds to a stranded windray"},cloud:{name:"Cloudroot",at:[-34,-18],tip:"Leap to the nest and call Fern"}},ys={legs:["Spring legs","Longer strides save breath on land. In water, long legs drag."],armor:["Stone plates","Thick plates soften bites and support a stronger jaw. Their weight slows a sprint."],fins:["Tide fins","Broad fins help you swim and heal in water. On land, they slow your stride."],wings:["Wind sails","Sails extend a bound and speed up a sprint. Running takes more breath."]},qS=[[-14,-16],[15,-22],[0,-38]],YS=[[-10,21],[12,27]],Sa=[0,38],wr=[[17,13],[-20,-12],[6,-32],[-36,11],[37,-8]],vs={east:[54,-19],west:[-54,-19]},Ut=(i,e)=>Math.hypot(e[0]-i[0],e[1]-i[1]),ji=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function wa(i){return{version:1,population:yp(i),pos:[0,17],heading:Math.PI,hp:100,breath:100,gen:1,meals:0,star:0,rank:{legs:0,fins:0,wings:0,armor:0,star:0},eaten:[],trips:[],taught:[],track:"",finish:"",seeds:0,wood:0,towers:0,time:0,tide:0,route:"",charted:!1,swam:!1,won:!1,kills:0,ward:0,hunters:wr.map(e=>({pos:[...e],hp:100,attack:0,cool:0})),notes:0}}function Ta(i){let e=t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&Math.hypot(...t)<72;return i?.version===1&&e(i.pos)&&Array.isArray(i.hunters)&&i.hunters.length===wr.length&&i.hunters.every(t=>e(t.pos)&&Number.isFinite(t.hp))&&Object.keys(wa(0).rank).every(t=>Number.isInteger(i.rank?.[t])&&i.rank[t]>=0&&i.rank[t]<=3)&&Array.isArray(i.eaten)&&Array.isArray(i.trips)&&i.trips.every(t=>Object.hasOwn(_s,t))&&[i.time,i.gen,i.star,i.hp,i.meals,i.tide,i.towers,i.wood].every(Number.isFinite)&&i.star>=0&&i.star<=3&&Number.isInteger(i.gen)&&i.gen>=1&&i.gen<=4&&Object.keys(ys).reduce((t,n)=>t+3-i.rank[n],0)>=4-i.gen&&i.meals>=0&&i.meals<=3&&Number.isInteger(i.towers)&&i.towers>=0&&i.towers<=2&&Number.isInteger(i.wood)&&i.wood>=i.towers&&i.wood<=Math.min(2,i.towers+1)&&(!i.taught||Array.isArray(i.taught)&&i.taught.every(t=>Rh(i).includes(t)))&&(!i.route||Object.hasOwn(vs,i.route))}function Sp(i,e){let t=-1,n=1/0;return e.forEach((s,r)=>{let o=Ut(i.pos,s);!i.eaten.includes(r)&&o<n&&(n=o,t=r)}),t}function Rh(i){return i.star===3?[...i.trips,"star"]:i.trips}var Ea=i=>i==="star"?"Starfall Grove":_s[i].name,Ch=i=>i==="east"?"Dawn Spires":"Moonwood";function Xg(i){return i.gen>=4?"":Rh(i).find(e=>!i.taught?.includes(e))||""}function Aa(i){return i.gen<4&&(i.meals>=3||i.huntMedal===!0||!!Xg(i))}function Ra(i,e,t=i.track){return i.route?[vs[i.route],Ch(i.route),"Call","Reach high ground and call Pip when the family is together."]:t==="star"&&i.star<3?[qS[i.star],"Starfall Grove","Sing","Stand by the next flower and sing to open it."]:i.won?null:i.gen<4?[e[Sp(i,e)],["","Pip is hungry","Along the water\u2019s edge","A growing family"][i.gen],"Feed","Share ripe sunfruit with Pip or explore a new habitat."]:i.towers<2?i.wood>i.towers?[Sa,"Return to the village","Build","Carry the reeds to the village and build a tower."]:[YS[i.wood],"Gather reeds","Gather","Collect a bundle of reeds for the next tower."]:i.charted?[Sa,"The Long Tide","Escape","Choose an escape route at the village."]:[Sa,"Read the tide","Watch","Watch the water from the village towers."]}function wp(i){return i.won?4:i.gen<4?0:i.towers<2?1:i.charted?3:2}function qg(i,e){return wp(i)!==3||!Object.hasOwn(vs,e)||i.route?!1:(i.route=e,i.tide=0,i.track="",!0)}function Yg(i){return i.huntMedal||i.meals>=3?"":Xg(i)}function Zg(i){return bp(i,Yg(i))}function Kg(i,e){if(!Object.hasOwn(ys,e)||!Aa(i)||i.rank[e]>=3)return!1;let t=Yg(i);return Wg(i,e,t)?(i.huntMedal?i.huntMedal=!1:i.meals>=3?i.meals=0:i.taught=[...i.taught||[],t],i.gen++,i.breath=i.hp=100,i.gen===4&&(i.meals=0),i.hunters.forEach((n,s)=>{n.hp<=0&&Ut(i.pos,wr[s])>6&&Object.assign(n,{hp:100,pos:[...wr[s]],attack:0,cool:2,stun:0,lunge:0,alert:0,death:0})}),!0):!1}function Jg(i,e,t=0){return e==="cloud"&&(i.seeds=Math.max(i.seeds,t)),!_s[e]||i.trips.includes(e)?!1:(i.trips.push(e),i.hp=i.breath=100,!0)}function jg(i,e,t=!1){return!e||e.hp<=0||Ut(i.pos,e.pos)>3.05||!t&&i.breath<10?0:(t||(i.breath-=10),e.hp=Math.max(0,e.hp-(t?33:26)-i.rank.armor*5),e.hp?1:(e.attack=0,i.kills++,2))}function $g(i,e){i.route&&(i.tide=ji(i.tide+e/28))}function Qg(i,e){return i.won||!i.route||!e||Ut(i.pos,vs[i.route])>3||Ut(i.pos,e)>4?!1:(i.finish=i.route,i.route="",i.won=!0,i.track="",i.tide=0,!0)}var lt=(i,e,t="",n=!1)=>'<button data-go="'+i+'" class="'+(n?"sun":"")+'">'+e+(t?"<small>"+t+"</small>":"")+"</button>",ZS=["Raise four generations","Build both watchtowers","Read the tide","Reach high ground"];function Tp(i){let e=wp(i),t=["Generation "+i.gen+" / 4",i.towers+" / 2 towers",i.charted?"Seen from the watchtower":"Watch from the village",i.route?"Call Pip on the ridge":"Choose one ridge"];return'<ol class="chapters">'+ZS.map((n,s)=>'<li class="'+(s<e?"done":s===e?"current":"")+'"><b>'+(s<e?"\u2713":s+1)+"</b><div>"+n+"<small>"+(s<e?"Complete":t[s])+"</small></div></li>").join("")+"</ol>"}function nc(i,e){let t=Ra(i,e,"");return t?i.gen<4?"Generation "+i.gen+" of 4. Pip needs "+["three more meals","two more meals","one more meal"][i.meals]+" to grow. Finishing a new adventure can also sustain a generation.":t[3]:"You saved Pip. Explore freely or view the ending."}function ex(i,e,t){let n={cell:"Feed on three golden clusters in each pool. Hold Swim while steering to move faster. Blue plankton protects you from a sting.",orbit:"Steer to each world and scan inside its ring. After four scans you will return to the coast.",star:"Find three tall flowers and sing beside each one. Their petals open in response to your call.",reef:"Swim to each of three gardens and use Bloom. Follow the beacon home and use Return. You can hold the action button.",wind:"Follow the circling seabirds. Hold Lift in the updrafts, then use Free ray.",cloud:"Jump between the crowns. When you reach the nest, use Call to bring Fern home."},s=e==="shore"&&i.track==="star"?"star":e;return'<div class="nextstep"><strong>'+(e==="title"?i.won?"Your family is safe":"Get Pip to high ground":s==="shore"?"Your next step":s==="cell"?"Begin as a cell":s==="orbit"?"Orbital survey":Ea(s))+"</strong><p>"+(n[s]||(e==="title"&&i.gen===1&&!i.meals&&!i.trips.length?"Start on shore with Pip or begin life in the tidal pools. The water rises when you choose a ridge.":nc(i,t)))+"</p></div>"+Tp(i)+"<p><strong>Find your way.</strong> Use WASD or the left stick. Drag to look. Press Q or tap Follow to face your destination. Hold \u2191 or Follow for help walking there. Open the map with M.</p><p><strong>Care for Pip.</strong> Find orange sunfruit. Press E or tap Feed and wait while Pip eats. If danger approaches, step away to leave the fruit for later. Press R or tap Call Pip to bring Pip close.</p><p><strong>First swim.</strong> Swim together in the pond to prepare for the Long Tide. If Pip hesitates later, call or wait nearby. Families with tide fins can enter the water right away.</p><p><strong>Natural selection.</strong> Young are born with different traits. Broad fins help in the pond, long legs on the open shore and sails on windy slopes. Thick plates help where hunters stalk the family.</p><p><strong>Follow a descendant.</strong> Share three meals or complete a new habitat. Choose which survivor to follow. Your sibling travels beside you with a different trait. Open the Family journal on the Map or press J to see how the population changed.</p><p><strong>Watch the banks.</strong> Hunters hear running and smell food. Walk quietly with Brace (B or right click) or slip into deep water. When one crouches, move aside or brace just before it lunges. Bite with F or left click. Hold Shift or Run to sprint. Press Space or double-tap Run for a short bound on land.</p><p><strong>The Long Tide.</strong> Bring reeds to the village twice to build the towers. Watch the water, choose one ridge, then call Pip at the top. If a path floods, swim or climb around it.</p>"+lt("back","Got it","",!0)}function tx(i){let e=Rh(i),t={star:"Lantern call",reef:"Deep water",wind:"Windy slopes",cloud:"Long climbs"},n=r=>r==="star"?lt(r,"Starfall Grove <span>"+i.star+" / 3</span>","Sing to three flowers \xB7 Lantern call"):lt(r,_s[r].name,_s[r].tip+" \xB7 "+t[r]),s=e.map(r=>'<div class="earned"><div><b>\u2713 '+Ea(r)+"</b><small>"+t[r]+"</small></div>"+(r==="star"?"":lt("replay-"+r,"Replay"))+"</div>").join("");return'<div class="divider">Other habitats</div>'+(e.length<4?'<p class="aside">'+(i.gen<4?"A first visit can support a generation. Pip keeps any meals you shared.":"Optional. Your family can finish the story without these.")+"</p>":"")+["star",...Object.keys(_s)].filter(r=>!e.includes(r)).map(n).join("")+s+(i.towers===2?lt("orbit","Orbital survey","Optional journey \xB7 Observe four worlds from space."):"")}function nx(i,e,t,n){let[s,r,o]=e,a=n?"Hold Follow":"Hold \u2191",l=n?"Tap "+o:"Press E",c={Feed:"share sunfruit",Sing:"sing to the flower",Gather:"gather reeds",Build:"build the "+(i.towers?"tide mill":"watchtower"),Watch:"look out over the water",Escape:"choose a ridge",Call:"call Pip to safety"},u={Feed:"a sunfruit shrub",Sing:"the next flower",Gather:"the reed beds",Build:"the village",Watch:"the watchtower",Escape:"the village",Call:"the ridge"},h=o==="Feed"?["Pip is hungry","Pip is growing","One more meal"][i.meals]:r,f=t?l+" to "+c[o]+".":a+" to find "+u[o]+".";return[h,f,""]}var{atan2:go,cos:Js,exp:Ep,hypot:Ca,max:ic,min:Ap,PI:KS,sin:$i}=Math,Ks=(i,e,t)=>Ap(t,ic(e,i)),ix=i=>go($i(i),Js(i)),JS={};function sx(i,e,t,n){let s=[[4.35,13.4],[-16,-5.1],[15,-8.6]],r=i.map((c,u)=>{let h=s[u]||[20*$i(u*2.4),20*Js(u*2.4)],f=[.88,1.01,.95][u%3];return c.root.scale.setScalar(f),{animal:c,scale:f,p:e.resolve(...h),yaw:go(h[1],-h[0]),speed:0,lean:0,pitch:0,alert:0,side:u%2?-1:1,clock:u*4.73,blocked:0}}),o,a;function l(c,u,h,f){let d=$i(h)*f,m=Js(h)*f;for(let x of[.93,-.86,.44,-.4,0]){let p=c+d*x,g=u+m*x,y=e.resolve(p,g);c+=y[0]-p,u+=y[1]-g}return[c,u]}return function(u,h,f,d,m,x,p){for(let H of r)H.animal.root.visible=f==="shore";if(f!=="shore"){o=a=void 0;return}let g=Ks(u,0,.075),[y,v]=d.pos,b=m.position,M=b.x-y,S=b.z-v,_=M*M+S*S,w=(y-(o??y))/(g||1),P=(v-(a??v))/(g||1),R=Ca(w,P),N=R<15?.42:0;o=y,a=v;let F=[[y,v,2.18,5.3]];for(let H of[x,p]){let{position:E,scale:W,visible:U}=H.root;U&&F.push([E.x,E.z,1.02+W.x,4.4])}for(let H of d.hunters||[])H.hp>0&&F.push([...H.pos,2.3,6.2]);for(let H=0;H<(d.towers||0);H++)F.push([H?3.1:-3.1,38,2.8,4.1]);for(let[H,E]of r.entries()){let ae=function(ue,me,Re,V){let ve=k-ue,de=C-me,Ce=Ca(ve,de);if(Ce>=Re)return;let Pe=1-Ce/Re,Ne=V*Pe*Pe;he+=Ne*(Ce>.001?ve/Ce:E.side),ne+=Ne*(Ce>.001?de/Ce:0),pe=ic(pe,Pe)},xe=function(ue,me,Re){let V=Fe-ue,ve=Ie-me,de=Ca(V,ve);if(de>=Re)return;let Ce=Ap(Re-de,Be);Fe+=Ce*(de>.001?V/de:$i(Se)),Ie+=Ce*(de>.001?ve/de:Js(Se))},{animal:W,p:U,scale:D}=E,[k,C]=U,A=Ca(k,C);E.clock+=g;let B=E.clock%(12.8+H*1.31),Z=go(k,C)+KS/2,ce=17.2+2.67*$i(.32*E.clock+H)+H*1.55,q=Z+Ks((A-ce)*.38,-1.29,1.29)+.2*$i(E.clock*1.21),he=$i(q),ne=Js(q),pe=0;for(let[ue,me,,Re]of F)ae(ue,me,Re,7);for(let ue of r)ue!==E&&ae(...ue.p,3.8,8);if(n(U,d.pos)<7.5){let ue=Ks(((k-y)*w+(C-v)*P)/(w*w+P*P||1),0,N);if(ue>0&&R>.05){ae(y+w*ue,v+P*ue,3.7,8);let me=((k-y)*P-(C-v)*w)/R,Re=Math.sign(me)||E.side,V=Ks((3.95-Math.abs(me))*.48,0,1.48);he+=Re*P*ue*V,ne-=Re*w*ue*V}}let we=Ks(((k-y)*M+(C-v)*S)/(_||1),0,1);ae(b.x,b.z,3.95,8),we>0&&we<1&&ae(y+M*we,v+S*we,2.34,6),A<13.65&&ae(0,0,14.1,38);let Te=go(he,ne),ie=D*(1.65+.13*E.speed),_e=k+ie*$i(Te),le=C+ie*Js(Te),z=e.resolve(_e,le),Q=z[0]-_e,j=z[1]-le,X=Ca(Q,j);E.blocked=ic(0,E.blocked-g);let G=Te;if(X>.003){let ue=go(Q,j);E.blocked||(E.side=Math.sign(ix(Te-ue))||E.side),E.blocked=.66,G=ue+E.side*1.34}E.alert=ic(E.alert-g*.41,pe);let ee=E.alert>.25,se=!ee&&B>8.2+H*1.31,ye=ix(G-E.yaw),Me=Ks(ye,-1,1)*(ee?6.3:3.1),Se=E.yaw+(se?0:Me*g),O=se?0:ee?3.9+Ap(1.7,E.alert*2):1.62+.21*$i(E.clock*1.35);E.speed+=(O*ic(.12,Js(ye))-E.speed)*(1-Ep(-g*(ee?11:6)));let Fe=k+$i(Se)*g*E.speed,Ie=C+Js(Se)*g*E.speed,Be=g*(N?Ks(R+2,7.4,11.4):7.4);for(let[ue,me,Re]of F)xe(ue,me,Re);for(let ue of r)ue!==E&&xe(...ue.p,1.11*(D+ue.scale));let ge=Ca(Fe-k,Ie-C);ge>Be&&(Fe=k+(Fe-k)*Be/ge,Ie=C+(Ie-C)*Be/ge);let Ae=l(Fe,Ie,Se,D);n(Ae,U)<=Be+g*.7+1e-4&&(E.p=Ae,E.yaw=Se);let He=n(U,E.p)/(g||1),L=e.ground(...E.p)<(d.tide||0)*3-.37,T=$i(E.yaw)*.55*D,J=Js(E.yaw)*.55*D,Ee=(ue,me)=>e.ground(E.p[0]+ue,E.p[1]+me),be=L?0:go(Ee(T,J)-Ee(-T,-J),1.1*D),De=L?0:go(Ee(J,-T)-Ee(-J,T),1.1*D);E.pitch+=(-Ks(be,-.48,.48)-E.pitch)*(1-Ep(-16*g)),E.lean+=(Ks(De,-.27,.27)-E.lean)*(1-Ep(-14*g)),t(W,E.p),W.root.rotation.set(E.pitch,E.yaw,E.lean,"YXZ");let Oe=He>2.94?"run":He>.24?"walk":se?"feed":"idle";W.update(g,Oe,JS,h)}}}var{min:Ih,max:Ph,sin:rx,cos:ox}=Math;function Rp(){return{boost:0,span:0,turn:0,flash:0,settle:0,pace:0,braced:0}}var sc=i=>Number.isFinite(i)?Ih(3,Ph(0,i)):0;function ax(i,e,t,n){let s=sc(i?.legs),r=sc(i?.fins),o=e?3.65*(.64+.2*r)-.1*s:3.65+.54*s-.11*r;if(n)return{speed:o*.48,breath:-4};if(!t)return{speed:o,breath:14};let a=sc(i?.wings),l=sc(i?.armor),c=o*(1.7+.09*a-.075*l),u=-13+s-a+(sc(i?.star)>1?3:0);return{speed:c,breath:u}}function lx(i,e,t,n){return i.boost||i.settle||e.breath<16?!1:(e.breath-=16,i.turn=t,i.span=i.boost=.5+.04*e.rank.legs+.08*e.rank.wings,i.pace=(n?6.45:4.35)+.52*e.rank.legs,e.heading=t,!0)}function cx(i,e,t,n){if(i.flash=Ph(0,i.flash-t),i.settle=i.settle-t<1e-9?0:i.settle-t,!i.boost)return 0;let s=Ih(i.boost,t);for(let o=s;o>0;o-=.026){let a=Ih(o,.026)*i.pace;e.pos=n(e.pos,rx(i.turn)*a,ox(i.turn)*a)}i.boost-=s,i.boost<1e-9&&(i.boost=0,i.settle=Ph(0,.26-(t-s)));let r=i.boost/i.span;return 4*r*(1-r)*(.43+.115*e.rank.legs)}function ux(i,e){let t=Sp(i,e);if(t<0||Ut(i.pos,e[t])>2.48||i.gen>=4||i.meals>=3)return null;let n=e[t],s=n[0]-i.pos[0],r=n[1]-i.pos[1],o=s||r?Math.atan2(s,r):i.heading,a=Ph(.81,1.52-Ut(i.pos,n));return{i:t,p:n,a:o,side:[n[0]-a*ox(o),n[1]+a*rx(o)],elapsed:0}}function hx(i,e,t,n,s){return s||Ut(i.pos,e.p)>2.5||i.eaten.includes(e.i)?"stop":Ut(t,e.p)>1.85?"wait":(e.elapsed+=n,e.elapsed<1.65-1e-9?"eat":(i.eaten.push(e.i),i.meals++,i.hp=Ih(100,i.hp+15),"done"))}function fx(i,e,t,n,s,r){if(i.swam||i.rank.fins||i.won)return"follow";if(n&&s)return i.swam=!0,"learned";if(!i.route||!n||(r&&(e.waited=!0),e.waited))return"follow";let o=e.hesitate||0;return e.hesitate=o+t,e.hesitate>=2.8?(e.waited=!0,"follow"):o?"wait":"listen"}var{min:Lh,max:Qi,ceil:jS,atan2:px,sin:ac,cos:Dh}=Math,Ia=(i,e)=>px(e[0]-i[0],e[1]-i[1]),$S=(i,e,t)=>i+px(ac(e-i),Dh(e-i))*t,dx=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite),js=i=>Number.isFinite(i)?Qi(0,i):0,Pa=(i,e)=>nn(i,e)<-.55,Ip=1.05,mx=.31;function rc(i,e,t){let n=Qi(1,jS(Ut(i,e)/.34));for(let s=1;s<=n;s++){let r=(e[0]-i[0])*s/n,o=(e[1]-i[1])*s/n,a=i[0]+r,l=i[1]+o;if(Pa(a,l))return!1;if(t){let[c,u]=t(i,r,o);if((a-c)**2+(l-u)**2>1e-4)return!1}}return!0}function Pp(i,e,t){i.lastSeen=[...e],i.alert=t}function Nh(i){i.alert=0,i.lastSeen=null}function oc(i){i.attack=i.lunge=0,i.aim=null}function Lp(i){if(i.route||i.hp<=0||Pa(...i.pos))return!1;let e=!1;for(let t of i.hunters)t.hp<=0||Ut(t.pos,i.pos)>14||!rc(t.pos,i.pos)||(Pp(t,i.pos,5.5),e=!0);return e}function QS(i,e){let t=Ia(i.pos,e.pos),n=Ut(i.pos,e.pos)+.95;i.aim=[i.pos[0]+ac(t)*n,i.pos[1]+Dh(t)*n],i.delay=i.attack=Ip,i.angle=t,i.behavior="crouch",i.action="brace"}function ew(i,e){i.action="idle",i.behavior="idle",i.death=Qi(0,js(i.death)-e),i.cool=Qi(0,js(i.cool)-e),i.stun=Qi(0,js(i.stun)-e),i.alert=Qi(0,js(i.alert)-e),(!i.alert||!dx(i.lastSeen)||Ut(i.lastSeen,i.pos)>24)&&Nh(i),i.attack=js(i.attack),i.lunge=js(i.lunge),!dx(i.aim)||Ut(i.aim,i.pos)>6.5||i.attack>Ip||i.lunge>mx?oc(i):i.attack&&(i.delay=Ip),i.hp||(oc(i),Nh(i))}function Cp(i,e,t,n,s){let r=Ut(i.pos,e);if(r<.24)return;let o=Ia(i.pos,e),a=Lh(r,n*t);i.angle=$S(i.angle,o,Lh(1,n*8));let l=ac(o-Ia(i.pos,[0,0]))<0?-1:1;for(let c of[0,l*.85,l*1.68,-l*1.68]){let u=s(i.pos,ac(o+c)*a,Dh(o+c)*a);if(!(Ut(u,i.pos)<a*.12)&&!(Pa(...u)&&!Pa(...i.pos))){i.pos=u,i.action=t>3?"run":"walk";return}}}function gx(i,e,t,n,s,r){if(i.hp<=0)return null;let o=n.guard&&i.breath>2&&!e.boost;e.braced=o?js(e.braced)+t:0,e.bite=Qi(0,js(e.bite)-t),e.recover=Qi(0,js(e.recover)-t);let a=i.route||n.protected,l=Pa(...i.pos),c=n.moving&&n.speed&&!o,u=c?13:o||!n.moving?4:n.wading?9:6.5,h=null,f=1/0,d=null;n.feeding&&!a&&Lp(i);function m(x,p){let g=x.hp;jg(i,x,p==="counter")&&(p==="bite"?(e.bite=.51,i.heading=Ia(i.pos,x.pos)):(x.stun=1.55,x.behavior="recover",e.recover=.45),x.hp?Pp(x,i.pos,2.2):(x.death=1,oc(x),Nh(x)),r(p,x,!x.hp,g-x.hp))}for(let[x,p]of i.hunters.entries()){if(ew(p,t),p.hp<=0)continue;let g=wr[x],y=Ut(p.pos,i.pos);Number.isFinite(p.angle)||(p.angle=Ia(p.pos,g));let v=Ut(g,p.pos)<18||y<3.05,b=!a&&!l&&v&&y<=u&&rc(p.pos,i.pos,s);if(a||!v?Nh(p):b&&Pp(p,i.pos,2.2),(a||p.stun)&&oc(p),p.stun)p.behavior="recover";else if(p.attack)p.attack=Qi(0,p.attack-t),p.action="brace",p.behavior="crouch",p.attack||(p.lunge=mx);else if(p.lunge){p.behavior="lunge",p.action="bite";let S=Lh(1,t/p.lunge),_=p.pos,w=[_[0]+(p.aim[0]-_[0])*S,_[1]+(p.aim[1]-_[1])*S];if(p.lunge=Qi(0,p.lunge-t),rc(_,w,s)?p.pos=w:p.lunge=0,!l&&Ut(p.pos,i.pos)<2.3&&rc(p.pos,i.pos,s)&&(p.lunge=0,!e.recover))if(o&&e.braced<=.55)m(p,"counter");else{e.recover=.94,e.flash=.24;let P=Lh(i.hp,o?4:Qi(7,17-3*i.rank.armor));if(i.hp-=P,r(o?"block":"hurt",p,!1,P),!i.hp)return null}p.lunge||(p.cool=1.15,oc(p))}else if(b&&y<=4.6&&!p.cool)QS(p,i),r("alert",p);else if(b){let S=y<5.25||c;p.behavior=S?"pursue":"stalk",y>2.28&&Cp(p,i.pos,S?4.45:2.05,t,s)}else p.alert>0?(p.behavior="search",Cp(p,p.lastSeen,2.25,t,s)):Ut(p.pos,g)>.36&&(p.behavior="return",Cp(p,g,1.85,t,s));if(!p.hp||a||l)continue;let M=Ut(p.pos,i.pos);if(M<1.86&&!e.boost&&!p.attack&&!p.lunge){let S=M===0?p.angle+Math.PI:Ia(i.pos,p.pos),_=s(p.pos,(1.86-M)*ac(S),(1.86-M)*Dh(S));Pa(..._)||(p.pos=_)}(p.attack||p.lunge)&&(!d||p.attack<d.attack)&&(d=p),M<f&&(M<=3.05||b)&&rc(p.pos,i.pos,s)&&(f=M,h=p)}return n.bite&&!e.bite&&!e.boost&&!a&&(!h||f>3.05?r("miss"):i.breath<10?r("tired"):m(h,"bite")),d?.hp>0?d:h?.hp>0?h:null}var{sin:xo,cos:lc,PI:_o,min:Up,max:hc,exp:tw}=Math,Np=i=>Up(1,hc(0,i)),Na=i=>i.map(e=>new Ue(e)),nw=Na([7688249,4864038,9660231,5850928]),iw=Na([13083767,9726790,11833961]),sw=Na([9287859,12443611,15267565]),xx=Na([10319412,11896643,9275444,14658644]),rw=Na([5534004,9346625,4486967]),[ow,aw,lw]=Na([14334351,11705202,13744245]),_x=0,cc=1,Dp=2,uc=3,La=4;function cw(i,e){let t=new Sl;t.setAttribute("position",new $e([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let n=new El(new Float32Array(12*e),12);n.setUsage(Gi);for(let[o,a]of[["center",0],["ink",4],["drift",8]])t.setAttribute(o,new os(n,4,a));let s=new Yn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),r=new pt(t,s);return r.name="Silt, soil and spray",r.frustumCulled=!1,r.renderOrder=4,i.add(r),{buffer:n.array,finish(o){r.visible=o!==0,t.instanceCount=o,o&&(n.clearUpdateRanges(),n.addUpdateRange(0,12*o),n.needsUpdate=!0)}}}function uw(i,e){let t=new bt;t.setAttribute("position",new $e([0,0,-1,-.38,.08,-.46,.43,.14,-.49,.05,.21,0,-.36,.2,.34,.35,.24,.41,-.08,.48,1],3)),t.setIndex([0,1,3,0,3,2,1,4,3,2,3,5,4,6,3,5,3,6]),t.computeVertexNormals();let n=new Sn(t,new Cn({side:Rt}),e);return n.instanceMatrix.setUsage(Gi),n.frustumCulled=!1,n.name="Windblown leaves",i.add(n),n}function hw(i,e,t){let n=new bt,s=new Ls(new Float32Array(e*(t+1)*3*7),7);s.setUsage(Gi),n.setAttribute("position",new os(s,3,0)),n.setAttribute("color",new os(s,4,3));let r=[];for(let a=0;a<e;a++)for(let l=0;l<t;l++)for(let c=0;c<2;c++){let u=(a*(t+1)+l)*3+c;r.push(u,u+1,u+3,u+1,u+4,u+3)}n.setIndex(r);let o=new pt(n,new Ht({vertexColors:!0,side:Rt,transparent:!0,depthWrite:!1,forceSinglePass:!0}));return o.frustumCulled=!1,o.name="Surface ripples",o.renderOrder=3,i.add(o),{buffer:s.array,finish(a){o.visible=a!==0,n.setDrawRange(0,a*t*12),a&&(s.clearUpdateRanges(),s.addUpdateRange(0,a*(t+1)*21),s.needsUpdate=!0)}}}function yx(i,e){let t=new Zt;t.name="Shore effects",i.add(t);let n=22,s=Array.from({length:112},()=>({live:!1})),r=Array.from({length:16},()=>({live:!1})),o=Array.from({length:16},()=>({})),a=cw(t,s.length),l=uw(t,s.length),c=hw(t,r.length,n),u=new wt,h=0,f=0,d=0,m=0,x=0,p=17,g=!1,y=1;function v(U=0,D=1){return p=Math.imul(p,1664525)+1013904223>>>0,U+(D-U)*(p/4294967296)}let b=U=>U[Math.floor(v()*U.length)];function M(){h=f=d=m=x=0,g=!1,y=1,p=17;for(let U of s)U.live=!1;for(let U of r)U.live=!1;a.finish(0),c.finish(0),l.count=0,t.visible=!1}function S(U,D){if(!Number.isFinite(D?.[0])||!Number.isFinite(D?.[1]))return;let k=o[Up(d,o.length-1)];k.kind=U,k.x=D[0],k.z=D[1],d=Up(o.length,d+1)}function _(U,D,k,C,A,B,Z,ce,q,he,ne=0){let pe=s[h];h=(h+1)%s.length,pe.live=!0,pe.type=U,pe.color=D,pe.age=-ne,pe.life=he,pe.x=k,pe.y=C,pe.z=A,pe.vx=xo(B)*Z,pe.vy=ce,pe.vz=lc(B)*Z,pe.size=q,pe.phase=v(0,2*_o),pe.spin=v(4,9),pe.drag=U===La?1.73:U===cc||U===uc?2.7:.41,pe.weight=U===La?3.25:U===uc?.64:U===cc?.46:9.81}function w(U,D,k,C,A){let B=r[f];f=(f+1)%r.length,B.live=!0,B.x=U,B.z=D,B.age=-A,B.life=v(.63,.94),B.a=k,B.span=v(2.5,3.46),B.speed=C*v(1.21,1.72)}function P(U,D,k,C){let A=e(U,D);if(A<m+.007){w(U,D,k,C,0),w(U,D,k+v(-.41,.41),C*.82,.098);for(let Z=0;Z<Math.ceil(11*C);Z++){let ce=k+v(-1.25,1.25);_(Dp,b(sw),U,m+.018,D,ce,v(.41,2.25)*C,v(.62,2.92)*C,v(.012,.039),.83,v(0,.055))}return}let B=A<.75;for(let Z=0;Z<Math.ceil(6*C);Z++){let ce=k+v(-.99,.99);_(_x,b(B?iw:nw),U,A+.041,D,ce,v(.67,2.44)*C,v(.8,2.14)*C,v(.013,.035),.62,v(0,.04))}if(A>m+.14)for(let Z=0;Z<3;Z++)_(cc,B?ow:aw,U,A+.046,D,k+v(-.92,.92),v(.79,1.69)*C,v(.28,.59)*C,v(.16,.29)*C,v(.43,.78),Z*.023);!B&&C>.79&&_(La,b(xx),U,A+.055,D,k+v(-.8,.8),v(.81,1.69),v(1.14,1.64)*C,v(.047,.087),1.03)}function R(U,D,k,C,A,B){let Z=xo(x),ce=lc(x);P(U+Z*k+ce*C*.263,D+ce*k-Z*C*.263,B,A)}function N(U,D,k){let C=k==="pickup",A=k==="victory",B=hc(m,e(U,D)),Z=C?.21:A?1.62:.93;for(let ce=0;ce<(C?9:A?22:14);ce++){let q=ce%4===0,he=U+v(-Z,Z),ne=D+v(-Z,Z),pe=hc(e(he,ne),m,B),ae=C?v(.49,.82):A?v(.51,1.56):v(.14,.58);_(q?La:uc,q?b(C?rw:xx):lw,he,pe+ae,ne,C?v(-_o,_o):v(.66,1.87),v(.45,1.31),v(.13,.76),q?v(.044,.083):v(.009,.021),A?1.63:1.06,v(0,C?.14:A?.72:.44))}}function F({kind:U,x:D,z:k}){if(U==="splash"){if(g)return;y=-y,R(D,k,-.39,y,.67,x+_o-y*.72)}else if(U==="bound")for(let C of[-1,1])R(D,k,-.46,C,1.04,x+_o-C*.49);else if(U==="hit"||U==="hurt"||U==="counter"){let C=U==="hit"?x:x+_o;for(let A of[-1,1])R(D,k,U==="hit"?-.33:.38,A,U==="counter"?1.1:.86,C+A*.82)}else(U==="pickup"||U==="victory"||U==="evolve")&&N(D,k,U)}function H(U){let D=a.buffer,k=0,C=0;for(let A of s){if(!A.live||(A.age+=U,A.age<0))continue;if(A.age>=A.life){A.live=!1;continue}let B=A.age,Z=B/A.life,ce=A.phase+A.spin*B,q=(1-tw(-A.drag*B))/A.drag,he=A.type===La||A.type===uc||A.type===cc,ne=A.x+A.vx*q+(he?.55*(B-q):0),pe=A.z+A.vz*q+(he?.18*(B-q):0),ae=A.y+A.vy*q-A.weight*(B-q)/A.drag,we=hc(m,e(ne,pe));if(ae<=we){A.live=!1;continue}let Te=Np((1-Z)*3)*Np((ae-we)*14);if(A.type===La){u.position.set(ne,ae,pe),u.rotation.set(.49*xo(ce),ce,.65*lc(ce*1.7)),u.scale.setScalar(A.size*Te),u.updateMatrix(),l.setMatrixAt(C,u.matrix),l.setColorAt(C++,A.color);continue}let ie=A.type===cc,_e=ie?A.size*(.42+1.32*Z):A.size,le=ie?.28*(1-Z):A.type===Dp?.71:A.type===uc?.62:.94,z=A.type===Dp?.012:A.type===_x?.003:0;D[k++]=ne,D[k++]=ae,D[k++]=pe,D[k++]=_e,D[k++]=A.color.r,D[k++]=A.color.g,D[k++]=A.color.b,D[k++]=le*Te,D[k++]=z*A.vx,D[k++]=z*(A.vy-A.weight*B),D[k++]=z*A.vz,D[k++]=A.type}return l.count=C,C&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0),a.finish(k/12),C+k}function E(U){let D=c.buffer,k=0,C=0;for(let A of r){if(!A.live||(A.age+=U,A.age<0))continue;if(A.age>=A.life){A.live=!1;continue}let B=A.age/A.life,Z=.12+A.speed*B*(1.25-.25*B);for(let ce=0;ce<=n;ce++){let q=ce/n,he=A.a+A.span*(q-.5),ne=xo(he),pe=lc(he),ae=Z*(1+.029*xo(he*7+A.x)+.014*xo(he*16+A.z)),we=m-e(A.x+ae*ne,A.z+ae*pe),Te=Np(we*8)*xo(q*_o)*(1-B)*(.72+.27*lc(he*5+B*3)),ie=.042+.056*(1-B);for(let _e=0;_e<3;_e++){let le=ae+(_e-1)*ie;D[C++]=A.x+ne*le,D[C++]=m+.021,D[C++]=A.z+pe*le,D[C++]=_e===1?.87:.034,D[C++]=_e===1?.97:.22,D[C++]=_e===1?.92:.26,D[C++]=Te*(_e===1?.63:_e===0?.19:0)}}k++}return c.finish(k),k}function W(U,D,k=!1){let C=hc(0,U);x=D.heading||0,m=3*(D.tide||0);for(let A=0;A<d;A++)F(o[A]);if(d=0,g&&!k)for(let A of[-1,1])R(D.pos[0],D.pos[1],.48,A,.92,x+A*1.21);g=k,t.visible=H(C)+E(C)>0}return M(),{burst:S,update:W,reset:M}}var{sin:Wt,PI:yo,exp:n3,min:fw,max:Op}=Math,dw=2*yo,At=(i,e)=>i+Math.random()*(e-i),Fp=i=>i[Math.floor(Math.random()*i.length)],vx=()=>Math.random()*2-1;function pw(i,e){let t=Math.ceil(e*14),n=i.createBuffer(1,t,e),s=i.createBuffer(1,t,e),r=n.getChannelData(0),o=s.getChannelData(0),a=0,l=0,c=0;for(let u=0;u<t;u++){let h=vx();a=.997*a+.095*h,l=.965*l+.28*h,c=.58*c+.89*h,r[u]=(a+l+c+.16*h)*.158,o[u]=h}return{air:n,water:s}}function mw(i,e,t){let n={tern:.51,wren:.19,dove:.71,contact:.68,young:.45,hurt:.33,growl:.83}[t],s=i.createBuffer(1,Math.ceil(n*e),e),r=s.getChannelData(0),o=0,a=0,l=0,c=.01;for(let u=0;u<r.length;u++){let h=u/r.length,f=u/e,d=Wt(yo*h),m=Wt(yo*h**.77),x=vx();a+=.016*(x-a),l+=.34*(x-l);let p,g,y,v;switch(t){case"wren":p=1790+975*Wt(yo*h**1.4)-690*h+46*Wt(158*f),g=d**1.25,y=.08,v=.036;break;case"tern":p=790+424*Wt(yo*h**.58)-157*h+27*Wt(62*f+h),g=m*(.83+.17*Wt(57*f)),y=.22,v=.08;break;case"dove":p=365+41*d-96*h+7*Wt(51*f),g=m**1.6,y=.14,v=.055;break;case"growl":p=72+21*Wt(yo*h**.72)-23*h+6*Wt(69*f)+4*Wt(112*f),g=m**.76*(.76+.13*Wt(113*f)+.11*Wt(67*f+.8)),y=1,v=.58;break;case"hurt":p=189+152*Wt(yo*h**.42)-85*h+12*Wt(67*f),g=m**1.4,y=.74,v=.38;break;default:{let _=t==="young";p=(_?347:193)*(1+.29*d+.12*Wt(6*h)-.17*h+.042*Wt(36*f)),g=m*(.84+.16*Wt(27*f)),y=_?.31:.49,v=.21}}o+=dw*p*(1+a*y*2.4)/e;let b=Wt(o)+y*(.81*Wt(2*o+.7)+.55*Wt(3*o-.37)+.27*Wt(5*o+.24)),M=t==="growl"?.48*Wt(.5*o)*Wt(4*o+l)+.22*Wt(7*o):0,S=g*(b+M+v*l*(.72+.25*Wt(o)));r[u]=S,c=Op(c,Math.abs(S))}for(let u=0;u<r.length;u++)r[u]/=c;return s}function bx(i){let e=fw(24e3,i.sampleRate),{air:t,water:n}=pw(i,e),s=new Map,r=new Map,o=new Set,a=k=>{let C=i.createGain();return C.gain.value=k,C.connect(i.destination),C},l=a(0),c=a(0),u=a(.88),h=!0,f="quiet",d=1,m=0,x=0,p=0,g=0;function y(k,C,A,B){k.cancelScheduledValues(C),k.setTargetAtTime(A,C,B)}function v(k,C){for(let A of o)!C&&A.mix===u||(A.src.stop(k+.08),o.delete(A))}function b(k,C,A,B,Z,ce,q,he,ne,pe=!1){if(o.size>=(pe?24:k===u?22:16))return;let ae=i.createBufferSource(),we=i.createGain(),Te=i.createStereoPanner();Te.pan.value=ce,Te.connect(k),ae.buffer=A,ae.playbackRate.value=B;let ie;if(ne){let[Q,j,X]=ne;ie=i.createBiquadFilter(),ie.type="bandpass",ie.Q.value=X,ie.frequency.setValueAtTime(Q,C),ie.frequency.exponentialRampToValueAtTime(j,C+Z),ae.connect(ie).connect(we)}else ae.connect(we);we.connect(Te);let _e=we.gain;_e.setValueAtTime(0,C);for(let[Q,j]of he)_e.linearRampToValueAtTime(q*j,C+Z*Q);_e.linearRampToValueAtTime(0,C+Z);let le={src:ae,mix:k};o.add(le),ae.onended=()=>{o.delete(le),ae.disconnect(),ie?.disconnect(),we.disconnect(),Te.disconnect()};let z=At(0,Op(0,A.duration-Z*B-.002));ae.start(C,z),ae.stop(C+Z+.005)}let M=[[.13,.36],[.29,.86],[.39,1],[.55,.67],[.61,.74],[.78,.28],[.92,.08]],S=[[.18,.26],[.36,.82],[.4,1],[.54,.69],[.75,.35],[.92,.05]],_=[[.045,.88],[.12,1],[.28,.6],[.58,.23],[.85,.04]],w=[[.02,1],[.92,1]];function P(k,C,A,B,Z,ce,q,he,ne=.83,pe=_){b(k,C,A,At(.84,1.1),B,ce,Z,pe,[q,he,ne])}function R(k,C,A,B,Z,ce=1){s.has(C)||s.set(C,mw(i,e,C));let q=s.get(C);b(k,A,q,ce,q.duration/ce,B,Z,w,null,C==="growl"||C==="hurt")}function N(k,C){let A=At(-.52,.52),B=At(.83,1.15),Z=At(5.4,8.25);P(l,k,t,Z,.151*B,A,At(108,170),At(225,342),.62,C?[[.04,.68],[.21,1],[.47,.76],[.71,.26],[.87,.09]]:M),P(l,k+Z*.14,n,Z*.58,.068*B,A*.56,1720,586,.61,S),P(l,k+Z*.32,t,Z*.61,.068*B,-A,1260,332,.8,S),m=k+Z*At(.49,.74)}function F(k){let C=Fp([-1,1])*At(.39,.81),A=At(7.2,10.7);P(l,k,t,A,.077,C,At(280,530),720,.76,M),P(l,k+.43,t,A*.73,.046,-C,1260,At(1890,2970),.87,S),x=k+A*At(.52,.79)}function H(k){let C=At(-.85,.85),A=At(.88,1.13),B=Fp(["tern","wren","dove"]),Z=B==="wren"?.024:B==="dove"?.048:.033;if(R(l,B,k,C,Z,A),B==="wren"){let ce=At(.161,.29);R(l,B,k+ce,C,Z*.74,A*At(.91,1.16)),Math.random()<.47&&R(l,B,k+ce*1.87,C,Z*.49,A*.9)}Math.random()<.36&&R(l,B,k+At(.93,2.14),-C*.76,Z*.48,A*At(.8,1.04)),p=k+At(5.1,13.4)}function E(k){let C=At(4.3,7.1),A=At(-.43,.43);P(c,k,t,C,.34,A,At(90,130),At(62,88),1.28,M),P(c,k+.21,t,C*.89,.17,-A,At(237,319),126,2.7,S),f==="urgent"&&P(c,k+.37,n,C*.77,.082,-A,810,2020,.58,M),g=k+C*At(.44,.61)}function W(k,C=!0){let A=i.currentTime;C!==h&&(h=C,y(u.gain,A,C?.88:0,.012),C||(v(A,!0),r.clear()));let B=C&&i.state==="running"?k:"quiet";if(B!==f){if(B==="quiet")y(l.gain,A,0,.014),y(c.gain,A,0,.014),v(A,!1);else{let Z=f==="quiet";y(l.gain,A,B==="calm"?1.17:B==="urgent"?1.28:.98,.67),y(c.gain,A,B==="urgent"?.95:B==="chase"?.64:0,.56),Z&&(N(A+.008,!0),x=A+.12,p=A+At(1.8,5.6),g=A)}f=B}f!=="quiet"&&(A>=m&&N(A+.008,!1),A>=x&&F(A+.008),f==="calm"?A>=p&&H(A+.008):(A>=g&&E(A+.008),p=Op(p,A+3.7)))}function U(k){if(!h||i.state!=="running")return;let C=i.currentTime+.004;if(C<(r.get(k)??0))return;let A=At(.92,1.08),B=At(-.11,.11),Z=.1;switch(k){case"step":{d=-d;let ce=d*.09,q=At(.8,1.16);P(u,C,t,.14,.359*q,ce,264*A,103,.66),P(u,C+.013,n,.15,.134*q,ce,1670*A,516,.84);break}case"splash":{d=-d;let ce=d*.17;P(u,C,t,.285,.236,ce,435*A,145,.56),P(u,C+.014,n,.32,.174,ce,2500*A,643,.78),P(u,C+At(.055,.108),n,.16,.082,-ce*.61,2050,3610,.77),Z=.14;break}case"feed":P(u,C,n,.115,.13,B,1630,390,.75),P(u,C+.081,t,.27,.17,B,631,261,.63),P(u,C+At(.17,.23),n,.085,.093,B,2120,750,.98),Z=.29;break;case"pickup":P(u,C,t,.149,.117,B,880,1900,.6),Z=.21;break;case"bound":P(u,C,t,.32,.216,B,483,1380,.8,S),P(u,C+.016,n,.19,.086,-B,1550,602,.65),Z=.22;break;case"young":R(u,"young",C,.27,.092,A),Z=1.45;break;case"call":R(u,"contact",C,0,.156,A),R(u,"young",C+At(.54,.81),Fp([-.34,.34]),.071,A*1.07),Z=1.02;break;case"alert":R(u,"growl",C,B,.242,A),P(u,C,t,.76,.178,B,587,235,1.12,S),Z=.72;break;case"hurt":R(u,"hurt",C,B,.157,A),P(u,C+.018,t,.26,.162,B,751,251,.74),Z=.29;break;case"counter":case"hit":P(u,C,t,.231,.51,B,372*A,96,.64),P(u,C+.009,n,.14,.197,B,1770*A,310,.76),k==="counter"&&P(u,C+.068,t,.29,.203,-B,932,188,.87),Z=.18;break;case"miss":P(u,C,t,.202,.164,B,1520*A,382,.67,S),Z=.19;break;case"evolve":P(u,C,t,1.12,.155,-.25,479,1295,.72,M),P(u,C+.11,n,.94,.074,.25,1790,812,.65,S),Z=1.13;break;default:return}r.set(k,C+Z)}function D(){W("quiet",!1)}return{update:W,cue:U,stop:D}}var Mx={legs:`
    <path fill="#8e643f" d="M31 50 Q45 41 52 46 L56 49 Q48 49 43 54 L31 55Z"/>
    <path fill="#357663" d="M9 12 C15 4 26 3 34 9 C41 15 45 22 41 26
      Q38 30 30 31 L19 36 Q23 43 33 50 L45 49 Q52 48 56 52 L59 55
      Q54 54 49 55 L34 58 Q28 59 25 54 L10 39 Q7 34 13 30 L18 25
      Q12 22 11 17"/>
    <path fill="#c58a54" stroke="none" d="M12 12 Q20 4 30 10 Q23 10 20 17 L17 21Z
      M13 39 L28 51 L32 56 Q28 56 25 52Z"/>
    <path stroke-width="1.7" d="M29 12 Q39 22 34 25 Q29 29 18 25 M13 35 Q16 31 21 29
      M30 50 L34 55 M39 51 L40 55 M46 51 Q50 51 51 55"/>
    <path fill="#c58a54" d="M30 57 Q37 54 43 55 Q48 56 49 60 L42 59 L34 59"/>
    <path stroke="#a5ccaa" stroke-width="1.6" d="M26 13 L22 18 M29 17 L26 21 M15 41 L20 45"/> `,fins:`
    <path fill="#357968" d="M7 47 Q12 15 52 5 Q43 16 50 21 Q46 28 54 32
      Q50 40 59 44 Q34 47 16 56 Q10 54 7 47Z"/>
    <path fill="#21594d" stroke="none" d="M13 47 Q26 28 45 25 L23 41 L52 34 L17 51Z"/>
    <path fill="#c88d57" d="M8 45 Q15 14 52 5 Q26 19 12 48"/>
    <path stroke-width="1.8" d="M12 47 Q25 24 49 21 M14 48 Q31 32 53 32
      M16 51 Q36 42 56 44"/>
    <path stroke="#9dd5b5" stroke-width="1.5" d="M31 25 L43 16 M33 32 L43 27 M32 41 L46 37"/>
    <path fill="#ba7e4c" d="M5 51 L9 44 Q17 46 20 54 L13 59"/>
    <path stroke-width="1.6" d="M10 49 L14 53"/> `,armor:`
    <path fill="#26564d" d="M6 32 Q6 18 20 11 Q32 6 45 10 Q56 16 58 30
      L54 45 Q49 53 34 58 Q19 55 11 48Z"/>
    <path fill="#3d806d" d="M7 29 L20 24 L30 39 L16 46 L8 41Z
      M43 21 L56 24 L57 36 L48 42 L36 35Z"/>
    <path fill="#b87b47" d="M14 18 Q16 11 24 7 Q36 4 44 11 L48 18
      L35 30 Q29 32 14 18Z"/>
    <path fill="#2c675a" d="M15 26 Q28 24 32 15 Q39 22 49 23
      L47 34 Q42 41 33 45 Q17 40 15 26Z"/>
    <path fill="#407c66" d="M17 42 Q28 40 33 31 Q39 37 50 37
      L47 49 Q41 56 34 58 Q21 54 17 42Z"/>
    <path stroke-width="1.7" d="M31 8 L32 12 M32 21 L33 28 M33 37 L34 53"/>
    <path stroke="#accdab" stroke-width="1.6" d="M21 28 Q25 33 29 34
      M39 29 L44 26 M24 44 L30 48 M39 44 L44 41"/>
    <path stroke="#dfab6e" stroke-width="2.2" d="M9 23 L13 19 M53 29 L52 34 M14 48 L18 51"/> `,wings:`
    <path fill="#357367" d="M5 50 Q10 31 21 16 Q27 7 37 10 Q50 13 60 25
      Q45 20 45 35 Q34 30 31 46 Q22 43 18 56 Q13 49 5 50Z"/>
    <path fill="#285345" stroke="none" d="M12 44 Q26 35 29 15 L30 42 Q24 40 18 51Z"/>
    <path fill="#b87b4b" d="M6 48 Q10 32 21 16 Q26 8 36 10 Q50 12 60 25
      Q42 13 30 14 Q22 16 17 30 L10 48Z"/>
    <path d="M26 12 Q26 6 32 5 L30 11 M29 14 Q43 21 45 35
      M29 14 Q34 29 31 46 M29 14 Q26 37 18 56"/>
    <path stroke="#99c8a6" stroke-width="1.5" d="M21 31 L25 22 M27 39 L29 31 M36 24 L40 30 M42 19 L47 21"/>
    <path fill="#d4a867" d="M24 15 Q26 10 30 12 Q33 16 28 18Z"/> `};function Uh(i){return Object.hasOwn(Mx,i)?`<svg class="sketch" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#f5e4bd" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
      ${Mx[i]}
    </g>
  </svg>`:""}var Bp={trails:["Open paths","Long-legged young kept up on long trips between feeding grounds."],water:["Deep water","Young with broad fins could reach food on the far bank."],hunters:["Hunting grounds","Thick plates helped the young survive Bankstalker bites."],heights:["Windy slopes","Young with wide sails could ride the updrafts across gaps."],mixed:["Mixed coast","Several different builds survived along this stretch of coast."]},gw={legs:["Longer strides","Farther strides","Tall running legs"],armor:["Thicker plates","Overlapping plates","Heavy armor"],wings:["Wider sails","Broad sails","Full wind sails"],fins:["Broader fins","Deep fins","Full tide fins"]};function kp(i){return Bp[i.habitat][1]}function zp(i,e){return gw[e][i.rank[e]]||ys[e][0]}function Sx(i,e){return'<button class="heir" data-go="pick-'+e+'">'+Uh(e)+"<div>"+zp(i,e)+"<small>"+ys[e][1]+"</small></div></button>"}function wx(i){return i.gen>=4?"Four generations on Orra":Bp[vp(i)][0]+" \xB7 Generation "+i.gen}function Tx(i){let{born:e,records:t}=i.population,n={mixed:"The young already differ at birth. Some have longer legs. Others have wider fins, sails or thicker plates.",water:"Your family has been crossing deep water. Young with broad fins have an easier swim.",hunters:"Bankstalkers have been closing in. Young with thick plates are more likely to survive a bite.",heights:"Your family has been traveling high on the slopes. Here the wind can lift a youngster with wide sails.",trails:"Your family has been foraging on dry ground. Long-legged young can travel farther between meals."},s=pi.filter(c=>i.rank[c]).map(c=>ys[c][0].toLowerCase()),o="<p>"+(i.gen<4?n[vp(i)]:"Your family has reached the fourth generation.")+(s.length?" Your family carries "+new Intl.ListFormat("en").format(s)+".":"")+"</p>",a=t.slice().reverse().map(c=>{let u=pi.indexOf(c.followed),h=c.sibling?" Your sibling inherited "+ys[c.sibling][0].toLowerCase()+".":"";return"<li>"+Uh(c.followed)+"<div><small>Generation "+c.gen+" &nbsp; \xB7 &nbsp; "+Bp[c.habitat][0]+"</small><strong>"+ys[c.followed][0]+"</strong><p>"+kp(c)+" Across the coast, "+c.survivors[u]+" of "+c.born[u]+" with "+ys[c.followed][0].toLowerCase()+" survived."+h+"</p></div></li>"}).join(""),l='<table class="census"><caption>Young born on the coast</caption><thead><tr><th>Trait</th><th>First record</th><th>Now</th></tr></thead><tbody>'+pi.map((c,u)=>'<tr><th scope="row">'+Uh(c)+ys[c][0]+"</th><td>"+(t[0]?.born[u]??e[u])+"</td><td>"+e[u]+"</td></tr>").join("")+"</tbody></table>";return o+(a?'<ol class="ancestry">'+a+"</ol>":"")+l+'<p class="aside">Each season, survivors raise the next generation. Four of the 48 young come from neighboring habitats, bringing rare traits back to the coast.</p>'}var{sin:bo,cos:Fh,PI:Rx,max:vo,min:Ex,abs:u3}=Math,Hp=Rx*2,xw=K,{clamp:Cx}=Xs,Ax=["legs","armor","fins","wings"],_w=[16759127,16751188,5307356,16767604];function Ix(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function yw(){let i=document.createElement("canvas"),e=i.width=960,t=i.height=560,n=i.getContext("2d"),s=Ix(7531),r=n.createLinearGradient(0,0,0,t);["#365754","#8bb99b","#ffdf92","#548f78","#10383e"].forEach((u,h)=>r.addColorStop(h/4,u)),n.fillStyle=r,n.fillRect(0,0,e,t);let o=n.createRadialGradient(693,104,0,693,104,361);o.addColorStop(0,"#fff5bd"),o.addColorStop(.43,"#ffe49699"),o.addColorStop(1,"#ffd67900"),n.fillStyle=o,n.fillRect(0,0,e,t);let a=(u,h,f,d,m,x=0)=>{n.fillStyle=m,n.beginPath(),n.ellipse(u,h,f,d,x,0,Hp),n.fill()};n.save(),n.filter="blur(7px)";for(let u=0;u<3;u++){let h=["#5786774f","#2b64596b","#123f3d98"][u];for(let f=0;f<14;f++){let d=f%2?-20+s()*(605-u*225):e+20-s()*(605-u*225),m=9+s()*8+u*5;n.strokeStyle=h,n.lineWidth=m,n.beginPath(),n.moveTo(d,400),n.quadraticCurveTo(d+s()*110-55,220,d-40,-50),n.stroke();for(let x=0;x<5;x++)a(d-75+s()*139,-62+s()*156,65,41,h,s()*.8-.4)}for(let f=0;f<39;f++)a(s()*e,349+u*52+s()*67,129,31+s()*25,h,s()*.19-.09)}for(let u=0;u<7;u++){let h=530+s()*300;n.fillStyle="#ffeb9c17",n.beginPath(),n.moveTo(h,-30),n.lineTo(h-345,406),n.lineTo(h-253,406),n.lineTo(h+28,-30),n.fill()}n.restore();for(let u=0;u<120;u++){let h=s()*e,f=s()*t,d=s()>.6,m=d?4+s()*11:1+s()*2;a(h,f,m,m,d?"#fff4a919":"#fffac47b")}let l=n.createRadialGradient(e/2,211,165,e/2,211,534);l.addColorStop(0,"#0b242900"),l.addColorStop(1,"#03202ae3"),n.fillStyle=l,n.fillRect(0,0,e,t);let c=new Zr(i);return c.colorSpace=rn,c}function vw(i){let e=Ix(821),t=new Bi(1.37,1.19,.38,54,9),n=t.getAttribute("position"),s=new Ue,r=[];for(let y=0;y<n.count;y++){let v=n.getX(y),b=n.getY(y)-.19,M=n.getZ(y),S=Math.atan2(M,v),_=1+.029*bo(3*S+.3)+.019*Fh(11*S)+.012*bo(19*S)+.016*bo(35*b);Math.hypot(v,M)>.9&&(b-=.015+.008*bo(13*S),v*=_,M*=_),n.setXYZ(y,v,b,M),s.setHex(b>-.048?5796675:b>-.104?4544068:b>-.19?2967618:1848887),s.multiplyScalar(.82+e()*.35),r.push(s.r,s.g,s.b)}t.setAttribute("color",new $e(r,3)),t.computeVertexNormals();let o=new Cn({vertexColors:!0}),a=new pt(t,o);a.receiveShadow=!0,i.add(a);let l=new ml(0,1.31,74,13);l.rotateX(-Rx/2);let c=l.getAttribute("position"),u=[],h=new Ue(11770983),f=new Ue(7902805);for(let y=0;y<c.count;y++){let v=c.getX(y),b=c.getZ(y),M=Math.hypot(v,b),S=Cx((M-.48)*1.7,0,1),_=1-.59*Math.exp(-6.3*v*v-2.5*b*b);s.copy(h).lerp(f,S).multiplyScalar(_*(.76+e()*.32)),u.push(s.r,s.g,s.b),c.setY(y,.001-S*(.007+e()*.009))}l.setAttribute("color",new $e(u,3));let d=new pt(l,o);d.receiveShadow=!0,i.add(d);let m=new Sn(new dr(1,0),new Cn,174),x=new wt,p=0;function g(y,v,b,M,S,_,w,P,R){x.position.set(y,b,v),x.rotation.set(w,P,0,"YXZ"),x.scale.set(M,S,_),x.updateMatrix(),m.setMatrixAt(p,x.matrix),m.setColorAt(p++,s.setHex(R))}for(let y=0;y<29;y++){let v=Hp*y/29,b=1.14+.18*e(),M=Fh(v)*b,S=bo(v)*b;g(M,S,-.026,.061+e()*.092,.074,.09,0,-v,y%3?3629380:4084038);for(let _=0;_<4;_++){let w=.039+.052*e(),P=_*2.4;g(M+.035*bo(P),S+.035*Fh(P),w*.45,.023,w,.012,.42+e()*.83,P,_%2?5608790:9812569)}y%3===0&&g(M,S,.105,.029,.041,.027,.38,-v,y%2?16755780:16772524)}m.count=p,i.add(m)}function bw(i){i.add(new jr(16774368,11853534,1.57));let e=new ki(16770227,2.47);e.position.set(3.5,5,3),e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-2,right:2,bottom:-2,top:2,near:.1,far:12}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.009,e.shadow.bias=-56e-5,i.add(e);let t=new ki(16763767,3.11);t.position.set(.24,2,-4);let n=new ki(10611966,.93);n.position.set(-3,.65,2),i.add(t,n)}function Mw(){let i=new WeakMap,e={value:new Nt},t={value:new Ue},n=[/^(Fl|Fr|Hl|Hr)(Upper|Lower|Hock|Foot)$/,/^(Ram|Shield|Plate)/,/^(Gill|Tip|Web)/,/^Sail/];function s(r){if(!r.isSkinnedMesh)return;let o=i.get(r.geometry);if(!o){let a=r.geometry.clone(),l=r.material.clone(),c=a.attributes.skinIndex,u=a.attributes.skinWeight,h=r.skeleton.bones.map(d=>n.findIndex(m=>m.test(d.name))),f=new Float32Array(c.count*4);for(let d=0;d<c.count;d++)for(let m=0;m<4;m++){let x=h[c.getComponent(d,m)];x>=0&&(f[4*d+x]+=u.getComponent(d,m))}a.setAttribute("traitLink",new an(f,4)),l.onBeforeCompile=d=>{d.uniforms.traitFocus=e,d.uniforms.traitLight=t,d.vertexShader=`attribute vec4 traitLink; varying vec4 marking;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
marking=traitLink;`),d.fragmentShader=`varying vec4 marking; uniform vec4 traitFocus; uniform vec3 traitLight;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=traitLight*dot(marking,traitFocus);`)},o={geometry:a,material:l},i.set(r.geometry,o)}r.geometry=o.geometry,r.material=o.material}return{highlight:s,glow(r,o){e.value.set(0,0,0,0).setComponent(r,1);let a=(.078+.233*Math.exp(-o*1.79)+.052*Fh(o*3.4))*(r===0?.61:1);t.value.setHex(_w[r]).multiplyScalar(a)}}}function Sw(){let i=new xw,e=new qn,t=new tt,n=new tt;return(r,o)=>(e.makeEmpty(),r.parent.updateMatrixWorld(!0),r.traverseVisible(a=>{if(!a.isMesh)return;let l=a.geometry.attributes.position;if(a.isInstancedMesh)for(let c=0;c<a.count;c++){a.getMatrixAt(c,n),t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld).multiply(n);for(let u=0;u<l.count;u+=4)e.expandByPoint(i.fromBufferAttribute(l,u).applyMatrix4(t))}else{t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld);for(let c=0;c<l.count;c+=9)e.expandByPoint(a.getVertexPosition(c,i).applyMatrix4(t))}}),e)}function Px(){let i=new da({antialias:!0,alpha:!1,powerPreference:"low-power"});i.shadowMap.enabled=!0,i.shadowMap.type=$r;let e=new hr,t=new Hs(-2,2,1,-1,.1,16);t.position.set(0,1.13,6),t.lookAt(0,0,0),t.updateMatrixWorld(),e.background=yw();let n=new Zt;e.add(n),bw(e),vw(n);let s=Mw(),r=Sw(),o,a,l,c=null,u=0,h=0,f=0,d=0,m="",x="",p,g,y,v,b=null;function M(){l?.abort(),l=null,c=null,o=a=null}function S(R){M(),o=R,a=R.getContext("2d"),l=new AbortController;let N={signal:l.signal};R.style.touchAction="pan-y",R.style.cursor="grab",R.addEventListener("pointerdown",F=>{F.isPrimary&&(c={id:F.pointerId,start:F.clientX,angle:u},R.setPointerCapture(F.pointerId),R.style.cursor="grabbing")},N),R.addEventListener("pointermove",F=>{c?.id===F.pointerId&&(u=c.angle+(F.clientX-c.start)*Hp/vo(1,R.clientWidth))},N),R.addEventListener("lostpointercapture",()=>{c=null,R.style.cursor="grab"},N)}function _(R){if(!R)return;n.remove(R.root);let N=new Set;R.root.traverse(F=>{F.isSkinnedMesh&&!N.has(F.skeleton)?(N.add(F.skeleton),F.skeleton.dispose()):F.isInstancedMesh&&F.dispose()})}function w(){M(),h=f=u=d=0,v=void 0,b=null}function P(R,N,F,H,E=!1){if(!R)return;let W=R.clientWidth,U=R.clientHeight;if(!W||!U)return;let D=Ex(2,vo(1.5,window.devicePixelRatio||1),960/W),k=Math.round(W*D),C=Math.round(U*D),A=Ax.concat("star").map(ie=>F[ie]||0).join(","),B=A!==m||x!==H,Z=o!==R||R.width!==k||R.height!==C;if(d+=Cx(Number(N)||0,0,.12),!Z&&!B&&v===E&&d<1/24)return;let ce=d;d=0,h+=ce,o!==R&&S(R),Z&&(R.width=k,R.height=C,i.setSize(k,C,!1),b=null),B&&(m=A,x=H,_(p),_(g),p=qs("reed"),g=qs("reed"),g.root.traverse(s.highlight),n.add(p.root,g.root),y={...F,[H]:Ex(3,(F[H]||0)+1)}),f=B||v!==E?0:f+ce,v=E,p.update(ce,"idle",F,h),g.update(ce,"idle",y,h);let q=vo(0,Ax.indexOf(H)),he=[1.05,.91,.94,1.13][q];n.rotation.y=he+u+.079*bo(h*.71),s.glow(q,f),g.root.visible=!0;let ne=r(g.root,t);p.root.visible=E,g.root.visible=!E;let pe=k/C,ae=vo(1.89,(ne.max.x-ne.min.x)/.85,(ne.max.y-ne.min.y)*pe/.745),we=(ne.max.x+ne.min.x)/2,Te=(ne.max.y+ne.min.y)/2-ae/pe*.045;if(!b||c||B)b={x:we,y:Te,wide:ae};else{let ie=1-Math.exp(-ce*7);b.x+=(we-b.x)*ie,b.y+=(Te-b.y)*ie,b.wide+=(ae-b.wide)*ie}b.wide=vo(b.wide,vo(b.x-ne.min.x,ne.max.x-b.x)*2.15,vo(b.y-ne.min.y,ne.max.y-b.y)*pe*2.18),t.left=b.x-b.wide/2,t.right=b.x+b.wide/2,t.top=b.y+b.wide/pe/2,t.bottom=b.y-b.wide/pe/2,t.updateProjectionMatrix(),i.render(e,t),a.drawImage(i.domElement,0,0,k,C)}return{render:P,reset:w}}var St=i=>document.getElementById(i),Xp=i=>document.querySelectorAll(i),{sin:mi,cos:Qs,atan2:Rr,hypot:tr,PI:yc,min:Ci,max:An}=Math,ww=K,Ri=(i,e)=>{St(i).textContent!==e&&(St(i).textContent=e)},kt=(i,e)=>{St(i).hidden=!e},Ux="tidekin.coast.v1",Fx="tidekin.settings";function Ox(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}function Bx(i,e){try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}}var Xt={sound:!0,music:!0,guidance:0,quality:1,reverse:!1,sensitivity:1,...Ox(Fx)},$=wa(),is=Ox(Ux),Pt="title",Tt="",Gn=0,kx=0,zx=0,Cr=null,er=null,mc,Ot,Fa,Ii,ts,dn,gi,Yt,Oa,dc,Hx,Ro=0,bs=.31,gc=5,Ba="",Ms=0,Ir=0,It=null,Pr=0,Lr=0,Hn=0,Mo=0,Gp=0,So=0,Oh,Kn=Rp(),ns=!1,Co,Xh,Tr,xc="",wo=!1;function si(i){Xt.sound&&Xh?.cue(i)}function Eo(i,e){Co.burst(i,e),si(i)}function qh(){let i=Tt&&Tt!=="win"||Pt==="title"||document.hidden||!Xt.music?"quiet":ns?"chase":$.route?"urgent":"calm";Xh?.update(i,Xt.sound)}var fc,qp="",Kt={},$s={},es=null,Ua=null,To=[0,0],Lx=0,Bh=-1/0,Hh=(i,e,t)=>i+Rr(mi(e-i),Qs(e-i))*t;function ri(i,e=3.5){Ri("notice",i),zx=e}function yn(){Pt!=="shore"||$.hp<=0||(is=JSON.parse(JSON.stringify($)),Bx(Ux,is)||ri("Storage unavailable. Keep this tab open to continue."),kx=5)}function Gx(){!fc&&window.AudioContext&&(fc=new AudioContext,Xh=bx(fc),qh()),fc?.state==="suspended"&&fc.resume()}var Tw=matchMedia("(pointer:coarse)");function Wp(){return Tw.matches||innerWidth<=850}function Yp(){Bh=-1/0,Kt={},$s={},es=Ua=null,To=[0,0],St("stick").firstElementChild.style.transform=""}function Vx(i){for(let e of["splash","toolbar","hud"])St(e).inert=i}function _i(i,e,t){Vx(!0),Tt=i,Yp(),kt("modal",!0),St("sheet").dataset.page=i;let n=i==="help"?"back":i==="map"?"close":i==="lineage"?"map":"",s=n?'<button class="dismiss" aria-label="Close" data-go="'+n+'">\xD7</button>':"";St("body").innerHTML=s+'<div class="section">Tidekin &nbsp; / &nbsp; '+(Pt==="title"?"THE LONG TIDE":i==="evolve"?"NATURAL SELECTION":"GENERATION "+$.gen)+'</div><h2 id="dialog-heading">'+e+"</h2>"+t,St("sheet").scrollTop=0,St("sheet").focus({preventScroll:!0})}function Er(){Tt==="win"&&(kt("hud",!0),kt("toolbar",!0),St("modal").classList.remove("outlook")),Tt==="evolve"&&Tr&&Tr.reset(),wo=!1,Vx(!1),Tt="",kt("modal",!1),Yp()}function Wx(){qp=Tt,_i("help","How to play",ex(Pt==="title"&&Ta(is)?is:$,Pt,Ii.fruit))}function Gh(){Tt!=="settings"&&(qp=Tt),_i("settings","Settings",lt("full","Fullscreen <span>"+(document.fullscreenElement?"Exit":"Enter")+"</span>")+lt("sound","Sound <span>"+(Xt.sound?"On":"Off")+"</span>")+lt("music","Coast ambience <span>"+(Xt.music?"On":"Off")+"</span>")+lt("guidance","Trail hints <span>"+["Brief","Always","On request"][Xt.guidance]+"</span>")+lt("quality","Graphics <span>"+["Low","Balanced","High"][Xt.quality]+"</span>")+lt("reverse","Invert vertical look <span>"+(Xt.reverse?"On":"Off")+"</span>")+lt("sense","Look sensitivity <span>"+Math.round(Xt.sensitivity*100)+"%</span>")+"<p>Autosaves on shore in this browser. Each device has a separate family.</p>"+lt("back","Done","",!0))}function pc(){Pt==="title"||Tt||(yn(),_i("pause","Game paused",(Pt==="shore"?"<p>"+nc($,Ii.fruit)+"</p>":"")+lt("close","Resume","",!0)+(Pt==="shore"?$.route?lt("rest","Return to the pond"):lt("map","Map & adventures"):Pt!=="cell"?lt("leave","Return to shore"):"")+lt("help","How to play")+lt("settings","Settings")+lt("title","Return to title")))}function Vh(){if(Pt!=="shore")return;let i=Ra($,Ii.fruit),e=$.route?lt("close","Continue to "+Ch($.route),"Follow the high ground and call Pip on the ridge.",!0):$.won?lt("ending","Story complete","Remember the crossing",!0):lt("main",$.track==="star"?"Return to the family story":"Follow the family story",nc($,Ii.fruit),!0);_i("map","Your coast",'<div class="atlas"><div>'+e+Tp($)+lt("lineage","Family journal <span>\u203A</span>",wx($))+'<canvas id="chart" width="760" height="422" aria-label="Island map"></canvas></div><div>'+($.route?"<p>The low trails are flooding. Pip can swim. Stay close on the crossing.</p>":tx($))+"</div></div>"+lt("close","Back to shore"));let t=St("chart").getContext("2d");t.save(),t.translate(380,210);for(let s=-72;s<72;s++)for(let r=-72;r<72;r++){let o=nn(r,s);tr(r,s)>70||(t.fillStyle=o<$.tide*3?"#166682":o<$.tide*3+.5?"#c6b682":o<3?"#397565":o<6?"#50816e":"#a7b397",t.fillRect(r*2.78,s*2.78,3,3))}t.textBaseline="middle",t.font="600 28px system-ui";function n(s,r,o,a=1){let[l,c]=s.map(u=>u*2.78);t.beginPath(),t.arc(l,c,9,0,yc*2),t.fillStyle=o,t.fill(),t.textAlign=a===1?"left":"right",t.strokeStyle="#09282b",t.lineWidth=5,t.strokeText(r,l+a*15,c),t.fillText(r,l+a*15,c)}n([0,-38],"Starfall","#e3c5ed"),n(Sa,"Village","#faf0bc"),n(vs.east,"Dawn Spires","#fff3cc"),n(vs.west,"Moonwood","#fff3cc",-1),i&&!$.route&&i[0]!==Sa&&n(i[0],i[2]==="Feed"?"Sunfruit":i[2],"#ffd062"),n($.pos,"You","#acfdec",-1),t.restore()}function Xx(){Pt==="shore"&&_i("lineage","Family journal",Tx($)+lt("map","Back to map","",!0))}function Yh(){let i=Zg($);yn(),xc=i.options[0],wo=!1,_i("evolve","Generation "+($.gen+1)+" of 4",'<div class="growView"><div><canvas id="creature" aria-label="Drag to turn the descendant"></canvas><div class="compare"><span>Drag to turn</span><button id="compare">Hold to see parent</button></div></div><div class="traits"><p class="season">'+kp(i)+'</p><div class="offspring">'+i.options.map(e=>Sx($,e)).join("")+"</div>"+lt("inherit","Follow this branch","",!0)+"</div></div>"),qx(xc),St("compare").onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId),wo=!0},St("compare").onlostpointercapture=()=>{wo=!1},St("compare").onkeydown=e=>{["Enter","Space"].includes(e.code)&&(wo=!0)},St("compare").onkeyup=St("compare").onblur=()=>{wo=!1}}function qx(i){xc=i;for(let e of Xp('.traits [data-go^="pick-"]'))e.setAttribute("aria-pressed",String(e.dataset.go==="pick-"+i));document.querySelector('[data-go="inherit"]').textContent="Follow the young with "+zp($,i).toLowerCase()}function Zp(){let i=Ch($.finish||"east");So=0,Co.reset(),kt("hud",!1),kt("toolbar",!1),St("modal").classList.add("outlook"),_i("win","Above the tide","<p>The low paths lie underwater. Here at "+i+', Pip answers your call. Your family is safe.</p><div class="grid">'+lt("title","Finish the story","",!0)+lt("roam","Explore the coast")+"</div>")}function Ew(i){Gn+=i,So+=i;let[e,t]=vs[$.finish]||vs.east,n=Rr(-e,38-t),s=n+yc/2,r=mi(s),o=Qs(s);for(let[h,f,d,m]of[[gi,-2.06,.19,.92],[dn,0,.39,1],[Yt,1.51,-.67,.58]])h.root.visible=!0,h.root.rotation.set(0,n+d,0),h.root.scale.setScalar(m),xi(h,[e+r*f,t+o*f]),h.update(i,h===dn&&So<.94||h===Yt&&So>.78&&So<1.91?"sing":"idle",h===gi?Mp($):$.rank,Gn+f);for(let h of[...Oa,...dc])h.root.visible=!1;let a=Ot.aspect<.85,l=An(5.5,6/Ot.aspect)+.85*(1-Math.exp(-So*.39)),c=n+(e<0?.63:-.16)+.06*mi(So*.18),u=nn(e,t);Ot.position.set(e-mi(c)*l,u+l*.41,t-Qs(c)*l),Ot.lookAt(e,u+(a?-1.74:-.01),t),jp(1),Ii.update(Gn,{...$,tide:1}),Jx()}function Yx(i,e){if(Aa($)){Yh();return}let t=i==="star"?"Your family learned the lantern call.":"Your family made it home from "+Ea(i)+".";_i("reward",Ea(i),"<p>"+(e?t:"The family remembers this place.")+"</p><p>"+nc($,Ii.fruit)+"</p>"+lt($.won?"roam":"main",$.won?"Explore freely":"Follow the family story","",!0)+lt("map","View map"))}function Zx(){_i("escape","The Long Tide","<p>From the watchtower you see the tide turning. The low paths will flood first. Lead Pip to either ridge, then call your family together. You can swim if the water overtakes you.</p>"+lt("east","Dawn Spires","A low crossing by the red stone ridge. A good route for swimmers.")+lt("west","Moonwood","The higher forest trail stays dry longer.")+lt("close","Stay in the village"))}function vc(i){Pt=i,Er(),Kn=Rp(),ns=!1,It=null,Lr=Hn=Mo=0,Pr=i==="shore"&&Xt.guidance!==2?9:0,Co.reset(),St("vignette").style.opacity="0",Ot.fov=49,Ot.updateProjectionMatrix(),kt("splash",i==="title"),kt("hud",i!=="title");let e=i==="cell"||i==="orbit",t=i==="shore";kt("sea",!e),kt("micro",e),kt("stats",t),kt("target",!1),kt("nav",!1),kt("objective",!0),kt("kb",!0),St("hudbuttons").querySelector('[data-go="map"]').hidden=!t,document.querySelector('[data-go="pause"]').hidden=i==="title",St("moves").classList.toggle("single",!t);for(let n of Xp("#moves button:not(#primary)"))n.hidden=!t;if(kt("primary",!0),ri("",0),Ms=0,i==="title"){let n=document.querySelector('[data-go="continue"]');n.hidden=!Ta(is),n.textContent=is?.won&&!is.track?"View completed story":"Continue family",document.querySelector('[data-go="shore"]').classList.toggle("sun",n.hidden)}}function Ar(i=!0){if(tc($),Cr&&er){ts.add(dn.root);let n=new Set;er.traverse(s=>{for(let r of[s.geometry,...Array.isArray(s.material)?s.material:[s.material]])r&&!n.has(r)&&(r.dispose(),n.add(r))})}Cr=er=null,vc("shore"),i&&(Ro=$.heading-yc,bs=.32,gc=5.35),dn.root.rotation.set(0,$.heading,0);let[e,t]=$.pos;xi(dn,$.pos),gi.root.rotation.y=Yt.root.rotation.y=$.heading,xi(gi,Fa.resolve(e-1.8,t+1.9)),xi(Yt,Fa.resolve(e+1.6,t+2)),gi.root.visible=Yt.root.visible=!0,yn(),Aa($)&&Yh()}function Nx(i){if(i==="continue"){if(!Ta(is))return;$=JSON.parse(JSON.stringify(is)),$.won&&($.route="",$.tide=0),Ir=0,($.star===3||$.route)&&($.track=""),Ar(),$.won&&!$.track?Zp():!Tt&&Xt.guidance!==2&&Ra($,Ii.fruit)&&Ao();return}if(Ta(is)&&Tt!=="replace"){_i("replace","Start a new family?","<p>This replaces the family saved in this browser when you reach shore.</p>"+lt("new-"+i,"Start again")+lt("close","Keep my family","",!0));return}$=wa(),Ir=0,i==="cell"?(vc(i),Cr=Ig(St("micro"))):Ar()}function Vp(i){if($.track="",yn(),vc(i),i==="orbit"){Cr=Ng(St("micro"));return}er=new hr,er.background=new Ue(8902374),Kx(er),dn.root.scale.setScalar(1),Cr=kg(i,er,Ot,dn)}async function Aw(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw Error()}catch{_i("full","Fullscreen unavailable","<p>Open the game in a standalone browser tab. On iPhone, choose Share and Add to Home Screen.</p>"+lt("close","Close"))}}function Da(i){if(Gx(),i==="full"){Aw();return}if(i.startsWith("pick-")&&Tt==="evolve")qx(i.slice(5));else if(["cell","shore","continue"].includes(i))Nx(i);else if(i.startsWith("new-"))Nx(i.slice(4));else if(i==="pause")pc();else if(i==="settings")Gh();else if(i==="help")Wx();else if(i==="back")Er(),qp==="pause"&&pc();else if(i==="close")Er();else if(i==="map")Vh();else if(i==="lineage")Xx();else if(i==="title")yn(),Cr&&Pt!=="cell"&&Ar(),Cr=null,$=wa(),vc("title");else if(i==="leave")Ar();else if(i==="main"||i==="star"||i==="roam")$.track=i==="star"&&$.star<3?"star":"",Er(),Ao(),yn();else if(i==="ending"&&$.won)Zp();else if(i==="lantern")!Tt&&Pt==="shore"&&Jp();else if(i.startsWith("replay-")&&$.trips.includes(i.slice(7))){let e=i.slice(7);_i("replay","Replay "+_s[e].name+"?","<p>You already finished this adventure. Replaying it is optional and won\u2019t advance the story.</p>"+lt("map","Back to map","",!0)+lt("again-"+e,"Replay adventure"))}else i.startsWith("again-")&&$.trips.includes(i.slice(6))?Vp(i.slice(6)):_s[i]&&!$.trips.includes(i)?Vp(i):i==="orbit"&&$.towers===2&&!$.route?Vp("orbit"):i==="rest"?($.route="",$.tide=0,$.pos=[0,17],$.hp=$.breath=100,Ar()):vs[i]&&qg($,i)?(Er(),Ao(),si("call"),yn()):i==="inherit"&&Tt==="evolve"?Kg($,xc)&&(Er(),Eo("evolve",$.pos),Ir=2.35,Ao(),yn(),Aa($)?Yh():$.gen===4&&ri("Your family can now build watchtowers. Gather reeds by the village.")):["sound","music","reverse","quality","sense","guidance"].includes(i)&&(i==="sense"?Xt.sensitivity=Xt.sensitivity>=1.5?.5:Xt.sensitivity+.25:i==="guidance"?(Xt.guidance=(Xt.guidance+1)%3,Pr=0):Xt[i]=i==="quality"?(Xt[i]+1)%3:!Xt[i],Bx(Fx,Xt),qh(),Wh(),Gh())}function Ao(){Pr=7;let i=_c()?.[0];i&&(Ro=Rr($.pos[0]-i[0],$.pos[1]-i[1]),bs=.33)}function Wh(){let i=innerWidth,e=innerHeight,t=Ci(devicePixelRatio,[.75,1.2,1.8][Xt.quality],Math.sqrt(24e5/(i*e)));mc.setPixelRatio(t),mc.setSize(i,e,!1),Ot.aspect=i/e,Ot.updateProjectionMatrix(),St("micro").width=Math.round(i*Ci(1.5,devicePixelRatio)),St("micro").height=Math.round(e*Ci(1.5,devicePixelRatio))}function Kx(i){let e=new jr(16775924,11322546,1.83),t=new ki(16773064,2.36);t.position.set(24,44,20),i.add(t,e),i===ts&&(Oh={sky:e,star:t})}function xi(i,e,t=0){i.root.position.set(e[0],An(nn(...e),$.tide*3-.37*i.root.scale.x)+t,e[1])}function ka(i,e,t,n=70){let s=i[0]+e,r=i[1]+t,o=Ci(1,n/An(.01,tr(s,r)));s*=o,r*=o;for(let a=0;a<$.towers;a++){let l=a?3.1:-3.1,c=tr(s-l,r-38);c<1.82&&(s=l+1.82*(s-l)/(c||1),r=38+1.82*(r-38)/(c||1))}return Fa.resolve(s,r)}function Rw(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(12,27,13,.72)"),s.addColorStop(.55,"rgba(12,27,13,.36)"),s.addColorStop(1,"rgba(12,27,13,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new pt(new Mi(2*e,2.6*e,6,8),new Ht({map:new Zr(t),transparent:!0,depthWrite:!1}));r.rotation.x=-yc/2,r.scale.set(.64,1,1),i.root.add(r);let o=r.geometry.attributes.position,a=new tt;r.updateMatrix(),i.shade=()=>{if(!i.root.visible)return;i.root.updateMatrix();let l=a.multiplyMatrices(i.root.matrix,r.matrix).elements;if(r.visible=l[9]>.2&&nn(l[12],l[14])>=$.tide*3-.03,!!r.visible){for(let c=0;c<o.count;c++){let u=o.getX(c),h=o.getY(c),f=nn(l[12]+u*l[0]+h*l[4],l[14]+u*l[2]+h*l[6]);o.setZ(c,(f+.023-l[13]-u*l[1]-h*l[5])/l[9])}o.needsUpdate=!0}}}function Jx(){dn.shade(),Yt.shade(),gi.shade(),Oa.forEach(i=>i.shade()),dc.forEach(i=>i.shade()),mc.render(ts,Ot)}function Dx(i,e,t,n,s,r,o=null){let a=i.root.position,l=tr(e-a.x,t-a.z),c=Ci(l,n*Ci(11,1.25+l*2.4)),u=(e-a.x)/(l||1),h=(t-a.z)/(l||1),f=l>.18;i.root.scale.setScalar(s),f?xi(i,ka([a.x,a.z],u*c,h*c)):xi(i,[a.x,a.z]);let d=o&&tr(o[0]-a.x,o[1]-a.z)<=1.85;if(f||d){let x=d?Rr(o[0]-a.x,o[1]-a.z):Rr(u,h);i.root.rotation.y=Hh(i.root.rotation.y,x,1-Math.exp(-n*7))}let m=nn(a.x,a.z)<$.tide*3-.31;i.update(n,m?"swim":d?"feed":l>1.75?"run":f?"walk":"idle",r,Gn+(i===Yt?.71:1.39))}function _c(){return Ra($,Ii.fruit)}function Kp(i){return!!i&&Ut($.pos,i[0])<=(i[2]==="Feed"?2.48:2.95)}function kh(){let i=Yt.root.position;return[i.x,i.z]}function Cw(i,e){if(!i){Vh();return}if(!e){Ao();return}let t=i[2];if(Pr=Xt.guidance===2?0:6,t==="Feed"){It=ux($,Ii.fruit),It&&si("call");return}if(Ms=.95,Ba="feed",t==="Sing"){if(Ba="sing",si("call"),$.notes=0,$.rank.star=++$.star,$.hp=100,Ir=12,$.star===3){$.track="",yn(),Yx("star",!0);return}ri($.star===1?"Star feelers stir in the wind.":"Amber fins let you run farther.")}else if(t==="Gather")$.wood++,si("feed"),ri("Carry the reeds back to the village.");else if(t==="Build")$.towers++,si("step"),ri($.towers===1?"One more bundle for the tide mill.":"The watchtower looks out over both ridges.");else if(t==="Watch")Ms=0,Hn=.001,Ro=0,bs=.32,ri("The birds are leaving the low ground.",3);else if(t==="Escape")Zx();else if(t==="Call"){Jp();return}yn()}function Jp(){if(!(It||Hn||Tt)){if($.route&&Kp(_c())){if(Qg($,kh())){si("call"),yn(),Zp();return}ri("Wait for Pip to reach you, then call again.")}Lr>5||(Kn.hesitate&&!Kn.waited&&ri("Pip follows your voice.",1.5),Lr=6,Ba="sing",Ms=1.12,si("call"),$.star===3&&$.ward<=0&&($.ward=24,Ir=6,yn()))}}function Iw(i,e,t){if(i==="alert"){si("alert");return}if(i==="miss"||i==="tired"){i==="miss"?(Ba="bite",Ms=.44,Kn.bite=.38,si(i)):ri("You need to catch your breath.",1.5);return}if(i==="hurt"||i==="block"){It=null,Eo("hurt",$.pos);return}i==="bite"&&(Ba="bite",Ms=.44),i==="counter"?Eo("counter",$.pos):Eo("hit",e.pos),t&&yn()}function Pw(i,e){let t=gx($,Kn,i,{...e,protected:Ir>0||Hn>0},ka,Iw);ns=!!t;for(let[n,s]of $.hunters.entries()){let r=Oa[n],o=Ut(s.pos,$.pos);r.root.visible=s.hp>0?o<36:s.death>0,r.root.visible&&(xi(r,s.pos),r.crouch??=0,r.crouch+=(+(s.behavior==="crouch")-r.crouch)*(1-Math.exp(-i*9)),r.root.rotation.set(.09*r.crouch,s.angle||0,s.hp?0:1.33*(1-s.death),"YXZ"),r.root.scale.setScalar(1.13*(s.hp?1:ji(s.death*3))),r.root.scale.y*=1-.16*r.crouch,r.update(i,s.action||"idle",{},Gn+n*.47))}kt("target",ns),t&&Ri("target",t.behavior==="crouch"?"The Bankstalker crouches.":t.behavior==="recover"?"It pulls back.":"A Bankstalker is close.")}function Lw(i){let[e,t]=$.pos,n=mi($.heading),s=Qs($.heading),r=Lr||ns,o=r?1.18:1.72,a=r?-.88:It?0:.24+.42*mi(Gn*.82);Dx(gi,e-1.42*n+1.8*s,t-1.42*s-1.8*n,i,.92,Mp($));let l=It?.side||[e+a*n-o*s,t+a*s+o*n],c=f=>nn(...f)<$.tide*3-.31,u=fx($,Kn,i,c($.pos),c(kh()),Lr>0);if(u==="listen"||u==="wait"){u==="listen"&&(si("young"),ri("Pip hesitates at the water. "+(Wp()?"Tap Call Pip.":"Press R to call."),2.8));let f=kh();xi(Yt,f),Yt.root.rotation.y=Hh(Yt.root.rotation.y,Rr(e-f[0],t-f[1]),1-Math.exp(-8*i)),Yt.update(i,"sing",$.rank,Gn)}else Dx(Yt,...l,i,.53+$.meals*.1,$.rank,It?.p),u==="learned"&&(si("young"),ns||ri($.route?"Pip paddles after you.":"Pip has learned to swim beside you."),yn());for(let[f,d,m]of[[gi,dn,1.75],[Yt,dn,1.38],[Yt,gi,1.41]]){let x=f.root.position,p=d.root.position,g=tr(x.x-p.x,x.z-p.z);g<m&&xi(f,ka([p.x,p.z],m*(x.x-p.x)/(g||1),m*(x.z-p.z)/(g||1)))}if(!It)return;let h=hx($,It,kh(),i,!1);if(h==="done"){Eo("feed",It.p),Co.burst("pickup",It.p),It=null,Pr=Xt.guidance===2?0:5;let f=Lp($);if(yn(),Aa($)){Yh();return}f&&ri("A Bankstalker has picked up the scent. Move quietly or cross the pond.",4)}else h==="stop"&&(It=null)}function Nw(i,e){if($.time+=i,$.ward=An(0,$.ward-i),Ir=An(0,Ir-i),Ms=An(0,Ms-i),Pr=An(0,Pr-i),Lr=An(0,Lr-i),$g($,i),Hn&&(Hn+=i,Hn>=3.4)){Hn=0,$.charted=!0,yn(),Zx();return}let t=_c(),n=e.x,s=e.y,r=t&&(Kt.ArrowUp||Kt.follow)&&!Kt.KeyW;r&&!Hn&&!It&&(Ao(),n=0,s=Ut($.pos,t[0])<1.6?0:1),It&&(It.brake=(It.brake||0)+i,(r||It.brake<.22)&&(n=0,s=0)),Hn&&(n=0,s=0,e={});let o=Ci(1,tr(n,s)),a=nn(...$.pos)<$.tide*3-.31;It&&(o>.08||e.guard||e.bite||e.jump)&&(It=null);let l=o>.05&&e.speed&&$.breath>1&&!e.guard,c=o>.05?Ro+Rr(n,-s):$.heading,u=$.pos;e.jump&&!a&&!e.guard&&lx(Kn,$,c,l)&&(Eo("bound",$.pos),Ms=0);let h=Kn.boost>0,f=cx(Kn,$,i,ka),d=ax($.rank,a,l,e.guard);if(h||($.breath=ji($.breath+i*d.breath,0,100)),o>.05&&!h){let m=d.speed*o;$.heading=Hh($.heading,c,1-Math.exp(-10*i)),$.pos=ka($.pos,i*m*mi(c),i*m*Qs(c)),Gp-=i,Gp<0&&(Gp=l?.23:e.guard?.52:.37,a?Eo("splash",$.pos):e.guard||(si("step"),l&&Co.burst("splash",$.pos)))}else It&&($.heading=Hh($.heading,It.a,1-Math.exp(-7*i)));if(Vg($,Ut(u,$.pos),a,nn(...$.pos),ns?i:0),a&&($.hp=Ci(100,$.hp+i*(1.5+$.rank.fins))),t=_c(),e.tap&&!It&&!h&&Cw(t,Kp(t)),e.call&&Jp(),!(Pt!=="shore"||Tt)){if(Pw(i,{...e,speed:l,moving:o>.05||h,wading:a,feeding:!!It}),!$.hp){_i("lost","Back to the pond","<p>Your family pulls you out of danger. Rest by the pond with Pip. Bankstalkers won\u2019t follow you into deep water.</p>"+lt("rest","Rejoin Pip","",!0));return}dn.root.rotation.y=$.heading,xi(dn,$.pos,f),dn.update(i,h?$.rank.wings?"glide":"jump":It?"feed":Ms?Ba:e.guard?"brace":a?"swim":l?"run":o?"walk":"idle",$.rank,Gn),Lw(i),!Tt&&(Ii.update(Gn,$),jp($.tide),Uw(i),Dw(),(kx-=i)<=0&&yn())}}function jp(i){let e=.12+.38*i;Oh.sky.intensity=1.73-e*.54,Oh.star.intensity=2.08-e*.64,Oh.star.color.setRGB(1,.87-.21*e,.65-.18*e),Fa.update(Gn,i,e)}function Dw(){let i=_c(),e=Kp(i),t=Xt.guidance===1||Pr>0,n=!!i&&t&&!It&&!Hn&&!ns;if(kt("nav",n&&!e),kt("objective",!Hn&&(n||e||!!It)),kt("kb",!Hn&&(t||ns||e)),It)zh("Sharing sunfruit","Stay close while Pip eats.","","Feed");else if(i){zh(...nx($,i,e,Wp()),e?i[2]:"Follow");let r=i[0],o=Rr(r[0]-$.pos[0],-(r[1]-$.pos[1]))+Ro;St("bearing").style.transform="rotate("+(o-yc/2)+"rad)",Ri("meters",Math.round(Ut($.pos,r))+" m")}else zh("","","","Map");let s=$.star===3&&$.ward<=0;kt("lantern",!Hn),St("lantern").disabled=Lr>5||!!It,Ri("lantern",(Wp()?"":"R \xB7 ")+(s?"Lantern call":"Call Pip")),kt("health",$.hp<99||ns),kt("breath",$.breath<97),St("health").firstElementChild.style.width=$.hp+"%",St("breath").firstElementChild.style.width=$.breath+"%",St("vignette").style.opacity=String(Kn.flash>0?Kn.flash*1.6:$.hp<28?.16:0),Ri("kb",It?"Move to leave the fruit for later":ns?"B  Brace    F  Bite    Shift  Run    Space  Bound":e?"E  "+i[2]+"     R  Call Pip     M  Map":"WASD  Move    Drag  Look    "+(i?"Q  Face goal    \u2191  Follow    ":"")+"M  Map    H  Help")}function Uw(i){Mo+=(+!!It-Mo)*(1-Math.exp(-i*3));let e=ji(Hn/2.9),t=e*e*(3-2*e),n=Ro+.6*Mo,s=dn.root.position.clone();s.y=An(nn(...$.pos),$.tide*3-.37)+.96,s.y+=t*9.5-.27*Mo;let r=ji((1-Ot.aspect)*1.85),o=ji(.23*r+.26*Mo);s.x+=(Yt.root.position.x-s.x)*o,s.z+=(Yt.root.position.z-s.z)*o,s.z-=t*8;let a=new ww(mi(n)*Qs(bs),mi(bs),Qs(n)*Qs(bs)),l=(gc-.42*Mo+6*t)*An(1,Ci(2.04,.825/Ot.aspect));for(let h=1.1;h<l;h+=.32){let f=s.clone().addScaledVector(a,h),[d,m]=ka([f.x,f.z],0,0,1/0);if(nn(f.x,f.z)>f.y-.25||tr(f.x-d,f.z-m)>.015){l=An(1.65,h-.35);break}}Ot.position.copy(s).addScaledVector(a,l);let c=Ci(gc,3.86)*An(1,Ci(1.5,.71/Ot.aspect)),u=l<c?Math.sqrt(An(0,c*c-(l*Qs(bs))**2))-l*mi(bs):0;Kn.lift=An(u,(Kn.lift||0)*Math.exp(-i*5)),Ot.position.y+=Kn.lift,Ot.position.y=An(Ot.position.y,nn(Ot.position.x,Ot.position.z)+.55,$.tide*3+.55),Ot.lookAt(s)}function zh(i,e,t,n){Ri("chapter",i),Ri("hint",e),Ri("count",t),Ri("primary",n)}function Fw(i){let e=Ot.aspect<.8,t=Gn*.19;xi(dn,[0,17]),dn.root.rotation.set(0,-.93+.085*mi(t),0),dn.update(i,"idle",{legs:1},Gn),Yt.root.visible=!0,Yt.root.scale.setScalar(.49),xi(Yt,[-1.16,18.22]),Yt.root.rotation.set(0,1.98+.14*mi(t*2.7),0),Yt.update(i,"idle",{},Gn+.8);let s=dn.root.position.clone();s.y+=.54;let r=e?3.94/An(.38,Ot.aspect):An(3.48,7.21/Ot.aspect);Ot.position.set(.21+.32*mi(t),s.y+.79,17+r),Ot.lookAt(s.x-(e?.52:r*Ot.aspect*.22),s.y+(e?.04:0),17),Ii.update(Gn,{...$,eaten:[0,1,2,3,4]}),jp(0),gi.root.visible=!1,Oa.forEach(o=>o.root.visible=!1)}function Ow(i,e){let t=Cr.step(i,e);if(zh(t.title,t.hint,t.progress,t.action),kt("primary",!t.returning),Ri("kb",t.returning?"Returning to shore\u2026":"WASD  Steer       Space  "+t.action+"       P  Pause"),t.done){let n=Pt;if(n==="cell")$=wa(),$.rank.fins=t.gifts>0?1:0,Ar(),si("call");else if(n==="orbit")Ar(),ri("The Long Tide follows the eclipse.");else{let s=Jg($,n,t.seeds||0);Ar(),Tt||Yx(n,s)}}}function jx(i){let e=Ci(.075,(i-Lx)*.001)||.016;if(Lx=i,!Tt||Pt==="title"){Gn+=e,(zx-=e)<=0&&Ri("notice","");let t={x:ji(To[0]+!!Kt.KeyD-!!Kt.KeyA+!!Kt.ArrowRight-!!Kt.ArrowLeft,-1,1),y:ji(To[1]+!!Kt.KeyW-!!Kt.KeyS+!!Kt.ArrowUp-!!Kt.ArrowDown,-1,1),tap:!!$s.act,held:!!Kt.act,jump:!!$s.jump,bite:!!$s.bite,guard:!!Kt.guard,speed:!!Kt.speed,call:!!$s.KeyR,rank:$.rank};$s={},Pt==="title"?Fw(e):Pt==="shore"?Nw(e,t):Ow(e,t),Pt==="shore"||Pt==="title"?(Hx(e,Gn,Pt,$,Ot,gi,Yt),Pt==="shore"&&Co.update(e,$,Kn.boost>0),Jx()):er&&mc.render(er,Ot)}else if(Tt==="win")Ew(e);else if(Tt==="evolve"){if(Tr!==!1)try{Tr||(Tr=Px()),Tr.render(St("creature"),e,$.rank,xc,wo)}catch(t){console.warn("Evolution preview unavailable",t),Tr=!1}Tr===!1&&(kt("creature",!1),kt("compare",!1))}qh(),requestAnimationFrame(jx)}function Bw(){let i={KeyE:"act",Enter:"act",Space:"act",KeyF:"bite",ShiftLeft:"speed",ShiftRight:"speed",KeyB:"guard"},e=r=>r==="Space"&&Pt==="shore"?"jump":i[r]||r,t=r=>{Kt[r]||($s[r]=!0),Kt[r]=!0};window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat)return;let o=r.code;if(!(r.target.closest?.("button[data-go]")&&["Space","Enter"].includes(o))){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(o)&&!Tt&&Pt!=="title"&&r.preventDefault(),o==="F2"){r.preventDefault(),Tt?Tt==="settings"&&Er():Gh();return}if(o==="Escape"||o==="KeyP"){Tt==="lineage"?Vh():Tt?["evolve","lost","win"].includes(Tt)||Er():pc();return}if(Tt==="evolve"&&r.target.id!=="compare"){if(/^Digit[12]$/.test(o)){let a=Xp('.traits [data-go^="pick-"]')[Number(o.slice(-1))-1];a&&Da(a.dataset.go)}o==="Enter"&&(r.preventDefault(),Da("inherit"));return}if(!Tt){if(Pt==="title"){o==="Digit1"&&Da("cell"),o==="Digit2"&&Da("shore"),o==="Enter"&&Ta(is)&&r.target.tagName!=="BUTTON"&&Da("continue");return}o==="KeyM"?Vh():o==="KeyH"?Wx():o==="KeyJ"&&Pt==="shore"?Xx():o==="KeyQ"&&Pt==="shore"?Ao():t(e(o))}}}),onkeyup=r=>{Kt[e(r.code)]=!1,r.code==="Space"&&(Kt.jump=Kt.act=!1)},onblur=()=>{Yp(),pc(),qh()},document.addEventListener("visibilitychange",()=>{document.hidden&&(yn(),pc())}),window.addEventListener("pagehide",()=>{yn(),Xh?.stop()}),document.addEventListener("fullscreenchange",()=>{Wh(),Tt==="settings"&&Gh()}),document.addEventListener("contextmenu",r=>r.preventDefault()),document.addEventListener("click",r=>{let o=r.target.closest("button[data-go]");o&&(!Tt||o.closest("#sheet"))&&(o.blur(),Da(o.dataset.go))}),document.addEventListener("pointerdown",r=>{if(Gx(),Tt||Pt==="title")return;let o=r.target.closest("button");if(o){o.dataset.bind&&(o.setPointerCapture(r.pointerId),o.id==="primary"&&Pt==="shore"&&o.textContent==="Follow"&&(Kt.follow=!0),o.dataset.bind==="speed"&&(r.timeStamp-Bh<320?($s.jump=!0,Bh=-1/0):Bh=r.timeStamp),t(o.dataset.bind));return}if(r.target.closest("#stick")){Ua=r.pointerId,St("stick").setPointerCapture(Ua),n(r);return}if(r.button===2){t("guard");return}es={x:r.clientX,y:r.clientY,id:r.pointerId,d:0}});function n(r){let o=St("stick").getBoundingClientRect(),a=(r.clientX-o.left)/o.width*2-1,l=(r.clientY-o.top)/o.height*2-1,c=An(.59,tr(a,l));To=[a/c,-l/c],St("stick").firstElementChild.style.transform="translate("+To[0]*36+"px,"+-To[1]*36+"px)"}document.addEventListener("pointermove",r=>{if(Ua===r.pointerId){n(r);return}if(es?.id!==r.pointerId)return;let o=r.clientX-es.x,a=r.clientY-es.y;es.x=r.clientX,es.y=r.clientY,es.d+=Math.abs(o)+Math.abs(a),Pt==="shore"&&!Hn&&(Ro-=o*.006*Xt.sensitivity,bs=ji(bs+a*.004*(Xt.reverse?-1:1),-.08,1.03))});function s(r){let o=r.target.closest("button");o?.dataset.bind&&(Kt[o.dataset.bind]=!1),o?.id==="primary"&&(Kt.follow=!1),r.button===2&&(Kt.guard=!1),Ua===r.pointerId&&(Ua=null,To=[0,0],St("stick").firstElementChild.style.transform=""),es?.id===r.pointerId&&(es.d<8&&r.type==="pointerup"&&($s[Pt==="shore"?"bite":"act"]=!0),es=null)}document.addEventListener("pointerup",s),document.addEventListener("pointercancel",s),window.addEventListener("wheel",r=>{Tt||(gc=ji(gc+r.deltaY*.004,3.3,8))}),window.addEventListener("resize",Wh)}async function kw(){mc=new da({canvas:St("sea"),antialias:!0,powerPreference:"high-performance"}),Ot=new pn(49,1,.05,430),Wh(),ts=new hr,ts.background=new Ue(12051434),ts.fog=new il(12706014,.016),Kx(ts),Fa=Rg(ts),Ii=Ug(ts,nn),Co=yx(ts,nn),await Eg(),dn=qs(),gi=qs(),Yt=qs(),Oa=wr.map(()=>qs("hunter")),dc=Array.from({length:3},()=>qs("shell")),Hx=sx(dc,Fa,xi,Ut);for(let i of[dn,Yt,gi,...Oa,...dc])ts.add(i.root),Rw(i,1.04);Bw(),vc("title"),kt("beginnings",!0),kt("loading",!1),requestAnimationFrame(jx)}kw().catch(i=>{console.error(i),Ri("loading","Could not load Tidekin. Use a browser with WebGL 2 and reload this page.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
