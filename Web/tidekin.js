(()=>{var b0=0,Yf=1,M0=2;var ro=1,S0=2,ga=3,gs=0,yn=1,Lt=2,oo=0,xa=1,Hl=2,Zf=3,Kf=4,w0=5;var ao=100,T0=101,E0=102,A0=103,R0=104,C0=200,L0=201,I0=202,P0=203,Qf=204,Jf=205,N0=206,D0=207,U0=208,F0=209,O0=210,B0=211,k0=212,z0=213,H0=214,lu=0,cu=1,uu=2,na=3,hu=4,fu=5,du=6,pu=7,Gl=0,G0=1,V0=2,xs=0,$f=1,jf=2,ed=3,td=4,nd=5,id=6,sd=7,Bf="attached",W0="detached",rd=300,lo=301,_a=302,Du=303,Uu=304,Vi=1e3,Ti=1001,ia=1002,cn=1003,Fu=1004;var co=1005;var tn=1006,ya=1007;var si=1008;var ri=1009,od=1010,ad=1011,va=1012,Ou=1013,Yi=1014,xi=1015,Zi=1016,Bu=1017,ku=1018,uo=1020,ld=35902,cd=35899,ud=1021,hd=1022,Ri=1023,ks=1026,Js=1027,zu=1028,Hu=1029,Rr=1030,Gu=1031;var Vu=1033,Vl=33776,Wl=33777,Xl=33778,ql=33779,Wu=35840,Xu=35841,qu=35842,Yu=35843,Zu=36196,Ku=37492,Qu=37496,Ju=37488,$u=37489,Yl=37490,ju=37491,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,lh=37816,ch=37817,uh=37818,hh=37819,fh=37820,dh=37821,ph=36492,mh=36494,gh=36495,xh=36283,_h=36284,Zl=36285,yh=36286,X0=2200,q0=2201,Y0=2202,Qr=2300,Jr=2301,ou=2302,kf=2303,Yr=2400,Zr=2401,fl=2402,vh=2500,Z0=2501,fd=0,Kl=1,ba=2,K0=3200;var Ma=0,Q0=1,$s="",on="srgb",Yn="srgb-linear",dl="linear",Dt="srgb";var au=7680;var J0=519,$0=512,j0=513,eg=514,dd=515,tg=516,ng=517,pd=518,md=519,gd=35044,Ki=35048;var xd="300 es",Ei=2e3,sa=2001;function q1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Y1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ig(){let n=ra("canvas");return n.style.display="block",n}var Um={},oa=null;function pl(...n){let e="THREE."+n.shift();oa?oa("log",e,...n):console.log(e,...n)}function sg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=sg(n);let e="THREE."+n.shift();if(oa)oa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=sg(n);let e="THREE."+n.shift();if(oa)oa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Kr(...n){let e=n.join(" ");e in Um||(Um[e]=!0,Ke(...n))}function rg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var og={[lu]:lu,[uu]:du,[hu]:hu,[na]:fu,[cu]:cu,[du]:uu,[pu]:pu,[fu]:na},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fm=1234567,ul=Math.PI/180,$r=180/Math.PI;function _s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function _d(n,e){return(n%e+e)%e}function Z1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function K1(n,e,t){return n!==e?(t-n)/(e-n):0}function hl(n,e,t){return(1-t)*n+t*e}function Q1(n,e,t,i){return hl(n,e,1-Math.exp(-t*i))}function J1(n,e=1){return e-Math.abs(_d(n,e*2)-e)}function $1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function j1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t_(n,e){return n+Math.random()*(e-n)}function n_(n){return n*(.5-Math.random())}function i_(n){n!==void 0&&(Fm=n);let e=Fm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s_(n){return n*ul}function r_(n){return n*$r}function o_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function a_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function l_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(n,e){if(e.constructor===Float32Array)return n;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function bd(n,e){if(e.constructor===Float32Array)return n;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var js={DEG2RAD:ul,RAD2DEG:$r,generateUUID:_s,clamp:gt,euclideanModulo:_d,mapLinear:Z1,inverseLerp:K1,lerp:hl,damp:Q1,pingpong:J1,smoothstep:$1,smootherstep:j1,randInt:e_,randFloat:t_,randFloatSpread:n_,seededRandom:i_,degToRad:s_,radToDeg:r_,isPowerOfTwo:o_,ceilPowerOfTwo:a_,floorPowerOfTwo:yd,setQuaternionFromProperEuler:l_,normalize:bd,denormalize:vd},st=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*y;p<0&&(f=-f,d=-d,m=-m,y=-y,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);g=Math.sin(g*x)/v,a=Math.sin(a*x)/v,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+y*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+y*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Om.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pf=new Q,Om=new an,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],y=s[0],p=s[3],g=s[6],x=s[1],v=s[4],b=s[7],M=s[2],w=s[5],_=s[8];return r[0]=o*y+a*x+l*M,r[3]=o*p+a*v+l*w,r[6]=o*g+a*b+l*_,r[1]=c*y+u*x+h*M,r[4]=c*p+u*v+h*w,r[7]=c*g+u*b+h*_,r[2]=f*y+d*x+m*M,r[5]=f*p+d*v+m*w,r[8]=f*g+d*b+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mf.makeScale(e,t)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mf.makeRotation(-e)),this}translate(e,t){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mf=new rt,Bm=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c_(){let n={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$s?dl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yn]:{primaries:e,whitePoint:i,transfer:dl,toXYZ:Bm,fromXYZ:km,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:Bm,fromXYZ:km,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var ft=c_();function Bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ta(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ho,mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ho===void 0&&(Ho=ra("canvas")),Ho.width=e.width,Ho.height=e.height;let s=Ho.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ho}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bs(t[i]/255)*255):t[i]=Bs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u_=0,aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gf(s[o].image)):r.push(gf(s[o]))}else r=gf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var h_=0,xf=new Q,_n=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=tn,o=si,a=Ri,l=ri,c=n.DEFAULT_ANISOTROPY,u=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=_s(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=rd;_n.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,M=(g+1)/2,w=(u+f)/4,_=(h+y)/4,S=(m+p)/4;return v>b&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=_/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=_/r,s=S/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(h-y)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ml=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xu=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,y,p)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Go.setFromMatrixColumn(e,0).length(),r=1/Go.setFromMatrixColumn(e,1).length(),o=1/Go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,y=c*h;t[0]=f+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f_,e,d_)}lookAt(e,t,i){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),gr.crossVectors(i,di),gr.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),gr.crossVectors(i,di)),gr.normalize(),Uc.crossVectors(di,gr),s[0]=gr.x,s[4]=Uc.x,s[8]=di.x,s[1]=gr.y,s[5]=Uc.y,s[9]=di.y,s[2]=gr.z,s[6]=Uc.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],y=i[6],p=i[10],g=i[14],x=i[3],v=i[7],b=i[11],M=i[15],w=s[0],_=s[4],S=s[8],I=s[12],R=s[1],N=s[5],U=s[9],G=s[13],C=s[2],H=s[6],F=s[10],D=s[14],k=s[3],E=s[7],A=s[11],B=s[15];return r[0]=o*w+a*R+l*C+c*k,r[4]=o*_+a*N+l*H+c*E,r[8]=o*S+a*U+l*F+c*A,r[12]=o*I+a*G+l*D+c*B,r[1]=u*w+h*R+f*C+d*k,r[5]=u*_+h*N+f*H+d*E,r[9]=u*S+h*U+f*F+d*A,r[13]=u*I+h*G+f*D+d*B,r[2]=m*w+y*R+p*C+g*k,r[6]=m*_+y*N+p*H+g*E,r[10]=m*S+y*U+p*F+g*A,r[14]=m*I+y*G+p*D+g*B,r[3]=x*w+v*R+b*C+M*k,r[7]=x*_+v*N+b*H+M*E,r[11]=x*S+v*U+b*F+M*A,r[15]=x*I+v*G+b*D+M*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],y=e[7],p=e[11],g=e[15],x=l*d-c*f,v=a*d-c*h,b=a*f-l*h,M=o*d-c*u,w=o*f-l*u,_=o*h-a*u;return t*(y*x-p*v+g*b)-i*(m*x-p*M+g*w)+s*(m*v-y*M+g*_)-r*(m*b-y*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],y=e[13],p=e[14],g=e[15],x=t*a-i*o,v=t*l-s*o,b=t*c-r*o,M=i*l-s*a,w=i*c-r*a,_=s*c-r*l,S=u*y-h*m,I=u*p-f*m,R=u*g-d*m,N=h*p-f*y,U=h*g-d*y,G=f*g-d*p,C=x*G-v*U+b*N+M*R-w*I+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/C;return e[0]=(a*G-l*U+c*N)*H,e[1]=(s*U-i*G-r*N)*H,e[2]=(y*_-p*w+g*M)*H,e[3]=(f*w-h*_-d*M)*H,e[4]=(l*R-o*G-c*I)*H,e[5]=(t*G-s*R+r*I)*H,e[6]=(p*b-m*_-g*v)*H,e[7]=(u*_-f*b+d*v)*H,e[8]=(o*U-a*R+c*S)*H,e[9]=(i*R-t*U-r*S)*H,e[10]=(m*w-y*b+g*x)*H,e[11]=(h*b-u*w-d*x)*H,e[12]=(a*I-o*N-l*S)*H,e[13]=(t*N-i*I+s*S)*H,e[14]=(y*v-m*M-p*x)*H,e[15]=(u*M-h*v+f*x)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,y=o*u,p=o*h,g=a*h,x=l*c,v=l*u,b=l*h,M=i.x,w=i.y,_=i.z;return s[0]=(1-(y+g))*M,s[1]=(d+b)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+g))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(m+v)*_,s[9]=(p-x)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Go.set(s[0],s[1],s[2]).length(),a=Go.set(s[4],s[5],s[6]).length(),l=Go.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ki.copy(this);let c=1/o,u=1/a,h=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ei,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Ei)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===sa)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ei,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Ei)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===sa)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Go=new Q,ki=new tt,f_=new Q(0,0,0),d_=new Q(1,1,1),gr=new Q,Uc=new Q,di=new Q,zm=new tt,Hm=new an,gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var gl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p_=0,Gm=new Q,Vo=new an,Ps=new tt,Fc=new Q,tl=new Q,m_=new Q,g_=new an,Vm=new Q(1,0,0),Wm=new Q(0,1,0),Xm=new Q(0,0,1),qm={type:"added"},x_={type:"removed"},Wo={type:"childadded",child:null},_f={type:"childremoved",child:null},At=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Q,t=new gi,i=new an,s=new Q(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new rt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.multiply(Vo),this}rotateOnWorldAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.premultiply(Vo),this}rotateX(e){return this.rotateOnAxis(Vm,e)}rotateY(e){return this.rotateOnAxis(Wm,e)}rotateZ(e){return this.rotateOnAxis(Xm,e)}translateOnAxis(e,t){return Gm.copy(e).applyQuaternion(this.quaternion),this.position.add(Gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vm,e)}translateY(e){return this.translateOnAxis(Wm,e)}translateZ(e){return this.translateOnAxis(Xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fc.copy(e):Fc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(tl,Fc,this.up):Ps.lookAt(Fc,tl,this.up),this.quaternion.setFromRotationMatrix(Ps),s&&(Ps.extractRotation(s.matrixWorld),Vo.setFromRotationMatrix(Ps),this.quaternion.premultiply(Vo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qm),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x_),_f.child=e,this.dispatchEvent(_f),_f.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qm),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,e,m_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,g_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new Q(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(__)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Oc={h:0,s:0,l:0};function yf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=_d(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=yf(o,r,e+1/3),this.g=yf(o,r,e),this.b=yf(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=ag[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ft.workingToColorSpace(kn.copy(this),e),Math.round(gt(kn.r*255,0,255))*65536+Math.round(gt(kn.g*255,0,255))*256+Math.round(gt(kn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(kn.copy(this),t);let i=kn.r,s=kn.g,r=kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=on){ft.workingToColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,s=kn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(Oc);let i=hl(xr.h,Oc.h,t),s=hl(xr.s,Oc.s,t),r=hl(xr.l,Oc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ue;Ue.NAMES=ag;var xl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},_l=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sr=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new Q,Ns=new Q,vf=new Q,Ds=new Q,Xo=new Q,qo=new Q,Ym=new Q,bf=new Q,Mf=new Q,Sf=new Q,wf=new Nt,Tf=new Nt,Ef=new Nt,Mr=class n{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zi.subVectors(s,t),Ns.subVectors(i,t),vf.subVectors(e,t);let o=zi.dot(zi),a=zi.dot(Ns),l=zi.dot(vf),c=Ns.dot(Ns),u=Ns.dot(vf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(o,Ds.y),l.addScaledVector(a,Ds.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return wf.setScalar(0),Tf.setScalar(0),Ef.setScalar(0),wf.fromBufferAttribute(e,t),Tf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wf,r.x),o.addScaledVector(Tf,r.y),o.addScaledVector(Ef,r.z),o}static isFrontFacing(e,t,i,s){return zi.subVectors(i,t),Ns.subVectors(e,t),zi.cross(Ns).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),zi.cross(Ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xo.subVectors(s,i),qo.subVectors(r,i),bf.subVectors(e,i);let l=Xo.dot(bf),c=qo.dot(bf);if(l<=0&&c<=0)return t.copy(i);Mf.subVectors(e,s);let u=Xo.dot(Mf),h=qo.dot(Mf);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Xo,o);Sf.subVectors(e,r);let d=Xo.dot(Sf),m=qo.dot(Sf);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(qo,a);let p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return Ym.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Ym,a);let g=1/(p+y+f);return o=y*g,a=f*g,t.copy(i).addScaledVector(Xo,o).addScaledVector(qo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bc.copy(i.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nl),kc.subVectors(this.max,nl),Yo.subVectors(e.a,nl),Zo.subVectors(e.b,nl),Ko.subVectors(e.c,nl),_r.subVectors(Zo,Yo),yr.subVectors(Ko,Zo),Vr.subVectors(Yo,Ko);let t=[0,-_r.z,_r.y,0,-yr.z,yr.y,0,-Vr.z,Vr.y,_r.z,0,-_r.x,yr.z,0,-yr.x,Vr.z,0,-Vr.x,-_r.y,_r.x,0,-yr.y,yr.x,0,-Vr.y,Vr.x,0];return!Af(t,Yo,Zo,Ko,kc)||(t=[1,0,0,0,1,0,0,0,1],!Af(t,Yo,Zo,Ko,kc))?!1:(zc.crossVectors(_r,yr),t=[zc.x,zc.y,zc.z],Af(t,Yo,Zo,Ko,kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Us=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Hi=new Q,Bc=new Zn,Yo=new Q,Zo=new Q,Ko=new Q,_r=new Q,yr=new Q,Vr=new Q,nl=new Q,kc=new Q,zc=new Q,Wr=new Q;function Af(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Wr.fromArray(n,r);let a=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),u=i.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new Q,Hc=new st,y_=0,ln=class extends Wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gd,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hc.fromBufferAttribute(this,t),Hc.applyMatrix3(e),this.setXY(t,Hc.x,Hc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bd(e,this.array)}};var yl=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vl=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},v_=new Zn,il=new Q,Rf=new Q,ni=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):v_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;il.subVectors(e,this.center);let t=il.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(il,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(il.copy(e.center).add(Rf)),this.expandByPoint(il.copy(e.center).sub(Rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b_=0,wi=new tt,Cf=new At,Qo=new Q,pi=new Zn,sl=new Zn,wn=new Q,St=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q1(e)?vl:yl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,i){return wi.makeTranslation(e,t,i),this.applyMatrix4(wi),this}scale(e,t,i){return wi.makeScale(e,t,i),this.applyMatrix4(wi),this}lookAt(e){return Cf.lookAt(e),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sl.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(pi.min,sl.min),pi.expandByPoint(wn),wn.addVectors(pi.max,sl.max),pi.expandByPoint(wn)):(pi.expandByPoint(sl.min),pi.expandByPoint(sl.max))}pi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)wn.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(e,c),wn.add(Qo)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new Q,l[I]=new Q;let u=new Q,h=new Q,f=new Q,d=new st,m=new st,y=new st,p=new Q,g=new Q;function x(I,R,N){c[I]=c[R]=c[N]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),h.sub(u),f.sub(u),m.sub(d),y.sub(d);let U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(U),a[I].add(p),a[R].add(p),a[N].add(p),l[I].add(g),l[R].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,R=v.length;I<R;++I){let N=v[I],U=N.start,G=N.count;for(let C=U,H=U+G;C<H;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new Q,M=new Q,w=new Q,_=new Q;function S(I){w.fromBufferAttribute(s,I),_.copy(w);let R=a[I];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),M.crossVectors(_,R);let U=M.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,U)}for(let I=0,R=i.count;I<R;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,h=new Q;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new ln(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gd,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Zm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var qn=new Q,ds=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?bh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bd(e,this.data.array)}},Lf=new Q,M_=new Q,S_=new rt,Gi=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lf.subVectors(i,t).cross(M_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||S_.getNormalMatrix(e),s=this.coplanarPoint(Lf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},w_=0,zn=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=xa,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qf,this.blendDst=Jf,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=au,this.stencilZFail=au,this.stencilZPass=au,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fs=new Q,If=new Q,Gc=new Q,Vc=new Q,jr=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fs.copy(this.origin).addScaledVector(this.direction,t),Fs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){If.copy(e).add(t).multiplyScalar(.5),Gc.copy(t).sub(e).normalize(),Vc.copy(this.origin).sub(If);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Gc),a=Vc.dot(this.direction),l=-Vc.dot(Gc),c=Vc.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(If).addScaledVector(Gc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fs.subVectors(e.center,this.origin);let i=Fs.dot(this.direction),s=Fs.dot(Fs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,p=t.z-o.z,g=i.x-o.x,x=i.y-o.y,v=i.z-o.z,b=Math.abs(l),M=Math.abs(c),w=Math.abs(u),_,S,I,R,N,U,G,C,H,F,D,k;if(b>=M&&b>=w?(I=l,U=h,H=m,k=g,l>=0?(_=c,S=u,R=f,N=d,G=y,C=p,F=x,D=v):(_=u,S=c,R=d,N=f,G=p,C=y,F=v,D=x)):M>=w?(I=c,U=f,H=y,k=x,c>=0?(_=u,S=l,R=d,N=h,G=p,C=m,F=v,D=g):(_=l,S=u,R=h,N=d,G=m,C=p,F=g,D=v)):(I=u,U=d,H=p,k=v,u>=0?(_=l,S=c,R=h,N=f,G=m,C=y,F=g,D=x):(_=c,S=l,R=f,N=h,G=y,C=m,F=x,D=g)),I===0)return null;let E=_/I,A=S/I,B=1/I,Z=R-E*U,ce=N-A*U,Y=G-E*H,fe=C-A*H,de=F-E*k,le=D-A*k,ie=de*fe-le*Y,Se=Z*le-ce*de,Ee=Y*ce-fe*Z;if(s){if(ie<0||Se<0||Ee<0)return null}else if((ie<0||Se<0||Ee<0)&&(ie>0||Se>0||Ee>0))return null;let te=ie+Se+Ee;if(te===0)return null;let ge=B*(ie*U+Se*H+Ee*k);return(te>0?ge<0:ge>0)?null:this.at(ge/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Km=new tt,Xr=new jr,Wc=new ni,Qm=new Q,Xc=new Q,qc=new Q,Yc=new Q,Pf=new Q,Zc=new Q,Jm=new Q,Kc=new Q,pt=class extends At{constructor(e=new St,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Pf.fromBufferAttribute(h,e),o?Zc.addScaledVector(Pf,u):Zc.addScaledVector(Pf.sub(t),u))}t.add(Zc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(r),Xr.copy(e.ray).recast(e.near),!(Wc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Wc,Qm)===null||Xr.origin.distanceToSquared(Qm)>(e.far-e.near)**2))&&(Km.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(Km),!(i.boundingBox!==null&&Xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=x,M=v;b<M;b+=3){let w=a.getX(b),_=a.getX(b+1),S=a.getX(b+2);s=Qc(this,g,e,i,c,u,h,w,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let x=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=Qc(this,o,e,i,c,u,h,x,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=x,M=v;b<M;b+=3){let w=b,_=b+1,S=b+2;s=Qc(this,g,e,i,c,u,h,w,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let x=p,v=p+1,b=p+2;s=Qc(this,o,e,i,c,u,h,x,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function T_(n,e,t,i,s,r,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===gs,a),l===null)return null;Kc.copy(a),Kc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kc);return c<t.near||c>t.far?null:{distance:c,point:Kc.clone(),object:n}}function Qc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Xc),n.getVertexPosition(l,qc),n.getVertexPosition(c,Yc);let u=T_(n,e,t,i,Xc,qc,Yc,Jm);if(u){let h=new Q;Mr.getBarycoord(Jm,Xc,qc,Yc,h),s&&(u.uv=Mr.getInterpolatedAttribute(s,a,l,c,h,new st)),r&&(u.uv1=Mr.getInterpolatedAttribute(r,a,l,c,h,new st)),o&&(u.normal=Mr.getInterpolatedAttribute(o,a,l,c,h,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Q,materialIndex:0};Mr.getNormal(Xc,qc,Yc,f.normal),u.face=f,u.barycoord=h}return u}var rl=new Nt,$m=new Nt,jm=new Nt,E_=new Nt,e0=new tt,Jc=new Q,Nf=new ni,t0=new tt,Df=new jr,bl=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bf,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jc),this.boundingBox.expandByPoint(Jc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jc),this.boundingSphere.expandByPoint(Jc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nf.copy(this.boundingSphere),Nf.applyMatrix4(s),e.ray.intersectsSphere(Nf)!==!1&&(t0.copy(s).invert(),Df.copy(e.ray).applyMatrix4(t0),!(this.boundingBox!==null&&Df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Df)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===W0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;$m.fromBufferAttribute(s.attributes.skinIndex,e),jm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(rl.copy(t),t.set(0,0,0,0)):(rl.set(t.x,t.y,t.z,1),t.set(0,0,0)),rl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=jm.getComponent(r);if(o!==0){let a=$m.getComponent(r);e0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(E_.copy(rl).applyMatrix4(e0),o)}}return t.isVector4&&(t.w=rl.w),t.applyMatrix4(this.bindMatrixInverse)}},ca=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends _n{constructor(e=null,t=1,i=1,s,r,o,a,l,c=cn,u=cn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},n0=new tt,A_=new tt,Ml=class n{constructor(e=[],t=[]){this.uuid=_s(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new tt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:A_;n0.multiplyMatrices(a,t[r]),n0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Hs(t,e,e,Ri,xi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ke("Skeleton: No bone found with UUID:",r),o=new ca),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Gs=class extends ln{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jo=new tt,i0=new tt,$c=[],s0=new Zn,R_=new tt,ol=new pt,al=new ni,Tn=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,R_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jo),s0.copy(e.boundingBox).applyMatrix4(Jo),this.boundingBox.union(s0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jo),al.copy(e.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(al)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(i),e.ray.intersectsSphere(al)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jo),i0.multiplyMatrices(i,Jo),ol.matrixWorld=i0,ol.raycast(e,$c);for(let o=0,a=$c.length;o<a;o++){let l=$c[o];l.instanceId=r,l.object=this,t.push(l)}$c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,zu,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qr=new ni,C_=new st(.5,.5),jc=new Q,wr=class{constructor(e=new Gi,t=new Gi,i=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],y=r[9],p=r[10],g=r[11],x=r[12],v=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,d-u,g-m,M-x).normalize(),s[1].setComponents(c+o,d+u,g+m,M+x).normalize(),s[2].setComponents(c+a,d+h,g+y,M+v).normalize(),s[3].setComponents(c-a,d-h,g-y,M-v).normalize(),i)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,g-p,M-b).normalize();else if(s[4].setComponents(c-l,d-f,g-p,M-b).normalize(),t===Ei)s[5].setComponents(c+l,d+f,g+p,M+b).normalize();else if(t===sa)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);let t=C_.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(jc.x=s.normal.x>0?e.max.x:e.min.x,jc.y=s.normal.y>0?e.max.y:e.min.y,jc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},r0=new tt,_u=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];r0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new wr),i[s].setFromProjectionMatrix(r0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ua=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yu=new Q,vu=new Q,o0=new tt,ll=new jr,eu=new ni,Uf=new Q,a0=new Q,eo=class extends At{constructor(e=new St,t=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yu.fromBufferAttribute(t,s-1),vu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yu.distanceTo(vu);e.setAttribute("lineDistance",new $e(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(s),eu.radius+=r,e.ray.intersectsSphere(eu)===!1)return;o0.copy(s).invert(),ll.copy(e.ray).applyMatrix4(o0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=d,p=m-1;y<p;y+=c){let g=u.getX(y),x=u.getX(y+1),v=tu(this,e,ll,l,g,x,y);v&&t.push(v)}if(this.isLineLoop){let y=u.getX(m-1),p=u.getX(d),g=tu(this,e,ll,l,y,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=d,p=m-1;y<p;y+=c){let g=tu(this,e,ll,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=tu(this,e,ll,l,m-1,d,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tu(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(yu.fromBufferAttribute(a,s),vu.fromBufferAttribute(a,r),t.distanceSqToSegment(yu,vu,Uf,a0)>i)return;Uf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Uf);if(!(c<e.near||c>e.far))return{distance:c,point:a0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var l0=new Q,c0=new Q,Sl=class extends eo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)l0.fromBufferAttribute(t,s),c0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+l0.distanceTo(c0);e.setAttribute("lineDistance",new $e(i,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wl=class extends eo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ha=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},u0=new tt,zf=new jr,nu=new ni,iu=new Q,Tl=class extends At{constructor(e=new St,t=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nu.copy(i.boundingSphere),nu.applyMatrix4(s),nu.radius+=r,e.ray.intersectsSphere(nu)===!1)return;u0.copy(s).invert(),zf.copy(e.ray).applyMatrix4(u0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,y=d;m<y;m++){let p=c.getX(m);iu.fromBufferAttribute(h,p),h0(iu,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,y=d;m<y;m++)iu.fromBufferAttribute(h,m),h0(iu,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function h0(n,e,t,i,s,r,o){let a=zf.distanceSqToPoint(n);if(a<t){let l=new Q;zf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var El=class extends _n{constructor(e=[],t=lo,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends _n{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vs=class extends _n{constructor(e,t,i=Yi,s,r,o,a=cn,l=cn,c,u=ks,h=1){if(u!==ks&&u!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Al=class extends Vs{constructor(e,t=Yi,i=lo,s,r,o=cn,a=cn,l,c=ks){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rl=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fa=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function m(y,p,g,x,v,b,M,w,_,S,I){let R=b/_,N=M/S,U=b/2,G=M/2,C=w/2,H=_+1,F=S+1,D=0,k=0,E=new Q;for(let A=0;A<F;A++){let B=A*N-G;for(let Z=0;Z<H;Z++){let ce=Z*R-U;E[y]=ce*x,E[p]=B*v,E[g]=C,c.push(E.x,E.y,E.z),E[y]=0,E[p]=0,E[g]=w>0?1:-1,u.push(E.x,E.y,E.z),h.push(Z/_),h.push(1-A/S),D+=1}}for(let A=0;A<S;A++)for(let B=0;B<_;B++){let Z=f+B+H*A,ce=f+B+H*(A+1),Y=f+(B+1)+H*(A+1),fe=f+(B+1)+H*A;l.push(Z,ce,fe),l.push(ce,Y,fe),k+=6}a.addGroup(d,k,I),d+=k,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xi=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,y=[],p=i/2,g=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){let b=new Q,M=new Q,w=0,_=(t-e)/i;for(let S=0;S<=r;S++){let I=[],R=S/r,N=R*(t-e)+e;for(let U=0;U<=s;U++){let G=U/s,C=G*l+a,H=Math.sin(C),F=Math.cos(C);M.x=N*H,M.y=-R*i+p,M.z=N*F,h.push(M.x,M.y,M.z),b.set(H,_,F).normalize(),f.push(b.x,b.y,b.z),d.push(G,1-R),I.push(m++)}y.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let R=y[I][S],N=y[I+1][S],U=y[I+1][S+1],G=y[I][S+1];(e>0||I!==0)&&(u.push(R,N,G),w+=3),(t>0||I!==r-1)&&(u.push(N,U,G),w+=3)}c.addGroup(g,w,0),g+=w}function v(b){let M=m,w=new st,_=new Q,S=0,I=b===!0?e:t,R=b===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let N=m;for(let U=0;U<=s;U++){let C=U/s*l+a,H=Math.cos(C),F=Math.sin(C);_.x=I*F,_.y=p*R,_.z=I*H,h.push(_.x,_.y,_.z),f.push(0,R,0),w.x=H*.5+.5,w.y=F*.5*R+.5,d.push(w.x,w.y),m++}for(let U=0;U<s;U++){let G=M+U,C=N+U;b===!0?u.push(C,C+1,G):u.push(C+1,C,G),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bu=class n extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new Q,b=new Q,M=new Q;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],b),d(t[w+2],M),l(v,b,M,x)}function l(x,v,b,M){let w=M+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let I=x.clone().lerp(b,S/w),R=v.clone().lerp(b,S/w),N=w-S;for(let U=0;U<=N;U++)U===0&&S===w?_[S][U]=I:_[S][U]=I.clone().lerp(R,U/N)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let R=Math.floor(I/2);I%2===0?(f(_[S][R+1]),f(_[S+1][R]),f(_[S][R])):(f(_[S][R+1]),f(_[S+1][R+1]),f(_[S+1][R]))}}function c(x){let v=new Q;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(x),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function u(){let x=new Q;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let b=p(x)/2/Math.PI+.5,M=g(x)/Math.PI+.5;o.push(b,1-M)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],b=o[x+2],M=o[x+4],w=Math.max(v,b,M),_=Math.min(v,b,M);w>.9&&_<.1&&(v<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){let b=x*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function m(){let x=new Q,v=new Q,b=new Q,M=new Q,w=new st,_=new st,S=new st;for(let I=0,R=0;I<r.length;I+=9,R+=6){x.set(r[I+0],r[I+1],r[I+2]),v.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),w.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),M.copy(x).add(v).add(b).divideScalar(3);let N=p(M);y(w,R+0,x,N),y(_,R+2,v,N),y(S,R+4,b,N)}}function y(x,v,b,M){M<0&&x.x===1&&(o[v]=x.x-1),b.x===0&&b.z===0&&(o[v]=M/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Tr=class n extends bu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ai=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],y=[],p=[];for(let g=0;g<u;g++){let x=g*f-o;for(let v=0;v<c;v++){let b=v*h-r;m.push(b,-x,0),y.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let v=x+c*g,b=x+c*(g+1),M=x+1+c*(g+1),w=x+1+c*g;d.push(v,b,w),d.push(b,M,w)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(y,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Cl=class n extends St{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new Q,m=new st;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let g=r+p/i*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let y=0;y<s;y++){let p=y*(i+1);for(let g=0;g<i;g++){let x=g+p,v=x,b=x+i+1,M=x+i+2,w=x+1;a.push(v,b,w),a.push(b,M,w)}}this.setIndex(a),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Er=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new Q,f=new Q,d=[],m=[],y=[],p=[];for(let g=0;g<=i;g++){let x=[],v=g/i,b=o+v*a,M=e*Math.cos(b),w=Math.sqrt(e*e-M*M),_=0;g===0&&o===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let I=S/t,R=s+I*r;h.x=-w*Math.cos(R),h.y=M,h.z=w*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(I+_,1-v),x.push(c++)}u.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let v=u[g][x+1],b=u[g][x],M=u[g+1][x],w=u[g+1][x+1];(g!==0||o>0)&&d.push(v,b,w),(g!==i-1||l<Math.PI)&&d.push(b,M,w)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(y,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ho(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(f0(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(f0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=ho(n[t]);for(let s in i)e[s]=i[s]}return e}function f0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function L_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Md(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var lg={clone:ho,merge:Hn},I_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I_,this.fragmentShader=P_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=L_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mu=class extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ws=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends Ws{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ll=class extends zn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pn=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Su=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function N_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function d0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function D_(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tu=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yr,endingEnd:Yr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zr:r=e,a=2*t-i;break;case fl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zr:o=e,l=2*i-t;break;case fl:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,p=y*m,g=-f*p+2*f*y-f*m,x=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*m+1,v=(-1-d)*p+(1.5+d)*y+.5*m,b=d*p-d*y;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+x*o[c+M]+v*o[l+M]+b*o[h+M];return r}},Il=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Eu=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Au=class extends ps{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(s-t),y=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let y=o[c+m],p=o[l+m],g=d*f+m*2,x=h[g],v=h[g+1],b=e*f+m*2,M=u[b],w=u[b+1],_=F_(i,t,x,M,s);r[m]=cg(_,y,v,w,p)}return r}};function cg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function U_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function F_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=cg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=U_(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),cl(e.settings)&&(i.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Au(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case ou:t=this.InterpolantFactoryMethodSmooth;break;case kf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return ou;case this.InterpolantFactoryMethodBezier:return kf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;cl(this.settings)&&(p0(this.settings.inTangents,e),p0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;cl(this.settings)&&(m0(this.settings.inTangents,e),m0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){it("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Y1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ou,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let y=t[h+m];if(y!==t[f+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function p0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function m0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Jr;var Xs=class extends ii{constructor(e,t,i){super(e,t,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Qr;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Pl.prototype.ValueTypeName="color";var qs=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};qs.prototype.ValueTypeName="number";var Ru=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ys=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends ii{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Qr;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Ar.prototype.ValueTypeName="vector";var no=class{constructor(e="",t=-1,i=[],s=vh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=_s(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(B_(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(ii.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=N_(l);l=d0(l,1,u),c=d0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new qs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function O_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qs;case"vector":case"vector2":case"vector3":case"vector4":return Ar;case"color":return Pl;case"quaternion":return Ys;case"bool":case"boolean":return Xs;case"string":return Zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function B_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=O_(n.type);if(n.times===void 0){let i=[],s=[];D_(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),cl(n.settings)&&(t.settings={inTangents:br(n.settings.inTangents,Float32Array),outTangents:br(n.settings.outTangents,Float32Array)}),t}var fs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(g0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!g0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function g0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ug=new Cu,ms=class{constructor(e){this.manager=e!==void 0?e:ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os={},Hf=class extends Error{constructor(e,t){super(e),this.response=t}},da=class extends ms{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Os[e]!==void 0){Os[e].push({onLoad:t,onProgress:i,onError:s});return}Os[e]=[],Os[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Os[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,y=0,p=new ReadableStream({start(g){x();function x(){h.read().then(({done:v,value:b})=>{if(v)g.close();else{y+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:d});for(let w=0,_=u.length;w<_;w++){let S=u[w];S.onProgress&&S.onProgress(M)}g.enqueue(b),x()}},v=>{g.error(v)})}}});return new Response(p)}else throw new Hf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{fs.add(`file:${e}`,c);let u=Os[e];delete Os[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Os[e];if(u===void 0)throw this.manager.itemError(e),c;delete Os[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $o=new WeakMap,Lu=class extends ms{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=$o.get(o);h===void 0&&(h=[],$o.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ra("img");function l(){u(),t&&t(this);let h=$o.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}$o.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),fs.remove(`image:${e}`);let f=$o.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}$o.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Nl=class extends ms{constructor(e){super(e)}load(e,t,i,s){let r=new _n,o=new Lu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},io=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},so=class extends io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ff=new tt,x0=new Q,_0=new Q,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;x0.setFromMatrixPosition(e.matrixWorld),t.position.copy(x0),_0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ff,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===sa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=new Q,ru=new an,hs=new Q,Dl=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(su,ru,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,hs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(su,ru,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vr=new Q,y0=new st,v0=new st,xn=class extends Dl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,y0,v0),t.subVectors(v0,y0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ul*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gf=class extends pa{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=$r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ul=class extends io{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vf=class extends pa{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Fl=class extends io{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ks=class extends Dl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wf=class extends pa{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ol=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Of=new WeakMap,Bl=class extends ms{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Of.has(o)===!0?(s&&s(Of.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Of.set(l,c),fs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jo=-90,ea=1,ma=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(jo,ea,e,t);s.layers=this.layers,this.add(s);let r=new xn(jo,ea,e,t);r.layers=this.layers,this.add(r);let o=new xn(jo,ea,e,t);o.layers=this.layers,this.add(o);let a=new xn(jo,ea,e,t);a.layers=this.layers,this.add(a);let l=new xn(jo,ea,e,t);l.layers=this.layers,this.add(l);let c=new xn(jo,ea,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Iu=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pu=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){an.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;an.multiplyQuaternionsFlat(e,o,e,t,e,i),an.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Sd="\\[\\]\\.:\\/",k_=new RegExp("["+Sd+"]","g"),wd="[^"+Sd+"]",z_="[^"+Sd.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",wd),G_=/(WCOD+)?/.source.replace("WCOD",z_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),W_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),X_=new RegExp("^"+H_+G_+V_+W_+"$"),q_=["material","materials","bones","map"],Xf=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(e){let t=X_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);q_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Xf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Yr,endingEnd:Yr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=q0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Z0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case vh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Y0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===X0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Zr,s.endingEnd=Zr):(e?s.endingStart=this.zeroSlopeAtStart?Zr:Yr:s.endingStart=fl,t?s.endingEnd=this.zeroSlopeAtEnd?Zr:Yr:s.endingEnd=fl)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},Y_=new Float32Array(1),kl=class extends Wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,m=u[d];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;m=new Pu(Bt.create(i,d,y),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Il(new Float32Array(2),new Float32Array(2),1,Y_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?no.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=vh),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Nu(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?no.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var zl=class extends zs{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var qf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Td(n,e,t,i){let s=Z_(i);switch(t){case ud:return n*e;case zu:return n*e/s.components*s.byteLength;case Hu:return n*e/s.components*s.byteLength;case Rr:return n*e*2/s.components*s.byteLength;case Gu:return n*e*2/s.components*s.byteLength;case hd:return n*e*3/s.components*s.byteLength;case Ri:return n*e*4/s.components*s.byteLength;case Vu:return n*e*4/s.components*s.byteLength;case Vl:case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xu:case Yu:return Math.max(n,16)*Math.max(e,8)/4;case Wu:case qu:return Math.max(n,8)*Math.max(e,8)/2;case Zu:case Ku:case Ju:case $u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qu:case Yl:case ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ph:case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xh:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zl:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z_(n){switch(n){case ri:case od:return{byteLength:1,components:1};case va:case ad:case Zi:return{byteLength:2,components:1};case Bu:case ku:return{byteLength:2,components:4};case Yi:case Ou:case xi:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Q_(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var J_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$_=`#ifdef USE_ALPHAHASH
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
#endif`,j_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iy=`#ifdef USE_AOMAP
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
#endif`,sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ry=`#ifdef USE_BATCHING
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
#endif`,oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uy=`#ifdef USE_IRIDESCENCE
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
#endif`,hy=`#ifdef USE_BUMPMAP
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vy=`#define PI 3.141592653589793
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
} // validated`,by=`vec3 transformedNormal = objectNormal;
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
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oy=`#ifdef USE_GRADIENTMAP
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
}`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ky=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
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
#endif`,Zy=`uniform sampler2D dfgLUT;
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
}`,Ky=`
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
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$y=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ov=`#if defined( USE_POINTS_UV )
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
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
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
#endif`,hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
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
#endif`,dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yv=`#ifdef USE_NORMALMAP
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
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,Fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform float backgroundBlurriness;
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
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
}`,ib=`#if DEPTH_PACKING == 3200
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
}`,sb=`#define DISTANCE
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
}`,rb=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,cb=`uniform vec3 diffuse;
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
}`,ub=`#include <common>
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
}`,hb=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,db=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,mb=`#define MATCAP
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
}`,gb=`#define NORMAL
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
}`,xb=`#define NORMAL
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
}`,_b=`#define PHONG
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
}`,yb=`#define PHONG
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
}`,vb=`#define STANDARD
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
}`,bb=`#define STANDARD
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
}`,Mb=`#define TOON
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
}`,Sb=`#define TOON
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
}`,wb=`uniform float size;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Ab=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:J_,alphahash_pars_fragment:$_,alphamap_fragment:j_,alphamap_pars_fragment:ey,alphatest_fragment:ty,alphatest_pars_fragment:ny,aomap_fragment:iy,aomap_pars_fragment:sy,batching_pars_vertex:ry,batching_vertex:oy,begin_vertex:ay,beginnormal_vertex:ly,bsdfs:cy,iridescence_fragment:uy,bumpmap_pars_fragment:hy,clipping_planes_fragment:fy,clipping_planes_pars_fragment:dy,clipping_planes_pars_vertex:py,clipping_planes_vertex:my,color_fragment:gy,color_pars_fragment:xy,color_pars_vertex:_y,color_vertex:yy,common:vy,defaultnormal_vertex:by,displacementmap_pars_vertex:My,displacementmap_vertex:Sy,emissivemap_fragment:wy,emissivemap_pars_fragment:Ty,colorspace_fragment:Ey,colorspace_pars_fragment:Ay,envmap_fragment:Ry,envmap_common_pars_fragment:Cy,envmap_pars_fragment:Ly,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Gy,envmap_vertex:Py,fog_vertex:Ny,fog_pars_vertex:Dy,fog_fragment:Uy,fog_pars_fragment:Fy,gradientmap_pars_fragment:Oy,lightmap_pars_fragment:By,lights_lambert_fragment:ky,lights_lambert_pars_fragment:zy,lights_pars_begin:Hy,lights_toon_fragment:Vy,lights_toon_pars_fragment:Wy,lights_phong_fragment:Xy,lights_phong_pars_fragment:qy,lights_physical_fragment:Yy,lights_physical_pars_fragment:Zy,lights_fragment_begin:Ky,lights_fragment_maps:Qy,lights_fragment_end:Jy,lightprobes_pars_fragment:$y,logdepthbuf_fragment:jy,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:tv,logdepthbuf_vertex:nv,map_fragment:iv,map_pars_fragment:sv,map_particle_fragment:rv,map_particle_pars_fragment:ov,metalnessmap_fragment:av,metalnessmap_pars_fragment:lv,morphinstance_vertex:cv,morphcolor_vertex:uv,morphnormal_vertex:hv,morphtarget_pars_vertex:fv,morphtarget_vertex:dv,normal_fragment_begin:pv,normal_fragment_maps:mv,normal_pars_fragment:gv,normal_pars_vertex:xv,normal_vertex:_v,normalmap_pars_fragment:yv,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:bv,clearcoat_pars_fragment:Mv,iridescence_pars_fragment:Sv,opaque_fragment:wv,packing:Tv,premultiplied_alpha_fragment:Ev,project_vertex:Av,dithering_fragment:Rv,dithering_pars_fragment:Cv,roughnessmap_fragment:Lv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Uv,skinbase_vertex:Fv,skinning_pars_vertex:Ov,skinning_vertex:Bv,skinnormal_vertex:kv,specularmap_fragment:zv,specularmap_pars_fragment:Hv,tonemapping_fragment:Gv,tonemapping_pars_fragment:Vv,transmission_fragment:Wv,transmission_pars_fragment:Xv,uv_pars_fragment:qv,uv_pars_vertex:Yv,uv_vertex:Zv,worldpos_vertex:Kv,background_vert:Qv,background_frag:Jv,backgroundCube_vert:$v,backgroundCube_frag:jv,cube_vert:eb,cube_frag:tb,depth_vert:nb,depth_frag:ib,distance_vert:sb,distance_frag:rb,equirect_vert:ob,equirect_frag:ab,linedashed_vert:lb,linedashed_frag:cb,meshbasic_vert:ub,meshbasic_frag:hb,meshlambert_vert:fb,meshlambert_frag:db,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:xb,meshphong_vert:_b,meshphong_frag:yb,meshphysical_vert:vb,meshphysical_frag:bb,meshtoon_vert:Mb,meshtoon_frag:Sb,points_vert:wb,points_frag:Tb,shadow_vert:Eb,shadow_frag:Ab,sprite_vert:Rb,sprite_frag:Cb},Ge={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},vs={basic:{uniforms:Hn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Hn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Hn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Hn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Hn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Hn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Hn([Ge.points,Ge.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Hn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Hn([Ge.common,Ge.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Hn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Hn([Ge.sprite,Ge.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Hn([Ge.common,Ge.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Hn([Ge.lights,Ge.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};vs.physical={uniforms:Hn([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Mh={r:0,b:0,g:0},Lb=new tt,Ng=new rt;Ng.set(-1,0,0,0,1,0,0,0,1);function Ib(n,e,t,i,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let b=x.backgroundBlurriness>0;v=e.get(v,b)}return v}function m(x){let v=!1,b=d(x);b===null?p(o,a):b&&b.isColor&&(p(b,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,v){let b=d(v);b&&b.isCubeTexture?(c===void 0&&(c=new pt(new fa(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ho(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ng),c.material.toneMapped=ft.getTransfer(b.colorSpace)!==Dt,(u!==b||h!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new pt(new Ai(2,2),new Kn({name:"BackgroundMaterial",uniforms:ho(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ft.getTransfer(b.colorSpace)!==Dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Mh,Md(n)),t.buffers.color.setClear(Mh.r,Mh.g,Mh.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:y,dispose:g}}function Pb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(N,U,G,C,H){let F=!1,D=h(N,C,G,U);r!==D&&(r=D,c(r.object)),F=d(N,C,G,H),F&&m(N,C,G,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,b(N,U,G,C),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,U,G,C){let H=C.wireframe===!0,F=i[U.id];F===void 0&&(F={},i[U.id]=F);let D=N.isInstancedMesh===!0?N.id:0,k=F[D];k===void 0&&(k={},F[D]=k);let E=k[G.id];E===void 0&&(E={},k[G.id]=E);let A=E[H];return A===void 0&&(A=f(l()),E[H]=A),A}function f(N){let U=[],G=[],C=[];for(let H=0;H<t;H++)U[H]=0,G[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:C,object:N,attributes:{},index:null}}function d(N,U,G,C){let H=r.attributes,F=U.attributes,D=0,k=G.getAttributes();for(let E in k)if(k[E].location>=0){let B=H[E],Z=F[E];if(Z===void 0&&(E==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),E==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),B===void 0||B.attribute!==Z||Z&&B.data!==Z.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function m(N,U,G,C){let H={},F=U.attributes,D=0,k=G.getAttributes();for(let E in k)if(k[E].location>=0){let B=F[E];B===void 0&&(E==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),E==="instanceColor"&&N.instanceColor&&(B=N.instanceColor));let Z={};Z.attribute=B,B&&B.data&&(Z.data=B.data),H[E]=Z,D++}r.attributes=H,r.attributesNum=D,r.index=C}function y(){let N=r.newAttributes;for(let U=0,G=N.length;U<G;U++)N[U]=0}function p(N){g(N,0)}function g(N,U){let G=r.newAttributes,C=r.enabledAttributes,H=r.attributeDivisors;G[N]=1,C[N]===0&&(n.enableVertexAttribArray(N),C[N]=1),H[N]!==U&&(n.vertexAttribDivisor(N,U),H[N]=U)}function x(){let N=r.newAttributes,U=r.enabledAttributes;for(let G=0,C=U.length;G<C;G++)U[G]!==N[G]&&(n.disableVertexAttribArray(G),U[G]=0)}function v(N,U,G,C,H,F,D){D===!0?n.vertexAttribIPointer(N,U,G,H,F):n.vertexAttribPointer(N,U,G,C,H,F)}function b(N,U,G,C){y();let H=C.attributes,F=G.getAttributes(),D=U.defaultAttributeValues;for(let k in F){let E=F[k];if(E.location>=0){let A=H[k];if(A===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(A=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(A=N.instanceColor)),A!==void 0){let B=A.normalized,Z=A.itemSize,ce=e.get(A);if(ce===void 0)continue;let Y=ce.buffer,fe=ce.type,de=ce.bytesPerElement,le=fe===n.INT||fe===n.UNSIGNED_INT||A.gpuType===Ou;if(A.isInterleavedBufferAttribute){let ie=A.data,Se=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ee=A.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let te=0;te<E.locationSize;te++)g(E.location+te,ie.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<E.locationSize;te++)p(E.location+te);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let te=0;te<E.locationSize;te++)v(E.location+te,Z/E.locationSize,fe,B,Se*de,(Ee+Z/E.locationSize*te)*de,le)}else{if(A.isInstancedBufferAttribute){for(let ie=0;ie<E.locationSize;ie++)g(E.location+ie,A.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let ie=0;ie<E.locationSize;ie++)p(E.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ie=0;ie<E.locationSize;ie++)v(E.location+ie,Z/E.locationSize,fe,B,Z*de,Z/E.locationSize*ie*de,le)}}else if(D!==void 0){let B=D[k];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(E.location,B);break;case 3:n.vertexAttrib3fv(E.location,B);break;case 4:n.vertexAttrib4fv(E.location,B);break;default:n.vertexAttrib1fv(E.location,B)}}}}x()}function M(){I();for(let N in i){let U=i[N];for(let G in U){let C=U[G];for(let H in C){let F=C[H];for(let D in F)u(F[D].object),delete F[D];delete C[H]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let G in U){let C=U[G];for(let H in C){let F=C[H];for(let D in F)u(F[D].object),delete F[D];delete C[H]}}delete i[N.id]}function _(N){for(let U in i){let G=i[U];for(let C in G){let H=G[C];if(H[N.id]===void 0)continue;let F=H[N.id];for(let D in F)u(F[D].object),delete F[D];delete H[N.id]}}}function S(N){for(let U in i){let G=i[U],C=N.isInstancedMesh===!0?N.id:0,H=G[C];if(H!==void 0){for(let F in H){let D=H[F];for(let k in D)u(D[k].object),delete D[k];delete H[F]}delete G[C],Object.keys(G).length===0&&delete i[U]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function Nb(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Db(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ri&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ri&&_!==xi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,maxSamples:M,samples:w}}function Ub(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Gi,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let x=r?0:i,v=x*4,b=g.clippingState||null;l.value=b,b=u(m,f,v,d);for(let M=0;M!==v;++M)b[M]=t[M];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=d+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,b=d;v!==y;++v,b+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var $l=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new El(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fa(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:oo});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=tn),new ma(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},hg=256,Fb=3,Ob=20,Dg=256,Ug=16,Bb=3,kb=new Q,zb=new Ue,wh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ma(1,10,null),this._boxMesh=new pt(new fa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=kb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(zb));let p=new ma(i,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hg,yd(e))}_fromTexture(e,t){e.mapping===lo||e.mapping===_a?this._setSize(e.image.length===0?hg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=fg(e,!1,!1),i=Math.log2(e)-Fb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===lo||e.mapping===_a?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hb(),this._integrationMaterial=Gb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ug);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Bb)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Dg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function fg(n,e,t){return new $l(n,{minFilter:si,generateMipmaps:e,type:Zi,colorSpace:Yn,depthBuffer:t})}function jl(n,e,t){return new Kn({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:yn,blending:oo,depthTest:!1,depthWrite:!1})}function Hb(){return jl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dg}u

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
	`)}function Gb(){return jl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ug}},`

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
	`)}function Vb(){return jl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ob}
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
	`)}function dg(){return jl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pg(){return jl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Du||d===Uu)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new $l(m.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Du||d===Uu,y=d===lo||d===_a;if(m||y){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new wh(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return m&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new wh(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===Du?f.mapping=lo:d===Uu&&(f.mapping=_a),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Xb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Kr("WebGLRenderer: "+i+" extension not supported."),s}}}function qb(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function h(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=y!==null?y.array.length:p.array.length/3-1,v=p.count>=65535?vl:yl,b=new v(Math.ceil(x/3)*6,1),M=b.array;if(y!==null){let _=y.array;g=y.version;for(let S=0,I=0;S<x;S+=3){let R=_[S+0],N=_[S+1],U=_[S+2];M[I++]=R,M[I++]=N,M[I++]=N,M[I++]=U,M[I++]=U,M[I++]=R}}else{g=p.version;for(let _=0,S=0;_<x;_+=3){let I=_+0,R=_+1,N=_+2;M[S++]=I,M[S++]=R,M[S++]=R,M[S++]=N,M[S++]=N,M[S++]=I}}b.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,b)}function f(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Yb(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Zb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Kb(n,e,t){let i=new WeakMap,s=new Nt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let I=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let b=a.attributes.position.count*v,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*M*4*h),_=new ml(w,b,M,h);_.type=xi,_.needsUpdate=!0;let S=v*4;for(let R=0;R<h;R++){let N=p[R],U=g[R],G=x[R],C=b*M*4*R;for(let H=0;H<N.count;H++){let F=H*S;d===!0&&(s.fromBufferAttribute(N,H),w[C+F+0]=s.x,w[C+F+1]=s.y,w[C+F+2]=s.z,w[C+F+3]=0),m===!0&&(s.fromBufferAttribute(U,H),w[C+F+4]=s.x,w[C+F+5]=s.y,w[C+F+6]=s.z,w[C+F+7]=0),y===!0&&(s.fromBufferAttribute(G,H),w[C+F+8]=s.x,w[C+F+9]=s.y,w[C+F+10]=s.z,w[C+F+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new st(b,M)},i.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Qb(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Jb={[$f]:"LINEAR_TONE_MAPPING",[jf]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function $b(n,e,t,i,s,r){let o=new mi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new St;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let h=new Mu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pt(u,h),d=new Ks(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,x=null,v=[],b=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let _=0;_<v.length;_++){let S=v[_];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let w=o.width,_=o.height;v.length>0&&a===null&&(a=new mi(w,_,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),l=new mi(w,_,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Vs(w,_),r===!0&&(c.format=Js,c.type=uo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<v.length;I++){let R=v[I];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,w){if(p||M.toneMapping===xs&&v.length===0)return!1;if(x=w,w!==null){let _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=xs,!0},this.hasRenderPass=function(){return b},this.end=function(M,w){M.toneMapping=g,p=!0;let _=o,S=a;for(let I=0;I<v.length;I++){let R=v[I];R.enabled!==!1&&(R.render(M,S,_,w),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==M.outputColorSpace||y!==M.toneMapping){m=M.outputColorSpace,y=M.toneMapping,h.defines={},ft.getTransfer(m)===Dt&&(h.defines.SRGB_TRANSFER="");let I=Jb[y];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(x),M.render(f,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Fg=new _n,Og=new Vs(1,1),Bg=new Al(1),kg=new ml,zg=new xu,Hg=new El,mg=[],gg=[],xg=new Float32Array(16),_g=new Float32Array(9),yg=new Float32Array(4);function Ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mg[s];if(r===void 0&&(r=new Float32Array(s),mg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Th(n,e){let t=gg[e];t===void 0&&(t=new Int32Array(e),gg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function nM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function iM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,i))return;yg.set(i),n.uniformMatrix2fv(this.addr,!1,yg),bn(t,i)}}function sM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,i))return;_g.set(i),n.uniformMatrix3fv(this.addr,!1,_g),bn(t,i)}}function rM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,i))return;xg.set(i),n.uniformMatrix4fv(this.addr,!1,xg),bn(t,i)}}function oM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function uM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function Eh(n){return n.version===0&&(n.compareFunction=md,n.needsUpdate=!0),n}function pM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Eh(Og):r=Fg,t.setTexture2D(e||r,s)}function mM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zg,s)}function gM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Eh(Bg):r=Hg,t.setTextureCube(e||r,s)}function xM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kg,s)}function _M(n){switch(n){case 5126:return jb;case 35664:return eM;case 35665:return tM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return uM;case 36294:return hM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}function yM(n,e){n.uniform1fv(this.addr,e)}function vM(n,e){let t=Ta(e,this.size,2);n.uniform2fv(this.addr,t)}function bM(n,e){let t=Ta(e,this.size,3);n.uniform3fv(this.addr,t)}function MM(n,e){let t=Ta(e,this.size,4);n.uniform4fv(this.addr,t)}function SM(n,e){let t=Ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wM(n,e){let t=Ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function TM(n,e){let t=Ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function EM(n,e){n.uniform1iv(this.addr,e)}function AM(n,e){n.uniform2iv(this.addr,e)}function RM(n,e){n.uniform3iv(this.addr,e)}function CM(n,e){n.uniform4iv(this.addr,e)}function LM(n,e){n.uniform1uiv(this.addr,e)}function IM(n,e){n.uniform2uiv(this.addr,e)}function PM(n,e){n.uniform3uiv(this.addr,e)}function NM(n,e){n.uniform4uiv(this.addr,e)}function DM(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Eh(Og):o=Fg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function UM(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zg,r[o])}function FM(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Eh(Bg):o=Hg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function OM(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kg,r[o])}function BM(n){switch(n){case 5126:return yM;case 35664:return vM;case 35665:return bM;case 35666:return MM;case 35674:return SM;case 35675:return wM;case 35676:return TM;case 5124:case 35670:return EM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return LM;case 36294:return IM;case 36295:return PM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}var Rd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_M(t.type)}},Cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BM(t.type)}},Ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function vg(n,e){n.seq.push(e),n.map[e.id]=e}function kM(n,e,t){let i=n.name,s=i.length;for(Ed.lastIndex=0;;){let r=Ed.exec(i),o=Ed.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vg(t,c===void 0?new Rd(a,n,e):new Cd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ld(a),vg(t,h)),t=h}}}var Sa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);kM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function bg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var zM=37297,HM=0;function GM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Mg=new rt;function VM(n){ft._getMatrix(Mg,ft.workingColorSpace,n);let e=`mat3( ${Mg.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case dl:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+GM(n.getShaderSource(e),a)}else return r}function WM(n,e){let t=VM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XM={[$f]:"Linear",[jf]:"Reinhard",[ed]:"Cineon",[td]:"ACESFilmic",[id]:"AgX",[sd]:"Neutral",[nd]:"Custom"};function qM(n,e){let t=XM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sh=new Q;function YM(){ft.getLuminanceCoefficients(Sh);let n=Sh.x.toFixed(4),e=Sh.y.toFixed(4),t=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jl).join(`
`)}function KM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function QM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Jl(n){return n!==""}function wg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(n){return n.replace(JM,$M)}function $M(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Id(t)}var jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(n){return n.replace(jM,eS)}function eS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ag(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var tS={[ro]:"SHADOWMAP_TYPE_PCF",[ga]:"SHADOWMAP_TYPE_VSM"};function nS(n){return tS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iS={[_a]:"ENVMAP_MODE_REFRACTION"};function sS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rS={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[G0]:"ENVMAP_BLENDING_MIX",[V0]:"ENVMAP_BLENDING_ADD"};function oS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rS[n.combine]||"ENVMAP_BLENDING_NONE"}function aS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=nS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sS(t),h=oS(t),f=ZM(t),d=KM(r),m=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Jl).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Jl).join(`
`),p.length>0&&(p+=`
`)):(y=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jl).join(`
`),p=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xs?"#define TONE_MAPPING":"",t.toneMapping!==xs?ut.tonemapping_pars_fragment:"",t.toneMapping!==xs?qM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,WM("linearToOutputTexel",t.outputColorSpace),YM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jl).join(`
`)),o=Id(o),o=wg(o,t),o=Tg(o,t),a=Id(a),a=wg(a,t),a=Tg(a,t),o=Eg(o),a=Eg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+y+o,v=g+p+a,b=bg(s,s.VERTEX_SHADER,x),M=bg(s,s.FRAGMENT_SHADER,v);s.attachShader(m,b),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(M)||"",C=N.trim(),H=U.trim(),F=G.trim(),D=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,M);else{let E=Sg(s,b,"vertex"),A=Sg(s,M,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+E+`
`+A)}else C!==""?Ke("WebGLProgram: Program Info Log:",C):(H===""||F==="")&&(k=!1);k&&(R.diagnostics={runnable:D,programLog:C,vertexShader:{log:H,prefix:y},fragmentShader:{log:F,prefix:p}})}s.deleteShader(b),s.deleteShader(M),_=new Sa(s,m),S=QM(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,zM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=M,this}var lS=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nd(e),t.set(e,i)),i}},Nd=class{constructor(e){this.id=lS++,this.code=e,this.usedTimes=0}};function cS(n){return n===Rr||n===Yl||n===Zl}function uS(n,e,t,i,s,r){let o=new gl,a=new Pd,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,I,R,N,U){let G=R.fog,C=N.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||H,F),k=f[_.type],E=i.precision;_.precision!==null&&(E=i.getMaxPrecision(_.precision),E!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",E,"instead."));let A=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,B=A!==void 0?A.length:0,Z=0;C.morphAttributes.position!==void 0&&(Z=1),C.morphAttributes.normal!==void 0&&(Z=2),C.morphAttributes.color!==void 0&&(Z=3);let ce,Y,fe,de;if(k){let He=vs[k];ce=He.vertexShader,Y=He.fragmentShader}else{ce=_.vertexShader,Y=_.fragmentShader;let He=a.getVertexShaderStage(_),Ft=a.getFragmentShaderStage(_);a.update(_,He,Ft),fe=He.id,de=Ft.id}let le=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,te=!!_.map,ge=!!_.matcap,oe=!!D,z=oe&&D.isPMREMTexture===!0,$=!!_.aoMap,J=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,V=!!_.normalMap,X=!!_.displacementMap,ee=!!_.emissiveMap,he=!!_.metalnessMap,we=!!_.roughnessMap,Te=_.anisotropy>0,O=_.clearcoat>0,Fe=_.diffuseRoughness>0,Re=_.dispersion>0,ze=_.retroreflectivity>0,ye=_.iridescence>0,We=_.sheen>0,se=_.transmission>0,De=Te&&!!_.anisotropyMap,P=O&&!!_.clearcoatMap,T=O&&!!_.clearcoatNormalMap,K=O&&!!_.clearcoatRoughnessMap,Me=Fe&&!!_.diffuseRoughnessMap,be=ye&&!!_.iridescenceMap,Pe=ye&&!!_.iridescenceThicknessMap,Oe=We&&!!_.sheenColorMap,ue=We&&!!_.sheenRoughnessMap,xe=!!_.specularMap,Ae=!!_.specularColorMap,W=!!_.specularIntensityMap,ve=se&&!!_.transmissionMap,me=se&&!!_.thicknessMap,Ce=!!_.gradientMap,Le=!!_.alphaMap,Ne=_.alphaTest>0,Je=!!_.alphaHash,ct=!!_.extensions,Ie=xs;_.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let et=z?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,lt={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:Y,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:E,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:ge,envMap:oe,envMapMode:oe&&D.mapping,envMapPMREM:z,envMapMaxLod:z?et.length-1:null,envMapSize:z?et[0].width:null,aoMap:$,lightMap:J,bumpMap:_e,normalMap:V,displacementMap:X,emissiveMap:ee,normalMapObjectSpace:V&&_.normalMapType===Q0,normalMapTangentSpace:V&&_.normalMapType===Ma,packedNormalMap:V&&_.normalMapType===Ma&&cS(_.normalMap.format),metalnessMap:he,roughnessMap:we,anisotropy:Te,anisotropyMap:De,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Fe,diffuseRoughnessMap:Me,dispersion:Re,retroreflection:ze,iridescence:ye,iridescenceMap:be,iridescenceThicknessMap:Pe,sheen:We,sheenColorMap:Oe,sheenRoughnessMap:ue,specularMap:xe,specularColorMap:Ae,specularIntensityMap:W,transmission:se,transmissionMap:ve,thicknessMap:me,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===xa&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ne,alphaHash:Je,combine:_.combine,mapUv:te&&d(_.map.channel),aoMapUv:$&&d(_.aoMap.channel),lightMapUv:J&&d(_.lightMap.channel),bumpMapUv:_e&&d(_.bumpMap.channel),normalMapUv:V&&d(_.normalMap.channel),displacementMapUv:X&&d(_.displacementMap.channel),emissiveMapUv:ee&&d(_.emissiveMap.channel),metalnessMapUv:he&&d(_.metalnessMap.channel),roughnessMapUv:we&&d(_.roughnessMap.channel),anisotropyMapUv:De&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:be&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(_.sheenRoughnessMap.channel),specularMapUv:xe&&d(_.specularMap.channel),specularColorMapUv:Ae&&d(_.specularColorMap.channel),specularIntensityMapUv:W&&d(_.specularIntensityMap.channel),transmissionMapUv:ve&&d(_.transmissionMap.channel),thicknessMapUv:me&&d(_.thicknessMap.channel),alphaMapUv:Le&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(V||Te),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(te||Le),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&V===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===Dt,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===Dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let S=f[_.type],I;if(S){let R=vs[S];I=lg.clone(R.uniforms)}else I=_.uniforms;return I}function v(_,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new aS(n,S,_,s),c.push(I),u.set(S,I)),I}function b(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:v,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:w}}function hS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Rg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,y,p,g){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:g},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=p,x.group=g),e++,x}function l(f,d,m,y,p,g,x){x.reversedDepth===!0&&(p=-p);let v=a(f,d,m,y,p,g);m.transmission>0?i.push(v):m.transparent===!0?s.push(v):t.push(v)}function c(f,d,m,y,p,g){let x=a(f,d,m,y,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||fS),i.length>1&&i.sort(d||Rg),s.length>1&&s.sort(d||Rg)}function h(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function dS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Cg,n.set(i,[o])):s>=r.length?(o=new Cg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new Ue};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function mS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gS=0;function xS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _S(n){let e=new pS,t=mS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let s=new Q,r=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,m=0,y=0,p=0,g=0,x=0,v=0,b=0,M=0,w=0,_=0,S=0,I=0,R=0;c.sort(xS);for(let U=0,G=c.length;U<G;U++){let C=c[U],H=C.color,F=C.intensity,D=C.distance,k=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Rr?k=C.shadow.map.texture:k=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=H.r*F,h+=H.g*F,f+=H.b*F;else if(C.isLightProbe){for(let E=0;E<9;E++)i.probe[E].addScaledVector(C.sh.coefficients[E],F);R++}else if(C.isSunLight){let E=e.get(C);if(E.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let A=C.shadow,B=t.get(C);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),i.sunShadow[m]=B,i.sunShadowMap[m]=k;let Z=A.getViewportCount();for(let ce=0;ce<Z;ce++)i.sunShadowMatrix[y+ce]=A.getMatrix(ce),i.sunShadowCascade[y+ce]=A._cascadeData[ce];y+=Z,m++}i.sun[d]=E,d++}else if(C.isDirectionalLight){let E=e.get(C);if(E.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let A=C.shadow,B=t.get(C);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=C.shadow.matrix,M++}i.directional[p]=E,p++}else if(C.isSpotLight){let E=e.get(C);E.position.setFromMatrixPosition(C.matrixWorld),E.color.copy(H).multiplyScalar(F),E.distance=D,E.coneCos=Math.cos(C.angle),E.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),E.decay=C.decay,i.spot[x]=E;let A=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,A.updateMatrices(C),C.castShadow&&I++),i.spotLightMatrix[x]=A.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=k,_++}x++}else if(C.isRectAreaLight){let E=e.get(C);E.color.copy(H).multiplyScalar(F),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=E,v++}else if(C.isPointLight){let E=e.get(C);if(E.color.copy(C.color).multiplyScalar(C.intensity),E.distance=C.distance,E.decay=C.decay,C.castShadow){let A=C.shadow,B=t.get(C);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,B.shadowCameraNear=A.camera.near,B.shadowCameraFar=A.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=C.shadow.matrix,w++}i.point[g]=E,g++}else if(C.isHemisphereLight){let E=e.get(C);E.skyColor.copy(C.color).multiplyScalar(F),E.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[b]=E,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let N=i.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==v||N.hemiLength!==b||N.numSunShadows!==m||N.numDirectionalShadows!==M||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,N.sunLength=d,N.directionalLength=p,N.pointLength=g,N.spotLength=x,N.rectAreaLength=v,N.hemiLength=b,N.numSunShadows=m,N.numDirectionalShadows=M,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=R,i.version=gS++)}function l(c,u){let h=0,f=0,d=0,m=0,y=0,p=0,g=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let b=c[x];if(b.isSunLight){let M=i.sun[h];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Lg(n){let e=new _S(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lg(n),e.set(s,[a])):r>=o.length?(a=new Lg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var vS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bS=`uniform sampler2D shadow_pass;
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
}`,MS=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],SS=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Ig=new tt,Ql=new Q,Ad=new Q;function wS(n,e,t){let i=new wr,s=new st,r=new st,o=new Nt,a=new Su,l=new wu,c={},u=t.maxTextureSize,h={[gs]:yn,[yn]:gs,[Lt]:Lt},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:vS,fragmentShader:bS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let g=this.type;this.render=function(w,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===S0&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(oo),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=g!==this.type;G&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=w.length;C<H;C++){let F=w[C],D=F.shadow;if(D===void 0){Ke("WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let k=D.getFrameExtents();s.multiply(k),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,D.mapSize.y=r.y));let E=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=E,D.map===null||G===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ga){if(F.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new mi(s.x,s.y,{format:Rr,type:Zi,minFilter:tn,magFilter:tn,generateMipmaps:!1}),D.map.texture.name=F.name+".shadowMap",D.map.depthTexture=new Vs(s.x,s.y,xi),D.map.depthTexture.name=F.name+".shadowMapDepth",D.map.depthTexture.format=ks,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn}else F.isPointLight?(D.map=new $l(s.x),D.map.depthTexture=new Al(s.x,Yi)):(D.map=new mi(s.x,s.y),D.map.depthTexture=new Vs(s.x,s.y,Yi)),D.map.depthTexture.name=F.name+".shadowMap",D.map.depthTexture.format=ks,this.type===ro?(D.map.depthTexture.compareFunction=E?pd:dd,D.map.depthTexture.minFilter=tn,D.map.depthTexture.magFilter=tn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let A=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();F.isPointLight!==!0&&D.updateMatrices(F,S);let B=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let Z=0;Z<A;Z++){let ce=D.getCamera(Z);if(F.isPointLight){let Y=D.camera,fe=D.matrix,de=F.distance||Y.far;de!==Y.far&&(Y.far=de,Y.updateProjectionMatrix()),Ql.setFromMatrixPosition(F.matrixWorld),Y.position.copy(Ql),Ad.copy(Y.position),Ad.add(MS[Z]),Y.up.copy(SS[Z]),Y.lookAt(Ad),Y.updateMatrixWorld(),fe.makeTranslation(-Ql.x,-Ql.y,-Ql.z),Ig.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Ig,Y.coordinateSystem,Y.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(D.map),n.clear());let Y=D.getViewport(Z);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}i=D.getFrustum(Z),b(_,S,ce,F,B,this.type)}D.isPointLightShadow!==!0&&this.type===ga&&x(D,S),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(I,R,N)};function x(w,_){let S=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mi(s.x,s.y,{format:Rr,type:Zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,d,y,null)}function v(w,_,S,I){let R=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,G=_.uuid,C=c[U];C===void 0&&(C={},c[U]=C);let H=C[G];H===void 0&&(H=R.clone(),C[G]=H,_.addEventListener("dispose",M)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,I===ga?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=S}return R}function b(w,_,S,I,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ga)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=e.update(w),H=w.material;if(Array.isArray(H)){let F=C.groups;for(let D=0,k=F.length;D<k;D++){let E=F[D],A=H[E.materialIndex];if(A&&A.visible){let B=v(w,A,I,N);w.onBeforeShadow(n,w,_,S,C,B,E),n.renderBufferDirect(S,null,C,B,w,E),w.onAfterShadow(n,w,_,S,C,B,E)}}}else if(H.visible){let F=v(w,H,I,N);w.onBeforeShadow(n,w,_,S,C,F,null),n.renderBufferDirect(S,null,C,F,w,null),w.onAfterShadow(n,w,_,S,C,F,null)}}let G=w.children;for(let C=0,H=G.length;C<H;C++)b(G[C],_,S,I,R,N)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let I=c[S],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function TS(n,e){function t(){let W=!1,ve=new Nt,me=null,Ce=new Nt(0,0,0,0);return{setMask:function(Le){me!==Le&&!W&&(n.colorMask(Le,Le,Le,Le),me=Le)},setLocked:function(Le){W=Le},setClear:function(Le,Ne,Je,ct,Ie){Ie===!0&&(Le*=ct,Ne*=ct,Je*=ct),ve.set(Le,Ne,Je,ct),Ce.equals(ve)===!1&&(n.clearColor(Le,Ne,Je,ct),Ce.copy(ve))},reset:function(){W=!1,me=null,Ce.set(-1,0,0,0)}}}function i(){let W=!1,ve=!1,me=null,Ce=null,Le=null;return{setReversed:function(Ne){if(ve!==Ne){let Je=e.get("EXT_clip_control");Ne?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ve=Ne;let ct=Le;Le=null,this.setClear(ct)}},getReversed:function(){return ve},setTest:function(Ne){Ne?ie(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(Ne){me!==Ne&&!W&&(n.depthMask(Ne),me=Ne)},setFunc:function(Ne){if(ve&&(Ne=og[Ne]),Ce!==Ne){switch(Ne){case lu:n.depthFunc(n.NEVER);break;case cu:n.depthFunc(n.ALWAYS);break;case uu:n.depthFunc(n.LESS);break;case na:n.depthFunc(n.LEQUAL);break;case hu:n.depthFunc(n.EQUAL);break;case fu:n.depthFunc(n.GEQUAL);break;case du:n.depthFunc(n.GREATER);break;case pu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Ne}},setLocked:function(Ne){W=Ne},setClear:function(Ne){Le!==Ne&&(Le=Ne,ve&&(Ne=1-Ne),n.clearDepth(Ne))},reset:function(){W=!1,me=null,Ce=null,Le=null,ve=!1}}}function s(){let W=!1,ve=null,me=null,Ce=null,Le=null,Ne=null,Je=null,ct=null,Ie=null;return{setTest:function(et){W||(et?ie(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(et){ve!==et&&!W&&(n.stencilMask(et),ve=et)},setFunc:function(et,lt,He){(me!==et||Ce!==lt||Le!==He)&&(n.stencilFunc(et,lt,He),me=et,Ce=lt,Le=He)},setOp:function(et,lt,He){(Ne!==et||Je!==lt||ct!==He)&&(n.stencilOp(et,lt,He),Ne=et,Je=lt,ct=He)},setLocked:function(et){W=et},setClear:function(et){Ie!==et&&(n.clearStencil(et),Ie=et)},reset:function(){W=!1,ve=null,me=null,Ce=null,Le=null,Ne=null,Je=null,ct=null,Ie=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],y=null,p=!1,g=null,x=null,v=null,b=null,M=null,w=null,_=null,S=new Ue(0,0,0),I=0,R=!1,N=null,U=null,G=null,C=null,H=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,E=n.getParameter(n.VERSION);E.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(E)[1]),D=k>=1):E.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),D=k>=2);let A=null,B={},Z=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),Y=new Nt().fromArray(Z),fe=new Nt().fromArray(ce);function de(W,ve,me,Ce){let Le=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(W,Ne),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<me;Je++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(ve+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Ne}let le={};le[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(na),_e(!1),V(Yf),ie(n.CULL_FACE),$(oo);function ie(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function Se(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function Ee(W,ve){return f[W]!==ve?(n.bindFramebuffer(W,ve),f[W]=ve,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ve),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function te(W,ve){let me=m,Ce=!1;if(W){me=d.get(ve),me===void 0&&(me=[],d.set(ve,me));let Le=W.textures;if(me.length!==Le.length||me[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,Je=Le.length;Ne<Je;Ne++)me[Ne]=n.COLOR_ATTACHMENT0+Ne;me.length=Le.length,Ce=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(me)}function ge(W){return y!==W?(n.useProgram(W),y=W,!0):!1}let oe={[ao]:n.FUNC_ADD,[T0]:n.FUNC_SUBTRACT,[E0]:n.FUNC_REVERSE_SUBTRACT};oe[A0]=n.MIN,oe[R0]=n.MAX;let z={[C0]:n.ZERO,[L0]:n.ONE,[I0]:n.SRC_COLOR,[Qf]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[N0]:n.DST_ALPHA,[P0]:n.ONE_MINUS_SRC_COLOR,[Jf]:n.ONE_MINUS_SRC_ALPHA,[F0]:n.ONE_MINUS_DST_COLOR,[D0]:n.ONE_MINUS_DST_ALPHA,[B0]:n.CONSTANT_COLOR,[k0]:n.ONE_MINUS_CONSTANT_COLOR,[z0]:n.CONSTANT_ALPHA,[H0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(W,ve,me,Ce,Le,Ne,Je,ct,Ie,et){if(W===oo){p===!0&&(Se(n.BLEND),p=!1);return}if(p===!1&&(ie(n.BLEND),p=!0),W!==w0){if(W!==g||et!==R){if((x!==ao||M!==ao)&&(n.blendEquation(n.FUNC_ADD),x=ao,M=ao),et)switch(W){case xa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hl:n.blendFunc(n.ONE,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",W);break}else switch(W){case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zf:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kf:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",W);break}v=null,b=null,w=null,_=null,S.set(0,0,0),I=0,g=W,R=et}return}Le=Le||ve,Ne=Ne||me,Je=Je||Ce,(ve!==x||Le!==M)&&(n.blendEquationSeparate(oe[ve],oe[Le]),x=ve,M=Le),(me!==v||Ce!==b||Ne!==w||Je!==_)&&(n.blendFuncSeparate(z[me],z[Ce],z[Ne],z[Je]),v=me,b=Ce,w=Ne,_=Je),(ct.equals(S)===!1||Ie!==I)&&(n.blendColor(ct.r,ct.g,ct.b,Ie),S.copy(ct),I=Ie),g=W,R=!1}function J(W,ve){W.side===Lt?Se(n.CULL_FACE):ie(n.CULL_FACE);let me=W.side===yn;ve&&(me=!me),_e(me),W.blending===xa&&W.transparent===!1?$(oo):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ce=W.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ee(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(W){N!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),N=W)}function V(W){W!==b0?(ie(n.CULL_FACE),W!==U&&(W===Yf?n.cullFace(n.BACK):W===M0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),U=W}function X(W){W!==G&&(D&&n.lineWidth(W),G=W)}function ee(W,ve,me){W?(ie(n.POLYGON_OFFSET_FILL),(C!==ve||H!==me)&&(C=ve,H=me,o.getReversed()&&(ve=-ve,me=-me),n.polygonOffset(ve,me))):Se(n.POLYGON_OFFSET_FILL)}function he(W){W?ie(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function we(W){W===void 0&&(W=n.TEXTURE0+F-1),A!==W&&(n.activeTexture(W),A=W)}function Te(W,ve,me){me===void 0&&(A===null?me=n.TEXTURE0+F-1:me=A);let Ce=B[me];Ce===void 0&&(Ce={type:void 0,texture:void 0},B[me]=Ce),(Ce.type!==W||Ce.texture!==ve)&&(A!==me&&(n.activeTexture(me),A=me),n.bindTexture(W,ve||le[W]),Ce.type=W,Ce.texture=ve)}function O(){let W=B[A];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function Re(){try{n.compressedTexImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function ze(){try{n.texSubImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function ye(){try{n.texSubImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function De(){try{n.texStorage2D(...arguments)}catch(W){it("WebGLState:",W)}}function P(){try{n.texStorage3D(...arguments)}catch(W){it("WebGLState:",W)}}function T(){try{n.texImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function K(){try{n.texImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function Me(W){return h[W]!==void 0?h[W]:n.getParameter(W)}function be(W,ve){h[W]!==ve&&(n.pixelStorei(W,ve),h[W]=ve)}function Pe(W){Y.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Y.copy(W))}function Oe(W){fe.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),fe.copy(W))}function ue(W,ve){let me=c.get(ve);me===void 0&&(me=new WeakMap,c.set(ve,me));let Ce=me.get(W);Ce===void 0&&(Ce=n.getUniformBlockIndex(ve,W.name),n.uniformBlockBinding(ve,Ce,Ce),me.set(W,Ce))}function xe(W,ve,me){let Le=c.get(ve).get(W);l[Le]!==me&&(n.bindBufferBase(n.UNIFORM_BUFFER,Le,me),l[Le]=me)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},A=null,B={},f={},l={},d=new WeakMap,m=[],y=null,p=!1,g=null,x=null,v=null,b=null,M=null,w=null,_=null,S=new Ue(0,0,0),I=0,R=!1,N=null,U=null,G=null,C=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Se,bindFramebuffer:Ee,drawBuffers:te,useProgram:ge,setBlending:$,setMaterial:J,setFlipSided:_e,setCullFace:V,setLineWidth:X,setPolygonOffset:ee,setScissorTest:he,activeTexture:we,bindTexture:Te,unbindTexture:O,compressedTexImage2D:Fe,compressedTexImage3D:Re,texImage2D:T,texImage3D:K,pixelStorei:be,getParameter:Me,updateUBOMapping:ue,uniformBlockBinding:xe,texStorage2D:De,texStorage3D:P,texSubImage2D:ze,texSubImage3D:ye,compressedTexSubImage2D:We,compressedTexSubImage3D:se,scissor:Pe,viewport:Oe,reset:Ae}}function ES(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return p?new OffscreenCanvas(P,T):ra("canvas")}function x(P,T,K){let Me=1,be=De(P);if((be.width>K||be.height>K)&&(Me=K/Math.max(be.width,be.height)),Me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Pe=Math.floor(Me*be.width),Oe=Math.floor(Me*be.height);f===void 0&&(f=g(Pe,Oe));let ue=T?g(Pe,Oe):f;return ue.width=Pe,ue.height=Oe,ue.getContext("2d").drawImage(P,0,0,Pe,Oe),Ke("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+Pe+"x"+Oe+")."),ue}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),P;return P}function v(P){return P.generateMipmaps}function b(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,K,Me,be,Pe=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Oe;Me&&(Oe=e.get("EXT_texture_norm16"),Oe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===n.RED&&(K===n.FLOAT&&(ue=n.R32F),K===n.HALF_FLOAT&&(ue=n.R16F),K===n.UNSIGNED_BYTE&&(ue=n.R8),K===n.UNSIGNED_SHORT&&Oe&&(ue=Oe.R16_EXT),K===n.SHORT&&Oe&&(ue=Oe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.R8UI),K===n.UNSIGNED_SHORT&&(ue=n.R16UI),K===n.UNSIGNED_INT&&(ue=n.R32UI),K===n.BYTE&&(ue=n.R8I),K===n.SHORT&&(ue=n.R16I),K===n.INT&&(ue=n.R32I)),T===n.RG&&(K===n.FLOAT&&(ue=n.RG32F),K===n.HALF_FLOAT&&(ue=n.RG16F),K===n.UNSIGNED_BYTE&&(ue=n.RG8),K===n.UNSIGNED_SHORT&&Oe&&(ue=Oe.RG16_EXT),K===n.SHORT&&Oe&&(ue=Oe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RG8UI),K===n.UNSIGNED_SHORT&&(ue=n.RG16UI),K===n.UNSIGNED_INT&&(ue=n.RG32UI),K===n.BYTE&&(ue=n.RG8I),K===n.SHORT&&(ue=n.RG16I),K===n.INT&&(ue=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),K===n.UNSIGNED_INT&&(ue=n.RGB32UI),K===n.BYTE&&(ue=n.RGB8I),K===n.SHORT&&(ue=n.RGB16I),K===n.INT&&(ue=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),K===n.UNSIGNED_INT&&(ue=n.RGBA32UI),K===n.BYTE&&(ue=n.RGBA8I),K===n.SHORT&&(ue=n.RGBA16I),K===n.INT&&(ue=n.RGBA32I)),T===n.RGB&&(K===n.UNSIGNED_SHORT&&Oe&&(ue=Oe.RGB16_EXT),K===n.SHORT&&Oe&&(ue=Oe.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),T===n.RGBA){let xe=Pe?dl:ft.getTransfer(be);K===n.FLOAT&&(ue=n.RGBA32F),K===n.HALF_FLOAT&&(ue=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ue=xe===Dt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Oe&&(ue=Oe.RGBA16_EXT),K===n.SHORT&&Oe&&(ue=Oe.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(P,T){let K;return P?T===null||T===Yi||T===uo?K=n.DEPTH24_STENCIL8:T===xi?K=n.DEPTH32F_STENCIL8:T===va&&(K=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===uo?K=n.DEPTH_COMPONENT24:T===xi?K=n.DEPTH_COMPONENT32F:T===va&&(K=n.DEPTH_COMPONENT16),K}function S(P,T){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);i.get(P).__ref=T,m.add(T),y.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function N(P){G(P.target)}function U(P){C(P.target)}function G(P){P.removeEventListener("dispose",N),R(P),F(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function C(P){P.removeEventListener("dispose",U),R(P),k(P)}function H(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):G(T))}m.clear(),h.clear()}function F(P){let T=i.get(P);if(T.__webglInit===void 0)return;let K=P.source,Me=d.get(K);if(Me){let be=Me[T.__cacheKey];be.usedTimes--,be.usedTimes===0&&D(P),Object.keys(Me).length===0&&d.delete(K)}i.remove(P)}function D(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let K=P.source,Me=d.get(K);delete Me[T.__cacheKey],o.memory.textures--}function k(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&G(K),P.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(T.__webglFramebuffer[be]))for(let Pe=0;Pe<T.__webglFramebuffer[be].length;Pe++)n.deleteFramebuffer(T.__webglFramebuffer[be][Pe]);else n.deleteFramebuffer(T.__webglFramebuffer[be]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[be])}else{if(Array.isArray(T.__webglFramebuffer))for(let be=0;be<T.__webglFramebuffer.length;be++)n.deleteFramebuffer(T.__webglFramebuffer[be]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let be=0;be<T.__webglColorRenderbuffer.length;be++)T.__webglColorRenderbuffer[be]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[be]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Me=P.textures;for(let be=0,Pe=Me.length;be<Pe;be++){let Oe=i.get(Me[be]);Oe.__webglTexture&&(n.deleteTexture(Oe.__webglTexture),o.memory.textures--),i.remove(Me[be])}i.remove(P)}let E=0;function A(){E=0}function B(){return E}function Z(P){E=P}function ce(){let P=E;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function Y(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function fe(P,T){let K=i.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let Me=P.image;if(Me===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,P,T);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function de(P,T){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){J(K,P,T);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function le(P,T){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){J(K,P,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function ie(P,T){let K=i.get(P);if(P.version>0&&K.__version!==P.version){_e(K,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}let Se={[Vi]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},Ee={[cn]:n.NEAREST,[Fu]:n.NEAREST_MIPMAP_NEAREST,[co]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[si]:n.LINEAR_MIPMAP_LINEAR},te={[$0]:n.NEVER,[md]:n.ALWAYS,[j0]:n.LESS,[dd]:n.LEQUAL,[eg]:n.EQUAL,[pd]:n.GEQUAL,[tg]:n.GREATER,[ng]:n.NOTEQUAL};function ge(P,T){if(T.type===xi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===tn||T.magFilter===ya||T.magFilter===co||T.magFilter===si||T.minFilter===tn||T.minFilter===ya||T.minFilter===co||T.minFilter===si)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Se[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Se[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Se[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ee[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ee[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==co&&T.minFilter!==si||T.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function oe(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),I(T));let Me=T.source,be=d.get(Me);be===void 0&&(be={},d.set(Me,be));let Pe=Y(T);if(Pe!==P.__cacheKey){be[Pe]===void 0&&(be[Pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),be[Pe].usedTimes++;let Oe=be[P.__cacheKey];Oe!==void 0&&(be[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&D(T)),P.__cacheKey=Pe,P.__webglTexture=be[Pe].texture}return K}function z(P,T,K){return Math.floor(Math.floor(P/K)/T)}function $(P,T,K,Me){let Pe=P.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,K,Me,T.data);else{Pe.sort((W,ve)=>W.start-ve.start);let Oe=0;for(let W=1;W<Pe.length;W++){let ve=Pe[Oe],me=Pe[W],Ce=ve.start+ve.count,Le=z(me.start,T.width,4),Ne=z(ve.start,T.width,4);me.start<=Ce+1&&Le===Ne&&z(me.start+me.count-1,T.width,4)===Le?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++Oe,Pe[Oe]=me)}Pe.length=Oe+1;let ue=t.getParameter(n.UNPACK_ROW_LENGTH),xe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let W=0,ve=Pe.length;W<ve;W++){let me=Pe[W],Ce=Math.floor(me.start/4),Le=Math.ceil(me.count/4),Ne=Ce%T.width,Je=Math.floor(Ce/T.width),ct=Le,Ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(n.TEXTURE_2D,0,Ne,Je,ct,Ie,K,Me,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ue),t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function J(P,T,K){let Me=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Me=n.TEXTURE_3D);let be=oe(P,T),Pe=T.source;t.bindTexture(Me,P.__webglTexture,n.TEXTURE0+K);let Oe=i.get(Pe);if(Pe.version!==Oe.__version||be===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ie=ft.getPrimaries(ft.workingColorSpace),et=T.colorSpace===$s?null:ft.getPrimaries(T.colorSpace),lt=T.colorSpace===$s||Ie===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let xe=x(T.image,!1,s.maxTextureSize);xe=se(T,xe);let Ae=r.convert(T.format,T.colorSpace),W=r.convert(T.type),ve=w(T.internalFormat,Ae,W,T.normalized,T.colorSpace,T.isVideoTexture);ge(Me,T);let me,Ce=T.mipmaps,Le=T.isVideoTexture!==!0,Ne=Oe.__version===void 0||be===!0,Je=Pe.dataReady,ct=S(T,xe);if(T.isDepthTexture)ve=_(T.format===Js,T.type),Ne&&(Le?t.texStorage2D(n.TEXTURE_2D,1,ve,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,ve,xe.width,xe.height,0,Ae,W,null));else if(T.isDataTexture)if(Ce.length>0){Le&&Ne&&t.texStorage2D(n.TEXTURE_2D,ct,ve,Ce[0].width,Ce[0].height);for(let Ie=0,et=Ce.length;Ie<et;Ie++)me=Ce[Ie],Le?Je&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,me.width,me.height,Ae,W,me.data):t.texImage2D(n.TEXTURE_2D,Ie,ve,me.width,me.height,0,Ae,W,me.data);T.generateMipmaps=!1}else Le?(Ne&&t.texStorage2D(n.TEXTURE_2D,ct,ve,xe.width,xe.height),Je&&$(T,xe,Ae,W)):t.texImage2D(n.TEXTURE_2D,0,ve,xe.width,xe.height,0,Ae,W,xe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ct,ve,Ce[0].width,Ce[0].height,xe.depth);for(let Ie=0,et=Ce.length;Ie<et;Ie++)if(me=Ce[Ie],T.format!==Ri)if(Ae!==null)if(Le){if(Je)if(T.layerUpdates.size>0){let lt=Td(me.width,me.height,T.format,T.type);for(let He of T.layerUpdates){let Ft=me.data.subarray(He*lt/me.data.BYTES_PER_ELEMENT,(He+1)*lt/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,He,me.width,me.height,1,Ae,Ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,0,me.width,me.height,xe.depth,Ae,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ie,ve,me.width,me.height,xe.depth,0,me.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?Je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,0,me.width,me.height,xe.depth,Ae,W,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ie,ve,me.width,me.height,xe.depth,0,Ae,W,me.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Le&&Ne&&t.texStorage2D(n.TEXTURE_2D,ct,ve,Ce[0].width,Ce[0].height);for(let Ie=0,et=Ce.length;Ie<et;Ie++)me=Ce[Ie],T.format!==Ri?Ae!==null?Le?Je&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ie,0,0,me.width,me.height,Ae,me.data):t.compressedTexImage2D(n.TEXTURE_2D,Ie,ve,me.width,me.height,0,me.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?Je&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,me.width,me.height,Ae,W,me.data):t.texImage2D(n.TEXTURE_2D,Ie,ve,me.width,me.height,0,Ae,W,me.data)}else if(T.isDataArrayTexture)if(Le){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ct,ve,xe.width,xe.height,xe.depth),Je)if(T.layerUpdates.size>0){let Ie=Td(xe.width,xe.height,T.format,T.type);for(let et of T.layerUpdates){let lt=xe.data.subarray(et*Ie/xe.data.BYTES_PER_ELEMENT,(et+1)*Ie/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,xe.width,xe.height,1,Ae,W,lt)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ae,W,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,xe.width,xe.height,xe.depth,0,Ae,W,xe.data);else if(T.isData3DTexture)Le?(Ne&&t.texStorage3D(n.TEXTURE_3D,ct,ve,xe.width,xe.height,xe.depth),Je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ae,W,xe.data)):t.texImage3D(n.TEXTURE_3D,0,ve,xe.width,xe.height,xe.depth,0,Ae,W,xe.data);else if(T.isFramebufferTexture){if(Ne)if(Le)t.texStorage2D(n.TEXTURE_2D,ct,ve,xe.width,xe.height);else{let Ie=xe.width,et=xe.height;for(let lt=0;lt<ct;lt++)t.texImage2D(n.TEXTURE_2D,lt,ve,Ie,et,0,Ae,W,null),Ie>>=1,et>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let Ie=n.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),xe.parentNode!==Ie){Ie.appendChild(xe),h.add(T),Ie.onpaint=et=>{let lt=et.changedElements;for(let He of h)lt.includes(He.image)&&(He.needsUpdate=!0)},Ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xe);else{let lt=n.RGBA,He=n.RGBA,Ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,lt,He,Ft,xe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Le&&Ne){let Ie=De(Ce[0]);t.texStorage2D(n.TEXTURE_2D,ct,ve,Ie.width,Ie.height)}for(let Ie=0,et=Ce.length;Ie<et;Ie++)me=Ce[Ie],Le?Je&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,Ae,W,me):t.texImage2D(n.TEXTURE_2D,Ie,ve,Ae,W,me);T.generateMipmaps=!1}else if(Le){if(Ne){let Ie=De(xe);t.texStorage2D(n.TEXTURE_2D,ct,ve,Ie.width,Ie.height)}Je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,W,xe)}else t.texImage2D(n.TEXTURE_2D,0,ve,Ae,W,xe);v(T)&&T.mipmapsAutoUpdate===!0&&b(Me),Oe.__version=Pe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,K){if(T.image.length!==6)return;let Me=oe(P,T),be=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);let Pe=i.get(be);if(be.version!==Pe.__version||Me===!0){t.activeTexture(n.TEXTURE0+K);let Oe=ft.getPrimaries(ft.workingColorSpace),ue=T.colorSpace===$s?null:ft.getPrimaries(T.colorSpace),xe=T.colorSpace===$s||Oe===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let He=0;He<6;He++)!Ae&&!W?ve[He]=x(T.image[He],!0,s.maxCubemapSize):ve[He]=W?T.image[He].image:T.image[He],ve[He]=se(T,ve[He]);let me=ve[0],Ce=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),Ne=w(T.internalFormat,Ce,Le,T.normalized,T.colorSpace),Je=T.isVideoTexture!==!0,ct=Pe.__version===void 0||Me===!0,Ie=be.dataReady,et=S(T,me);ge(n.TEXTURE_CUBE_MAP,T);let lt;if(T.isDepthTexture){if(Ne=_(T.format===Js,T.type),ct)if(Je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ne,me.width,me.height);else for(let He=0;He<6;He++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ne,me.width,me.height,0,Ce,Le,null)}else if(Ae){Je&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Ne,me.width,me.height);for(let He=0;He<6;He++){lt=ve[He].mipmaps;for(let Ft=0;Ft<lt.length;Ft++){let Mn=lt[Ft];T.format!==Ri?Ce!==null?Je?Ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft,0,0,Mn.width,Mn.height,Ce,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft,Ne,Mn.width,Mn.height,0,Mn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft,0,0,Mn.width,Mn.height,Ce,Le,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft,Ne,Mn.width,Mn.height,0,Ce,Le,Mn.data)}}}else{if(lt=T.mipmaps,Je&&ct){lt.length>0&&et++;let He=De(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Ne,He.width,He.height)}for(let He=0;He<6;He++)if(W){Je?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ve[He].width,ve[He].height,Ce,Le,ve[He].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ne,ve[He].width,ve[He].height,0,Ce,Le,ve[He].data);for(let Ft=0;Ft<lt.length;Ft++){let pr=lt[Ft].image[He].image;Je?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft+1,0,0,pr.width,pr.height,Ce,Le,pr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft+1,Ne,pr.width,pr.height,0,Ce,Le,pr.data)}}else{Je?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Ce,Le,ve[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ne,Ce,Le,ve[He]);for(let Ft=0;Ft<lt.length;Ft++){let Mn=lt[Ft];Je?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft+1,0,0,Ce,Le,Mn.image[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ft+1,Ne,Ce,Le,Mn.image[He])}}}v(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Pe.__version=be.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function V(P,T,K,Me,be,Pe){let Oe=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),xe=w(K.internalFormat,Oe,ue,K.normalized,K.colorSpace),Ae=i.get(T),W=i.get(K);if(W.__renderTarget=T,!Ae.__hasExternalTextures){let ve=Math.max(1,T.width>>Pe),me=Math.max(1,T.height>>Pe);be===n.TEXTURE_3D||be===n.TEXTURE_2D_ARRAY?t.texImage3D(be,Pe,xe,ve,me,T.depth,0,Oe,ue,null):t.texImage2D(be,Pe,xe,ve,me,0,Oe,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,be,W.__webglTexture,0,ze(T)):(be===n.TEXTURE_2D||be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,be,W.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function X(P,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let Me=T.depthTexture,be=Me&&Me.isDepthTexture?Me.type:null,Pe=_(T.stencilBuffer,be),Oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(T),Pe,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(T),Pe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,P)}else{let Me=T.textures;for(let be=0;be<Me.length;be++){let Pe=Me[be],Oe=r.convert(Pe.format,Pe.colorSpace),ue=r.convert(Pe.type),xe=w(Pe.internalFormat,Oe,ue,Pe.normalized,Pe.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(T),xe,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(T),xe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,xe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(P,T,K){let Me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let be=i.get(T.depthTexture);be.__renderTarget=T;let Pe=Me?T.depthTexture.image[0]:T.depthTexture.image;(!be.__webglTexture||Pe.width!==T.width||Pe.height!==T.height)&&(Pe.width=T.width,Pe.height=T.height,T.depthTexture.needsUpdate=!0),Me?ie(T.depthTexture,0):fe(T.depthTexture,0);let Oe=be.__webglTexture,ue=ze(T),xe=Me?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Ae=T.depthTexture.format===Js?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ks)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,xe,Oe,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,xe,Oe,0);else if(T.depthTexture.format===Js)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,xe,Oe,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,xe,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(P){let T=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Me=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Me){let be=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",be)};Me.addEventListener("dispose",be),T.__depthDisposeCallback=be}T.__boundDepthTexture=Me}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let Me=0;Me<6;Me++)ee(T.__webglFramebuffer[Me],P,Me);else P.texture.mipmaps.length>0?ee(T.__webglFramebuffer[0],P,0):ee(T.__webglFramebuffer,P,0);else if(K){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=n.createRenderbuffer(),X(T.__webglDepthbuffer[Me],P,!1);else{let be=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer[Me];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,Pe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),X(T.__webglDepthbuffer,P,!1);else{let be=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(P,T,K){let Me=i.get(P);T!==void 0&&V(Me.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&he(P)}function Te(P){let T=P.texture,K=i.get(P),Me=i.get(T);P.addEventListener("dispose",U),I(P);let be=P.textures,Pe=P.isWebGLCubeRenderTarget===!0,Oe=be.length>1;if(Oe||(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=T.version,o.memory.textures++),Pe){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let xe=0;xe<T.mipmaps.length;xe++)K.__webglFramebuffer[ue][xe]=n.createFramebuffer()}else K.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)K.__webglFramebuffer[ue]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let ue=0,xe=be.length;ue<xe;ue++){let Ae=i.get(be[ue]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<be.length;ue++){let xe=be[ue];K.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let Ae=r.convert(xe.format,xe.colorSpace),W=r.convert(xe.type),ve=w(xe.internalFormat,Ae,W,xe.normalized,xe.colorSpace,P.isXRRenderTarget===!0),me=ze(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,ve,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),X(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),ge(n.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)V(K.__webglFramebuffer[ue][xe],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe);else V(K.__webglFramebuffer[ue],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);v(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let ue=0,xe=be.length;ue<xe;ue++){let Ae=be[ue],W=i.get(Ae),ve=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,W.__webglTexture),ge(ve,Ae),V(K.__webglFramebuffer,P,Ae,n.COLOR_ATTACHMENT0+ue,ve,0),v(Ae)&&b(ve)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Me.__webglTexture),ge(ue,T),T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)V(K.__webglFramebuffer[xe],P,T,n.COLOR_ATTACHMENT0,ue,xe);else V(K.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ue,0);v(T)?b(ue):T.mipmaps.length>0&&n.texParameteri(ue,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&he(P)}function O(P){let T=P.textures;for(let K=0,Me=T.length;K<Me;K++){let be=T[K];if(v(be)&&be.mipmapsAutoUpdate===!0){let Pe=M(P),Oe=i.get(be).__webglTexture;t.bindTexture(Pe,Oe),b(Pe),t.unbindTexture()}}}let Fe=[];function Re(P){if(P.samples>0){if(ye(P)===!1){let T=P.textures,K=P.width,Me=P.height,be=n.COLOR_BUFFER_BIT,Pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(P),ue=T.length>1;if(ue)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(be|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(be|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ae]);let W=i.get(T[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,K,Me,0,0,K,Me,be,n.NEAREST),l===!0&&(Fe.length=0,Fe.push(n.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Fe.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ae]);let W=i.get(T[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,W,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ze(P){return Math.min(s.maxSamples,P.samples)}function ye(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function se(P,T){let K=P.colorSpace,Me=P.format,be=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Yn&&K!==$s&&(ft.getTransfer(K)===Dt?(Me!==Ri||be!==ri)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",K)),T}function De(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=A,this.getTextureUnits=B,this.setTextureUnits=Z,this.setTexture2D=fe,this.setTexture2DArray=de,this.setTexture3D=le,this.setTextureCube=ie,this.rebindTextures=we,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ye,this.dispose=H}function AS(n,e){function t(i,s=$s){let r,o=ft.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===od)return n.BYTE;if(i===ad)return n.SHORT;if(i===va)return n.UNSIGNED_SHORT;if(i===Ou)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===Zi)return n.HALF_FLOAT;if(i===ud)return n.ALPHA;if(i===hd)return n.RGB;if(i===Ri)return n.RGBA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Js)return n.DEPTH_STENCIL;if(i===zu)return n.RED;if(i===Hu)return n.RED_INTEGER;if(i===Rr)return n.RG;if(i===Gu)return n.RG_INTEGER;if(i===Vu)return n.RGBA_INTEGER;if(i===Vl||i===Wl||i===Xl||i===ql)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wu||i===Xu||i===qu||i===Yu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zu||i===Ku||i===Qu||i===Ju||i===$u||i===Yl||i===ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zu||i===Ku)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ju)return r.COMPRESSED_R11_EAC;if(i===$u)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yl)return r.COMPRESSED_RG11_EAC;if(i===ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===uh||i===hh||i===fh||i===dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===th)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ph||i===mh||i===gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ph)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xh||i===_h||i===Zl||i===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var RS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CS=`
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

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kn({vertexShader:RS,fragmentShader:CS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",p=new Dd,g={},x=t.getContextAttributes(),v=null,b=null,M=[],w=[],_=new st,S=null,I=null,R=new xn;R.viewport=new Nt;let N=new xn;N.viewport=new Nt;let U=[R,N],G=new Iu,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let fe=M[Y];return fe===void 0&&(fe=new la,M[Y]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Y){let fe=M[Y];return fe===void 0&&(fe=new la,M[Y]=fe),fe.getGripSpace()},this.getHand=function(Y){let fe=M[Y];return fe===void 0&&(fe=new la,M[Y]=fe),fe.getHandSpace()};function F(Y){let fe=w.indexOf(Y.inputSource);if(fe===-1)return;let de=M[fe];de!==void 0&&(de.update(Y.inputSource,Y.frame,c||o),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<M.length;Y++){let fe=w[Y];fe!==null&&(w[Y]=null,M[Y].disconnect(fe))}C=null,H=null,p.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,b=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,le=null,ie=null;x.depth&&(ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?Js:ks,le=x.stencil?uo:Yi);let Se={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new mi(f.textureWidth,f.textureHeight,{format:Ri,type:ri,depthTexture:new Vs(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new mi(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(Y){for(let fe=0;fe<Y.removed.length;fe++){let de=Y.removed[fe],le=w.indexOf(de);le>=0&&(w[le]=null,M[le].disconnect(de))}for(let fe=0;fe<Y.added.length;fe++){let de=Y.added[fe],le=w.indexOf(de);if(le===-1){for(let Se=0;Se<M.length;Se++)if(Se>=w.length){w.push(de),le=Se;break}else if(w[Se]===null){w[Se]=de,le=Se;break}if(le===-1)break}let ie=M[le];ie&&ie.connect(de)}}function E(Y,fe){fe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(fe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let fe=Y.near,de=Y.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(de=p.depthFar)),G.near=N.near=R.near=fe,G.far=N.far=R.far=de,(C!==G.near||H!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),C=G.near,H=G.far),G.layers.mask=Y.layers.mask|6,R.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;let le=Y.parent,ie=G.cameras;E(G,le);for(let Se=0;Se<ie.length;Se++)E(ie[Se],le);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),A(Y,G,le)};function A(Y,fe,de){de===null?Y.matrix.copy(fe.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(fe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(fe.projectionMatrix),Y.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=$r*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(Y){return g[Y]};let B=null;function Z(Y,fe){if(u=fe.getViewerPose(c||o),m=fe,u!==null){let de=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let le=!1;de.length!==G.cameras.length&&(G.cameras.length=0,le=!0);for(let te=0;te<de.length;te++){let ge=de[te],oe=null;if(d!==null)oe=d.getViewport(ge);else{let $=h.getViewSubImage(f,ge);oe=$.viewport,te===0&&(e.setRenderTargetTextures(b,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(b))}let z=U[te];z===void 0&&(z=new xn,z.layers.enable(te),z.viewport=new Nt,U[te]=z),z.matrix.fromArray(ge.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ge.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(oe.x,oe.y,oe.width,oe.height),te===0&&(G.matrix.copy(z.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),le===!0&&G.cameras.push(z)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let te=h.getDepthInformation(de[0]);te&&te.isValid&&te.texture&&p.init(te,s.renderState)}if(ie&&ie.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let te=0;te<de.length;te++){let ge=de[te].camera;if(ge){let oe=g[ge];oe||(oe=new Rl,g[ge]=oe);let z=h.getCameraImage(ge);oe.sourceTexture=z}}}}for(let de=0;de<M.length;de++){let le=w[de],ie=M[de];le!==null&&ie!==void 0&&ie.update(le,fe,c||o)}B&&B(Y,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}let ce=new Pg;ce.setAnimationLoop(Z),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}},LS=new tt,Gg=new rt;Gg.set(-1,0,0,0,1,0,0,0,1);function IS(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Md(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,v,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===yn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===yn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),v=x.envMap,b=x.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(LS.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function PS(n,e,t,i){let s={},r={};function o(x,v){let b=v.program;i.uniformBlockBinding(x,b,s[x.id])}function a(x,v){let b=s[x.id];b===void 0&&(m(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",p));let M=v.program;i.updateUBOMapping(x,M);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let v=n.createBuffer(),b=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],b=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,_=b.length;w<_;w++){let S=b[w];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)u(S[I],w,I,M);else u(S,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,v,b,M){if(f(x,v,b,M)===!0){let w=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){let R=_[I],N=y(R,!0);h(R,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function h(x,v,b){typeof x=="number"||typeof x=="boolean"?v[b]=x:x.isMatrix3?(v[b]=x.elements[0],v[b+1]=x.elements[1],v[b+2]=x.elements[2],v[b+3]=0,v[b+4]=x.elements[3],v[b+5]=x.elements[4],v[b+6]=x.elements[5],v[b+7]=0,v[b+8]=x.elements[6],v[b+9]=x.elements[7],v[b+10]=x.elements[8],v[b+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-b),b):x.toArray(v,b)}function f(x,v,b,M){let w=x.value,_=v+"_"+b;if(Array.isArray(w)){M[_]===void 0&&(M[_]=[]);let S=M[_],I=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(I=!0);return I}return d(w,M,_)}function d(x,v,b){if(v[b]===void 0)return typeof x=="number"||typeof x=="boolean"?v[b]=x:ArrayBuffer.isView(x)?v[b]=x.slice():v[b]=x.clone(),!0;{let M=v[b];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return v[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function m(x){let v=x.uniforms,b=0,M=16;for(let _=0,S=v.length;_<S;_++){let I=Array.isArray(v[_])?v[_]:[v[_]];for(let R=0,N=I.length;R<N;R++){let U=I[R],G=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(v[_])||Array.isArray(U.value),H=b;for(let D=0,k=G.length;D<k;D++){let E=G[D],A=y(E,C),B=b%M,Z=B%A.boundary,ce=B+Z;b+=Z,ce!==0&&M-ce<A.storage&&(b+=M-ce),D===0&&(H=b),b+=A.storage}let F=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new F((b-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let w=b%M;return w>0&&(b+=M-w),x.__size=b,x.__cache={},this}function y(x,v){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(x){let v=x.target;v.removeEventListener("dispose",p),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var NS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function DS(){return ys===null&&(ys=new Hs(NS,16,16,Rr,Zi),ys.name="DFG_LUT",ys.minFilter=tn,ys.magFilter=tn,ys.wrapS=Ti,ys.wrapT=Ti,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var wa=class{constructor(e={}){let{canvas:t=ig(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ri}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=d,p=new Set([Vu,Gu,Hu]),g=new Set([ri,Yi,va,uo,Bu,ku]),x=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,w=null,_=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,G=null,C=null,H=null;this._outputColorSpace=on;let F=0,D=0,k=null,E=-1,A=null,B=new Nt,Z=new Nt,ce=null,Y=new Ue(0),fe=0,de=t.width,le=t.height,ie=1,Se=null,Ee=null,te=new Nt(0,0,de,le),ge=new Nt(0,0,de,le),oe=!1,z=new wr,$=new _u,J=!1,_e=!1,V=new tt,X=new Q,ee=new Nt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return k===null?ie:1}let O=i;function Fe(L,q){return t.getContext(L,q)}let Re,ze,ye,We,se,De,P,T,K,Me,be,Pe,Oe,ue,xe,Ae,W,ve,me,Ce,Le,Ne,Je;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",He,!1),O===null){let q="webgl2";if(O=Fe(q,L),O===null)throw Fe(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(L){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),it("WebGLRenderer: "+L.message),L}function ct(){Re=new Xb(O),Re.init(),Le=new AS(O,Re),ze=new Db(O,Re,e,Le),ye=new TS(O,Re),ze.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),G=O.createFramebuffer(),C=O.createFramebuffer(),H=O.createFramebuffer(),We=new Zb(O),se=new hS,De=new ES(O,Re,ye,se,ze,Le,We),P=new Wb(R),T=new Q_(O),Ne=new Pb(O,T),K=new qb(O,T,We,Ne),Me=new Qb(O,K,T,Ne,We),ve=new Kb(O,ze,De),xe=new Ub(se),be=new uS(R,P,Re,ze,Ne,xe),Pe=new IS(R,se),Oe=new dS,ue=new yS(Re),W=new Ib(R,P,ye,Me,m,l),Ae=new wS(R,Me,ze),Je=new PS(O,We,ze,ye),me=new Nb(O,Re,We),Ce=new Yb(O,Re,We),We.programs=be.programs,R.capabilities=ze,R.extensions=Re,R.properties=se,R.renderLists=Oe,R.shadowMap=Ae,R.state=ye,R.info=We}y!==ri&&(I=new $b(y,t.width,t.height,a,s,r));let Ie=new Ud(R,O);this.xr=Ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=Re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(L){L!==void 0&&(ie=L,this.setSize(de,le,!1))},this.getSize=function(L){return L.set(de,le)},this.setSize=function(L,q,pe=!0){if(Ie.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}de=L,le=q,t.width=Math.floor(L*ie),t.height=Math.floor(q*ie),pe===!0&&(t.style.width=L+"px",t.style.height=q+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(de*ie,le*ie).floor()},this.setDrawingBufferSize=function(L,q,pe){de=L,le=q,ie=pe,t.width=Math.floor(L*pe),t.height=Math.floor(q*pe),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(y===ri){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(te)},this.setViewport=function(L,q,pe,re){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,q,pe,re),ye.viewport(B.copy(te).multiplyScalar(Te()).round())},this.getScissor=function(L){return L.copy(ge)},this.setScissor=function(L,q,pe,re){L.isVector4?ge.set(L.x,L.y,L.z,L.w):ge.set(L,q,pe,re),ye.scissor(Z.copy(ge).multiplyScalar(Te()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(L){ye.setScissorTest(oe=L)},this.setOpaqueSort=function(L){Se=L},this.setTransparentSort=function(L){Ee=L},this.getClearColor=function(L){return L.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,pe=!0){let re=0;if(L){let ae=!1;if(k!==null){let ke=k.texture.format;ae=p.has(ke)}if(ae){let ke=k.texture.type,Xe=g.has(ke),Be=W.getClearColor(),Ve=W.getClearAlpha(),Ze=Be.r,at=Be.g,_t=Be.b;Xe?(x[0]=Ze,x[1]=at,x[2]=_t,x[3]=Ve,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=Ze,v[1]=at,v[2]=_t,v[3]=Ve,O.clearBufferiv(O.COLOR,0,v))}else re|=O.COLOR_BUFFER_BIT}q&&(re|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(re|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&O.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),U=L},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),W.dispose(),Oe.dispose(),ue.dispose(),De.dispose(),se.dispose(),P.dispose(),Me.dispose(),K.dispose(),Ne.dispose(),Je.dispose(),be.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Tm),Ie.removeEventListener("sessionend",Em),zr.stop()};function et(L){L.preventDefault(),pl("WebGLRenderer: Context Lost."),N=!0}function lt(){pl("WebGLRenderer: Context Restored."),N=!1;let L=We.autoReset,q=Ae.enabled,pe=Ae.autoUpdate,re=Ae.needsUpdate,ae=Ae.type;ct(),We.autoReset=L,Ae.enabled=q,Ae.autoUpdate=pe,Ae.needsUpdate=re,Ae.type=ae}function He(L){it("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ft(L){let q=L.target;q.removeEventListener("dispose",Ft),Mn(q)}function Mn(L){pr(L),se.remove(L)}function pr(L){let q=se.get(L).programs;q!==void 0&&(q.forEach(function(pe){be.releaseProgram(pe)}),L.isShaderMaterial&&be.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,pe,re,ae,ke){q===null&&(q=he);let Xe=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Be=V1(L,q,pe,re,ae);ye.setMaterial(re,Xe);let Ve=pe.index,Ze=1;if(re.wireframe===!0){if(Ve=K.getWireframeAttribute(pe),Ve===void 0)return;Ze=2}let at=pe.drawRange,_t=pe.attributes.position,qe=at.start*Ze,yt=(at.start+at.count)*Ze;ke!==null&&(qe=Math.max(qe,ke.start*Ze),yt=Math.min(yt,(ke.start+ke.count)*Ze)),Ve!==null?(qe=Math.max(qe,0),yt=Math.min(yt,Ve.count)):_t!=null&&(qe=Math.max(qe,0),yt=Math.min(yt,_t.count));let hn=yt-qe;if(hn<0||hn===1/0)return;Ne.setup(ae,re,Be,pe,Ve);let Vt,zt=me;if(Ve!==null&&(Vt=T.get(Ve),zt=Ce,zt.setIndex(Vt)),ae.isMesh)re.wireframe===!0?(ye.setLineWidth(re.wireframeLinewidth*Te()),zt.setMode(O.LINES)):zt.setMode(O.TRIANGLES);else if(ae.isLine){let Fn=re.linewidth;Fn===void 0&&(Fn=1),ye.setLineWidth(Fn*Te()),ae.isLineSegments?zt.setMode(O.LINES):ae.isLineLoop?zt.setMode(O.LINE_LOOP):zt.setMode(O.LINE_STRIP)}else ae.isPoints?zt.setMode(O.POINTS):ae.isSprite&&zt.setMode(O.TRIANGLES);if(ae.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))zt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Fn=ae._multiDrawStarts,Ye=ae._multiDrawCounts,Xn=ae._multiDrawCount,Pt=Ve?T.get(Ve).bytesPerElement:1,Hr=se.get(re).currentProgram.getUniforms();for(let On=0;On<Xn;On++)Hr.setValue(O,"_gl_DrawID",On),zt.render(Fn[On]/Pt,Ye[On])}else if(ae.isInstancedMesh)zt.renderInstances(qe,hn,ae.count);else if(pe.isInstancedBufferGeometry){let Fn=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ye=Math.min(pe.instanceCount,Fn);zt.renderInstances(qe,hn,Ye)}else zt.render(qe,hn)};function wm(L,q,pe,re){U!==null&&L.isNodeMaterial&&U.setObject(re,L),J===!0&&xe.setState(L,pe,!1),L.transparent===!0&&L.side===Lt&&L.forceSinglePass===!1?(L.side=yn,L.needsUpdate=!0,el(L,q,re),L.side=gs,L.needsUpdate=!0,el(L,q,re),L.side=Lt):el(L,q,re)}this.compile=function(L,q,pe=null){pe===null&&(pe=L),U!==null&&U.renderStart(L,q,pe),w=ue.get(pe),w.init(q),S.push(w),pe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),L!==pe&&L.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),_e=this.localClippingEnabled,J=xe.init(this.clippingPlanes,_e),J===!0&&xe.setGlobalState(this.clippingPlanes,q),U!==null&&Ae.render(w.state.shadowsArray,pe,q);let re=new Set;return L.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let ke=ae.material;if(ke)if(Array.isArray(ke))for(let Xe=0;Xe<ke.length;Xe++){let Be=ke[Xe];wm(Be,pe,q,ae),re.add(Be)}else wm(ke,pe,q,ae),re.add(ke)}),w=S.pop(),U!==null&&U.renderEnd(),re},this.compileAsync=function(L,q,pe=null){let re=this.compile(L,q,pe);return new Promise(ae=>{function ke(){if(re.forEach(function(Xe){let Ve=se.get(Xe).currentProgram;(Ve===void 0||Ve.isReady())&&re.delete(Xe)}),re.size===0){ae(L);return}setTimeout(ke,10)}Re.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let ff=null;function H1(L){ff&&ff(L)}function Tm(){zr.stop()}function Em(){zr.start()}let zr=new Pg;zr.setAnimationLoop(H1),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(L){ff=L,Ie.setAnimationLoop(L),L===null?zr.stop():zr.start()},Ie.addEventListener("sessionstart",Tm),Ie.addEventListener("sessionend",Em),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(L,q);let pe=Ie.enabled===!0&&Ie.isPresenting===!0,re=I!==null&&(k===null||pe)&&I.begin(R,k);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(q),q=Ie.getCamera()),L.isScene===!0&&L.onBeforeRender(R,L,q,k),w=ue.get(L,S.length),w.init(q),w.state.textureUnits=De.getTextureUnits(),S.push(w),V.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?$.setFromArrayCamera(q):z.setFromProjectionMatrix(V,Ei,q.reversedDepth),_e=this.localClippingEnabled,J=xe.init(this.clippingPlanes,_e),M=Oe.get(L,_.length),M.init(),_.push(M),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let Xe=R.xr.getDepthSensingMesh();Xe!==null&&df(Xe,q,-1/0,R.sortObjects)}df(L,q,0,R.sortObjects),M.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(Se,Ee),we=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,we&&W.addToRenderList(M,L),this.info.autoReset===!0&&this.info.reset(),J===!0&&xe.beginShadows();let ae=w.state.shadowsArray;if(Ae.render(ae,L,q),J===!0&&xe.endShadows(),(re&&I.hasRenderPass())===!1){let Xe=M.opaque,Be=M.transmissive;if(w.setupLights(),q.isArrayCamera){let Ve=q.cameras;if(Be.length>0)for(let Ze=0,at=Ve.length;Ze<at;Ze++){let _t=Ve[Ze];Rm(Xe,Be,L,_t)}we&&W.render(L);for(let Ze=0,at=Ve.length;Ze<at;Ze++){let _t=Ve[Ze];Am(M,L,_t,_t.viewport)}}else Be.length>0&&Rm(Xe,Be,L,q),we&&W.render(L),Am(M,L,q)}k!==null&&D===0&&(De.updateMultisampleRenderTarget(k),De.updateRenderTargetMipmap(k)),re&&I.end(R),L.isScene===!0&&L.onAfterRender(R,L,q),Ne.resetDefaultState(),E=-1,A=null,S.pop(),S.length>0?(w=S[S.length-1],De.setTextureUnits(w.state.textureUnits),J===!0&&xe.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,U!==null&&U.renderEnd()};function df(L,q,pe,re){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)pe=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)w.pushLight(L),L.castShadow&&w.pushShadow(L);else if(L.isSprite){let Xe=q.isArrayCamera?$:z;if(!L.frustumCulled||L.intersectsFrustum(Xe)){re&&ee.setFromMatrixPosition(L.matrixWorld).applyMatrix4(V);let Be=Me.update(L),Ve=L.material;Ve.visible&&M.push(L,Be,Ve,pe,ee.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){let Xe=q.isArrayCamera?$:z;if(!L.frustumCulled||L.intersectsFrustum(Xe)){let Be=Me.update(L),Ve=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ee.copy(L.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ee.copy(Be.boundingSphere.center)),ee.applyMatrix4(L.matrixWorld).applyMatrix4(V)),Array.isArray(Ve)){let Ze=Be.groups;for(let at=0,_t=Ze.length;at<_t;at++){let qe=Ze[at],yt=Ve[qe.materialIndex];yt&&yt.visible&&M.push(L,Be,yt,pe,ee.z,qe,q)}}else Ve.visible&&M.push(L,Be,Ve,pe,ee.z,null,q)}}}let ke=L.children;for(let Xe=0,Be=ke.length;Xe<Be;Xe++)df(ke[Xe],q,pe,re)}function Am(L,q,pe,re){let{opaque:ae,transmissive:ke,transparent:Xe}=L;w.setupLightsView(pe),J===!0&&xe.setGlobalState(R.clippingPlanes,pe),re&&ye.viewport(B.copy(re)),ae.length>0&&Nc(ae,q,pe),ke.length>0&&Nc(ke,q,pe),Xe.length>0&&Nc(Xe,q,pe),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Rm(L,q,pe,re){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[re.id]===void 0){let qe=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[re.id]=new mi(1,1,{generateMipmaps:!0,type:qe?Zi:ri,minFilter:si,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ke=w.state.transmissionRenderTarget[re.id],Xe=re.viewport||B;ke.setSize(Xe.z*R.transmissionResolutionScale,Xe.w*R.transmissionResolutionScale);let Be=R.getRenderTarget(),Ve=R.getActiveCubeFace(),Ze=R.getActiveMipmapLevel();R.setRenderTarget(ke),R.getClearColor(Y),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),we&&W.render(pe);let at=R.toneMapping;R.toneMapping=xs;let _t=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),w.setupLightsView(re),J===!0&&xe.setGlobalState(R.clippingPlanes,re),Nc(L,pe,re),De.updateMultisampleRenderTarget(ke),De.updateRenderTargetMipmap(ke),Re.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let yt=0,hn=q.length;yt<hn;yt++){let Vt=q[yt],{object:zt,geometry:Fn,material:Ye,group:Xn}=Vt;if(Ye.side===Lt&&zt.layers.test(re.layers)){let Pt=Ye.side;Ye.side=yn,Ye.needsUpdate=!0,Cm(zt,pe,re,Fn,Ye,Xn),Ye.side=Pt,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(De.updateMultisampleRenderTarget(ke),De.updateRenderTargetMipmap(ke))}R.setRenderTarget(Be,Ve,Ze),R.setClearColor(Y,fe),_t!==void 0&&(re.viewport=_t),R.toneMapping=at}function Nc(L,q,pe){let re=q.isScene===!0?q.overrideMaterial:null;for(let ae=0,ke=L.length;ae<ke;ae++){let Xe=L[ae],{object:Be,geometry:Ve,group:Ze}=Xe,at=Xe.material;at.allowOverride===!0&&re!==null&&(at=re),Be.layers.test(pe.layers)&&Cm(Be,q,pe,Ve,at,Ze)}}function Cm(L,q,pe,re,ae,ke){U!==null&&ae.isNodeMaterial&&U.setObject(L,ae),L.onBeforeRender(R,q,pe,re,ae,ke),L.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ae.onBeforeRender(R,q,pe,re,L,ke),ae.transparent===!0&&ae.side===Lt&&ae.forceSinglePass===!1?(ae.side=yn,ae.needsUpdate=!0,R.renderBufferDirect(pe,q,re,ae,L,ke),ae.side=gs,ae.needsUpdate=!0,R.renderBufferDirect(pe,q,re,ae,L,ke),ae.side=Lt):R.renderBufferDirect(pe,q,re,ae,L,ke),L.onAfterRender(R,q,pe,re,ae,ke)}function Lm(L){let q=0;for(let pe of L)pe.texture!==null&&q++;return q}function el(L,q,pe){q.isScene!==!0&&(q=he);let re=se.get(L),ae=w.state.lights,ke=w.state.shadowsArray,Xe=ae.state.version,Be=be.getParameters(L,ae.state,ke,q,pe,w.state.lightProbeGridArray),Ve=be.getProgramCacheKey(Be),Ze=re.programs;re.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,re.fog=q.fog;let at=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;re.envMap=P.get(L.envMap||re.environment,at),re.envMapRotation=re.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",Ft),Ze=new Map,re.programs=Ze,re.programVariants=new Map);let _t=Ze.get(Ve);if(_t!==void 0){if(re.currentProgram===_t&&re.lightsStateVersion===Xe)return Pm(L,Be),_t}else Be.uniforms=be.getUniforms(L),U!==null&&L.isNodeMaterial&&U.build(L,pe,Be),L.onBeforeCompile(Be,R),_t=be.acquireProgram(Be,Ve),Ze.set(Ve,_t),re.uniforms=Be.uniforms;let qe=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qe.clippingPlanes=xe.uniform),Pm(L,Be),re.needsLights=X1(L),re.lightsStateVersion=Xe,re.needsLights&&(qe.ambientLightColor.value=ae.state.ambient,qe.lightProbe.value=ae.state.probe,qe.sunLights.value=ae.state.sun,qe.sunLightShadows.value=ae.state.sunShadow,qe.directionalLights.value=ae.state.directional,qe.directionalLightShadows.value=ae.state.directionalShadow,qe.spotLights.value=ae.state.spot,qe.spotLightShadows.value=ae.state.spotShadow,qe.rectAreaLights.value=ae.state.rectArea,qe.ltc_1.value=ae.state.rectAreaLTC1,qe.ltc_2.value=ae.state.rectAreaLTC2,qe.pointLights.value=ae.state.point,qe.pointLightShadows.value=ae.state.pointShadow,qe.hemisphereLights.value=ae.state.hemi,qe.sunShadowMatrix.value=ae.state.sunShadowMatrix,qe.sunShadowCascade.value=ae.state.sunShadowCascade,qe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,qe.spotLightMatrix.value=ae.state.spotLightMatrix,qe.spotLightMap.value=ae.state.spotLightMap,qe.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=Lm(w.state.lightProbeGridArray),re.currentProgram=_t,re.uniformsList=null,_t}function G1(L,q,pe,re,ae){let ke=se.get(L),Xe=ke.currentProgram.id+","+re+","+ae,Be=ke.programVariants.get(Xe);return Be===void 0?(Be=el(L,q,pe),ke.programVariants.set(Xe,Be)):(ke.currentProgram=Be,ke.uniformsList=null,ke.outputColorSpace=re,ke.toneMapping=ae),Be}function Im(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=Sa.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Pm(L,q){let pe=se.get(L);pe.outputColorSpace=q.outputColorSpace,pe.batching=q.batching,pe.batchingColor=q.batchingColor,pe.instancing=q.instancing,pe.instancingColor=q.instancingColor,pe.instancingMorph=q.instancingMorph,pe.skinning=q.skinning,pe.morphTargets=q.morphTargets,pe.morphNormals=q.morphNormals,pe.morphColors=q.morphColors,pe.morphTargetsCount=q.morphTargetsCount,pe.numClippingPlanes=q.numClippingPlanes,pe.numIntersection=q.numClipIntersection,pe.vertexAlphas=q.vertexAlphas,pe.vertexTangents=q.vertexTangents,pe.toneMapping=q.toneMapping}function V1(L,q,pe,re,ae){q.isScene!==!0&&(q=he),De.resetTextureUnits();let ke=q.fog,Xe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?q.environment:null,Be=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ft.workingColorSpace,Ve=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ze=P.get(re.envMap||Xe,Ve),at=re.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,_t=!!pe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),qe=!!pe.morphAttributes.position,yt=!!pe.morphAttributes.normal,hn=!!pe.morphAttributes.color,Vt=xs;re.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let zt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Fn=zt!==void 0?zt.length:0,Ye=se.get(re),Xn=w.state.lights;if(J===!0&&(_e===!0||L!==A)){let Jt=L===A&&re.id===E;xe.setState(re,L,Jt)}let Pt=!1,Hr=!1;re.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Xn.state.version||ae.isBatchedMesh&&Ye.batching===!1||!ae.isBatchedMesh&&Ye.batching===!0||ae.isBatchedMesh&&Ye.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ye.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ye.instancing===!1||!ae.isInstancedMesh&&Ye.instancing===!0||ae.isSkinnedMesh&&Ye.skinning===!1||!ae.isSkinnedMesh&&Ye.skinning===!0||ae.isInstancedMesh&&Ye.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ye.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ye.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ye.instancingMorph===!1&&ae.morphTexture!==null||Ye.envMap!==Ze||re.fog===!0&&Ye.fog!==ke||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==xe.numPlanes||Ye.numIntersection!==xe.numIntersection)||Ye.vertexAlphas!==at||Ye.vertexTangents!==_t||Ye.morphTargets!==qe||Ye.morphNormals!==yt||Ye.morphColors!==hn||Ye.morphTargetsCount!==Fn||Ye.numLightProbeGrids!==Lm(w.state.lightProbeGridArray)?Pt=!0:(Ye.outputColorSpace!==Be||Ye.toneMapping!==Vt)&&(Hr=!0):(Pt=!0,Ye.__version=re.version);let On=Ye.currentProgram;(Pt===!0||Hr===!0)&&(On=Hr===!0?G1(re,q,ae,Be,Vt):el(re,q,ae),U&&re.isNodeMaterial&&U.onUpdateProgram(re,On,Ye));let Dc=!1,mr=!1,Gr=!1,Rt=On.getUniforms(),In=Ye.uniforms;if(ye.useProgram(On.program)&&(Dc=!0,mr=!0,Gr=!0),re.id!==E&&(E=re.id,mr=!0),Dc||A!==L){ye.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Rt.setValue(O,"projectionMatrix",L.projectionMatrix),Rt.setValue(O,"viewMatrix",L.matrixWorldInverse);let Sn=Rt.map.cameraPosition;Sn!==void 0&&Sn.setValue(O,X.setFromMatrixPosition(L.matrixWorld)),ze.logarithmicDepthBuffer&&Rt.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Rt.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,mr=!0,Gr=!0)}if(Ye.needsLights&&(Xn.state.sunShadowMap.length>0&&Rt.setValue(O,"sunShadowMap",Xn.state.sunShadowMap,De),Xn.state.directionalShadowMap.length>0&&Rt.setValue(O,"directionalShadowMap",Xn.state.directionalShadowMap,De),Xn.state.spotShadowMap.length>0&&Rt.setValue(O,"spotShadowMap",Xn.state.spotShadowMap,De),Xn.state.pointShadowMap.length>0&&Rt.setValue(O,"pointShadowMap",Xn.state.pointShadowMap,De)),ae.isSkinnedMesh){Rt.setOptional(O,ae,"bindMatrix"),Rt.setOptional(O,ae,"bindMatrixInverse");let Jt=ae.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Rt.setValue(O,"boneTexture",Jt.boneTexture,De))}ae.isBatchedMesh&&(Rt.setOptional(O,ae,"batchingTexture"),Rt.setValue(O,"batchingTexture",ae._matricesTexture,De),Rt.setOptional(O,ae,"batchingIdTexture"),Rt.setValue(O,"batchingIdTexture",ae._indirectTexture,De),Rt.setOptional(O,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Rt.setValue(O,"batchingColorTexture",ae._colorsTexture,De));let Bi=pe.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&ve.update(ae,pe,On),(mr||Ye.receiveShadow!==ae.receiveShadow)&&(Ye.receiveShadow=ae.receiveShadow,Rt.setValue(O,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&q.environment!==null&&(In.envMapIntensity.value=q.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=DS()),mr){if(Rt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ye.needsLights&&W1(In,Gr),ke&&re.fog===!0&&Pe.refreshFogUniforms(In,ke),Pe.refreshMaterialUniforms(In,re,ie,le,w.state.transmissionRenderTarget[L.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Jt=b,Sn=0;for(let Is of w.state.lightProbeGridArray)Is.texture!==null&&(Jt.textures[Sn]=Is.texture,Jt.min[Sn]=Is.boundingBox.min,Jt.max[Sn]=Is.boundingBox.max,Jt.resolution[Sn]=Is.resolution,Sn++);for(let Is in Jt)Jt[Is].length=Sn;In.probesSH.value=Jt.textures,In.probesMin.value=Jt.min,In.probesMax.value=Jt.max,In.probesResolution.value=Jt.resolution}Sa.upload(O,Im(Ye),In,De)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Sa.upload(O,Im(Ye),In,De),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Rt.setValue(O,"center",ae.center),Rt.setValue(O,"modelViewMatrix",ae.modelViewMatrix),Rt.setValue(O,"normalMatrix",ae.normalMatrix),Rt.setValue(O,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let Jt=re.uniformsGroups;for(let Sn=0,Is=Jt.length;Sn<Is;Sn++){let Dm=Jt[Sn];Je.update(Dm,On),Je.bind(Dm,On)}}return On}function W1(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function X1(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(L,q,pe){let re=se.get(L);re.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),se.get(L.texture).__webglTexture=q,se.get(L.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:pe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let pe=se.get(L);pe.__webglFramebuffer=q,pe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,pe=0){k=L,F=q,D=pe;let re=null,ae=!1,ke=!1;if(L){let Be=se.get(L);if(Be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(O.FRAMEBUFFER,Be.__webglFramebuffer),B.copy(L.viewport),Z.copy(L.scissor),ce=L.scissorTest,ye.viewport(B),ye.scissor(Z),ye.setScissorTest(ce),E=-1;return}else if(Be.__webglFramebuffer===void 0)De.setupRenderTarget(L);else if(Be.__hasExternalTextures)De.rebindTextures(L,se.get(L.texture).__webglTexture,se.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let at=L.depthTexture;if(Be.__boundDepthTexture!==at){if(at!==null&&se.has(at)&&(L.width!==at.image.width||L.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(L)}}let Ve=L.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ke=!0);let Ze=se.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ze[q])?re=Ze[q][pe]:re=Ze[q],ae=!0):L.samples>0&&De.useMultisampledRTT(L)===!1?re=se.get(L).__webglMultisampledFramebuffer:Array.isArray(Ze)?re=Ze[pe]:re=Ze,B.copy(L.viewport),Z.copy(L.scissor),ce=L.scissorTest}else B.copy(te).multiplyScalar(ie).floor(),Z.copy(ge).multiplyScalar(ie).floor(),ce=oe;if(pe!==0&&(re=G),ye.bindFramebuffer(O.FRAMEBUFFER,re)&&ye.drawBuffers(L,re),ye.viewport(B),ye.scissor(Z),ye.setScissorTest(ce),ae){let Be=se.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Be.__webglTexture,pe)}else if(ke){let Be=q;for(let Ve=0;Ve<L.textures.length;Ve++){let Ze=se.get(L.textures[Ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ve,Ze.__webglTexture,pe,Be)}}else if(L!==null&&pe!==0){let Be=se.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,pe)}E=-1};function Nm(L){let q=se.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=ze.textureFormatReadable(L.format),q.__typeReadable=ze.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,pe,re,ae,ke,Xe,Be=0){if(!(L&&L.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=se.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ve=Ve[Xe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){ye.bindFramebuffer(O.FRAMEBUFFER,Ve);try{let Ze=L.textures[Be],at=Ze.format,_t=Ze.type;L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Be);let qe=Nm(Ze);if(qe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-re&&pe>=0&&pe<=L.height-ae&&O.readPixels(q,pe,re,ae,Le.convert(at),Le.convert(_t),ke)}finally{let Ze=k!==null?se.get(k).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,q,pe,re,ae,ke,Xe,Be=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=se.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ve=Ve[Xe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(q>=0&&q<=L.width-re&&pe>=0&&pe<=L.height-ae){ye.bindFramebuffer(O.FRAMEBUFFER,Ve);let Ze=L.textures[Be],at=Ze.format,_t=Ze.type;L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Be);let qe=Nm(Ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.bufferData(O.PIXEL_PACK_BUFFER,ke.byteLength,O.STREAM_READ),O.readPixels(q,pe,re,ae,Le.convert(at),Le.convert(_t),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let hn=k!==null?se.get(k).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,hn);let Vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rg(O,Vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ke),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(yt),O.deleteSync(Vt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,pe=0){let re=Math.pow(2,-pe),ae=Math.floor(L.image.width*re),ke=Math.floor(L.image.height*re),Xe=q!==null?q.x:0,Be=q!==null?q.y:0;De.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,pe,0,0,Xe,Be,ae,ke),ye.unbindTexture()},this.copyTextureToTexture=function(L,q,pe=null,re=null,ae=0,ke=0){let Xe,Be,Ve,Ze,at,_t,qe,yt,hn,Vt=L.isCompressedTexture?L.mipmaps[ke]:L.image;if(pe!==null)Xe=pe.max.x-pe.min.x,Be=pe.max.y-pe.min.y,Ve=pe.isBox3?pe.max.z-pe.min.z:1,Ze=pe.min.x,at=pe.min.y,_t=pe.isBox3?pe.min.z:0;else{let Rt=Math.pow(2,-ae);Xe=Math.floor(Vt.width*Rt),Be=Math.floor(Vt.height*Rt),L.isDataArrayTexture?Ve=Vt.depth:L.isData3DTexture?Ve=Math.floor(Vt.depth*Rt):Ve=1,Ze=0,at=0,_t=0}re!==null?(qe=re.x,yt=re.y,hn=re.z):(qe=0,yt=0,hn=0);let zt=Le.convert(q.format),Fn=Le.convert(q.type),Ye;q.isData3DTexture?(De.setTexture3D(q,0),Ye=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(De.setTexture2DArray(q,0),Ye=O.TEXTURE_2D_ARRAY):(De.setTexture2D(q,0),Ye=O.TEXTURE_2D),ye.activeTexture(O.TEXTURE0),ye.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),ye.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ye.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let Xn=ye.getParameter(O.UNPACK_ROW_LENGTH),Pt=ye.getParameter(O.UNPACK_IMAGE_HEIGHT),Hr=ye.getParameter(O.UNPACK_SKIP_PIXELS),On=ye.getParameter(O.UNPACK_SKIP_ROWS),Dc=ye.getParameter(O.UNPACK_SKIP_IMAGES);ye.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),ye.pixelStorei(O.UNPACK_SKIP_ROWS,at),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,_t);let mr=L.isDataArrayTexture||L.isData3DTexture,Gr=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let Rt=se.get(L),In=se.get(q),Bi=se.get(Rt.__renderTarget),Jt=se.get(In.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,Bi.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Sn=0;Sn<Ve;Sn++)mr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,se.get(L).__webglTexture,ae,_t+Sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,se.get(q).__webglTexture,ke,hn+Sn)),O.blitFramebuffer(Ze,at,Ze+Xe,at+Be,qe,yt,qe+Xe,yt+Be,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ae!==0||L.isRenderTargetTexture||se.has(L)){let Rt=se.get(L),In=se.get(q);ye.bindFramebuffer(O.READ_FRAMEBUFFER,C),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Bi=0;Bi<Ve;Bi++)mr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.__webglTexture,ae,_t+Bi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,ae),Gr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,In.__webglTexture,ke,hn+Bi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,In.__webglTexture,ke),ae!==0?O.blitFramebuffer(Ze,at,Ze+Xe,at+Be,qe,yt,qe+Xe,yt+Be,O.COLOR_BUFFER_BIT,O.NEAREST):Gr?O.copyTexSubImage3D(Ye,ke,qe,yt,hn+Bi,Ze,at,Xe,Be):O.copyTexSubImage2D(Ye,ke,qe,yt,Ze,at,Xe,Be);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gr?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(Ye,ke,qe,yt,hn,Xe,Be,Ve,zt,Fn,Vt.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Ye,ke,qe,yt,hn,Xe,Be,Ve,zt,Vt.data):O.texSubImage3D(Ye,ke,qe,yt,hn,Xe,Be,Ve,zt,Fn,Vt):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ke,qe,yt,Xe,Be,zt,Fn,Vt.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ke,qe,yt,Vt.width,Vt.height,zt,Vt.data):O.texSubImage2D(O.TEXTURE_2D,ke,qe,yt,Xe,Be,zt,Fn,Vt);ye.pixelStorei(O.UNPACK_ROW_LENGTH,Xn),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,Hr),ye.pixelStorei(O.UNPACK_SKIP_ROWS,On),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,Dc),ke===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&O.generateMipmap(Ye),ye.unbindTexture()},this.initRenderTarget=function(L){se.get(L).__webglFramebuffer===void 0&&De.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?De.setTextureCube(L,0):L.isData3DTexture?De.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?De.setTexture2DArray(L,0):De.setTexture2D(L,0),ye.unbindTexture()},this.resetState=function(){F=0,D=0,k=null,ye.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function Fd(n,e){if(e===fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ba||e===Kl){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ba)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Ah(n){let e=new Map,t=new Map,i=n.clone();return Vg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Vg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Vg(n.children[i],e.children[i],t)}var Rh=class extends ms{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Ch(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ch(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ip(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qs.extractUrlBase(e);o=Qs.resolveURL(c,this.path)}else o=Qs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new da(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Zg){try{o[dt.KHR_BINARY_GLTF]=new sp(e)}catch(h){s&&s(h);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new Hd;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new rp(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new op;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new ap;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function US(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function $t(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zd=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Yn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fl(u),c.distance=h;break;case"spot":c=new Ul(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Hd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,i){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,on))}return Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new st(r,r)}return Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Yn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,on)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],Yn),Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],Yn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,on)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let i=$t(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},ep=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},tp=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},np=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Ch=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},ip=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Ci.TRIANGLES&&c.mode!==Ci.TRIANGLE_STRIP&&c.mode!==Ci.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let m of h){let y=new tt,p=new Q,g=new an,x=new Q(1,1,1),v=new Tn(m.geometry,m.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,y.compose(p,g,x));let b=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];v.instanceColor=new Gs(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(b===null){let _=v.geometry;b=new St,b.name=_.name;for(let S in _.attributes)b.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)b.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)b.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),v.geometry=b}let w=l[M];b.setAttribute(M,new Gs(w.array,w.itemSize,w.normalized))}At.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Zg="glTF",ec=12,Wg={JSON:1313821514,BIN:5130562},sp=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ec),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ec,r=new DataView(e,ec),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Wg.JSON){let c=new Uint8Array(e,ec+o,a);this.content=i.decode(c)}else if(l===Wg.BIN){let c=ec+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=cp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=cp[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=Ea[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let y=d.attributes[m],p=l[m];p!==void 0&&(y.normalized=p)}h(d)},a,c,Yn,f)})})}},op=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ap=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Lh=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,m=e*c,y=m-c,p=-2*d+3*f,g=d-f,x=1-p,v=g-f+h;for(let b=0;b!==a;b++){let M=o[y+b+a],w=o[y+b+l]*u,_=o[m+b+a],S=o[m+b]*u;r[b]=x*M+v*w+p*_+g*S}return r}},FS=new an,lp=class extends Lh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return FS.fromArray(r).normalize().toArray(r),r}},Ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xg={9728:cn,9729:tn,9984:Fu,9985:ya,9986:co,9987:si},qg={33071:Ti,33648:ia,10497:Vi},Od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OS={CUBICSPLINE:void 0,LINEAR:Jr,STEP:Qr},Bd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function BS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ws({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gs})),n.DefaultMaterial}function po(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kS(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function zS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function HS(n){let e,t=n.extensions&&n.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kd(t.attributes):e=n.indices+":"+kd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+kd(n.targets[i]);return e}function kd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function up(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function GS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var VS=new tt,hp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new US,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new Nl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new da(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return po(r,a,s),bs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Qs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Od[s.type],a=Ea[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ln(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Od[s.type],c=Ea[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,p;if(d&&d!==h){let g=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(x);v||(y=new c(a,g*d,s.count*d/u),v=new zs(y,d/u),t.cache.add(x,v)),p=new ds(v,l,f%d/u,m)}else a===null?y=new c(s.count*l):y=new c(a,f,s.count*l),p=new ln(y,l,m);if(s.sparse!==void 0){let g=Od.SCALAR,x=Ea[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,M=new x(o[1],v,s.sparse.count*g),w=new c(o[2],b,s.sparse.count*l);a!==null&&(p=new ln(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,S=M.length;_<S;_++){let I=M[_];if(p.setX(I,w[_*l]),l>=2&&p.setY(I,w[_*l+1]),l>=3&&p.setZ(I,w[_*l+2]),l>=4&&p.setW(I,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Xg[f.magFilter]||tn,u.minFilter=Xg[f.minFilter]||si,u.wrapS=qg[f.wrapS]||Vi,u.wrapT=qg[f.wrapT]||Vi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==tn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let y=d;t.isImageBitmapLoader===!0&&(y=function(p){let g=new _n(p);g.needsUpdate=!0,d(g)}),t.load(Qs.resolveURL(f,r.path),y,void 0,m)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),bs(f,o),f.userData.mimeType=o.mimeType||GS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ha,zn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ua,zn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ws}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Yn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,on)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let u=r.alphaMode||Bd.OPAQUE;if(u===Bd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Bd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new st(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let h=r.emissiveFactor;a.emissive=new Ue().setRGB(h[0],h[1],h[2],Yn)}return r.emissiveTexture!==void 0&&o!==Ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,on)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),bs(h,r),t.associations.set(h,{materials:e}),r.extensions&&po(s,h,r),h})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Yg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=HS(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Yg(new St,c,t),c.mode===Ci.TRIANGLE_STRIP?f=f.then(d=>Fd(d,Kl)):c.mode===Ci.TRIANGLE_FAN&&(f=f.then(d=>Fd(d,ba))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?BS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let y=u[d],p=o[d],g,x=c[d];if(p.mode===Ci.TRIANGLES||p.mode===Ci.TRIANGLE_STRIP||p.mode===Ci.TRIANGLE_FAN||p.mode===void 0){let v=r.isSkinnedMesh===!0,b=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&b?new bl(y,x):new pt(y,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Ci.LINES)g=new Sl(y,x);else if(p.mode===Ci.LINE_STRIP)g=new eo(y,x);else if(p.mode===Ci.LINE_LOOP)g=new wl(y,x);else if(p.mode===Ci.POINTS)g=new Tl(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&zS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),bs(g,r),p.extensions&&po(s,g,p),t.assignFinalMaterial(g),h.push(g)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&po(s,h[0],r),h[0];let f=new Kt;r.extensions&&po(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new xn(js.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new tt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ml(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],y=d.target,p=y.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],y=h[3],p=h[4],g=[];for(let v=0,b=f.length;v<b;v++){let M=f[v],w=d[v],_=m[v],S=y[v],I=p[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=i._createAnimationTracks(M,w,_,S,I);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let x=new no(r,void 0,g);return bs(x,s),x})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,VS)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,m=h[0];u.pivot=new Q().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new ca:c.length>1?u=new Kt:c.length===1?u=c[0]:u=new At,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),bs(u,r),r.extensions&&po(i,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Kt;i.name&&(r.name=s.createUniqueName(i.name)),bs(r,i),i.extensions&&po(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Ah(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof zn||f instanceof _n)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Cr[r.path]===Cr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Cr[r.path]){case Cr.weights:u=qs;break;case Cr.rotation:u=Ys;break;case Cr.translation:case Cr.scale:u=Ar;break;default:i.itemSize===1?u=qs:u=Ar;break}let h=s.interpolation!==void 0?OS[s.interpolation]:Jr,f=this._getArrayFromAccessor(i);for(let d=0,m=l.length;d<m;d++){let y=new u(l[d]+"."+Cr[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=up(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Ys?lp:Lh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function WS(n,e,t){let i=e.attributes,s=new Zn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new Q(l[0],l[1],l[2]),new Q(c[0],c[1],c[2])),a.normalized){let u=up(Ea[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new Q,l=new Q;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let y=up(Ea[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new ni;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Yg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=cp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ft.workingColorSpace!==Yn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),bs(n,e),WS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?kS(n,e.targets,t):n})}var En=Q,Lr=an,Dh=tt,{clamp:Kg,smoothstep:Li}=js,Qg=Math.PI*2,XS=["reed","hunter","shell"],Jg=new Map,qS={reed:{ReedHide:4748901,ReedSaddle:2440772,ReedScale:8562315,ReedCopper:14185791,ReedHorn:7362636,ReedBelly:12893845},hunter:{HunterHide:11095870,HunterScute:4267812,HunterHorn:14786907,HunterBelly:15053697},shell:{ReedHide:9074760,ReedSaddle:6508612,ReedScale:11112792,ReedCopper:13996105,ReedHorn:4929576,ReedBelly:14536857}};function YS(n,e){let t=n.material,i=qS[e][t.name];if(i===void 0)return;t.color.setHex(i),t.roughness=.64;let s=n.geometry.attributes.position,r=new Float32Array(s.count*3),o=n.geometry.attributes.skinIndex,a=e==="reed"&&n.isSkinnedMesh&&t.name==="ReedCopper"?n.skeleton.bones.map(c=>/^(Gill|Web)/.test(c.name)):null,l=new Ue(4361865);for(let c=0;c<s.count;c++){let u=s.getX(c),h=s.getY(c),f=s.getZ(c),d=Math.sin(.34*u+.21*h+.42*Math.sin(f*.58)),m=Math.sin(2.4*h-u*1.13+.79*f),y=.86+.1*d+.075*m+.16*Li(h,9,49);a&&a[o.getX(c)]?(r[3*c]=y*l.r/t.color.r,r[3*c+1]=y*l.g/t.color.g,r[3*c+2]=y*l.b/t.color.b):(r[3*c]=y,r[3*c+1]=y,r[3*c+2]=y+.025)}n.geometry.setAttribute("color",new ln(r,3)),t.vertexColors=!0}var Ih;async function $g(){if(!Ih){let n=new Rh;Ih=Promise.all(XS.map(async e=>{let t=await n.loadAsync("./assets/"+e+".glb");t.scene.traverse(i=>{i.isMesh&&YS(i,e)}),Jg.set(e,t)})).catch(e=>{throw Ih=null,e})}await Ih}var fp=[],ZS=new Ht({vertexColors:!0,side:Lt});function KS(n){if(fp[n])return fp[n];let e=new St,t=[],i=[],s=[],r=32,o=12,a=new Ue;for(let l=0;l<=r;l++)for(let c=0;c<o;c++){let u=l/r,h=Qg*c/o,f=Math.cos(h),d=Math.sin(h),m=Math.sin(Math.PI*u),y=Math.abs(f),p=u-.07*y,g=Math.hypot((u-.68)*9,y*1.38),x,v,b,M,w;if(n===0?(M=57,x=1.8-u+3.15*Li(u,.73,.89),x*=1-Li(u,.93,1),v=.89*x,b=16.8*u*u-6*m,w=u>.94?14221309:u>.83||.51<u&&u<.59?4194296:u>.76?16757829:Math.cos(u*59)>.4?606039:829108):(M=n===1?48:44,x=n===1?(5.5+3*u)*m:1.3*(1-u)+5.1*Math.pow(Math.sin(Math.PI*Li(u,.3,1)),.75),v=1.25*m,b=(n===1?2.2*m:5.3*u*u-2*m)+.34*x*f*f,w=g<.48||y>.97||u>.94?6619122:g<.96||u<.17||p>.32&&p<.39?1188940:g<1.12||p>.79?16772251:n===1?15964704:16729942),t.push(M*u,(x+.035)*f,b+(v+.035)*d),a.setHex(w).multiplyScalar(.89+.22*d+.19*y),i.push(a.r,a.g,a.b),l>0){let _=(l-1)*o+c,S=(l-1)*o+(c+1)%o;s.push(_,S,S+o,_,S+o,_+o)}}return e.setAttribute("position",new $e(t,3)),e.setAttribute("color",new $e(i,3)),e.setIndex(s),fp[n]=e,e}var Ca=new En(0,1,0),dp=new En(1,0,0),gp=new En(-1,0,0),Aa=new En(0,0,1),Ra=new En,Ph=new En,Nh=new En,QS=new Dh;function nc(n,e,t,i=!1){return Ra.copy(e).normalize(),i?(Ph.crossVectors(t,Ra).normalize(),Nh.crossVectors(Ra,Ph)):(Nh.crossVectors(Ra,t).normalize(),Ph.crossVectors(Nh,Ra)),n.setFromRotationMatrix(QS.makeBasis(Ra,Ph,Nh))}function JS(n,e){let t=["Head","Chest","Tip"].map((l,c)=>{let u=new Tn(KS(c),ZS,[2,8,9][c]);return u.instanceMatrix.setUsage(Ki),u.frustumCulled=!1,u.visible=!1,n[l].add(u),{batch:u,mount:e[l]}}),i=new En,s=new En,r=new En,o=new Lr,a=new Dh;return(l,c,u)=>{for(let h=0;h<3;h++){let{batch:f,mount:d}=t[h],m=Li(l,h,h+1);if(f.visible=m>.005,!!f.visible){for(let y=0;y<f.count;y++){let p=y%2?1:-1,g=Math.sin(c*4.2+.4*y),x=1;if(h===0)i.set(60.2,68.8,6.1*p),s.set(-.055-.07*g,1+.26*u,p*(.96+.08*g)),nc(o,s,gp,!0);else if(h===1){let v=Math.floor(y*.5),b=.12+.35*v+.052*g+.11*u;x=1-.045*v,i.set(20-1.8*v,52.2+2*v,10.7*p),s.set(.047,Math.sin(b),p*Math.cos(b)),nc(o,s,Ca)}else{let v=y-4,b=v*(.265+.013*g+.016*u);i.set(-106+.6*Math.abs(v),36,v*.11),x=1-.05*Math.abs(v),s.set(-.39-.067*g,Math.cos(b),Math.sin(b)),nc(o,s,gp,!0)}i.sub(d.position).applyQuaternion(d.inverse),o.premultiply(d.inverse),r.set(x*(1+.13*u),1,1).multiplyScalar(m),f.setMatrixAt(y,a.compose(i,o,r))}f.instanceMatrix.needsUpdate=!0}}}}function $S(n){let e={},t={},i=[];return n.updateMatrixWorld(!0),n.traverse(s=>{if(s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1),!s.isBone)return;let r=s.getWorldQuaternion(new Lr),o=s.getWorldPosition(new En);e[s.name]=s,t[s.name]={position:o,rotation:r,inverse:r.clone().invert()},i.push({part:s,p:s.position.clone(),q:s.quaternion.clone(),s:s.scale.clone()})}),{bones:e,bind:t,animated:i}}function jS(n,e,t){let i=new kl(n),s={};for(let a of e){let l=a.name.replace(/^(Reed12|Shell07|Hunter06)/i,"").toLowerCase();s[l]=i.clipAction(a)}let r,o;return(a,l)=>{for(let u of t)u.part.position.copy(u.p),u.part.quaternion.copy(u.q),u.part.scale.copy(u.s);let c=s[l]||l==="feed"&&s.bite||l==="bite"&&s.feed||s.idle;if(c){if(r!==c){let u=f=>f==="walk"||f==="run",h=r&&u(o)&&u(l)?r.time/r.getClip().duration:0;c.reset().setEffectiveWeight(1).play(),c.time=h*c.getClip().duration,r&&c.crossFadeFrom(r,l==="bite"?.075:.15,!1),r=c,o=l}c.timeScale=l==="run"?2.5:l==="walk"?1.88:1,i.update(a);for(let u of t)u.p.copy(u.part.position),u.q.copy(u.part.quaternion),u.s.copy(u.part.scale)}}}var pp=new Map,e2=new Ws({vertexColors:!0,roughness:.72,side:Lt});function t2(n){if(pp.has(n))return pp.get(n);let e=[],t=[],i=[],s=new Ue,r=n==="fluke",o=r?24:12,a=r?17:9,l=n==="hip"?3:2;for(let u of[-1,1])for(let h=0;h<l;h++){if(r&&h===1&&u<0)continue;let f=e.length/3;for(let d=0;d<=a;d++){let m=d/a,y=Math.sin(m*Math.PI);for(let p=0;p<o;p++){let g=Qg*p/o,x=Math.cos(g),v=Math.sin(g),b,M,w,_;if(r){let S=Math.cos(16*x+2.2*m),I=(6.8*(1-m)+10.8*y**.73)*(1+.032*S),R=1.95*(1-m)+.77*y;h===0?(b=I*x-18*m*m,M=12*m*m+.86*y+v*R*(1+.2*S)+I*x*.29,w=.32+27*m+.88*x*y):(b=4+I*x*.91-14*m,M=22.5*m+.17*I*x,w=-v*R*(1+.17*S));let N=m+.11*x+.04*S;_=N>.92||x>.91?14334073:N>.75?2113091:N>.66?9093033:N>.27?3769990:2709844,s.setHex(_).multiplyScalar(.91+.12*v+.09*S)}else{let S=n==="hip",I=(S?20:14)-h*(S?1.4:3.6),R=(6.1*(1-m)+3.8*y)*(S?1:.91),N=v*(3.2*(1-m)+2.25*y);b=(S?7:3.7)-h*(S?9.3:8.4)-10*m*m+R*x,M=-h*(S?1.07:2.2)+6.5*y+3.6*m-6.3*m*m+N,w=3+I*m;let U=m-.12*x;_=U>.97?14400137:U>.8?12423772:U>.65||x<-.83?4340530:x>.84?10848352:7297858,s.setHex(_).multiplyScalar(.99+.16*v+.12*Math.cos(x*8))}if(e.push(b,M,u*w),t.push(s.r,s.g,s.b),d>0){let S=f+(d-1)*o+p,I=f+(d-1)*o+(p+1)%o;u>0?i.push(S,I,S+o,I,I+o,S+o):i.push(S,S+o,I,I,S+o,I+o)}}}}let c=new St;return c.setAttribute("position",new $e(e,3)),c.setAttribute("color",new $e(t,3)),c.setIndex(i),c.computeVertexNormals(),pp.set(n,c),c}function mp(n,e,t,i,s,r){let o=new pt(t2(t),e2);return o.name=t,o.position.set(i,s,r).sub(e.position).applyQuaternion(e.inverse),o.quaternion.copy(e.inverse),o.visible=!1,o.castShadow=o.receiveShadow=!0,n.add(o),o}function tc(n,e,t,i){return n<=1?e*n:n<=2?e+(t-e)*(n-1):t+(i-t)*(n-2)}function n2(n,e,t){let i=JS(e,t),s=mp(e.Pelvis,t.Pelvis,"hip",-23,57,0),r=mp(e.Tail1,t.Tail1,"tail",-44,50,0),o=mp(e.Tip,t.Tip,"fluke",-96,33,0),a=["L","R"].map((M,w)=>{let _=w?-1:1,S=new En(-32,-2.3,_*47),I=S.clone().normalize().add(new En(-68,46.1,_*20).normalize()),R=nc(new Lr,I,S).invert();return{sign:_,from:R,sail:e["Sail"+M],gill:e["Gill"+M],horn:e["Ram"+M],shield:e["Shield"+M],fan:e["Fan"+M]}}),l=["Fl","Fr","Hl","Hr"].map((M,w)=>{let _=["Upper","Lower","Hock","Foot"].map(R=>e[M+R]),S=_.map((R,N)=>N===3?new En(10,-1,0).normalize():t[_[N+1].name].position.clone().sub(t[R.name].position).normalize()),I=[];for(let R=_[0].parent;R?.isBone;R=R.parent)I.unshift(R);return{chain:_,axes:S,torso:I,sign:w%2===0?1:-1,front:w<2,web:e["Web"+M]}}),c=[e.PlateHip,e.PlateBack,e.PlateChest],u=[e.Tail1,e.Tail2,e.Tail3,e.Tip],h=new En,f=new En,d=new Lr,m=new Lr,y=new Lr,p=new Lr,g=new Lr,x=new En;function v(M,w,_){x.copy(w).applyQuaternion(t[M.name].inverse),M.quaternion.multiply(y.setFromAxisAngle(x,_))}function b(M,w,_,S,I,R){let{chain:N,axes:U,front:G,sign:C}=M;d.copy(t[N[0].parent.name].rotation);let H=I+(C>0?0:Math.PI)+(G?0:Math.PI+.4),F=Math.cos(H),D=Math.sin(H),k=1-Li(R,.26,.52),E=Li(R,.53,.8);function A(B,Z,ce,Y,fe=0){h.set(Z,ce,Y*C).normalize();let de=N[B];m.setFromUnitVectors(U[B],h).multiply(t[de.name].rotation),fe&&m.premultiply(g.setFromAxisAngle(h,fe*C)),y.copy(d).invert().multiply(m),de.quaternion.slerp(y,w),d.copy(m)}S?G?(A(0,-.24+.32*k+.43*E,-.69,.47),A(1,.91,-.23-.26*E,.16),A(2,-.52+.54*E+.39*k,-.81,.08),A(3,.85,-.51+.36*E,.14)):(A(0,.71-.96*k,-.74,.58),A(1,-.96,-.17-.18*k,.11),A(2,.51-.94*k,-.85,.11),A(3,.42-.86*k,-.71,.18)):_?G?(A(0,-.64,-.64,.44),A(1,.96,-.17,-.2),A(2,-.68,-.73,.04),A(3,.62,-.79,.04)):(A(0,-.17,-.87,.47),A(1,-.98,-.1,-.15),A(2,-.89,-.46,-.04),A(3,-.55,-.83,.04)):G?(A(0,-.32+.34*F,-.63-.05*D,.69+.24*D),A(1,.75+.36*F,-.29-.19*D,.36-.22*F+.44*D),A(2,-.28+.67*F,-.7-.2*D+.14*F,.43+.35*D),A(3,.59+.4*F,-.52-.18*D,.5+.35*D,.17-.38*D)):(A(0,.16+.34*F,-.5+.08*D,.83+.11*D),A(1,-.88+.33*F,-.2-.11*D,.17+.255*D),A(2,-.53+.58*F,-.52-.08*D,.42+.19*D),A(3,-.86+.54*F,-.7-.08*D,.62+.32*D,.17-.38*D))}return(M,w,_,S)=>{let{legs:I,fins:R,wings:N,armor:U,star:G}=M,{swim:C,glide:H,sing:F}=w,D=w.jump*(1-Li(S,.78,1)),k=Math.max(C,H,D),E=H>C&&H>=D,A=D>=C&&D>=H&&D>.005,B=_*7.1,Z=Math.sin(_*3.7),ce=Math.sin(_*4.4),Y=Math.sin(_*14.26+.85*ce),fe=1+tc(I,.183,.319,.43),de=tc(U,.65,.89,1.08),le=tc(R,.711,.959,1.14);s.visible=r.visible=de>.005,s.scale.set(.68+.32*de,de,de),r.scale.set(.66+.34*de,de,de),o.visible=le>.005,o.scale.set(.41+.59*le,le,le*(1+.075*C*Math.sin(B)));let ie=.048*Z+.12*C*Math.cos(B);o.quaternion.copy(t.Tip.inverse).multiply(y.setFromAxisAngle(gp,ie));let Se=Li(S,.07,.36)*(1-Li(S,.56,.92));for(let Ee of a){let te=Ee.sign,ge=.018+le;Ee.gill.scale.setScalar(ge+C*(.98-.78*ge)),v(Ee.gill,dp,te*(.04*Z+.11*C+.08*F)),Ee.horn.scale.setScalar(.012+de),Ee.shield.scale.setScalar(.014+de),Ee.fan.scale.setScalar((1+.077*R)*(1-.17*H)),v(Ee.fan,Ca,te*(.29*F+.055*F*Y-.18*H)),v(Ee.fan,Aa,.13*F+.035*Z);let oe=.016+tc(N,.607,.883,1.102),z=Math.max(H,C*.88,D*Se*.83),$=oe+C*.17*(1-oe);if($+=(1.78+.115*N-$)*H,Ee.sail.scale.setScalar($*(1+.1*D*Se)),v(Ee.sail,dp,te*oe*(.045+.057*Z)*(1-z)),z>.001){let J=.23+.084*Math.sin(_*3.2+.37*te)+.16*D;h.set(-.4-.31*C,J,te),f.set(1,.1+.035*Z,0),nc(y,h,f).multiply(Ee.from);let _e=t[Ee.sail.name];p.copy(_e.inverse).multiply(y).multiply(_e.rotation),y.identity().slerp(p,z),Ee.sail.quaternion.multiply(y)}}for(let Ee of c)Ee.scale.set(1+.035*U,1+.35*U,1+.24*U);for(let Ee of l){let[te,,,ge]=Ee.chain,oe=1+(fe-1)*.34;te.scale.setScalar(oe),m.identity();for(let z of Ee.torso)m.multiply(z.quaternion);x.copy(Aa).applyQuaternion(y.copy(m).invert()),te.position.addScaledVector(x,Ee.sign*(Ee.front?4:17)*(fe-1));for(let z=0;z<3;z++){m.multiply(Ee.chain[z].quaternion),x.copy(Ca).applyQuaternion(y.copy(m).invert());let $=Ee.chain[z+1].position;$.addScaledVector(x,$.dot(x)*(fe/oe-1))}ge.scale.set(1+.067*R+.22*C,1+.021*I+.12*C,1),Ee.web.scale.setScalar(.014+le+C*(1-.83*le)),k>.005&&b(Ee,k,E,A,B,S)}e.Tip.scale.set(1+.11*le+.16*C,1+.043*R+.048*G,1+.19*le);for(let Ee=0;Ee<u.length;Ee++){let te=B-.76*(Ee+1);v(u[Ee],Ca,(.12+.052*Ee)*C*Math.sin(te)+.05*H*Math.sin(_*3-.63*Ee)),v(u[Ee],Aa,(Ee===0?-.14:-.023)*k+.02*Z*k)}v(e.Tip,dp,.14*C*R*Math.cos(B-2.4)),v(e.Pelvis,Ca,.079*C*Math.sin(B)),v(e.Spine,Ca,-.104*C*Math.sin(B)),v(e.Neck,Aa,F*(.22+.045*ce)-.14*k),v(e.Head,Aa,F*(.13+.019*Y)+.063*k),v(e.Jaw,Aa,F*(-.24-.113*Y)-.025*C),i(G,_,F)}}function i2(n,e,t){let i=n==="hunter",s=n==="shell",r=i?12.9:s?10.1:14.35,o=i?4.6:s?4.8:5.35,a=i?3.4:3.15;return Object.values(e).filter(l=>/Foot$|_toes$/.test(l.name)).map(l=>{let c=[[-3.5,.14,0],[2,0,0],[r,.08,0],[r-2.55,.11,o],[r-2.55,.11,-o],[r*.54,.02,o*.92],[r*.54,.02,-o*.92]];return{bone:l,points:c.map(([u,h,f])=>new En(u,h-a,f).applyQuaternion(t[l.name].inverse))}})}function er(n="reed"){let e=Jg.get(n);if(!e)throw new Error("Call loadAnimals() before creating a "+n);let t=Ah(e.scene),{bones:i,bind:s,animated:r}=$S(t),o=jS(t,e.animations,r),a=n==="reed"?n2(t,i,s):null,l=new Kt,c=new Kt;l.add(c),c.add(t);let u=2.5/{reed:197.83,hunter:222,shell:156}[n];c.rotation.y=-Math.PI/2,c.scale.setScalar(u);let h=i2(n,i,s),f=new Dh,d=new Dh,m={legs:0,fins:0,wings:0,armor:0,star:0},y={swim:0,glide:0,sing:0,jump:0},p=0,g="",x=0;function v(b,M="idle",w={},_){let S=Kg(Number.isFinite(b)?b:0,0,.12);p+=S;let I=Number.isFinite(_)?_:p,R=!g;x=M===g?x+S:0,g=M;let N=R?1:-Math.expm1(-S*4.2),U=R?1:-Math.expm1(-S*15);for(let C in m){let H=Kg(Number(w?.[C])||0,0,3);m[C]+=(H-m[C])*N}for(let C in y)y[C]+=(+(M===C)-y[C])*U;o(S,M),a&&a(m,y,I,M==="jump"?x:1),t.position.y=0,c.updateMatrixWorld(!0),d.copy(t.matrixWorld).invert();let G=1/0;for(let{bone:C,points:H}of h){f.multiplyMatrices(d,C.matrixWorld);let F=f.elements;for(let D of H)G=Math.min(G,F[1]*D.x+F[5]*D.y+F[9]*D.z+F[13])}if(Number.isFinite(G)){let C=Math.max(y.swim,y.glide,y.jump*(1-Li(x,.77,1))),H=Math.max(0,G+1.1)*Li(G,.1,4),F=.36-G+(M==="run"?H:0),D=a?43*tc(m.legs,.183,.319,.43):0;t.position.y=Math.max(F,js.lerp(F,D,C))}}return{root:l,update:v}}var Ir=Math.PI,nn=Ir*2,{sin:wt,cos:Gt,abs:Ms,hypot:Uh,floor:Pr,min:rc,max:go,sqrt:s2,atan2:yp}=Math,La=n=>go(0,rc(1,n)),sc=(n,e,t)=>n+(e-n)*t;function Nn(n,e,t){let i=La((t-n)/(e-n));return i*i*(3-2*i)}var ic=(n,e,t)=>Math.exp(-(n*n+e*e)/(t*t));function Ss(n,e){let t=Math.imul(n,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/4294967296}function oc(n,e){let t=Pr(n),i=Pr(e),s=Nn(0,1,n-t),r=Nn(0,1,e-i);return sc(sc(Ss(t,i),Ss(t+1,i),s),sc(Ss(t,i+1),Ss(t+1,i+1),s),r)}function mo(n,e){let t=Ms(n+1.14*wt(e*.21)+.33*Gt(e*.62)),i=Ms(e-1.12*wt(n*.28)+.52*Gt(n*.48)),s=Ms(e+.66*(Ms(n)-24))+go(0,23-Ms(n));return rc(i,t,s,Ms(Uh(n,e)-13.7)*1.45)}function r2(n,e,t){if(t<=9)return-3*(1-Nn(1,9,t));let i=oc(.073*n,.073*e)-.46,s=oc(.24*n,.24*e)-.5,r=1.48+.93*wt(n*.114+.48*Gt(e*.19))*wt(e*.168)+.82*Gt(.22*e+.108*n)+1.82*i+.44*s,o=Nn(.25,5,mo(n,e)),a=9.8*ic(Ms(n)-55,e+19,13.6)+5.2*ic(n+13,e+57,16)+4.6*ic(n-28,e-52,12),l=ic(n-33,e-3,10),c=ic(n+34,e-1,9),u=.49+.24*i+.12*s+Nn(12,26,t)*(go(.04,r)*(.57+.49*o)*(1-.81*l)+a+1.48*c),h=70.3+1.36*(1+wt(yp(e,n)*9+i*2));return u*Nn(9,11,t)-(u+3.3)*Nn(h,h+5,t)}var Qi=152,tr=nn/Qi,Ji=[0,2,4,6,7,8,8.6,9,9.45,10,10.5];for(let n=11;n<=83;n++)Ji.push(n);var _p=Ji.map(n=>Float32Array.from({length:Qi},(e,t)=>r2(n*Gt(t*tr),n*wt(t*tr),n))),jg=1/wt(tr);function sn(n,e){let t=(yp(e,n)+nn)%nn,i=rc(Qi-1,Pr(t/tr)),s=(i+1)%Qi,r=go(0,(n*wt((i+1)*tr)-e*Gt((i+1)*tr))*jg),o=go(0,(e*Gt(i*tr)-n*wt(i*tr))*jg),a=r+o;if(a>=83)return-3.3;let l;if(a>=11)l=Pr(a);else for(l=0;a>=Ji[l+1];)++l;let c=_p[l],u=_p[l+1],h=(a-Ji[l])/(Ji[l+1]-Ji[l]);if(l&&o<=Ji[l]*(1-h)){let d=o/Ji[l];return c[i]*(1-h-d)+c[s]*d+u[i]*h}let f=r/Ji[l+1];return u[i]*f+u[s]*(h-f)+c[s]*(1-h)}var ot=(n,e,t)=>new Q(n,e,t),xp=ot(0,1,0);var jt=(n,e,t=0)=>ot(n*Gt(e),t,n*wt(e)),oi=(n,e,t=0)=>ot(n,sn(n,e)+t,e),vt=(n,e)=>n.clone().add(e),ac=n=>new Ue(n),Gn=(n,e,t)=>ac(n).lerp(ac(e),La(t)),ai=class{p=[];c=[];face(e,t,i,s,r=s,o=s){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,i.x,i.y,i.z);for(let a of[s,r,o]){let l=a.isColor?a:ac(a);this.c.push(l.r,l.g,l.b)}}join(e,t){for(let i=0;i<e.length;i++){let s=(i+1)%e.length,[r,o]=e[i],[a,l]=e[s],[c,u]=t[s],[h,f]=t[i];this.face(r,h,a,o,f,l),this.face(h,c,a,f,u,l)}}rod(e,t,i,s,r,o=r,a=7){let l=t.clone().sub(e).normalize(),c=ot(0,0,0).crossVectors(Ms(l.y)>.91?ot(0,0,1):xp,l).normalize(),u=c.clone().cross(l),h=(y,p,g)=>Array.from({length:a},(x,v)=>{let b=v*nn/a;return[vt(y,c.clone().multiplyScalar(p*Gt(b))).addScaledVector(u,p*wt(b)),ac(g).multiplyScalar(.9+.1*Gt(v*7))]}),f=e.distanceTo(t),d=h(e.clone().addScaledVector(l,-rc(.13*f,.31*i)),i,r),m=h(t.clone().addScaledVector(l,rc(.13*f,.31*s)),s,o);this.join(d,m)}tuft(e,t,i,s,r,o,a=7,l=0){let c;for(let u=0;u<=3;u++){let h=[];for(let f=0;f<a;f++){let d=f*nn/a+.29*u+l,m=!u||u===3?0:.85+.15*wt(4*d+l),y=vt(e,ot(t*m*Gt(d),i*((u-1.5)*.61+.22*m*wt(3*d)),s*m*wt(d))),p=Gn(r,o,u/3+.13*wt(19*d));h.push([y,p])}if(u===2)this.join(c,h);else if(u)for(let f=0;f<a;f++){let d=(f+1)%a;u===1?this.face(c[f][0],h[d][0],h[f][0],c[f][1],h[d][1],h[f][1]):this.face(c[f][0],h[f][0],c[d][0],c[f][1],h[f][1],c[d][1])}c=h}}blade(e,t,i,s,r,o,a=3){let l=t.clone().cross(xp).normalize(),c=e,u=e;for(let h=1;h<=a;h++){let f=h/a,d=wt(f*Ir),m=e.clone().addScaledVector(t,f).addScaledVector(xp,s*d),y=m.clone().addScaledVector(l,-i*d),p=m.clone().addScaledVector(l,i*d),g=Gn(r,o,(h-1)/a),x=Gn(r,o,f);h>1&&this.face(c,y,u,g,x,g),h<a&&this.face(y,p,u,x,x,g),c=y,u=p}}geometry(){let e=new St;return e.setAttribute("position",new $e(this.p,3)),e.setAttribute("color",new $e(this.c,3)),e.computeVertexNormals(),e}};function o2(){let n=[],e=[],t=[];for(let s=0;s<Ji.length;s++)for(let r=0;r<Qi;r++){let o=Ji[s],a=r*tr,l=o*Gt(a),c=o*wt(a),u=_p[s][r];n.push(l,u,c);let h=oc(l*.095,c*.095),f=oc(l*.55,c*.55),d=.45*h+.3*f+.25*Ss(r,s),m=Gn(13014112,16772017,d+.13),y=Gn(615794,8510149,Nn(4,9,o)),p=Gn(3305540,10861638,d);p.lerp(Gn(8542521,15048773,d),Nn(19,49,l)*.89),p.lerp(Gn(1589072,3967079,d),Nn(17,39,-l)*.92),p.lerp(Gn(1791054,7186506,d),Nn(16,38,-c)*.88),p.lerp(Gn(5675073,14333257,d),Nn(20,43,c)*.76),p.lerp(Gn(7626833,12629376,d),Nn(5.2,10,u)*.74);let g=1-Nn(.63,2.41,mo(l,c)+.9*(f-.5));p.lerp(Gn(11236161,15386236,d),g*.87);let x=m.clone().lerp(p,Nn(11.2,16.35,o+2*(h-.5)));if(x.lerp(m,Nn(68,74,o+2*d)),x.lerp(y,1-Nn(7,9.35,o)),x.multiplyScalar(.87+.19*f+.14*Ss(73*r,s)),e.push(x.r,x.g,x.b),s){let v=(s-1)*Qi+r,b=(s-1)*Qi+(r+1)%Qi;s>1&&t.push(v,b,v+Qi),t.push(v+Qi,b,b+Qi)}}let i=new St;return i.setAttribute("position",new $e(n,3)),i.setAttribute("color",new $e(e,3)),i.setIndex(t),i.computeVertexNormals(),i}function a2(n,e,t,i){let r=new Uint8Array(262144);for(let f=0;f<256;f++)for(let d=0;d<256;d++){let m=(d+f*256)*4;r[m]=Math.round(La((sn((d+.5)*.625-80,(f+.5)*.625-80)+4)/20)*255),r[m+1]=Ss(d,f)*255,r[m+2]=Ss(d+34,f+93)*255,r[m+3]=255}let o=new Hs(r,256,256);o.wrapS=o.wrapT=Vi,o.minFilter=o.magFilter=tn,o.needsUpdate=!0;let a={field:{value:o},clock:e,flood:t,night:i},l=`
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
  `,c=new pt(new Er(1,24,14),new Kn({side:yn,depthWrite:!1,uniforms:a,vertexShader:`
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
      }`}));c.frustumCulled=!1,c.renderOrder=-1e3,n.add(c);let u=new Ai(520,520);u.rotateX(-Ir/2);let h=new pt(u,new Kn({uniforms:a,transparent:!0,side:Lt,vertexShader:`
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
      }`}));h.renderOrder=2,h.frustumCulled=!1,n.add(h)}function ex(n){let e=new Kt;e.name="Tidekin island",n.add(e);let t=1517719;function i(z=0,$=1){return t=Math.imul(t,1664525)+1013904223>>>0,sc(z,$,t/4294967296)}let s={value:0},r={value:0},o={value:0};a2(e,s,r,o);let a=new Pn({vertexColors:!0,side:Lt}),l=new Ht({vertexColors:!0,side:Lt}),c=new ai,u=new ai,h=new ai,f=new ai,d=new ai;function m(z,$=a){let J=z instanceof ai?z.geometry():z,_e=new pt(J,$);return _e.receiveShadow=!0,e.add(_e),_e}let y=o2(),p=[],g=y.attributes.position;for(let z=0;z<g.count;z++)p.push(g.getX(z)*.155,g.getZ(z)*.155);y.setAttribute("uv",new $e(p,2));let x=new Uint8Array(16384*4);for(let z=0;z<16384;z++){let $=z%128,J=Pr(z/128),_e=193+Pr(30*Ss($,J)+31*oc(.15*$,.15*J));x.set([_e,_e,_e,255],4*z)}let v=new Hs(x,128,128);v.wrapS=v.wrapT=Vi,v.generateMipmaps=!0,v.magFilter=tn,v.minFilter=si,v.needsUpdate=!0;let b=a.clone();b.map=v,m(y,b);function M(z,$,J=0,_e=!1){if(!$.length)return;let V=a.clone();J&&(V.customProgramCacheKey=()=>"breeze"+J,V.onBeforeCompile=he=>{he.uniforms.breeze=s,he.vertexShader=`uniform float breeze;
`+he.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 root=instanceMatrix[3].xyz;
          float arc=sin(breeze*1.58+root.x*.44+root.z*.37)+.35*sin(breeze*3.06+root.z);
          transformed.x+=arc*max(0.,position.y)*WAVE;
          transformed.z+=arc*max(0.,position.y)*WAVE*.32;
        `.replaceAll("WAVE",J.toFixed(4)))});let X=new Tn(z.geometry(),V,$.length),ee=new At;$.forEach(([he,we,Te,O],Fe)=>{ee.rotation.y=Te,ee.scale.setScalar(we),ee.position.copy(he),ee.updateMatrix(),X.setMatrixAt(Fe,ee.matrix),X.setColorAt(Fe,ac(O))}),X.receiveShadow=!0,X.castShadow=_e,e.add(X)}let w=[],_=[],S=[],I=[[0,17,5],[41,0,5],[-41,0,5],[0,-38,5],[0,38,6],[54,-19,5],[-54,-19,5],[-14,-16,3],[15,-22,3],[0,10,4],[-34,-18,4],[34,18,4]];for(let[z,$]of[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5],[-10,21],[12,27]])I.push([z,$,1.66]);function R(z,$,J){return I.every(([_e,V,X])=>(z-_e)**2+($-V)**2>(X+J)**2)&&w.every(([_e,V,X])=>(z-_e)**2+($-V)**2>(X+J+.8)**2)}function N(z,$,J,_e=.36){function V(X,ee,he){let we=z+Gt(X)*ee,Te=$+wt(X)*ee*.89;_.push(we,sn(we,Te)+.04,Te),S.push(.018,.034,.021,he)}for(let X=0;X<8;X++)V(0,0,_e),V(X*Ir/4,J,0),V((X+1)*Ir/4,J,0)}function U(z,$,J){w.push([z,$,J]),N(z,$,J*1.87,.54)}function G(z,$){for(let J=0;J<3;J++){let _e=!1;for(let[V,X,ee]of w){let he=z-V,we=$-X,Te=ee+.36,O=he*he+we*we;if(O>=Te*Te)continue;let Fe=(Te+.005)/(s2(O)||1);z=V+(O?he*Fe:Te+.005),$=X+we*Fe,_e=!0}if(!_e)break}return[z,$]}function C(z,$,J,_e,V,X,ee,he=1){let Te=i(0,nn),O;for(let Fe=0;Fe<5;Fe++){let Re=[],ze=[0,.38,.74,.95,1][Fe];for(let ye=0;ye<7;ye++){let We=Te+ye*nn/7,se=[1.3,.96,.77,.48,.018][Fe]*J*(1+he*.16*Gt(ye*3+Te)),De=vt($,jt(se,We,_e*ze+he*_e*.026*Gt(ye*7.97)*ze));De.addScaledVector(ee,ze*ze),Re.push([De,Gn(V,X,ze*.97+.11*wt(ye*4+Te))])}O&&z.join(O,Re),O=Re}}for(let z=0;z<66;z++){let $=z*2.39996,J=i(95,151),_e=La((J-95)/60),V=Gn(7382696,11783893,_e),X=Gn(5279378,11321034,_e);C(d,jt(J,$,-8),i(6,18),i(15,38)+10*wt(9*$),V,X,jt(3,$))}m(d,new Ht({vertexColors:!0,side:Lt,fog:!1}));for(let z=0;z<20;z++){let $=z*2.39996,J=i(7,18),_e=43+J*Gt($),V=J*wt($),X=i(1.25,3.01);if(!R(_e,V,X*1.23)||mo(_e,V)<2.2||Uh(_e-45,Ms(V)-5.8)<X*1.23+2.75)continue;let ee=oi(_e,V,-1.95),he=i(5,14);U(_e,V,X*1.23),C(c,ee,X,he,8404528,16758612,jt(1.2,$));let we=vt(ee,jt(1.2,$,he-.5));C(c,we,X*.37,i(1,3),16175964,16772546,jt(.38,$))}function H(z,$,J,_e,V){let X=V?0:_e,ee=V?_e:0,he=oi(z-X,$-ee,-1.2),we=oi(z+X,$+ee,-1.2),Te=go(he.y,we.y)+J;U(he.x,he.z,1.72),U(we.x,we.z,1.72);let O=Re=>ot(z-X*Gt(Re),sc(Re<Ir/2?he.y:we.y,Te,wt(Re)),$-ee*Gt(Re)+.52*wt(Re)),Fe;for(let Re=0;Re<=26;Re++){let ze=Ir*Re/26,ye=O(ze),We=O(ze+.004).sub(O(ze-.004)).normalize(),se=ot(0,0,0).crossVectors(We,V?ot(1,0,0):ot(0,0,1)).normalize(),De=se.clone().cross(We),P=[];for(let T=0;T<10;T++){let K=T*nn/10+.31*ze,Me=(1.6-.99*wt(ze))*(1+.085*wt(K*4+.73*Re)+.047*Gt(Re*3.2)),be=ye.clone().addScaledVector(se,Me*Gt(K)).addScaledVector(De,Me*wt(K));P.push([be,Gn(V?8927528:4141860,V?16368497:9925699,.28+.31*wt(ze)+.18*Gt(4*K)+.11*wt(3.1*Re))])}if(Fe&&u.join(Fe,P),Fe=P,Re>=6&&Re<=20&&Re%2===0){u.tuft(ye,1.3,.62,1.35,2514234,V?12375888:9167227,6);let T=ye.clone().add(ot(.15,-i(.71,2.58),0));u.rod(ye,T,.062,.032,4487484,10672219,4),f.tuft(T,.12,.25,.12,16089916,16772225,5)}}}H(45,0,10.3,5.8,!0),H(0,-46,10.4,5.7,!1);function F(z,$,J,_e){if(!R(z,$,J*1.32))return;U(z,$,J*1.25);let V=oi(z,$,-.66),X=V;for(let ee=1;ee<=5;ee++){let he=vt(V,jt(J*.52,ee*1.08,1.68*ee*J));u.rod(X,he,(1.28-ee*.146)*J,(1.19-ee*.146)*J,3746110,_e?5589073:8537909,8),X=he}for(let ee=0;ee<6;ee++){let he=ee*2.39996+z,we=vt(V,jt(J*1.97,he));we.y=sn(we.x,we.z)-.24,u.rod(vt(V,ot(0,2.41*J,0)),we,.52*J,.11*J,6372909,4932391,5);let Te=vt(V,jt(2.06*J,he,J*(5.69+ee*.4))),O=vt(V,jt(3.17*J,he+.19,J*(7.11+.48*ee)));u.rod(vt(V,ot(0,(4.3+ee*.5)*J,0)),Te,.59*J,.32*J,4400694,6703417,5),u.rod(Te,O,.35*J,.09*J,6703417,9524533,5);let Fe=_e?1255769:7611982,Re=_e?ee%2?3648941:6065327:ee%2?16744310:16757372;u.tuft(O,3.06*J,1.97*J,3.06*J,Fe,Re,8,he),u.tuft(vt(O,jt(J*1.5,he,1.37*J)),2.22*J,1.34*J,2.05*J,Fe,Re,6,he);let ze=vt(O,ot(.14,-i(1.45,3.4)*J,.14));u.rod(O,ze,.053,.022,1461323,7974253,4),f.tuft(ze,.15,.35,.15,_e?511743:16740180,_e?12910580:16772502,5)}}for(let[z,$,J]of[[-34,8,1.52],[-39,-9,1.1],[-50,1,1.95],[-44,12,1.36],[-27,-5,1.24]])F(z,$,J,!0);for(let[z,$,J]of[[-9,-29,1.14],[9,-34,1.33],[13,-45,1.64],[-12,-43,1.49],[-5,-55,1.64]])F(z,$,J,!1);for(let z of[-1,1])for(let $=0;$<7;$++){let J=nn*$/7,_e=z*(54+Gt(J)*6.6),V=-19+wt(J)*6.6;if(!R(_e,V,1)||_e*z<52)continue;let X=oi(_e,V,-1.2),ee=i(3.41,5.07);U(_e,V,.81),C(c,X,1,ee,5002583,12824976,jt(.05,J)),f.tuft(vt(X,ot(0,ee+.13,0)),.26,.61,.26,z>0?16292642:1694437,16777147,5)}for(let z=0;z<8;z++){let $=nn*z/8+.16,J=Gt($)*11.26,_e=38+wt($)*9.7;if(!R(J,_e,2.02)||Ms(J)<3)continue;let V=oi(J,_e,-.32);U(J,_e,2.48),u.rod(vt(V,ot(0,-1.86,0)),vt(V,ot(0,.31,0)),1.87,1.96,4404005,7294519,12);let X=yp(38-_e,-J);u.rod(V,vt(V,ot(0,3.36,0)),1.85,1.75,8407085,14788185,12);for(let we=0;we<9;we++){let Te=vt(V,jt(1.83,X+Ir/9+we*nn/9,-.47));u.rod(Te,vt(Te,ot(0,3.93,0)),.1,.086,4927514,7950902,5)}for(let we=0;we<3;we++){let Te=2.72-.81*we,O=2.85+we*.67,Fe=we===1?z%2?954760:12208947:11428400;u.rod(vt(V,ot(0,O,0)),vt(V,ot(0,O+.92,0)),Te,go(.11,Te-1.18),Fe,16764519,14)}let ee=vt(V,jt(1.81,X,1.37));u.rod(vt(ee,ot(0,-1.31,0)),vt(ee,ot(0,.77,0)),.62,.54,2170660,6895399,8),u.tuft(vt(ee,ot(0,.72,0)),.69,.63,.69,4663082,6567213,8);let he=vt(V,ot(0,4.93,0));u.rod(he,vt(he,ot(0,1.77,0)),.12,.067,5846817,9656375),f.face(vt(he,ot(0,1.75,0)),vt(he,ot(1.62,1.17,0)),vt(he,ot(0,.81,0)),z%2?16740670:3464647),f.tuft(vt(ee,jt(.71,X,1)),.19,.35,.19,16745776,16772992,6)}function D(z,$,J,_e){let V=oi(z,$,-.1),X=vt(V,ot(.15*J,1.77*J,.07*J));u.rod(V,X,.098*J,.053*J,1067569,11979073,5);for(let ee=0;ee<8;ee++){let he=nn*ee/8;h.blade(V,jt(J*1.46,he,.45*J),.29*J,.58*J,870713,8637257),h.blade(X,jt(J*1.22,he,.25*J),.28*J,.31*J,_e,16763847),h.blade(X,jt(J*.83,he+.39,.59*J),.26*J,.12*J,16756277,_e)}f.tuft(vt(X,ot(0,.31*J,0)),.31*J,.29*J,.31*J,16750388,16773240,6),N(z,$,J*1.31)}for(let[z,$,J,_e]of[[0,-38,1.49,15880358],[-14,-16,.97,1231037],[15,-22,1.04,16156468]]){for(let V of[-1,1]){let X=z+V*3.28,ee=$-.92;w.every(([he,we,Te])=>Uh(X-he,ee-we)>Te+1.73)&&(U(X,ee,.63*J),D(X,ee,J,_e))}for(let V=0;V<6;V++){let X=z+(V%2?1:-1)*i(3.4,6),ee=$+i(-3.5,3.5),he=J*i(.37,.56);w.every(([we,Te,O])=>Uh(X-we,ee-Te)>O+he+1)&&D(X,ee,he,_e)}}let k=new ai,E=new ai,A=new ai,B=new ai,Z=new ai,ce=[],Y=[],fe=[],de=[],le=[],ie=ot(.52,2.54,.15),Se=ot(.67,4.49,0);k.rod(ot(0,-.41,0),ie,.34,.23,5978152,10775861,6),k.rod(ie,Se,.26,.18,8736811,11897160,6);for(let z=0;z<13;z++){let $=z*2.39996;k.blade(Se,jt(2.37-.056*z,$,.21*z-1.43),.47,1.01,1199158,z%3?10274886:5290596,5)}E.rod(ot(0,-.5,0),ot(0,4.7,0),.48,.29,5059114,9002298,7);for(let z=0;z<4;z++){let $=z*2.39996;E.tuft(jt(z===3?0:1.12,$,3.7+z*.69),1.93,1.85,1.92,1461318,z%2?10080086:6798681,6,$)}for(let z=0;z<7;z++){let $=z*2.39996;A.blade(ot(0,-.025,0),jt(.64-.068*z,$,.23+.084*z),.13,.14,2117680,z%2?12311379:7386961,2)}for(let z=0;z<5;z++){let $=nn*z/5;B.blade(ot(0,.28,0),jt(.25,$,.17),.12,.055,16753214,16774082,2)}B.rod(ot(0,-.05,0),ot(0,.35,0),.041,.038,1001259,11786050,3),Z.tuft(ot(0,.17,0),.76,.63,.57,4932935,13088659,5);for(let[z,$,J]of[[-7.6,11,1.14],[8.1,12,.89],[-12,4,1],[12,3,1.21],[-8,-9.4,1.29],[7,-10.7,1.12]])R(z,$,.49)&&(U(z,$,.45*J),ce.push([oi(z,$),J,i(0,nn),16777215]));for(let z=0;z<308;z++){let $=i(0,nn),J=i(19,69),_e=J*Gt($),V=J*wt($),X=i(.82,1.67);if(!R(_e,V,1.28*X)||mo(_e,V)<3.56||Ss(Pr(_e/6),Pr(V/6))<.19)continue;let ee=J<29||_e>22||V>33;U(_e,V,(ee?.53:.67)*X);let he=_e<-22?8965887:V<-23?16765865:_e>29?16764799:15990748;if((ee?ce:Y).push([oi(_e,V),X,i(0,nn),he]),ce.length+Y.length>=134)break}for(let z=0;z<337;z++){let $=i(0,nn),J=i(10,68),_e=J*Gt($),V=J*wt($);if(mo(_e,V)<1.82||!R(_e,V,.52))continue;let X=i(.45,1.49);for(let ee=0;ee<4;ee++){let he=_e+i(-.91,.91),we=V+i(-.88,.88),Te=he<-20?9168624:he>20?16757580:16777215;fe.push([oi(he,we),i(.41,.84)*X,i(0,nn),Te]),(ee===1||ee===2)&&de.push([oi(he,we),i(.74,1.65)*X,$,ee===1?16738648:16768375])}}for(let z=0;z<273;z++){let $=i(0,nn),J=z%3?i(8.1,11.66):i(14,66),_e=J*Gt($),V=J*wt($);if(mo(_e,V)<1.42||!R(_e,V,.3))continue;let X=i(.11,.53);le.push([oi(_e,V),X,i(0,nn),z%2?16773835:12762295]),N(_e,V,X*.94)}for(let z=0;z<580;z++){let $=i(0,nn),J=z<240?i(11.1,21):i(18,53),_e=Gt($)*J,V=wt($)*J;if(mo(_e,V)<1.51||!R(_e,V,.09))continue;let X=i(.27,.64);for(let ee=0;ee<3;ee++){let he=_e+i(-.37,.37),we=V+i(-.31,.31);fe.push([oi(he,we),X*i(.7,1.26),ee*2.4+$,ee===1?16770688:11399065])}z%3===1&&de.push([oi(_e,V),X*1.73,$,16759966])}M(k,ce,.019,!0),M(E,Y,.009,!0),M(A,fe,.14),M(B,de,.12),M(Z,le),m(c).castShadow=!0,m(u).castShadow=!0,m(h),m(f,l);let Ee=new St;Ee.setAttribute("position",new $e(_,3)),Ee.setAttribute("color",new $e(S,4)),m(Ee,new Ht({side:Lt,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));let te=new ai;for(let z=0;z<13;z++){let $=jt(i(16,49),i(0,nn),i(11,21));for(let J of[-1,1]){let _e=vt($,ot(.62*J,.32,.09));te.face($,_e,vt($,ot(0,.02,.31)),4478036,16771788,12437170),te.face(_e,vt($,ot(1.23*J,.21,.13)),vt(_e,ot(0,0,.17)),16774099)}}let ge=m(te,l);function oe(z,$=0,J=0){o.value=La(J),s.value=z,r.value=3*La($),ge.rotation.y=z*.083,ge.position.y=wt(z*.83)*.67}return{group:e,ground:sn,resolve:G,update:oe}}var{sin:je,cos:xt,atan2:lc,min:ws,max:yi,sqrt:l2,hypot:uc,PI:xo,exp:_o,abs:c2}=Math,_i=2*xo,vp=[[-315,-99],[128,156],[399,-94],[-405,80],[-139,-171],[382,110],[130,-180],[-415,-61],[-85,192]],tx=[[161,-72],[-219,135],[-26,-191]],yo=n=>ws(1,yi(0,n)),Fh=n=>yo(n)**2*(3-2*yo(n)),bp=(n,e)=>[e*xt(n),e*je(n)],cc=(n,e)=>uc(n.x-e.x,n.y-e.y),Bh=1.92;function Mp(n){let e=uc(n.x/572,n.y/237);e>1&&(n.x/=e,n.y/=e)}function Oh(n,e,t){return n+(e-n)*t}function u2(n){let e=n.createElement("canvas"),t=e.width=512,i=e.height=320,s=e.getContext("2d"),r=s.createImageData(t,i);for(let o=0;o<i;o++)for(let a=0;a<t;a++){let l=a*.056,c=o*.071,u=l+.63*je(1.52*c+.41*xt(2*l))+.39*je(.63*l-.72*c),h=c+.93*xt(.61*l+.54*je(c*2))+.41*xt(1.53*l-.36*c),f=c2(je(u*1.63)+xt(h*2.19)+.3*xt(2*u+h)),d=_o(-f*9)+.18*_o(-f*2),m=4*(o*t+a);r.data[m]=78,r.data[m+1]=237,r.data[m+2]=231,r.data[m+3]=ws(255,18+d*146+17*je(.65*u-h))}return s.putImageData(r,0,0),e}var Jn=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,nx=n=>!!n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&uc(n.x/572,n.y/237)<=1.000001&&Number.isFinite(n.angle),ix=({x:n,y:e,angle:t,cool:i,warn:s,dash:r})=>({x:n,y:e,angle:t,cool:i,warn:s,dash:r});function Sp(n){if(!n||!Number.isInteger(n.stage)||!Jn(n.stage,0,3)||!Jn(n.time,0,Number.MAX_SAFE_INTEGER)||!Number.isInteger(n.seed)||!Jn(n.seed,0,4294967295)||!nx(n.hero)||!Jn(n.hero.vx,-228,228)||!Jn(n.hero.vy,-228,228)||!Array.isArray(n.predators)||n.predators.length!==3)return!1;for(let t of n.predators)if(!nx(t)||!Jn(t.cool,-n.time,5)||!Jn(t.warn,0,.95)||!Jn(t.dash,0,.74)||t.warn&&t.dash)return!1;if(![n.boosted,n.spent,n.shield,n.loss,n.adapted,n.blocked].every(t=>typeof t=="boolean")||!Jn(n.mana,0,1)||!Jn(n.hurt,0,4.8)||!Jn(n.bloom,0,.74)||!Jn(n.burst,0,.46)||!Jn(n.seedFlash,0,1.92)||!Jn(n.split,0,Bh)||!Number.isInteger(n.mask)||!Jn(n.mask,0,(1<<ws(3,n.stage+1))-1)||n.shield&&!(n.mask&1<<n.stage)||!Array.isArray(n.history)||n.history.length>3||new Set(n.history).size!==n.history.length)return!1;for(let t of n.history)if(!Number.isInteger(t)||t<0||t>2)return!1;return n.split>0==(n.history.length===3)&&(n.stage<3||n.history.length===0)}function sx(n,e){let t=n.getContext("2d"),i=u2(n.ownerDocument||document),s={x:-130,y:20,vx:0,vy:0,angle:0},r=[[235,-5],[-270,92],[67,-167]].map(([V,X])=>({x:V,y:X,homeX:V,homeY:X,angle:xo,cool:2,warn:0,dash:0})),o=7362,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=Array.from({length:222},()=>{let V=_i*a(),X=l2(a());return[xt(V)*X*617,je(V)*X*273,1+a()*2.5,_i*a()]}),c=[],u=[],h=vp.map(([V,X])=>({x:V,y:X})),f={x:0,y:0},d=0,m=0,y=0,p=0,g=0,x=0,v=0,b=1,M=0,w=!1,_=!1,S=!1,I=!1,R=!1,N=!1,U=[];function G(){return{time:d,stage:m,mask:y,hurt:p,split:g,burst:x,bloom:v,mana:b,seedFlash:M,seed:o,boosted:w,spent:_,shield:S,loss:I,adapted:R,blocked:N,hero:{...s},history:[...U],predators:r.map(ix)}}if(Sp(e)){({time:d,stage:m,mask:y,hurt:p,split:g,burst:x,bloom:v,mana:b,seedFlash:M,seed:o,boosted:w,spent:_,shield:S,loss:I,adapted:R,blocked:N}=e);let{x:V,y:X,vx:ee,vy:he,angle:we}=e.hero;Object.assign(s,{x:V,y:X,vx:ee,vy:he,angle:we}),U.push(...e.history),r.forEach((Te,O)=>Object.assign(Te,ix(e.predators[O])))}let C,H,F,D,k,E;function A(){C=n.width||1,H=n.height||1,E=H>C*1.12,D=C*.5,k=H*(E?.458:.466),F=E?ws(C*.94/548,H*.568/1236):ws(C*.965/1236,H*.6/554)}function B(V,X,ee,he=1){for(let we=0;we<ee;we++){let Te=a()*_i,O=a()*114+28;c.push({x:V.x,y:V.y,vx:O*xt(Te),vy:O*je(Te),r:(2+a()*3)*he,life:.66+a()*.53,color:X})}}function Z(){for(let V of r)Object.assign(V,{x:V.homeX,y:V.homeY,warn:0,dash:0,cool:2.36})}function ce(){for(let X=0;X<3;X++){let ee=ws(2,m)*3+X,he=h[ee],we=.39*d+X*2.15;he.x=vp[ee][0]+19*xt(we)+6*xt(.8*d-X),he.y=vp[ee][1]+19*je(we)+6*je(.8*d-X)}let V=ws(m,2);f.x=tx[V][0]+9*xt(.61*d+V),f.y=tx[V][1]+9*je(.61*d+V)}function Y(V,X){d+=V,p=yi(0,p-V),M=yi(0,M-V),v=yi(0,v-V);for(let We=c.length-1;We>=0;We--){let se=c[We];se.x+=se.vx*V,se.y+=se.vy*V,se.vx*=_o(-V*2.31),se.vy*=_o(-V*2.31),(se.life-=V)<=0&&c.splice(We,1)}if(m===3)return;if(g>0){g=yi(0,g-V),g||(m++,U.length=0,b=1,S=!1,_=!1,u.length=0,p=0,R=!1,Z(),B(s,"#b5ffe8",22,1.2));return}ce();let ee=X.x||0,he=-(X.y||0),we=E?he:ee,Te=E?-ee:he,O=uc(we,Te);x=yi(0,x-V),(b>.38||!X.held&&!x&&b>.08)&&(_=!1),w=!!(X.held||x)&&O>.04&&!_,b=yo(b+V*(w?-.53:.19)),b||(_=!0);let Fe=(w?151:79)/yi(1,O),Re=we*Fe+12*je(.011*s.y+.42*d)+5*je(.013*s.x+.67*d),ze=Te*Fe+9*xt(.009*s.x-.47*d);s.vx=Oh(s.vx,Re,1-_o(-7.75*V)),s.vy=Oh(s.vy,ze,1-_o(-7.75*V)),s.x+=s.vx*V,s.y+=s.vy*V,Mp(s);let ye=lc(s.vy,s.vx)-s.angle;uc(s.vx,s.vy)>7&&(s.angle+=lc(je(ye),xt(ye))*(1-_o(-V*10))),(!u.length||d-u[0].birth>.036)&&(u.unshift({x:s.x,y:s.y,birth:d}),u.length>25&&u.pop()),!(y&1<<m)&&cc(s,f)<39&&(y|=1<<m,b=1,_=!1,S=!0,M=1.92,B(f,"#64caff",8));for(let We=0;We<3;We++){if(U.includes(We))continue;let se=h[m*3+We];if(!(cc(s,se)>39)&&(U.push(We),v=.74,b=ws(1,b+.34),B(se,"#ffdd77",7),U.length===3)){g=Bh,w=!1,x=0,s.vx=0,s.vy=0;return}}for(let We=0;We<=m;We++){let se=r[We];if(se.cool-=V,se.dash>0)se.x+=xt(se.angle)*252*V,se.y+=je(se.angle)*252*V,se.dash=yi(0,se.dash-V);else if(se.warn>0)se.warn=yi(0,se.warn-V),se.warn||(se.dash=.74,se.cool=4.6);else{let De=cc(s,se),P=se.cool<=0&&De<221&&p<=0,T=P?s.x:se.homeX+104*xt(d*.53+2.1*We),K=P?s.y:se.homeY+90*je(d*.53+2.1*We);se.angle=lc(K-se.y,T-se.x);let Me=P?44:34;se.x+=xt(se.angle)*Me*V,se.y+=je(se.angle)*Me*V,P&&De<169&&(se.warn=.95)}if(Mp(se),p<=0&&cc(se,s)<38){N=S,I=!S&&!R&&U.length>0,I&&(U.pop(),R=!0);let De=lc(s.y-se.y,s.x-se.x);se.x-=72*xt(De),se.y-=72*je(De),Mp(se),s.vx=228*xt(De),s.vy=228*je(De),se.cool=5,se.warn=se.dash=0,p=4.8,B(s,S?"#64d6ff":"#ff8c9b",19),S=!1,v=0}}}function fe(V){t.fillStyle=V,t.fill()}function de(V,X=1){t.strokeStyle=V,t.lineWidth=X,t.stroke()}function le(V,X,ee,he,we=ee,Te=0){t.beginPath(),t.ellipse(V,X,ee,we,Te,0,_i),fe(he)}function ie(V,X,ee,he,we=1,Te=ee,O=0){t.beginPath(),t.ellipse(V,X,ee,Te,O,0,_i),de(he,we)}function Se(V,X,ee,he,we){let Te=t.createRadialGradient(V,X,0,V,X,ee);Te.addColorStop(0,he),we&&Te.addColorStop(.39,we),Te.addColorStop(1,"rgba(0,0,0,0)"),le(V,X,ee,Te)}function Ee(V,X,ee,he){le(V,X,ee,he),ie(V,X,ee,"#8ce8e662",yi(.6,ee*.061)),le(V-ee*.37,X-ee*.54,ee*.26,"#f0ffffa8",ee*.11,-.49),le(V+ee*.45,X+ee*.58,ee*.1,"#c2fffb78")}function te(){let V=t.createRadialGradient(D*.88,k,.01,D,k,yi(C,H)*.78);V.addColorStop(0,"#087877"),V.addColorStop(.38,"#044151"),V.addColorStop(.75,"#012338"),V.addColorStop(1,"#011421"),t.fillStyle=V,t.fillRect(0,0,C,H),t.save(),t.globalCompositeOperation="screen",t.globalAlpha=.24,t.drawImage(i,-C*(.19+.066*je(d*.087)),-H*(.19+.07*xt(d*.093)),C*1.42,H*1.42),t.globalAlpha=.13,t.drawImage(i,-C*(.28+.05*je(d*.14)),-H*(.34+.13*je(d*.11)),C*1.9,H*1.9),t.globalAlpha=1,Se(C*.22,H*.18,C*.54,"#70f5dc31","#128a9e13"),t.restore()}function ge(){t.save(),t.scale(1,.423);let V=t.createRadialGradient(0,0,371,0,0,682);V.addColorStop(0,"#109d930a"),V.addColorStop(.59,"#0b918812"),V.addColorStop(.72,"#66edd32a"),V.addColorStop(.79,"#88fff536"),V.addColorStop(.81,"#113f593d"),V.addColorStop(1,"#00293100"),le(0,0,686,V);for(let X=0;X<5;X++){t.beginPath();for(let ee=0;ee<=156;ee++){let he=_i*ee/156,we=591+7*X+(2+X)*je(7*he+d*.76)+4*xt(9*he-d*.53+1.2*X);t.lineTo(we*xt(he),we*je(he))}de(X===1?"#90fbe875":"#94ffe524",X===1?2:1.5)}t.restore();for(let X=0;X<l.length;X++){let[ee,he,we,Te]=l[X],O=d*.37+Te,Fe=ee+19*xt(O)+8*je(O*1.83),Re=he+12*je(O);X<24?(t.globalAlpha=.36,Ee(Fe,Re,we*3.36,"#5cd8e73a"),t.globalAlpha=1):(t.globalAlpha=.22+.16*xt(O*2.7),le(Fe,Re,we,"#aeffef",we*.38,Te+.12*je(O)))}t.globalAlpha=1;for(let X=0;X<27;X++){let ee=X*2.39996+d*.004,he=653+47*je(8*X),we=he*xt(ee),Te=he*.43*je(ee);t.save(),t.translate(we,Te),t.rotate(lc(.43*xt(ee),-je(ee))),t.globalAlpha=.36,Se(0,0,49,"#2cf1cc56");for(let O=0;O<6;O++){let Fe=O*8.5-22,Re=3*je(.81*O+d+X);le(Fe,Re,4.4,"#51d89a8e",7.1),ie(Fe,Re,4.2,"#a9ffc963",1,7)}t.restore()}}function oe(V,X,ee){let he=d*2.41+ee,we=je(he)*.5+.5,Te=X?"#a1ecff":"#ffe58d",O=X?"#177dff":"#f98716";t.save(),t.translate(V.x,V.y),t.globalCompositeOperation="screen",Se(0,0,54+we*9,X?"#1986ffda":"#ffa625bd",X?"#307cff54":"#ffb72f60"),ie(0,0,22+we*4,X?"#a6e7ff87":"#ffd87573",1.22),t.restore(),t.save(),t.translate(V.x,V.y),t.rotate(.36*d+ee);let Fe=X?4:7;for(let Re=0;Re<Fe;Re++){let ze=_i*Re/Fe,ye=11.1+2*je(1.7*he+Re),[We,se]=bp(ze,ye);le(We,se,X?11:7.8,O,X?5.47:6.9,ze),ie(We,se,X?11:7.8,Te,1.37,X?5.47:6.9,ze),le(We-1,se-1,4.6,Te),le(We-2.1,se-2,1.98,"#ffffff")}le(0,0,8,Te),le(-1,-1,5.46,"#fffde0");for(let Re=0;Re<7;Re++){let[ze,ye]=bp(Re*2.39996+he*.19,28+4*je(he+Re));le(ze,ye,1.31+.6*xt(Re+he),Te)}t.restore()}function z(V,X){let ee=d*1.74+X*2.13;t.save(),t.translate(V.x,V.y),t.rotate(V.angle);let he=V.warn?1-V.warn/.95:0,we=V.dash?je(xo*V.dash/.74):0;Se(0,0,47+he*9,"#b6205c92","#df546432"),t.scale(1-.24*he+.26*we,1+.16*he-.14*we);for(let O=0;O<12;O++){let Fe=_i*O/12+ee*.16,Re=35.5+4.2*je(ee*2.8+3*O),ze=Re*xt(Fe)-9,ye=Re*je(Fe);t.beginPath(),t.moveTo(16*xt(Fe-.22),16*je(Fe-.22)),t.quadraticCurveTo(28*xt(Fe+.29),28*je(Fe+.29),ze,ye),t.quadraticCurveTo(22*xt(Fe+.29),22*je(Fe+.29),16*xt(Fe+.31),16*je(Fe+.31)),fe(O%2?"#cc205e":"#ff558d"),de("#ff98b3b3",1),le(ze,ye,2.58,"#ffb4c6")}let Te=t.createRadialGradient(-6,-6,1,0,0,24);Te.addColorStop(0,"#f9559e"),Te.addColorStop(.56,"#94154f"),Te.addColorStop(1,"#ff73a2"),le(0,0,23,Te,20),ie(0,0,23,"#ffe1f1",1.46,20);for(let O=0;O<8;O++){let Fe=_i*O/8-ee*.69;le(16*xt(Fe),13*je(Fe),2.25,"#ffadc2c8")}le(4,0,11,"#55103f",9),ie(4,0,11,V.warn?"#ffefbc":"#ff5e8c",2.8,9),le(8,0,4,V.warn?"#ffffff":"#ff63a7",6),t.restore()}function $(V,X,ee=!1){let he=d+X;t.save(),t.scale(V,V);let we=m===0?"#64ffcb":m===1?"#8bf6fc":"#79ffd2",Te=je(he*5.5),O=w?17:8,Fe=m?3:1;for(let se=0;se<Fe;se++){let De=se===0?0:se===1?-1:1,P=De?48:82;t.beginPath();for(let T=0;T<=24;T++){let K=T/24,Me=-26-K*P,be=je(he*O-K*8.42+X)*(1+K*12)+De*(11+13*K),Pe=4.3*(1-K)+.61;t.lineTo(Me,be-Pe)}for(let T=24;T>=0;T--){let K=T/24;t.lineTo(-26-K*P,je(he*O-K*8.42+X)*(1+K*12)+De*(11+13*K)+4.3*(1-K)+.61)}t.closePath(),fe(De?"#43e3d78f":"#4ef2d6e0"),de("#b8fff5be",1.24)}!ee&&v>0&&ie(0,0,43+(1-v/.74)*54,"#fff2b660",1.89),!ee&&S&&(ie(0,0,51+Te*2,"#71cdffc0",2.46,40),Se(0,0,79,"#025bfe40","#26a9ff34")),Se(0,0,72,p>3.8?"#ff4e8444":"#24fddb5c","#41dfb549");function Re(se,De=1){let P=1+.043*xt(3*se+2.92*he)+.059*je(2*se-he*3.28)+.019*je(se*7+d*4);return[De*P*(38*xt(se)+4),De*P*(27+3*xt(se))*je(se)]}for(let se=0;se<28;se++){let De=_i*se/28,[P,T]=Re(De),[K,Me]=Re(De+.14*je(7*he+se*.4),1.25+.065*Te);t.beginPath(),t.moveTo(P,T),t.quadraticCurveTo(Oh(P,K,.5)+1.8*je(he*4),Oh(T,Me,.5),K,Me),de("#a7ffea9c",1.13),m>1&&se%2===0&&le(K,Me,1.68,we)}let ze=t.createRadialGradient(3,-7,1,4,0,42);ze.addColorStop(0,"#48ddbe97"),ze.addColorStop(.64,"#107584c7"),ze.addColorStop(.92,"#7fffe2df"),ze.addColorStop(1,"#ffffff");for(let se=0;se<2;se++){t.beginPath();for(let De=0;De<=66;De++){let[P,T]=Re(De*_i/66,se?.87:1);t.lineTo(P,T)}t.closePath(),se||fe(ze),de(p>3.85?"#ffc3be":se?"#9cfffaa6":we,se?1.51:3)}for(let se=0;se<33;se++){let De=se*2.3999+he*.34,[P,T]=Re(De,.51+.22*je(se*1.92+d*.86));le(P,T,1.8+je(se*4+d),se%4?"#beffe1ae":"#fff5a8")}for(let se=0;se<5;se++){let De=se*_i/5+he*.58,[P,T]=Re(De,.655),K=De+je(he*2+se)*.42;le(P,T,6.1,"#104e62bf",3.38,K+xo/2),ie(P,T,6.1,"#83dfeb",1,3.38,K+xo/2);for(let Me=-1;Me<=1;Me++)le(P-2.83*Me*je(K),T+2.83*Me*xt(K),1.12,"#65ffcb")}let ye=4+2.71*je(he*2),We=2.83*xt(he*1.67);Ee(ye,We,13.07,"#132d5aea"),ie(ye,We,13.11,we,1.7);for(let se=0;se<3;se++){let De=_i*se/3+he,[P,T]=bp(De,6.16);le(ye+P,We+T,4.12,U.length>se?"#ffe68a":"#7fafaeba"),le(ye+P-1.24,We+T-1.12,1.59,"#ffffffc7")}t.beginPath(),t.ellipse(2,0,33,23,.04,3.85,5.28),de("#efffffc7",2.71),t.restore()}function J(){t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",te(),t.save(),t.translate(D,k),E&&t.rotate(xo/2),t.scale(F,F),t.lineCap=t.lineJoin="round",ge();for(let X of u){let ee=yo(1-(d-X.birth)/.89);le(X.x,X.y,(w?18:12)*ee,w?"#74ffe02f":"#89fede14")}if(!g&&m<3){for(let X=0;X<3;X++)U.includes(X)||oe(h[m*3+X],!1,X);y&1<<m||oe(f,!0,4)}if(m<3){t.globalAlpha=g?yo(g/Bh):1;for(let X=0;X<=m;X++)z(r[X],X);t.globalAlpha=1}for(let X of c)t.globalAlpha=yo(X.life),le(X.x,X.y,X.r*yo(X.life*2),X.color);t.globalAlpha=1,t.save(),t.translate(s.x,s.y),t.rotate(s.angle);let V=1+.074*m+.032*U.length+.12*v;if(g){let X=1-g/Bh,ee=Fh((X-.19)/.69),he=je(X*xo);Se(0,0,147*he+.05,"#edffdcce","#86ffe295"),t.save(),t.translate(0,18*ee),t.rotate(ee*.27),$(V*(1+.14*he),0),t.restore(),t.save(),t.globalAlpha=Fh(X/.34)*(1-Fh((X-.72)/.28)),t.translate(14*ee,-84*ee),t.rotate(-ee*.62),$(yi(.03,V*Fh(X/.54)*.93),1.48,!0),t.restore(),ie(0,0,38+120*ee,"#b8ffe36e",2.3)}else $(V,0);t.restore(),t.restore()}ce();function _e(V,X={}){A(),X.tap&&!_&&!g&&m<3&&(x=.46);let ee=ws(.12,yi(0,V));for(;ee>1e-7;){let ye=ws(.016666666666666666,ee);Y(ye,X),ee-=ye}ce(),J();let he=1/0,we=[0,0];if(m<3&&!g)for(let ye=0;ye<3;ye++){if(U.includes(ye))continue;let We=h[m*3+ye],se=cc(We,s);if(se>=he)continue;he=se;let De=(We.x-s.x)*F,P=(We.y-s.y)*F;we=E?[-P,De]:[De,P]}let Te=m===3,O=Te?"Ready for shore":["First light","The shallows","Open water"][m],Fe=Te?"Your first lineage is ready.":g?m===2?"Your young are ready for shore.":"Your cell is dividing.":p>3.3?I?"You lost a meal. Find another cluster.":N?"The blue plankton softened the sting.":R?"Your membrane has grown tougher.":"Your membrane is recovering.":M>0?"Blue plankton helps your family grow fins.":r.some((ye,We)=>We<=m&&ye.warn>0)?"The pink tendrils pull in. Swim aside.":_?"Drift for a moment to rest.":S?"Feed on the golden clusters.":d<6?"Swim to the golden clusters. Avoid pink tendrils.":"Golden clusters feed you. Blue plankton protects you.",Re=Te||g?"":U.length+" / 3 meals",ze=(y&1)+(y>>1&1)+(y>>2&1);return{title:O,hint:Fe,action:"Swim",progress:Re,aim:we,done:Te,gifts:ze,mask:y,meals:m*3+U.length}}return{step:_e,snapshot:G}}var{PI:Ii,sin:Un,cos:vo,abs:bo,atan2:hc,hypot:Ia,min:Dn,max:An,floor:wp,sqrt:h2,exp:Vn}=Math,Nr=2*Ii,es=n=>Dn(1,An(0,n)),un=n=>es(n)**2*(3-2*es(n)),rn=(n,e,t)=>n+(e-n)*t,Rn=[{name:"Orra",type:"Ocean world",x:-225,y:126,r:137,color:"#72f2ed",news:"Salt water has reached the delta."},{name:"Cinder",type:"Volcanic moon",x:-552,y:-532,r:78,color:"#ff9961",news:"The Long Tide follows this eclipse."},{name:"Halcyon",type:"Ringed giant",x:479,y:-435,r:162,color:"#ffdaa2",news:"The rings reveal the flood path."},{name:"Rime",type:"Ice moon",x:631,y:442,r:82,color:"#abceff",news:"The ice splits at the peak of the tide."}];function fc(n,e){let t=Math.imul(n,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/2147483648-1}function ax(n,e){let t=wp(n),i=wp(e),s=un(n-t),r=un(e-i);return rn(rn(fc(t,i),fc(t+1,i),s),rn(fc(t,i+1),fc(t+1,i+1),s),r)}function ji(n,e,t=4){let i=0,s=.65;for(let r=0;r<t;r++){i+=s*ax(n,e);let o=1.82*n-1.1*e+3.71;e=1.1*n+1.82*e+16.4,n=o,s*=.52}return i}function lx(n,e,t,i){let s=n.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d"),o=r.createImageData(e,t);for(let a=0;a<t;a++)for(let l=0;l<e;l++)i(o.data,4*(a*e+l),2*(l+.5)/e-1,2*(a+.5)/t-1);return r.putImageData(o,0,0),s}function f2(n){return lx(n,466,336,(e,t,i,s)=>{let r=i*2.12+.34*s,o=s*2.73+.63*i,a=ji(r*1.7,o*1.43),l=ji(r*3+a*1.32,o*3-a*.54,6),c=ji(r*9+l,o*9-l,3),u=s+.32*i+.18*a+.14*Un(r*2.11)-.18,h=Vn(-16*u*u),f=h*es(.38+l+.51*c)+.22*es(.46+.72*a),d=1-.68*un((-c-.22)*2.1)*h,m=un(.45-.75*i+a),y=Vn(-33*(u+.027*l)**2)*un(.2+1.4*l),p=Vn(-3*((i-.67)**2+(s+.34)**2));e[t]=5+f*d*(84-71*m)+89*y+46*p,e[t+1]=11+f*d*(32+110*m)+68*y+15*p,e[t+2]=30+f*d*(83+60*m)+84*y+31*p,e[t+3]=255})}function d2(n,e,t){let i=Math.round([412,212,392,206][e]*t),s=[[89,201,255],[255,96,36],[255,208,151],[176,219,255]][e];return lx(n,i,i,(r,o,a,l)=>{let c=a*a+l*l;if(c>=1)return;let u=h2(1-c),h=a*(1.34-.41*u),f=l*(1.34-.41*u),d=-.694*a-.53*l+.484*u,m=un((d+.071)*3.55),y=.115+.94*An(0,d)**.69+.092*m,p=ji(3*h+9.01*e,3*f-1.27),g=ji(9*h+.54*p,9*f-.91*p,4),x=ji(53*h,54*f,3),v,b,M,w=0;if(e===0){let I=ji(2.95*h+.46*g+1.65,2.7*f+.29*p-2.06,7)-.105,R=un(I*51+.45),N=un((I+.21)*5.7),U=un((bo(f+.13*h)+.12*p-.908)*11),G=un((I+.33*x-.34)*3.84),C=rn(0,1,es(.42+.28*p+.15*x));v=rn(5+16*N,59+41*p+83*G,R),b=rn(37+41*C+100*N,121+35*g+22*G,R),M=rn(92+53*C+55*N,70+33*g+44*G,R);let H=h-.26,F=f+.21,D=5.74*Vn(-17*(H*H+F*F)),k=H*vo(D)-F*Un(D)+.09*g,E=H*Un(D)+F*vo(D)+.14*p,A=ji(k*5.35,E*12.46,6),B=es(U+.84*un((A+.27*x-.13)*1.71)+.18*un((A+.19)*1.25));v=rn(v,246,B),b=rn(b,249,B),M=rn(M,237,B);let Z=Vn(-73*((a+.37)**2+(l+.26)**2))*(1-R)*(1-B);v+=119*Z,b+=97*Z,M+=83*Z,w=R*(1-m)*un((ax(h*147,f*147)+g-.69)*3.5)*(1-B)}else if(e===1){let I=bo(ji(5.6*h+.67*p,5.6*f+1.2*g,5)+.08*x),R=Vn(-I*23)*un((g+.47)*1.81),N=.39+.28*p+.23*g+.22*x;v=82+144*N,b=32+59*N,M=38+42*N,w=1.81*R+.53*Vn(-I*7)}else if(e===2){let I=l+.16*a,R=a-.24,N=(I-.21)*1.88,U=6.9*Vn(-23*(R*R+N*N)),G=(R*Un(U)+N*vo(U))/1.88+.21+.052*g+.024*x,C=ji(h*2+2,G*24,5),H=.5+.5*Un(G*36+1.71*C),F=.41+.21*Un(G*82)+.29*p+.23*C,D=un((H+.3*C-.42)*2);v=158+64*F+37*D,b=78+93*F+51*D,M=58+83*F+47*D;let k=un((Un(17*G+3.11)+C-.7)*2.16);v=rn(v,110,k),b=rn(b,171,k),M=rn(M,176,k)}else{let I=bo(ji(h*5+.32*p,f*6+.57*p,5)),R=es(.86+.36*p+.28*g+.27*x-.74*Vn(-I*28));v=31+204*R,b=87+161*R,M=164+90*R}let _=(1-u)**3*(.12+.81*m),S=.39*(1-m);r[o]=v*y+_*s[0]+255*w,r[o+1]=b*y+_*s[1]+132*w+9*S,r[o+2]=M*y+_*s[2]+19*w+37*S,r[o+3]=255*es((1-c)*i*.33)})}var zh=1.49,dc=4.85,$i=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,rx=n=>Number.isInteger(n)&&n>=0&&n<Rn.length,kh=n=>({x:n.x,y:n.y}),ox=n=>!!n&&$i(n.x,-946,946)&&$i(n.y,-862,812);function Tp(n){if(!n||!$i(n.time,0,Number.MAX_SAFE_INTEGER)||!ox(n.ship)||!$i(n.ship.vx,-200,200)||!$i(n.ship.vy,-200,200)||!Number.isFinite(n.ship.heading)||!n.camera||!$i(n.camera.x,-1024,1024)||!$i(n.camera.y,-1024,1024)||!$i(n.scan,0,zh)||!$i(n.landing,0,dc)||!$i(n.report,0,1.65)||!$i(n.buffer,0,.33)||!Array.isArray(n.known)||n.known.length>Rn.length||new Set(n.known).size!==n.known.length||!n.known.length&&n.report>0)return!1;for(let i of n.known)if(!rx(i))return!1;if(n.landing>0)return n.known.length===Rn.length&&n.target===-1&&n.scan===0&&n.buffer===0&&ox(n.approach);if(n.approach!==null||!rx(n.target)||n.known.includes(n.target))return!1;let e=Rn[n.target],t=Ia(e.x-n.ship.x,e.y-n.ship.y)-e.r;return t>=29-1e-6&&(!n.scan||t<=91&&n.buffer===0)}function cx(n,e){let t=n.getContext("2d"),i=n.ownerDocument||document,s=es(Dn(n.width,n.height)/666)*.41+.59,r=f2(i),o=Rn.map((te,ge)=>d2(i,ge,s)),a={x:0,y:0,vx:0,vy:0,heading:2.63},l={x:-68,y:39},c=[],u=new Set,h=72013,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,d=Array.from({length:700},()=>[f(),f(),f(),Nr*f()]),m=Array.from({length:245},()=>[f()*Nr,1.22+f()*.66,.26+.92*f()]),y,p,g,x,v,b,M=0,w=0,_=0,S=-1,I=0,R=0,N=0,U=null,G=!1;function C(){return{time:M,scan:w,landing:_,report:I,buffer:R,target:N,ship:{...a},camera:kh(l),known:[...u],approach:U&&kh(U)}}if(Tp(e)){({time:M,scan:w,landing:_,report:I,buffer:R,target:N}=e);let{x:te,y:ge,vx:oe,vy:z,heading:$}=e.ship;Object.assign(a,{x:te,y:ge,vx:oe,vy:z,heading:$}),Object.assign(l,kh(e.camera));for(let J of e.known)u.add(J),S=J;U=e.approach&&kh(e.approach),G=_>=dc}function H(){y=An(1,n.width),p=An(1,n.height),g=Dn(y/519,p/548),b=Dn(y/480,p/604),x=y*.5,v=p*.458}let F=te=>Ia(te.x-a.x,te.y-a.y)-te.r;function D(){let te=1/0,ge=-1;for(let oe=0;oe<4;oe++){let z=F(Rn[oe]);!u.has(oe)&&z<te&&(te=z,ge=oe)}return ge}function k(){U={x:a.x,y:a.y},_=.001}function E(te,ge){if(M+=te,R=An(0,R-te),I=An(0,I-te),_){_=Dn(dc,_+te);let Te=un(_/(dc-.41)),O=Rn[0],Fe=rn(U.x,O.x,Te),Re=rn(U.y,O.y-O.r*.71,Te);a.x=Fe+146*Un(Te*Ii),a.y=Re-221*Un(Te*Ii);let ze=Ii*vo(Te*Ii),We=hc(O.y-O.r*.71-U.y-221*ze,O.x-U.x+146*ze)-a.heading;a.heading+=hc(Un(We),vo(We))*(1-Vn(-te*5.61)),l.x=rn(l.x,a.x,1-Vn(-te*4)),l.y=rn(l.y,a.y+O.r*.28,1-Vn(-te*4)),G=_>=dc;return}if(w>0){w=An(0,w-te),w||(S=N,u.add(S),I=1.65,N=D(),R=0,N<0&&k());return}let oe=ge.x||0,z=-(ge.y||0),$=Ia(oe,z),_e=113*(.44+.56*un((F(Rn[N])-29)/104))/An(1,$);if(a.vx=rn(a.vx,_e*oe,1-Vn(-te*7.4)),a.vy=rn(a.vy,_e*z,1-Vn(-te*7.4)),$>.01){let Te=hc(z,oe)-a.heading;a.heading+=hc(Un(Te),vo(Te))*(1-Vn(-te*11))}a.x=An(-946,Dn(946,a.x+a.vx*te)),a.y=An(-862,Dn(812,a.y+a.vy*te));for(let[Te,O]of Rn.entries()){let Fe=Ia(a.x-O.x,a.y-O.y);if(Fe<O.r+29){let Re=(a.x-O.x)/An(.01,Fe),ze=(a.y-O.y)/An(.01,Fe);a.x=O.x+Re*(O.r+29),a.y=O.y+ze*(O.r+29);let ye=Dn(0,a.vx*Re+a.vy*ze);if(a.vx-=Re*ye,a.vy-=ze*ye,u.has(Te)&&ye<0){let We=a.vy*Re-a.vx*ze,se=Dn(-ye,An(0,72-bo(We)))*(We<0?-1:1);a.vx-=ze*se,a.vy+=Re*se}}}(!c.length||M-c[0].t>.045)&&(c.unshift({x:a.x,y:a.y,t:M}),c.length>23&&c.pop());let V=D();V!==N&&F(Rn[V])+19<F(Rn[N])&&(N=V);let X=Rn[N],ee=F(X),he=Dn(.36,101/(X.r+ee)),we=1-Vn(-te*4.31);l.x=rn(l.x,a.x+(X.x-a.x)*he,we),l.y=rn(l.y,a.y+(X.y-a.y)*he,we),ee<=91&&(R>0||ge.held)&&(R=0,w=zh,a.vx=a.vy=0)}function A(te,ge,oe,z,$=oe,J=0){t.fillStyle=z,t.beginPath(),t.ellipse(te,ge,oe,$,J,0,Nr),t.fill()}function B(te,ge,oe,z,$=1,J=0,_e=Nr){t.strokeStyle=z,t.lineWidth=$,t.beginPath(),t.arc(te,ge,oe,J,_e),t.stroke()}function Z(te,ge,oe,z){let $=t.createRadialGradient(te,ge,0,te,ge,oe);$.addColorStop(0,z+"d3"),$.addColorStop(.29,z+"58"),$.addColorStop(1,z+"00"),A(te,ge,oe,$)}function ce(te,ge){t.beginPath();for(let oe=0;oe<ge.length;oe+=2)t.lineTo(ge[oe],ge[oe+1]);t.closePath(),t.fillStyle=te,t.fill()}function Y(){t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.drawImage(r,(-.145-91e-6*l.x)*y,(-.149-91e-6*l.y)*p,y*1.3,p*1.3),t.globalCompositeOperation="screen";let te=z=>z-wp(z);for(let z=0;z<d.length;z++){let[$,J,_e,V]=d[z],X=.013+.109*_e**4,ee=te($-l.x*X*g/y)*y,he=te(J-l.y*X*g/p)*p,we=(.31+1.27*_e**3)*b,Te=z%5===0?"#ffcd99":z%4===0?"#85baff":"#e2faff";t.globalAlpha=.45+.39*Un(1.53*M+V),z%26===0&&(Z(ee,he,12*we,Te),A(ee,he,.56*we,Te,6*we),A(ee,he,5*we,Te,.57*we)),A(ee,he,we,Te)}let ge=y*(.84-57e-6*l.x),oe=p*(.23-69e-6*l.y);t.globalAlpha=.87,Z(ge,oe,172*b,"#e76c34"),Z(ge,oe,41*b,"#ffa94d"),A(ge,oe,46*b,"#ffb4706e",1.39*b),A(ge,oe,8.36*b,"#fff2b6"),A(ge,oe,7.4*b,"#fffef4"),t.globalAlpha=1,t.globalCompositeOperation="source-over"}function fe(te,ge){t.save(),t.rotate(-.21),t.scale(1,.274);for(let oe=0;oe<43;oe++){let z=(1.227+oe*.016)*te;if(oe>=24&&oe<27||oe===31||oe===6)continue;let $=oe<7?"#ffe3ac":oe>26?"#71d5dc":"#f5c49a";t.globalAlpha=.19+.59*fc(oe,191)**2,B(0,0,z,$,(oe===23?.024:.0164)*te,ge?0:Ii,ge?Ii:Nr)}t.globalAlpha=.64;for(let[oe,z,$]of m){let J=oe+M*.149/z;ge===Un(J)>0&&A(te*z*vo(J),te*z*Un(J),$,"#ffedce",$*2)}t.restore()}function de(te){let ge=Rn[te],oe=ge.r;t.save(),t.translate(ge.x,ge.y),te===2&&fe(oe,!1);let z=t.createRadialGradient(0,0,oe*.79,0,0,oe*1.38);if(z.addColorStop(0,ge.color+"bd"),z.addColorStop(.35,ge.color+"59"),z.addColorStop(.48,ge.color+"17"),z.addColorStop(1,ge.color+"00"),A(0,0,oe*1.38,z),t.drawImage(o[te],-oe,-oe,oe*2,oe*2),B(0,0,oe*.996,ge.color+"7a",1.63,Ii*.85,1.63*Ii),te===2&&fe(oe,!0),!_){let $=te===N,J=u.has(te),_e=F(ge)<=91,V=J?"#69f8cb":$?"#ffdb87":"#b4e8fb",X=oe+12+2.26*Un(M*1.9);$&&(t.setLineDash([1.3,5]),B(0,0,oe+91,_e?"#aaf9de9c":"#f5d79e6d",1.35),t.setLineDash([]));for(let ee=0;ee<4;ee++){let he=ee*Ii*.5+.47+($?M*.12:0);B(0,0,X,V,$?2.04:1.05,he,he+($?.53:.23))}if(J&&(A(0,-oe-16,10.8,"#071928"),B(0,-oe-16,11,V,1.6),t.beginPath(),t.moveTo(-5,-oe-16),t.lineTo(-1,-oe-12),t.lineTo(5,-oe-20),t.lineWidth=2,t.strokeStyle=V,t.stroke()),$&&w){let ee=1-w/zh;t.save(),t.beginPath(),t.arc(0,0,oe,0,Nr),t.clip();let he=rn(-oe,oe,ee),we=t.createLinearGradient(0,he-oe*.67,0,he);we.addColorStop(0,"#69fff000"),we.addColorStop(1,"#8ffff578"),t.fillStyle=we,t.fillRect(-oe,he-oe*.67,oe*2,oe*.67),t.fillStyle="#defffb",t.fillRect(-oe,he-1.5,2*oe,3);for(let Te=-3;Te<=3;Te++)t.beginPath(),t.ellipse(0,0,bo(Te)*oe*.277+.1,oe,.17,0,Nr),t.strokeStyle="#85fad746",t.lineWidth=.84,t.stroke();t.restore(),B(0,0,oe+7,"#acffda",3.6,-Ii/2,Nr*ee-Ii/2)}}t.restore()}function le(){if(t.save(),t.translate(a.x,a.y),w){let oe=1-w/zh;for(let z=0;z<3;z++){let $=(3*oe+z)/5;B(0,0,16+$*179,"#82ffc670",1.54)}}t.rotate(a.heading);let te=_?1:es(Ia(a.vx,a.vy)/90),ge=1.18+.034*Un(M*3.1);t.scale(ge,ge),Z(-11,0,37,"#29d6e3");for(let oe of[-1,1]){t.save(),t.scale(1,oe);let z=15+te*26+Un(M*27)*2;ce("#19bef075",[-9,4,-z,7,-9,10]),ce("#affffc",[-11,5,-z*.8,7,-11,8.8]),ce("#085069",[-16,1,12,1,-7,19,-18,21,-11,11]),ce("#dff7ea",[14,2,-9,18,-15,19,-6,7]),ce("#ef9c40",[8,3,-14,18,-6,8]),ce("#277888",[-11,5,8,6,-6,10,-15,10]),A(-11,7,4,"#99f9ff",1.59),A(-14,17,1.13,"#fff9d0"),t.restore()}ce("#4b87a0",[-12,-4,7,-6,25,0,7,6,-12,4]),ce("#fffbdd",[-6,-3,7,-5,25,0,2,0]),ce("#e99e49",[-8,-2,10,0,-8,3,-17,0]),A(7,0,7,"#09374f",3.56),A(9,-.9,3.6,"#69efe9",1.32),t.restore()}function ie(te,ge,oe){let z=te.x-a.x,$=te.y-a.y,J=Ia(z,$),_e=hc($,z),V=z/J,X=$/J,ee=Dn(V>0?(y*.88-ge)/V:(y*.12-ge)/V,X>0?(p*.691-oe)/X:(p*.228-oe)/X),he=Dn(An(66*b,ee),Dn(141*b,(J-te.r)*g*.62)),we=ge+V*he,Te=oe+X*he,O=F(te)<=91,Fe=O?"#81ffe0":"#ffdb8c";O||(t.save(),t.translate(we,Te),t.rotate(_e),t.scale(b,b),Z(0,0,20,"#ffc548"),ce(Fe,[-8,-8,10,0,-8,8,-4,0]),t.restore());let Re=O?"Scan "+te.name:te.name+" \xB7 "+Math.ceil((F(te)-91)*8)+" km",ze=An(10,14.3*b);t.font="600 "+ze+"px system-ui,sans-serif",t.textAlign="center",t.textBaseline="middle";let ye=t.measureText(Re).width+ze*1.46,We=An(ye*.5+6,Dn(y-ye*.5-6,we)),se=An(p*.208,Dn(p*.703,(O?oe:Te)+($<0?-1:1)*(O?51:28)*b));t.fillStyle="#051624d9",t.beginPath(),t.roundRect(We-ye/2,se-ze,ye,ze*2,ze*.88),t.fill(),t.fillStyle=Fe,t.fillText(Re,We,se)}function Se(){Y();let te=un((_-2.53)/2.25),ge=g*(1+te*3.81);if(t.save(),t.translate(x,v),t.scale(ge,ge),t.translate(-l.x,-l.y),t.lineCap="round",!_){for(let oe=1;oe<c.length;oe++){let z=c[oe],$=c[oe-1];t.globalAlpha=.49*es(1-(M-z.t)),t.strokeStyle="#6bfbe5",t.lineWidth=1.25+2.81*(1-oe/c.length),t.beginPath(),t.moveTo(z.x,z.y),t.lineTo($.x,$.y),t.stroke()}t.globalAlpha=1}for(let oe=0;oe<4;oe++){let z=Rn[oe],$=z.r*2.2;bo(z.x-l.x)<y/(2*ge)+$&&bo(z.y-l.y)<p*.64/ge+$&&de(oe)}_&&(t.globalAlpha=1-un((_-3.37)/.73)),le(),t.restore(),!w&&!_&&ie(Rn[N],x+(a.x-l.x)*g,v+(a.y-l.y)*g),_>3.31&&(t.fillStyle="rgba(189,246,239,"+un((_-3.31)/1.54)+")",t.fillRect(0,0,y,p))}function Ee(te,ge={}){H(),ge.tap&&!w&&!_&&(R=.33);let oe=Dn(.12,An(0,te));for(;oe>1e-7&&!G;){let V=Dn(oe,.016666666666666666);E(V,ge),oe-=V}Se();let z=Rn[N],$=!!z&&!w&&F(z)<=91,J=_?"Return to Orra":w?z.name:"Planetary survey",_e=_?_<1.71?Rn[S].news:"Survey complete \xB7 returning to the coast":w?"Reading "+z.name+" \xB7 "+z.type.toLowerCase():$?"In range \xB7 scan "+z.name+" now":I?Rn[S].news:ge.held?"Scan armed \xB7 fly into the ring around "+z.name:"Fly to "+z.name+" \xB7 tap or hold Scan inside the ring";return{title:J,hint:_e,progress:u.size+" / 4",action:"Scan",done:G,ready:$,aim:w||_?[0,0]:[(z.x-a.x)*g,(z.y-a.y)*g]}}return{step:Ee,snapshot:C}}var{PI:ns,sin:It,cos:dn,min:ux,max:Hh,sqrt:p2}=Math,Pi=2*ns,ht=(n=0,e=0,t=0)=>new Q(n,e,t),m2=ht(0,1,0),bt=(n,e,t,i)=>ht(n.x+e,n.y+t,n.z+i),Yt=(n,e,t,i=0)=>bt(n,e*dn(t),i,e*It(t)),ts=(n,e=1)=>new Ue(n).multiplyScalar(e),is=class{positions=[];colors=[];face(e,t,i,s,r=s,o=s){this.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,i.x,i.y,i.z);for(let a of[s,r,o]){let l=a.isColor?a:ts(a);this.colors.push(l.r,l.g,l.b)}}join(e,t,i=!0){for(let s=0;s<e.length-(i?0:1);s++){let r=(s+1)%e.length,[o,a]=e[s],[l,c]=e[r],[u,h]=t[r],[f,d]=t[s];o.equals(l)||this.face(o,f,l,a,d,c),u.equals(f)||this.face(l,f,u,c,d,h)}}pole(e,t,i,s,r,o=r,a=7,l=!1){let c=t.clone().sub(e).normalize(),u=ht().crossVectors(c.y**2>.96?ht(0,0,1):m2,c).normalize(),h=u.clone().cross(c),f=(m,y,p)=>Array.from({length:a},(g,x)=>{let v=Pi*x/a;return[m.clone().addScaledVector(u,y*dn(v)).addScaledVector(h,y*It(v)),ts(p,.89+.11*dn(x*2.4))]}),d=f(t,s,o);if(this.join(f(e,i,r),d),l)for(let m=0;m<a;m++)this.face(t,d[(m+1)%a][0],d[m][0],o)}bulb(e,t,i=10,s=0){let r;for(let[o,a,l]of t){let c=Array.from({length:i},(u,h)=>{let f=Pi*h/i,d=s?dn(f*s):0;return[Yt(e,a*(1+.07*d),f,o),ts(l,.97+.09*d)]});r&&this.join(r,c),r=c}}blade(e,t,i,s,r,o,a,l,c=0,u=5){let h;for(let f=0;f<=u;f++){let d=f/u,m=f===u?0:It(d*ns),y=t+c*d,p=r*m**.68,g=Yt(e,i*d,y,s*d+o*m),x=ts(a).lerp(ts(l),d*d*.46+d*.54),v=M=>Yt(g,M*p,y+ns/2,-p*(.36+M*c)),b=[[v(-1),ts(x,.66)],[g,ts(x,1.17)],[v(1),ts(x,.82)]];h&&this.join(h,b,!1),h=b}}geometry(){let e=new St;return e.setAttribute("position",new $e(this.positions,3)),e.setAttribute("color",new $e(this.colors,3)),e.computeVertexNormals(),e}};function g2(){let n=new is,e=new is,t=ht(0,-.085,0),i=ht(-.033,.225,.017),s=ht(.046,.558,-.014);n.pole(t,i,.054,.042,4864294,7885111,7),n.pole(i,s,.043,.021,7950644,7569721,6);function r(o,a,l,c,u){let h=Yt(o,l,a,c);n.pole(o,h,.017,.006,4412203,8884799,5);for(let f=-1;f<=1;f+=2){let d=o.clone().lerp(h,f<0?.58:.72);n.blade(d,a+f*.83,.225,.035+.052*It(u),.071,.071,2181939,f>0?8760144:7381589,f*.17,4)}n.blade(h,a,.183,.05+.083*dn(u*4),.063,.05,4158522,12044132,-.17,4)}for(let o=0;o<8;o++){let a=2.39996*o,l=t.clone().lerp(i,.58+.14*It(a));o%2===0&&(n.pole(l,Yt(t,.124,a),.028,.023,5914406,7950903,5),n.blade(l,a,.273,.075,.081,.069,1525292,7509578,.12,4)),r(i,a,.31+.053*dn(3*a),.106+.09*It(5*a),o)}for(let o=0;o<3;o++){let a=o*Pi/3+.18,l=i.clone().lerp(s,.21+o*.24),c=Yt(l,.19,a+.14,.19),u=Yt(c,.116,a,.175);n.pole(l,c,.028,.018,7424052,6845233,6),n.pole(c,u,.019,.009,5927465,8488497,5),r(c,a+1.24,.19,.095,o+5),n.blade(u,a+2.15,.212,.074,.069,.066,3695152,10272074,.2),n.blade(u,a-1.4,.161,.097,.053,.042,4221746,12110179,-.27);for(let h=0;h<3;h++){let f=a+(h-1)*1.55,d=.092+.013*dn(o*2+h),m=Yt(u,h===1?.219:.155,f,-.044-.024*h-.019*dn(o+h)),y=bt(m,0,-d*.95,0);n.pole(u,m,.009,.006,7373609,7635257,4);let p=(o+h)%3,g=[10958107,10566420,11554581][p],x=[15291940,16087830,16750116][p],v=[16750376,16757550,16763475][p];e.bulb(y,[[-1.09*d,0,g],[-.67*d,.74*d,g],[-.18*d,d,x],[.48*d,.94*d,v],[.91*d,.58*d,v],[.98*d,0,x]],10,5);for(let b=0;b<4;b++){let M=b*ns/2+f;e.face(Yt(m,.022,M-.88,.005),Yt(m,.022,M+.88,.005),Yt(m,d*.69,M,-d*.12),5073192,5793841,8425772)}}}return r(s,2.31,.13,.264,14),r(s,.56,.095,.206,15),{bush:n,fruit:e}}function x2(n){let e=new is,[t,i,s]=[[1131388,2287824,12320754],[10167874,16748067,16772501],[6627975,16730524,16768502]][n],r=ts(i,1.57);for(let o=0;o<11;o++){let a=o*Pi/11;e.blade(ht(),a,1.05+.13*It(3*a),.13+.12*dn(5*a),.29,.16,t,r,.18,7),e.blade(ht(0,.036,0),a+.26,.78,.42+.16*It(a*4),.204,.028,r,s,-.12,6),e.blade(ht(0,.058,0),a,.48,.63+.078*dn(6*a),.139,-.029,t,r,.092);let l=Yt(ht(),.32,a,.67+.085*It(4*a));e.pole(ht(0,.15,0),l,.013,.019,15033893,16767561,4),e.bulb(l,[[-.065,0,15705378],[0,.044,16764206],[.06,0,16775813]],6)}return e.bulb(ht(),[[.05,0,t],[.29,.27,r],[.51,.19,16747799],[.69,.143,ts(16760099,2)],[.86,0,ts(16776621,2)]],12,6),e}function _2(){let n=new is,e=ht(),t=ht(0,0,.097),i=ht(.222,.035,.159),s=ht(.149,.02,-.129),r=ht(.137,.036,.189),o=ht(.176,.027,.003),a=ht(.152,.03,.091);return n.face(e,t,r,15100213,16758339,16775852),n.face(e,r,o,16744757,16777162,16772485),n.face(r,i,o,16580592,5701605,16774050),n.face(e,o,s,15106396,16774050,4390890),n.face(e,s,ht(.043,0,-.087),16768360,6881279,16773792),n.face(bt(a,.027,.005,0),bt(a,-.024,.005,.03),bt(a,-.01,.005,-.037),3625088),n.pole(ht(.007,0,-.074),t,.011,.016,6699081,16755788,4),n.pole(t,ht(.041,.044,.154),.004,.001,16768132,16777215,3),n}function y2(){let n=new is,e=ht();for(let t=0;t<13;t++){let i=t*2.39996,s=.166*p2(t/12),r=Yt(e,s*1.17,i,-.13),o=Yt(e,s,i,.76),a=Yt(e,s*2.16+.04,i,1.38+.32*It(i*3+.2));n.pole(r,o,.062,.054,9394209,16763990,6),n.pole(o,a,.054,.033,12681783,16770450,6,!0),n.blade(o,i,s*2.6+.18,.37,.061,.13,8750127,16373616,.26),t%3===0&&n.bulb(a,[[-.13,.044,11552290],[.045,.065,16421937],[.19,0,16771969]],6)}for(let t of[.26,.77]){n.pole(ht(0,t-.08,0),ht(0,t+.08,0),.259,.25,1132124,3786690,12);for(let i of[-.065,.06])n.pole(ht(0,t+i-.012,0),ht(0,t+i+.015,0),.263,.263,15713885,16772012,12)}return n}function v2(n,e,t,i,s){let r=new is,o=new is,a=ht(),l=ht(0,i,0),c=s?1144972:11288112,u=s?6483921:16756555,h=6895651,f=12153145,d=15973729,m=(g,x)=>Yt(a,1.52-.44*x,g*ns/2+ns/4,i*x),y=(g,x,v,b=h,M=v)=>r.pole(g,x,v,M,b,f,6,!0);for(let g=0;g<4;g++){let x=g*ns/2+ns/4,v=m(g,0);v.y=n(e+v.x,t+v.z)-n(e,t)-.18,y(v,m(g,1),.19,h,.124),r.pole(v,bt(v,0,.56,0),.265,.239,4208698,9790281,8,!0);for(let b=0;b<2;b++){let M=.21+b*.39,w=M+.34;y(m(g,M),m(g+1,w),.073),y(m(g,w),m(g+1,M),.073),y(m(g,M),m(g+1,M),.091);let _=m(g,M);r.pole(bt(_,0,-.071,0),bt(_,0,.074,0),.219,.21,c,u,7)}y(m(g,.68),Yt(l,1.69,x,-.12),.096)}for(let g of[-1,1])y(ht(g*.32,.12,-1.18),bt(l,g*.32,.53,-1.31),.05);for(let g=.25;g<i;g+=.38){let x=-1.18-.13*g/i;y(ht(-.36,g,x),ht(.36,g,x),.044,f)}r.pole(bt(l,0,-.46,0),bt(l,0,-.15,0),1.24,1.79,h,f,12),r.pole(bt(l,0,-.16,0),l,1.82,1.82,c,d,12,!0);for(let g=0;g<12;g++){let x=Pi*g/12,v=Pi*(g+1)/12,b=Yt(l,1.68,x);y(b,bt(b,0,.78,0),.051),y(bt(b,0,.69,0),Yt(l,1.68,v,.69),.05,f),!(g===8||g===9)&&r.face(Yt(l,1.83,x,-.13),Yt(l,1.83,v,-.13),Yt(l,1.93,(x+v)*.5,-.73),c,c,u)}let p;if(s){r.pole(l,bt(l,0,1.94,0),1.11,.83,h,f,10,!0),r.pole(bt(l,0,1.81,0),bt(l,0,2.97,0),1.45,.18,c,u,10,!0),y(bt(l,0,2.22,0),bt(l,0,3.44,0),.092),p=bt(l,0,1.51,-2.18),r.pole(bt(l,0,1.51,0),p,.18,.19,h,d,8,!0);for(let x of[-1,1])y(bt(l,x*.65,.12,-1.11),bt(p,0,-.04,.34),.074);let g=(x,v,b=0)=>ht(x*dn(v),x*It(v),b);for(let x=0;x<5;x++){let v=Pi*x/5;o.pole(a,g(2.12,v),.071,.035,h,d,6,!0);let b=g(.46,v),M=g(2.05,v),w=g(1.93,v+.38,.11),_=g(.75,v+.23,.08);o.face(b,M,_,c,u,1402256),o.face(_,M,w,1402256,u,16772275),o.face(M,g(2.18,v+.18,.042),w,16766308)}o.pole(ht(0,0,-.21),ht(0,0,.18),.231,.28,d,c,10,!0),o.pole(ht(0,0,-.248),ht(0,0,-.2),.167,.188,u,d,10,!0)}else{r.pole(l,bt(l,0,.54,0),1.1,.75,h,d,10,!0);for(let x=0;x<6;x++){let v=Yt(l,1.08,Pi*x/6);y(v,bt(v,0,2.64,0),.09,h,.064)}p=bt(l,0,1.43,0),o.bulb(a,[[-.89,0,c],[-.56,.54,15954968],[.21,.68,16765501],[.65,.31,16773783],[.89,0,16777215]],12,6);for(let x=0;x<6;x++){let v=Pi*x/6;o.pole(Yt(a,.59,v,-.49),Yt(a,.72,v,.26),.026,.022,d,16776159,5)}for(let x=0;x<2;x++){let v=bt(l,0,2.34+x*.71,0);r.pole(bt(v,0,-.09,0),v,1.83-.5*x,1.94-.5*x,h,d,12),r.pole(v,bt(v,0,.99,0),1.94-.5*x,.63-.49*x,c,u,12,!0)}let g=bt(l,0,5.32,0);y(bt(l,0,3.73,0),g,.072),r.face(g,bt(g,-1.46,-.41,.27),bt(g,0,-.89,0),d,2606773,1468032)}return{frame:r,moving:o,hub:p}}function hx(n,e){let t=[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5]],i=[[-14,-16,1],[15,-22,1.1],[0,-38,1.36]],s=[[-10,21],[12,27]],r=new Kt;r.name="Sunfruit and lantern groves",n.add(r);let o=new Pn({vertexColors:!0,side:Lt}),a=new Ht({vertexColors:!0,side:Lt}),l=(E,A,B=0)=>ht(E,e(E,A)+B,A),c=new At;function u(E,A,B=o,Z=0){let ce=E.geometry(),Y=Z?new Tn(ce,B,Z):new pt(ce,B);return Y.name=A,Z&&(Y.instanceMatrix.setUsage(Ki),Y.frustumCulled=!1),Y.receiveShadow=B===o,r.add(Y),Y}function h(E,A,B,Z,ce,Y,fe,de,le,ie=le,Se=le){c.position.set(B,Z,ce),c.rotation.set(Y,fe,de,"YXZ"),c.scale.set(le,ie,Se),c.updateMatrix(),E.setMatrixAt(A,c.matrix)}let f=new is,d=[],m=[];function y(E,A,B){let Z=(ce,Y,fe)=>{d.push(ce,e(ce,Y)+.034,Y),m.push(.012,.029,.015,fe)};for(let ce=0;ce<12;ce++){Z(E,A,.57);for(let Y of[ce*Pi/12,(ce+1)*Pi/12])Z(E+B*dn(Y),A+B*.94*It(Y),0)}}function p(E,A,B,Z){let ce=l(E,A,.035);for(let Y=0;Y<12;Y++){let fe=B+Y*2.39996,de=Y>=7,le=(de?.32:.61)*Z*(1+.22*It(fe*5)),ie=(de?.39:.145)*Z+.065*It(fe*3),Se=Hh(ie,e(E+le*dn(fe),A+le*It(fe))-ce.y+.09);f.blade(ce,fe,le,Se,(de?.096:.142)*Z,.143*Z,de?1332277:933428,de?12245328:Y%2?4632679:10142775,.12*dn(fe),4)}y(E,A,.75*Z)}let g=g2(),x=u(g.bush,"Sunfruit shrubs",o,t.length),v=u(g.fruit,"Ripe sunfruit",o,t.length),b={value:0},M=o.clone();M.onBeforeCompile=E=>{E.uniforms.stemTime=b,E.vertexShader=`uniform float stemTime;
`+E.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      float t=stemTime*1.48+dot(origin.xz,vec2(.38,.27));
      float breeze=sin(t)+.35*sin(1.92*t+origin.x);
      float lift=max(0.,position.y);
      transformed.x+=.034*lift*lift*breeze;
      transformed.z+=.012*lift*breeze;
      transformed.y+=.035*lift*length(position.xz)*sin(3.13*t+position.x*6.+position.z*4.);
    `)},x.material=v.material=M;let w=t.map(([E,A],B)=>{let Z=1.07+.078*It(B*2.74+1),ce=l(E,A);return y(E,A,.77*Z),{point:ce,size:Z,yaw:B*2.39996,spent:!1,flex:0}}),_=i.map(([E,A,B],Z)=>{p(E,A,Z,1.92*B);let ce=l(E,A,-.12),Y=bt(ce,-.12*B,.79*B,.085*B),fe=bt(ce,0,1.78*B,0);f.pole(ce,Y,.128*B,.083*B,1922100,6792005),f.pole(Y,bt(fe,0,.095,0),.087*B,.13*B,6792005,8566598);for(let le=0;le<6;le++)f.blade(Y,le*Pi/6,.89*B,.49*B,.162*B,.14*B,1268799,8243578,.25);let de=u(x2(Z),"Star blossom "+(Z+1));return de.position.copy(fe),{petals:de,top:fe,s:B,open:0}});u(f,"Star blossom foliage");let S=[];function I(E,A,B,Z){let ce=m.length;y(E,A,B),S.push({start:ce,end:m.length,active:Z,shown:!0})}s.forEach(([E,A],B)=>I(E,A,.84,Z=>(Z.wood??0)===B));for(let E=0;E<2;E++){let A=E?3.1:-3.1;I(A,38,2.62,B=>B.towers>E);for(let B=0;B<4;B++){let Z=B*ns/2+ns/4;I(A+1.52*dn(Z),38+1.52*It(Z),.74,ce=>ce.towers>E)}}let R=new St;R.setAttribute("position",new $e(d,3)),R.setAttribute("color",new $e(m,4));let N=new pt(R,new Ht({transparent:!0,depthWrite:!1,vertexColors:!0,side:Lt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));N.name="Plant contact shadows",r.add(N);let U=u(_2(),"Lantern moths",a,30),G=new is;G.bulb(ht(),[[-1,0,11699531],[0,.74,15121525],[1,0,15654321]],5);let C=u(G,"Golden pollen",o,36),H=u(y2(),"Gathering bundle"),F=[-3.1,3.1].map((E,A)=>{let Z=l(E,38),ce=v2(e,E,38,6.81-Z.y,!!A),Y=u(ce.frame,A?"Tide mill":"Lantern tower");Y.position.copy(Z),Y.castShadow=!0;let fe=u(ce.moving,A?"Woven rotor":"Lantern",A?o:a);return Y.add(fe),fe.position.copy(ce.hub),{tower:Y,rotor:fe,height:0}}),D;function k(E,A={}){let B=D===void 0?1/0:Hh(0,ux(.15,E-D));D=E;let Z=3*(A.tide||0),ce=0,Y=0,fe=0;for(let ie=0;ie<w.length;ie++){let Se=w[ie],{point:Ee,size:te,yaw:ge}=Se,oe=!!A.eaten?.includes(ie);oe&&!Se.spent&&(Se.flex=1),Se.spent=oe,Se.flex*=Math.exp(-5.8*B);let z=Se.flex*.078*It((1-Se.flex)*10);h(x,ie,Ee.x,Ee.y,Ee.z,z,ge,-z*.57,te),oe||h(v,Y++,Ee.x,Ee.y,Ee.z,z,ge,-z*.57,te)}b.value=E,x.instanceMatrix.needsUpdate=!0;for(let ie=0;ie<_.length;ie++){let Se=_[ie],{petals:Ee,top:te,s:ge}=Se,oe=A.star>ie;Se.open+=(Number(oe)-Se.open)*(1-Math.exp(-B*3.2));let z=Se.open,$=ge*(.98+.33*z+.021*It(2*E+ie));Ee.scale.set($,ge*(1.31-.19*z),$),Ee.rotation.set(.19+.07*It(E*1.33+ie),ie*1.13+.32*z,.063*dn(E*1.51+ie));for(let J=0;J<5;J++){let _e=J*2.4+ie*.85,V=E*(.73+.054*J)+_e,X=ge*(1.13+.34*z+.28*It(2.43*V)),ee=te.x+dn(V)*X,he=te.z+It(V)*X,we=Hh(Z,te.y)+ge*(1.14+.22*It(V*4.7)+.14*J)+.052*It(13*V),Te=.17+.93*It(E*(24+1.2*J)+_e),O=.72+.12*It(_e)+.18*z;for(let Fe=-1;Fe<=1;Fe+=2)h(U,fe++,ee,we,he,.14*dn(3*V),-V,Fe*Te,O*Fe,O,O)}if(z>.003)for(let J=0;J<12;J++){let _e=(E*.31+J*.412)%1,V=E*.84+J*2.4,X=ge*(.23+.28*_e);h(C,ce++,te.x+X*dn(V)+1.76*_e,te.y+ge*(.72+.63*_e+.19*It(V*2)),te.z+X*It(V)+.61*_e,V,E,0,.026*z*It(ns*_e))}}let de=s[A.wood??0];if(H.visible=!!de,de){let[ie,Se]=de,Ee=e(ie,Se);H.position.set(ie,Ee,Se),H.rotation.set(.037*dn(2*E),.31,.079+.035*It(2.1*E))}for(let ie=0;ie<2;ie++){let Se=F[ie],{tower:Ee,rotor:te}=Se,ge=A.towers>ie;Se.height=ge?ux(1,Se.height+B*1.2):0;let oe=Se.height;Ee.visible=ge,Ee.scale.y=Hh(.001,oe*oe*(3-2*oe)),ie?te.rotation.z=E*.61:(te.rotation.y=E*.57,te.scale.setScalar(1+.049*It(E*3.77)+.018*It(E*7.31)))}let le=R.attributes.color;for(let ie of S){let Se=ie.active(A);if(ie.shown!==Se){ie.shown=Se;for(let Ee=ie.start+3;Ee<ie.end;Ee+=4)le.array[Ee]=Se?m[Ee]:0;le.needsUpdate=!0}}v.count=Y,U.count=fe,C.count=ce,v.instanceMatrix.needsUpdate=U.instanceMatrix.needsUpdate=C.instanceMatrix.needsUpdate=!0}return k(0),D=void 0,{update:k,fruit:t,group:r}}var pn=Math.PI,ss=2*pn,{sin:Qe,cos:en,abs:nr,min:Dr,max:ir}=Math,ne=(n=0,e=0,t=0)=>new Q(n,e,t),b2=ne(0,1,0),WE=ne(0,0,1),li=(n,e=0,t=1)=>Dr(t,ir(e,n)),Ts=(n,e)=>1-Math.exp(-e*n),Mo=n=>li(n)**2*(3-2*li(n)),Pa=(n,e,t)=>n+Math.atan2(Qe(e-n),en(e-n))*t,ci=(n,e=ne())=>{let t=new Kt;return t.position.copy(e),n.add(t),t};function Da(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function M2(){let n=[],e=[];for(let i=0;i<=9;i++){let s=i/9,r=.018+Qe(pn*s)**.74;for(let o=-1;o<=1;o++)n.push(o*r,s,.19*nr(o)*r+.3*s*s-Qe(pn*s)*.13);if(i<9)for(let o=0;o<2;o++){let a=3*i+o;e.push(a,a+1,a+3,a+3,a+1,a+4)}}let t=new St;return t.setAttribute("position",new $e(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function S2(){let n={egg:new Er(1,12,8),chip:new Tr(1,0),crown:new Tr(1,1),stem:new Xi(1,1,1,7),taper:new Xi(.33,1,1,7),spike:new Xi(.015,1,1,8),leaf:M2()},e=new Pn({side:Lt}),t=new Ht({side:Lt});return function(s,r=!1){let o={};function a(h,f,d,m,y=0,p=0,g=0){let x=y?.isQuaternion?y:new an().setFromEuler(new gi(y,p,g,"YXZ")),v=typeof m=="number"?ne(m,m,m):m,b=[new tt().compose(d,x,v),new Ue(f)];(o[h]??=[]).push(b)}function l(h,f,d,m,y="stem"){let p=d.clone().sub(f);p.lengthSq()<1e-7||a(y,h,f.clone().lerp(d,.5),ne(m,p.length(),m),new an().setFromUnitVectors(b2,p.normalize()))}function c(h,f,d,m,y,p){a("leaf",h,f,ne(p,y,p),m,d)}function u(){for(let[h,f]of Object.entries(o)){if(!f.length)continue;let d=new Tn(n[h],r?t:e,f.length);for(let m=0;m<f.length;m++)d.setMatrixAt(m,f[m][0]),d.setColorAt(m,f[m][1]);s.add(d),f.length=0}}return{add:a,rod:l,leaf:c,flush:u}}}function Ip(n,e,t,i,s,r,o){n.background=new Ue(i),n.fog=new _l(i,r,o);let a=new Er(1,28,22),l=[],c=a.getAttribute("position"),u=new Ue(t),h=new Ue(s),f=new Ue(i);for(let m=0;m<c.count;m++){let y=c.getY(m),p=f.clone().lerp(y>0?u:h,li(nr(y)*1.62)**.74);l.push(p.r,p.g,p.b)}a.setAttribute("color",new $e(l,3));let d=new pt(a,new Ht({side:yn,vertexColors:!0,fog:!1,depthWrite:!1}));return d.scale.setScalar(Dr(e.far*.83,ir(90,o*1.4))),d.renderOrder=-10,n.add(d),()=>d.position.copy(e.position)}function Pp(n,e,t,i,s,r,o,a=0,l=0){n.update(e,t,i,s),n.root.position.copy(r),n.root.rotation.set(a,o,l,"YXZ")}function Np(n){let e=Math.tan((n.fov||54)*pn/360);return li(.51/e*ir(1,1.04/n.aspect),.88,1.94)}function Dp(n,e=0){function t(i,s,r){return e=r&&s.held?e+i:0,!r||!s.tap&&e<n?!1:(e=0,!0)}return t.elapsed=()=>e,t}function Up(n,e,t){return{title:n,hint:e,progress:"Complete",action:"Done",returning:!0,done:t}}function Na(n,e,t,i,s,r){for(let o=0;o<s;o++)n.leaf(i[o%i.length],e,ss*o/s,r+.14*Qe(o*2.4),t,t*.27)}function Fp(n,e,t,i,s,r,o){let a=ci(n,t),l=e(a,!0),c=Da(o);for(let u=0;u<s;u++){let h=ne(c()-.5,c()-.5,c()-.5).multiply(i);l.add("chip",r,h,.014+c()*.032)}return l.flush(),u=>{a.position.y=t.y+.74*Qe(u*.54),a.rotation.y=.043*u}}function mx(n,e,t){let i=ci(n),s=e(i,!0);for(let a=0;a<24;a++){let l=a*ss/24;s.add("chip",a%3?t:16775631,ne(Qe(l),.17*Qe(5*l),en(l)),ne(.035,.052,.035),0,l)}s.flush();let r=2,o=0;return i.visible=!1,{elapsed(){return i.visible?r:null},start(a,l=0){r=0,o=a.y,i.position.copy(a),i.visible=!0,this.update(l)},update(a){i.visible&&(r+=a,i.scale.setScalar(.56+Mo(r/.8)*1.85),i.position.y=o+r*1.45,i.rotation.y=r,i.visible=r<.89)}}}function w2(n){let e=new Ai(122,122,86,86),t=e.getAttribute("position"),i=[],s=new Ue(14795409),r=new Ue(2459020);e.rotateX(-pn/2);for(let a=0;a<t.count;a++){let l=t.getX(a),c=t.getZ(a),u=Qe(c*.93+l*.32+1.1*en(.61*l)),h=.7*Qe(.25*l+Qe(.4*c))+.3*en(c*.47)+.17*u;t.setY(a,h);let f=r.clone().lerp(s,li(.57-h*.42+u*.14));i.push(f.r,f.g,f.b)}e.setAttribute("color",new $e(i,3)),e.computeVertexNormals();let o=new pt(e,new Pn({vertexColors:!0}));o.position.set(-7,-1,12),n.add(o)}function Ep(n,e,t,i,s){let r=ci(n),o=e(r),a=ci(r),l=e(a),c=Da(14031+s);for(let u=0;u<i;u++){let h=ne((u%4-1.5)*.95,c()*1.45,(u/4|0)*1.42+c()*.51),f=u%3===0?16738128:16761149;o.add("egg",f,h,ne(.085,.18,.31)),o.add("egg",1652038,h.clone().add(ne(0,0,.11)),ne(.091,.185,.058)),o.add("egg",16774862,h.clone().add(ne(0,0,-.11)),ne(.086,.18,.035));for(let d of[-1,1])o.add("chip",6176,h.clone().add(ne(.062*d,.04,.215)),.035),o.leaf(1681304,h.clone().add(ne(.026*d,0,.015)),d*2.6,1.65,.18,.036),l.add("chip",f,h.clone().add(ne(0,d*.07,-.369)),ne(.024,.061,.16),d*.62)}return o.flush(),l.flush(),u=>{let h=s+u*.35;r.position.copy(t).add(ne(5.4*Qe(h),.67*Qe(2*h),4.4*en(h))),r.rotation.y=Math.atan2(5.4*en(h),-4.4*Qe(h)),r.rotation.z=.09*Qe(h),a.position.x=.061*Qe(14*u+s)}}function T2(n,e,t,i){let s=ci(n,t),r=e(s),o=ci(s),a=e(o),l=e(o,!0),c=[[16729712,16755582],[10579421,15773183],[16746275,16767075],[1690273,9437161]];r.rod(1338985,ne(0,-5.8,0),ne(),.21,"taper");for(let u=0;u<13;u++)r.leaf(u%2?4045209:1478277,ne(0,-4.9+u*.33,0),u*2.4,1,.95+(12-u)*.057,.28);Na(a,ne(),1.65,c[i],12,1.16),Na(a,ne(0,.25,0),1.21,c[i].slice().reverse(),9,.78),l.add("egg",i===3?13238271:16772490,ne(0,.59,0),ne(.34,.57,.34));for(let u=0;u<10;u++){let h=u*ss/10,f=ne(.53*en(h),.9+.12*Qe(3*h),.53*Qe(h));a.rod(16758594,ne(),f,.033,"taper"),l.add("chip",16775881,f,.09)}return r.flush(),a.flush(),l.flush(),(u,h,f,d)=>{let m=(f?1:d?.85:.63)+h*.37;o.rotation.y=u*.27,o.scale.set(m,.95+.12*Qe(2*u+i),m),o.rotation.z=.11*Qe(u+i),o.position.y=.13*en(u*1.84+i)}}var gx=ne(0,3,2.65),fx=ne(4,2.75,-1.6),Ap=[fx,ne(4,3.4,19),ne(-15,4.1,28),ne(-25,2.7,8),fx];function E2(n,e,t,i,s){let r=Ip(n,e,8448226,1535628,672351,7,40);w2(n);let o=Da(321),a=i(n),l=i(n,!0),c=Ap,u=c.slice(1).map((U,G)=>T2(n,i,U,G)),h=["rain bells","ember fans","storm lilies","blue spring"],f=[Ep(n,i,ne(-1,3,9),12,0),Ep(n,i,ne(-7,4,23),9,4),Ep(n,i,ne(-21,2,10),9,9)],d=Fp(n,i,ne(-9,4,12),ne(50,10,48),275,9825765,4),m=mx(n,i,16774069);for(let U=0;U<78;U++){let G=ss*U/78,C=U%3===0?6:23+o()*5,H=ne(-10+Qe(G)*C,-1,14+en(G)*C),F=1+o()*4;a.add("crown",U%2?3765625:4350070,H,ne(1.6+o(),F,1.7+o()),.1,G,.1);for(let E=0;E<4;E++){let A=H.clone().add(ne(o()*2-1,F*.79,o()*2-1));a.leaf(E%2?2800288:5614960,A,E*2.4,.23+o()*.65,1+o()*2,.28),a.add("chip",8020142,A,ne(.33,.8,.33),0,0,E*.21)}if(U%2)continue;let D=H.clone().add(ne(0,F*.8,0)),k=U%4?16735573:15439924;for(let E=-2;E<=2;E++){let A=D.clone().add(ne(.34*E,.85+o()*.44,o()*.7-.35));a.rod(k,D,A,.11,"taper");for(let B of[-1,1]){let Z=A.clone().add(ne(.29*B,.35+o()*.3,.12));a.rod(k,A,Z,.06,"taper"),l.add("chip",16762516,Z,.063)}}}for(let U=0;U<40;U++){let G=ss*U/40,C=6+o()*4,H=ne(-10+Qe(G)*C,o()*.55-1.3,13+en(G)*C);a.add("egg",15495515,H,ne(.55,.18,.58),.25,G,.1),a.add("egg",16764017,H.clone().add(ne(.17,.16,0)),ne(.47,.13,.42),.25,G,.2)}a.flush(),l.flush();let y=new Ht({color:8519663,transparent:!0,opacity:.045,blending:Hl,depthWrite:!1}),p=new Xi(.46,1.85,18,10,1,!0);for(let U=0;U<16;U++){let G=new pt(p,y);G.position.set(8-o()*38,7,o()*34),G.rotation.z=-.32,n.add(G)}let g=s?ne().fromArray(s.pos):gx.clone(),x=s?ne().fromArray(s.origin):g.clone(),v=Dp(.52,s?.hold),b=s?s.growth.slice():[0,0,0,0],{leg:M=0,t:w=0,bearing:_=Math.atan2(4,16.35),yaw:S=_,side:I=0,thrust:R=0,finish:N=0}=s||{};return s?.pulse!=null&&m.start(c[M].clone().add(ne(0,.45,0)),s.pulse),{snapshot:()=>({leg:M,t:w,bearing:_,yaw:S,side:I,thrust:R,finish:N,pos:g.toArray(),origin:x.toArray(),hold:v.elapsed(),growth:b.slice(),pulse:m.elapsed()}),step(U,G,C){w+=U;let H=c[M+1],F=H?H.clone().sub(g):ne(),D=H?H.clone().sub(x).setY(0).normalize():ne(Qe(_),0,en(_)),k=ne(-D.z,0,D.x),E=F.dot(D),A=H&&F.length()<3.35;G.tap&&H&&!A&&(R=.72),R=ir(0,R-U);let B=G.held||R>0,Z=li(G.y+(B?1:0),-1,1);if(H&&!C){_=Pa(_,Math.atan2(D.x,D.z),Ts(3.7,U));let te=li(E*.35+.26,.6,3.5);I=li(I+G.x*6.3*U,-te,te),nr(G.x)<.1&&(I*=Math.exp(-1.65*U));let ge=H.clone().sub(x).setY(0).length(),oe=li(E-Z*U*(B?8.6:5.55),2.45,ge),z=g.y;g.copy(H).addScaledVector(D,-oe).addScaledVector(k,I),g.y=z+(H.y+.3*Qe(w*1.37)-z)*Ts(2,U),S=Pa(S,_-G.x*.42+(Z<-.1?pn:0),Ts(6,U)),A=g.distanceTo(H)<3.35}else H||(N=Dr(1.1,N+U));Pp(t,U,"swim",G.rank,w,g,S,.06*Qe(w*2.91),.18*G.x);let ce=Np(e),Y=ne(Qe(_),0,en(_));e.position.copy(g).addScaledVector(Y,-5.35*ce),e.position.y+=2.51*ce;let fe=g.clone().addScaledVector(Y,3.3);fe.y+=.94,e.lookAt(fe),r(),!C&&v(U,G,A)&&(m.start(H.clone().add(ne(0,.45,0))),x.copy(g),M++,I=0,R=0),u.forEach((te,ge)=>{b[ge]+=(+(ge<M)-b[ge])*Ts(4,U),te(w,b[ge],ge<M,ge===M)}),f.forEach(te=>te(w)),d(w),m.update(U);let de=c[M+1];if(!de)return Up("Undertow","Gardens restored \u2022 Returning to shore",N>=1.1);let le=g.distanceTo(de),ie=le<3.35,Se=M===3,Ee=Se?"Return":"Bloom";return{title:"Undertow",hint:ie?(G.held?"Keep holding ":"Tap ")+Ee+(Se?" to finish":" to wake the "+h[M]):"Hold Swim to reach the "+h[M]+" \u2022 "+Math.ceil(le)+" m",progress:Se?"Final swim":M+" / 3 gardens",action:ie?Ee:"Swim",done:!1}}}}function A2(n,e){let t=ci(n),i=e(t),s=e(t,!0);i.add("egg",1398900,ne(),ne(.91,.34,1.25)),i.add("egg",13041650,ne(0,-.12,.04),ne(.9,.26,1.2));let r=[];for(let h of[-1,1]){i.add("egg",729139,ne(h*.54,.17,.84),ne(.13,.125,.18)),s.add("chip",15989202,ne(h*.56,.26,.89),.062),i.rod(3779237,ne(h*.29,0,.9),ne(h*.57,.12,1.55),.14,"taper");let f=ci(t,ne(h*.46,.04,.1)),d=e(f),m=e(f,!0);for(let y=0;y<12;y++){let p=y/11,g=1.03-.91*p,x=ne(h*1.97*p,-.12*p,-.22*p-.53*p*p);d.add("egg",y%3?2330525:4042662,x,ne(.27,.205-.13*p,g)),y%2===0&&m.add("egg",10289123,x.clone().add(ne(0,.18-.107*p,g*.31)),ne(.081,.037,.104))}d.flush(),m.flush(),r.push({side:f,s:h})}i.flush(),s.flush();let o=[],a=t,l=new Xi(.065,.09,.55,7),c=new Pn({color:2196894});for(let h=0;h<6;h++){a=ci(a,ne(0,0,h?-.52:-1.06));let f=new pt(l,c);f.position.z=-.27,f.rotation.x=pn/2,a.add(f),o.push(a)}let u=e(a,!0);return u.add("egg",16768134,ne(0,0,-.58),ne(.15,.09,.33)),u.flush(),(h,f,d)=>{t.position.copy(h),t.rotation.set(.1*Qe(2*f),pn-Mo(d*.75)*pn,.24*en(f*1.3));for(let{side:m,s:y}of r)m.rotation.z=y*.46*Qe(3.28*f);o.forEach((m,y)=>{m.rotation.y=.16*Qe(f*3.3-y*.5),m.rotation.x=.087*en(f*3-y*.4)})}}function R2(n,e){let t=e(n),i=Da(820);for(let a=0;a<108;a++){let l=a%2?1:-1,c=a>34,u=l*((c?32:17)+i()*(c?29:7)),h=i()*171-15,f=i()*3.5+1.6,d=i()*(c?25:16)+7;t.add("taper",a%2?8934477:8542805,ne(u,d*.38,h),ne(f*1.3,d*1.21,f*1.23));for(let m=0;m<5;m++){let y=[10575681,11432784,12615764,16759671,5732427][m];t.add("crown",y,ne(u,d*(.19+m*.192),h),ne(f*(1.3-m*.13),d*.25,f*(1.4-m*.15)))}for(let m=0;m<6;m++){let y=m*2.39996;t.add("crown",m%2?5410921:10929251,ne(u+f*.59*Qe(y),d*1.14,h+f*.53*en(y)),ne(f*.47,f*.32,f*.48))}}for(let a=0;a<118;a++){let l=ne(i()*61-30,.16,i()*151-16);t.add("chip",10086877,l,ne(1+i()*3,.083,.35))}t.flush();let s=new pt(new Ai(270,280),new Ll({color:1346967,shininess:74,specular:13762559}));s.rotation.x=-pn/2,s.position.z=53,n.add(s);let r=ci(n),o=e(r,!0);for(let a=0;a<34;a++){let l=ne(i()*91-45,21+i()*15,i()*144);for(let c=0;c<5;c++)o.add("crown",16773084,l.clone().add(ne(c*3,Qe(pn*c/4)*1.2,0)),ne(4.5,1.3+i(),3))}return o.flush(),a=>{r.position.x=1.2*Qe(a*.37)}}function C2(n,e){let o=[],a=[],l=new Ue;function c(v,b,M,w){o.push(...v,...b,...M),l.setHex(w);for(let _=0;_<3;_++)a.push(l.r,l.g,l.b)}function u(v,b,M,w,_,S,I){let R=[];for(let N=0;N<=8;N++){let U=N*ss/8;R.push([v+w*en(U),b+_*Qe(U),M]),N!==0&&(c(R[N-1],R[N],[v,b,M+S],I),c(R[N],R[N-1],[v,b,M-S],I))}}let h=[],f=Da(883);e.forEach((v,b)=>{let M=b%2?4:5;for(let w=0;w<M;w++)h.push({p:v,phase:w*ss/M+b*.49,spin:(b%2?1:-1)*(.95+f()*.25),span:.89+.29*f(),radius:3.9+1.8*f(),rise:f()*1.8})});let d=new Pn({side:Lt,vertexColors:!0});function m(v){let b=new St;b.setAttribute("position",new $e(o,3)),b.setAttribute("color",new $e(a,3)),b.computeVertexNormals(),o.length=a.length=0;let M=new Tn(b,d,h.length);return M.name=v,M.instanceMatrix.setUsage(Ki),M.frustumCulled=!1,n.add(M),M}u(0,0,0,.145,.147,.51,16773849),u(0,.076,.324,.117,.122,.203,16773849),u(0,.14,.337,.115,.076,.178,1455943),u(0,.083,.481,.06,.044,.221,16752183);for(let v of[-1,1])c([0,.019,-.205],[v*.088,.038,-.21],[v*.198,.09,-.84],16773849),c([0,.019,-.205],[v*.198,.09,-.84],[0,.037,-.49],10929862);let y=m("Windways terns"),p=[-1,1].map(v=>{let b=[[.06,.02,.14,-.18],[.56,.19,.18,-.13],[.84,.149,.095,-.16],[1.08,.12,-.05,-.255],[1.31,.13,-.32,-.335]];for(let M=1;M<b.length;M++){let[w,_,S,I]=b[M-1],[R,N,U,G]=b[M],C=[v*w,_,S],H=[v*w,_-.055,I],F=[v*R,N,U],D=[v*R,N-.055,G];c(C,F,H,M<4?16773849:1455943),c(H,F,D,M<3?10929862:1455943)}return m("Tern wing")}),g=new At,x=new tt;return(v,b,M)=>{let w=0;for(let{p:_,phase:S,spin:I,span:R,radius:N,rise:U}of h){if(_.z<M.z-7||_.z>M.z+86)continue;let G=v*I+S,C=N+.43*Qe(v*.76+S),H=_.x+en(G)*C,F=_.z+Qe(G)*C*.88,D=Mo((7-Math.hypot(H-b.x,F-b.z))/5),k=_.y+.16+U+.58*Qe(G+S)+D*3,E=Mo((6-Math.hypot(H-M.x,F-M.z))/4);g.position.set(H,k+ir(0,M.y+2.7-k)*E,F);let A=Math.atan2(-Qe(G)*I,.88*en(G)*I);g.rotation.set(-.11*en(G+S)-.14*D,A,Math.sign(I)*.38+.12*Qe(G),"YXZ"),g.scale.setScalar(R),g.updateMatrix(),y.setMatrixAt(w,g.matrix);let B=Qe(v*9.4+S)*(.032+.27*Mo((Qe(G*1.63)-.4)/.6)+.13*D);for(let Z=0;Z<2;Z++)x.makeRotationZ((Z?1:-1)*B).premultiply(g.matrix),p[Z].setMatrixAt(w,x);w++}for(let _ of[y,...p])_.count=w,_.instanceMatrix.needsUpdate=!0}}var Rp=[ne(0,12,18),ne(-4,14,34),ne(1,16,51),ne(5,12,68),ne(-2,14,85),ne(-5,15,101)],Cp=ne(-4,15,113);function L2(n,e,t,i,s){let r=Ip(n,e,3054279,16767404,8832954,20,91),o=R2(n,i),a=Rp,l=C2(n,a),c=A2(n,i),u=Fp(n,i,ne(0,12,55),ne(28,8,112),215,16774859,132),h=s?ne().fromArray(s.pos):ne(0,12,0),f=Cp,d=Dp(.62,s?.hold),{t:m=0,k:y=0,dx:p=0,lean:g=0,boost:x=0,free:v=0,waiting:b=0}=s||{};return{snapshot:()=>({t:m,k:y,dx:p,lean:g,boost:x,free:v,waiting:b,pos:h.toArray(),hold:d.elapsed()}),step(M,w,_){m+=M;let S=a[y]||f,I=S.z-h.z;a[y]&&w.tap&&(x=1.24),x=ir(0,x-M);let R=x>0||w.held,N=S.x-h.x,U=a[y]&&I<=3.91&&Math.hypot(N,S.y-h.y)>=2.14;_||(b=U&&nr(w.x)<.1?b+M:0);let G=b>.65&&R,C=!a[y]||G?li(N*2,-5,5):-w.x*6.4;if(p+=(C-p)*Ts(7,M),!v&&!_){h.x=li(h.x+p*M,-11,11),nr(w.x)<.08&&nr(N)<1.65&&(h.x+=N*Ts(2.35,M));let E=S.y+(R||!a[y]?.12:-3.26)+.28*Qe(m*1.87);h.y+=(E-h.y)*Ts(R?2.2:1.08,M);let A=Math.hypot(S.x-h.x,S.y-h.y)<2.14,B=5.5+li(w.y,-1,1)*2.3,Z=a[y]?S.z-(A?0:3.9):S.z-3.5;h.z+=ir(0,Dr(M*B,Z-h.z)),a[y]&&h.z>=S.z-.002&&A&&(y++,b=0,x=ir(x,.52)),d(M,w,!a[y]&&f.z-h.z<4.35)&&(v=.001)}else if(v){let E=Dr(M,2.2-v);v+=E,h.z+=E*4.3}g+=(p*.066-g)*Ts(6,M),Pp(t,M,"glide",w.rank,m,h,p*.039,.035*Qe(m*3)+(x>0||w.held?-.083:.08),-g),o(m),u(m);let H=f.clone();v?(H.x+=3.5*Qe(v*1.8),H.y+=1.75*Qe(v*1.12),H.z+=v*4.32):H.y+=.42*Qe(m*2.3),c(H,m,v);let F=Np(e);if(e.position.set(h.x*.76,h.y+2.46*F,h.z-6.3*F),S=a[y]||f,e.lookAt(h.x*.65+S.x*.35,h.y+.42,h.z+6),r(),l(m,h,e.position),v)return Up("Windways","Windray freed \u2022 Returning to shore",v>=2.2);if(!a[y]){let E=f.z-h.z<4.35;return{title:"Windways",progress:"Rescue",action:E?"Free ray":"Glide",done:!1,hint:E?w.held?"Keep holding to free the windray":"Tap Free ray to finish":"Glide toward the windray beyond the flock"}}let D=S.x-h.x,k;return b>.65?k=w.held?"Keep holding Lift and let the wind carry you":"Stop steering and hold Lift to catch the updraft":nr(D)>1.51?k="Steer "+(D>0?"left":"right")+" toward the seabirds and hold Lift":h.y<S.y-1?k="Hold Lift to climb toward the circling seabirds":h.y>S.y+1.62?k="Glide down toward the lower flock":k="Follow the circling seabirds \u2022 hold Lift",{title:"Windways",hint:k,progress:Math.ceil(f.z-h.z)+" m to ray",action:"Lift",done:!1}}}}function dx(n,e,t){let i=ci(n),s=e(i),r=ci(i,ne(0,.59,.2)),o=e(r);i.scale.setScalar(t),s.add("egg",1671062,ne(0,.41,0),ne(.29,.28,.43)),s.add("egg",16764259,ne(0,.36,.14),ne(.253,.254,.39)),o.add("egg",16748328,ne(0,.1,0),ne(.253,.25,.26)),o.add("egg",16773831,ne(0,.04,.12),ne(.21,.17,.18)),o.rod(16751126,ne(0,.098,.17),ne(0,.042,.57),.145,"spike");for(let l=-2;l<=2;l++)o.leaf(l%2?16761656:16077629,ne(l*.038,.25,0),pn+l*.43,.88,.42-l*l*.032,.084);let a=[];for(let l of[-1,1]){let c=ci(i,ne(l*.21,.54,0)),u=e(c);o.add("egg",74812,ne(l*.207,.14,.145),ne(.052,.08,.07)),o.add("chip",16776952,ne(l*.236,.173,.188),.021),s.rod(14510371,ne(l*.14,.026,0),ne(l*.1,.31,0),.037),s.add("egg",16286251,ne(l*.14,.036,.069),ne(.056,.037,.137)),s.leaf(1402233,ne(l*.07,.49,-.17),pn+l*.22,1.8,1.14,.095),s.add("egg",16758338,ne(l*.295,.239,-1.2),ne(.065,.033,.08)),u.add("egg",965536,ne(l*.32,0,0),ne(.45,.11,.24));for(let h=0;h<7;h++){let f=ne(l*(.14+h*.085),0,0),d=ne(l*(.29+h*.136),-.03,-.49+h*.06);u.rod(h%2?1127518:2581911,f,d,.084,"spike"),u.add("chip",11862002,f.clone().lerp(d,.54).add(ne(0,.052,0)),.04)}u.flush(),a.push({s:l,side:c})}return o.flush(),s.flush(),(l,c,u,h)=>{i.position.copy(l),i.rotation.y=u;for(let{side:f,s:d}of a)f.rotation.order="YXZ",f.rotation.y=d*(1-h)*1.3,f.rotation.z=d*(-.24+(h*.87+.068)*Qe(13*c));r.rotation.y=Qe(2.67*c)*.3,r.rotation.x=Qe(4.2*c)*.14}}function px(n,e,t,i){let s=r=>e.clone().add(ne(0,-r,0));n.add("taper",7818040,s(12),ne(.69*t,22.5,.69*t)),n.add("stem",7688249,s(.63),ne(.96*t,1.07,.96*t)),n.add("stem",7317063,s(.1),ne(t,.2,t)),n.add("stem",11585888,s(.04),ne(t*.8,.092,t*.8));for(let r=0;r<18;r++){let o=r*ss/18,a=ne(Qe(o),0,en(o)),l=e.clone().addScaledVector(a,t*.93),c=l.clone().add(ne(0,-.42,0));if(n.add("crown",r%3===0?5411399:3505237,c,ne(.81,.46,.85)),n.rod(8144948,s(3.4),c,.41,"taper"),n.leaf(r%2?2392416:8432717,c,o,1.77,1.15,.42),r%3===0){let u=c.clone().add(ne(.45,-2-i()*3,.4));n.rod(4752221,c,u,.068);for(let h=1;h<=5;h++)n.leaf(6860628,c.clone().lerp(u,h/5),o+h*2.4,2.51,.48,.15)}r%3===1&&(n.add("egg",r%2?16739398:16763459,l.clone().add(ne(0,.16,0)),ne(.124,.24,.122)),Na(n,l,.42,[16745313,16764759],5,.98))}}var xx={2:1,4:-1,5:1};function I2(n,e,t,i,s){let r=Ip(n,e,3904715,16767904,14527625,13,59),o=Da(78045),a=i(n),l=i(n,!0),c=[ne(0,0,0),ne(0,1,8),ne(-1,1.95,16),ne(1.2,2.36,24),ne(1.35,3.55,32),ne(-.6,4.18,40),ne(.5,5.1,48)],u=xx,h={};for(let H=0;H<c.length;H++){let F=c[H];if(px(a,F,H===6?3.5:2.48,o),!u[H])continue;let D=F.clone().add(ne(-u[H]*6.33,.45,0));px(a,D,2.19,o);let k=ci(n,D),E=i(k,!0),A=i(k);A.add("egg",16751383,ne(),ne(.39,.67,.39)),A.rod(5214536,ne(0,-1.45,0),ne(0,-.29,0),.116,"taper"),Na(A,ne(0,-1.29,0),.9,[4558656,9553991],7,.81),E.add("chip",16771206,ne(0,.24,-.25),ne(.27,.35,.25)),Na(A,ne(0,-.45,0),.67,[16751906,16763977],8,1.18),Na(A,ne(0,.5,0),.52,[4632184,12109632],5,.92),A.flush(),E.flush(),h[H]={q:D,sprout:k}}for(let H=0;H<106;H++){let F=ne((H%2?1:-1)*(12.5+o()*29),-4+o()*16,o()*95-14),D=1.4+o()*3.9;a.add("taper",5849660,F.clone().add(ne(0,-19,0)),ne(D*.66,38,D*.65));for(let k=0;k<6;k++){let E=k*ss/6;a.add("crown",k%2?2456168:4754776,F.clone().add(ne(D*Qe(E)*.74,o()*1.6,D*en(E)*.74)),ne(D*.85,.49*D,D*.85))}a.add("crown",H%3?7708227:13737026,F.clone().add(ne(0,D*.46,0)),ne(D,.7*D,D)),l.add("crown",H%2?16768950:16772561,ne(o()*60-30,-9-o()*4,o()*77-13),ne(9,5,5))}let f=c[6].clone().add(ne(-.89,0,1.48));for(let H=0;H<15;H++){let F=ss*H/15;a.add("egg",H%2?11956280:9986873,f.clone().add(ne(.86*Qe(F),.15,.86*en(F))),ne(.46,.16,.12),0,F,.14*Qe(H))}a.flush(),l.flush();let d=dx(n,i,1.22),m=dx(n,i,1.53),y=mx(n,i,16768873),p=Fp(n,i,ne(0,4,23),ne(28,16,56),210,16771207,17),g=Dp(.53,s?.hold),{t:x=0,step:v=0,age:b=0,flight:M=!1,buffered:w=!1,finish:_=0,look:S=0,steer:I=0}=s||{},R=s?s.picked.slice():[];for(let H of R)h[H].sprout.visible=!1;let N=(R.includes(v)?h[v].q:c[v]).clone(),U=N.clone(),G=ne(),C=M&&u[v+1]===I;return M&&G.copy(C?h[v+1].q:c[v+1]),s?.pulse!=null&&y.start(_?f:N,s.pulse),{snapshot:()=>({t:x,step:v,age:b,flight:M,buffered:w,finish:_,look:S,steer:I,picked:R.slice(),hold:g.elapsed(),pulse:y.elapsed()}),step(H,F,D){x+=H;let k=v+1;if(M&&k<6&&b>.77&&F.tap&&(w=!0),!M&&!_&&!D){let ie=g(H,F,!0)||w;if(w=!1,v===6)ie&&(_=.001,y.start(f));else{nr(F.x)>.33&&(I=Math.sign(F.x));let Se=u[k]&&u[k]===I;G.copy(Se?h[k].q:c[k]),S=Pa(S,Math.atan2(G.x-N.x,G.z-N.z),Ts(7,H)),ie&&(C=!!Se,M=!0,U.copy(N),b=0)}}if(M){b=Dr(1,b+H);let ie=b*.72+.28*Mo(b);N.lerpVectors(U,G,ie),N.y+=b*(1-b)*11.2,S=Pa(S,Math.atan2(G.x-U.x,G.z-U.z),Ts(15,H)),b>=1&&(v=k,M=!1,b=0,N.copy(G),C&&(R.push(k),h[k].sprout.visible=!1),y.start(N),I=0)}_&&(_=Dr(2.34,_+H));for(let[ie,{q:Se,sprout:Ee}]of Object.entries(h))Ee.position.y=Se.y+1.32,Ee.rotation.z=.052*Qe(2.1*x+Number(ie)),Ee.rotation.y=.6*Qe(1.84*x);let E=Mo(_/1.51),A=f.clone().add(ne(-5+en(x)*3,4+.86*Qe(x*2),3+Qe(x)*3));A.lerp(f.clone().add(ne(-1.24,0,0)),E),d(f,x,Pa(pn,-pn/2,E),.18+.14*Qe(x*1.33)),m(A,x,Pa(x+pn,pn/2,E),1-E),Pp(t,H,M?"jump":"idle",F.rank,x,N,S,M?-.23*Qe(b*ss):0);let B=Np(e),Z=M?U.y+(G.y-U.y)*b:N.y,ce=M?G:c[Dr(v+1,6)];e.position.set(N.x*.96,Z+4.65*B,N.z-6.2*B);let Y=li(e.aspect*.2,.09,.32);e.lookAt(N.x+(ce.x-N.x)*Y,Z+.65+(M?.85*Qe(pn*b):0),N.z+3),r(),p(x),y.update(H);let fe=R.length;if(_)return{...Up("Cloudroot","Fern is safe \u2022 Returning to shore",_>=2.34),progress:"Home \u2022 "+fe+" seeds",seeds:fe};let de=u[v+1],le="Tap Jump for the next crown, or hold to chain jumps";return M?le=C?"Landing on an amber seed":"Landing on crown "+k+" of 6":v===6?le=F.held?"Keep holding to call Fern":"Tap Call to reunite Fern with her parent":de&&(le=I===de?"Amber route selected \u2022 tap Jump":"Tap Jump, or steer "+(de>0?"right":"left")+" first for a seed"),{title:"Cloudroot",progress:(v===6?"Nest":v+" / 6")+" \u2022 "+fe+" seeds",seeds:fe,hint:le,action:v===6?"Call":"Jump",done:!1}}}}var Wt=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,Gh=(n,e)=>Number.isInteger(n)&&Wt(n,0,e),Lp=n=>Array.isArray(n)&&n.length===3&&[0,1,2].every(e=>Wt(n[e],-150,150)),_x=(n,e)=>n===null||e&&Wt(n,0,.89);function P2(n){if(!Gh(n.leg,4)||!Lp(n.pos)||!Lp(n.origin)||!Wt(n.pos[1],2,5)||!Wt(n.bearing,-100,100)||!Wt(n.yaw,-1e6,1e6)||!Wt(n.side,-3.5,3.5)||!Wt(n.thrust,0,.72)||n.hold>=.52||!Wt(n.finish,0,1.1)||!_x(n.pulse,n.leg>0)||!Array.isArray(n.growth)||n.growth.length!==4||!Array.from(n.growth).every((a,l)=>Wt(a,0,l<n.leg?1:0)))return!1;let e=ne().fromArray(n.pos),t=ne().fromArray(n.origin);if(n.leg?t.distanceTo(Ap[n.leg])>=3.35:!t.equals(gx))return!1;if(n.leg===4)return e.equals(t)&&!n.hold;let i=Ap[n.leg+1],s=i.clone().sub(t).setY(0),r=s.length();s.normalize();let o=e.sub(t);return!n.finish&&Wt(o.dot(s),-1e-6,r-2.45+1e-6)&&nr(o.z*s.x-o.x*s.z-n.side)<1e-6}function N2(n){if(!Gh(n.k,6)||!Lp(n.pos)||!Wt(n.pos[0],-11,11)||!Wt(n.pos[1],8,17)||!Wt(n.dx,-6.4,6.4)||!Wt(n.lean,-.43,.43)||!Wt(n.boost,0,1.24)||!Wt(n.waiting,0,n.t)||n.hold>=.62||!Wt(n.free,0,2.2))return!1;let e=n.pos[2],t=n.k?Rp[n.k-1].z-.002:0;if(n.k<6)return!n.free&&!n.hold&&Wt(e,t,Rp[n.k].z);let i=e-ir(0,n.free-.001)*4.3;return Wt(i,t,Cp.z-3.5+1e-6)&&(!n.free&&!n.hold||i>=Cp.z-4.35-1e-6)}function D2(n){return!Gh(n.step,6)||typeof n.flight!="boolean"||typeof n.buffered!="boolean"||![-1,0,1].includes(n.steer)||!Wt(n.look,-pn,pn)||!Wt(n.finish,0,2.34)||!Wt(n.age,0,1)||n.hold>=.53||!_x(n.pulse,n.step>0)||!Array.isArray(n.picked)||n.picked.length>3||(n.flight?n.step>=6||n.age>=1:n.age!==0)||n.buffered&&(n.flight?n.age<=.77||n.step>=5:n.step===0||n.step===6)||n.finish&&n.step!==6?!1:Array.from(n.picked).every((e,t)=>Gh(e,n.step)&&Object.hasOwn(xx,e)&&(!t||n.picked[t-1]<e))}function Op(n,e){return!e||typeof e!="object"||Array.isArray(e)||e.version!==1||e.id!==n||!Wt(e.t,0,1e9)||!Wt(e.hold,0,.62)||typeof e.held!="boolean"||!Wt(e.x,-1,1)?!1:n==="reef"?P2(e):n==="wind"?N2(e):n==="cloud"?D2(e):!1}function yx(n,e,t,i,s){let r={reef:E2,wind:L2,cloud:I2};if(!Object.hasOwn(r,n))throw new RangeError("Unknown expedition "+n);if(s!=null&&!Op(n,s))throw new RangeError("Invalid expedition snapshot");i.root.parent!==e&&e.add(i.root);let o=r[n](e,t,i,S2(),s),{x:a=0,held:l=!1}=s||{},c=s&&(n==="wind"?s.free===2.2:s.finish===(n==="reef"?1.1:2.34)),u;return{snapshot:()=>({version:1,id:n,x:a,held:l,...o.snapshot()}),step(h,f={}){return u?.done||(c||!h&&!f.tap?u=o.step(0,{x:a,y:0,held:l,rank:f.rank},!0):(a=li(f.x||0,-1,1),l=!!f.held,u=o.step(h,{y:0,...f,x:a,held:l},!1))),u}}}var vi=["legs","fins","armor","wings"],zp=["trails","water","hunters","heights"],vx={reef:1,wind:3,cloud:0},pc=n=>n.reduce((e,t)=>e+t,0),Hp=()=>[12,12,12,12],bx=()=>[0,0,0,0],Mx=n=>Math.imul(n,1664525)+1013904223>>>0;function Gp(n=Math.floor(Math.random()*4294967296)){return{seed:n>>>0,born:Hp(),exposure:bx(),records:[]}}function kp(n,e){return Array.isArray(n)&&n.length===vi.length&&n.every(e)}var Bp=n=>kp(n,e=>Number.isInteger(e)&&e>=1)&&pc(n)===48;function U2(n){return n&&Number.isInteger(n.seed)&&n.seed>=0&&n.seed<=4294967295&&Bp(n.born)&&kp(n.exposure,e=>Number.isFinite(e)&&e>=0&&e<=30)&&Array.isArray(n.records)&&n.records.length<=3&&n.records.every(e=>e&&Number.isInteger(e.gen)&&e.gen>=2&&e.gen<=4&&vi.includes(e.followed)&&(!e.sibling||vi.includes(e.sibling))&&[...zp,"mixed"].includes(e.habitat)&&Bp(e.born)&&Bp(e.young)&&kp(e.survivors,(t,i)=>Number.isInteger(t)&&t>=0&&t<=e.born[i]))}function Ua(n){return U2(n.population)||(n.population=Gp(n.time*1e3+n.gen*9137>>>0)),n.gen<4&&!vi.some((e,t)=>n.rank[e]<3&&n.population.born[t]>=2)&&(n.population.born=Hp()),n.population}function Sx(n,e,t,i,s=0){if(n.gen>=4||n.won)return;let r=(n.population||Ua(n)).exposure,o=t?1:i>=1.6?3:0;e>0&&(r[o]=Math.min(o===0?14:30,r[o]+e*(t?1.36:o===3?1.16:.47))),s>0&&(r[2]=Math.min(30,r[2]+s*5))}function Vp(n){let e=(n.population||Ua(n)).exposure,t=Math.max(...e);return t<.35?"mixed":zp[e.indexOf(t)]}var F2=[[.88,.39,.48,.61],[.4,.91,.43,.54],[.6,.49,.92,.54],[.56,.44,.38,.9]];function O2(n){let e=pc(n);if(!e)return Hp();let t=n.map(o=>44*o/e),i=t.map(o=>1+Math.floor(o)),s=vi.map((o,a)=>a).sort((o,a)=>t[a]%1-t[o]%1),r=48-pc(i);for(let o=0;o<r;o++)i[s[o]]++;return i}function Wp(n,e=""){let t=Ua(n),i=t.exposure.slice();Object.hasOwn(vx,e)&&(i[vx[e]]+=52);let s=Math.max(...i)<.35?0:pc(i),r=vi.map((y,p)=>s?(i.reduce((g,x,v)=>g+x*F2[v][p],0)+1.2)/(s+2):.6),o=t.born.map((y,p)=>Math.round(y*r[p])),a=vi.map((y,p)=>p).filter(y=>o[y]&&n.rank[vi[y]]<3);a.sort((y,p)=>r[p]-r[y]||o[p]-o[y]);let l=a.shift(),c=Mx(t.seed)/4294967296*pc(a.map(y=>o[y])),u=a.find(y=>(c-=o[y])<0),h=[l,u].filter(y=>y!==void 0).map(y=>vi[y]),f=Math.max(...i),d=i.indexOf(f),m=f<.35||r[d]<Math.max(...r)?"mixed":zp[d];return{options:h,habitat:m,born:t.born.slice(),survivors:o,young:O2(o)}}function Xp(n){let e=n.population?.records?.at(-1);if(!e?.sibling||e.gen!==n.gen)return n.rank;let t={...n.rank};return t[e.followed]=Math.max(0,t[e.followed]-1),t[e.sibling]=Math.min(3,t[e.sibling]+1),t}function wx(n,e,t){let{options:i,...s}=Wp(n,t);if(!i.includes(e))return!1;let r=n.population;return r.records.push({...s,gen:n.gen+1,followed:e,sibling:i.find(o=>o!==e)||""}),r.seed=Mx(r.seed),r.born=s.young.slice(),r.exposure=bx(),n.rank[e]++,!0}var Ni={reef:{name:"Undertow",at:[0,10],tip:"Restore three coral gardens"},wind:{name:"Windways",at:[34,18],tip:"Follow the seabirds to a stranded windray"},cloud:{name:"Cloudroot",at:[-34,-18],tip:"Leap to the nest and call Fern"}},Es={legs:["Spring legs","Longer strides save breath on land. In water, long legs drag."],armor:["Stone plates","Thick plates soften bites and support a stronger jaw. Their weight slows a sprint."],fins:["Tide fins","Broad fins help you swim and heal in water. On land, they slow your stride."],wings:["Wind sails","Sails extend a bound and speed up a sprint. Running takes more breath."]},B2=[[-14,-16],[15,-22],[0,-38]],k2=[[-10,21],[12,27]],Fa=[0,38],Ur=[[17,13],[-20,-12],[6,-32],[-36,11],[37,-8]],As={east:[54,-19],west:[-54,-19]},Ut=(n,e)=>Math.hypot(e[0]-n[0],e[1]-n[1]),rs=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function Oa(n){return{version:1,population:Gp(n),pos:[0,17],heading:Math.PI,hp:100,breath:100,gen:1,meals:0,star:0,rank:{legs:0,fins:0,wings:0,armor:0,star:0},eaten:[],trips:[],taught:[],track:"",finish:"",seeds:0,wood:0,towers:0,time:0,tide:0,route:"",charted:!1,swam:!1,won:!1,kills:0,ward:0,hunters:Ur.map(e=>({pos:[...e],hp:100,attack:0,cool:0})),notes:0}}function Tx(n){let e=t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&Math.hypot(...t)<72;return n?.version===1&&e(n.pos)&&Array.isArray(n.hunters)&&n.hunters.length===Ur.length&&n.hunters.every(t=>e(t.pos)&&Number.isFinite(t.hp))&&Object.keys(Oa(0).rank).every(t=>Number.isInteger(n.rank?.[t])&&n.rank[t]>=0&&n.rank[t]<=3)&&Array.isArray(n.eaten)&&Array.isArray(n.trips)&&n.trips.every(t=>Object.hasOwn(Ni,t))&&[n.time,n.gen,n.star,n.hp,n.meals,n.tide,n.towers,n.wood].every(Number.isFinite)&&n.star>=0&&n.star<=3&&Number.isInteger(n.gen)&&n.gen>=1&&n.gen<=4&&Object.keys(Es).reduce((t,i)=>t+3-n.rank[i],0)>=4-n.gen&&n.meals>=0&&n.meals<=3&&Number.isInteger(n.towers)&&n.towers>=0&&n.towers<=2&&Number.isInteger(n.wood)&&n.wood>=n.towers&&n.wood<=Math.min(2,n.towers+1)&&(!n.taught||Array.isArray(n.taught)&&n.taught.every(t=>Vh(n).includes(t)))&&(!n.route||Object.hasOwn(As,n.route))}function qp(n,e){let t=-1,i=1/0;return e.forEach((s,r)=>{let o=Ut(n.pos,s);!n.eaten.includes(r)&&o<i&&(i=o,t=r)}),t}function Vh(n){return n.star===3?[...n.trips,"star"]:n.trips}var Ba=n=>n==="star"?"Starfall Grove":Ni[n].name,ka=n=>n==="east"?"Dawn Spires":"Moonwood";function Ex(n){return n.gen>=4?"":Vh(n).find(e=>!n.taught?.includes(e))||""}function za(n){return n.gen<4&&(n.meals>=3||n.huntMedal===!0||!!Ex(n))}function Ha(n,e,t=n.track){return n.route?[As[n.route],ka(n.route),"Call","Reach high ground and call Pip when the family is together."]:t==="star"&&n.star<3?[B2[n.star],"Starfall Grove","Sing","Stand by the next flower and sing to open it."]:n.won?null:n.gen<4?[e[qp(n,e)],["","Pip is hungry","Along the water\u2019s edge","A growing family"][n.gen],"Feed","Share ripe sunfruit with Pip or explore a new habitat."]:n.towers<2?n.wood>n.towers?[Fa,"Return to the village","Build","Carry the reeds to the village and build a tower."]:[k2[n.wood],"Gather reeds","Gather","Collect a bundle of reeds for the next tower."]:n.charted?[Fa,"The Long Tide","Escape","Choose an escape route at the village."]:[Fa,"Read the tide","Watch","Watch the water from the village towers."]}function Yp(n){return n.won?4:n.gen<4?0:n.towers<2?1:n.charted?3:2}function Ax(n,e){return Yp(n)!==3||!Object.hasOwn(As,e)||n.route?!1:(n.route=e,n.tide=0,n.track="",!0)}function Rx(n){return n.huntMedal||n.meals>=3?"":Ex(n)}function Cx(n){return Wp(n,Rx(n))}function Lx(n,e){if(!Object.hasOwn(Es,e)||!za(n)||n.rank[e]>=3)return!1;let t=Rx(n);return wx(n,e,t)?(n.huntMedal?n.huntMedal=!1:n.meals>=3?n.meals=0:n.taught=[...n.taught||[],t],n.gen++,n.breath=n.hp=100,n.gen===4&&(n.meals=0),n.hunters.forEach((i,s)=>{i.hp<=0&&Ut(n.pos,Ur[s])>6&&Object.assign(i,{hp:100,pos:[...Ur[s]],attack:0,cool:2,stun:0,lunge:0,alert:0,death:0})}),!0):!1}function Ix(n,e,t=0){return e==="cloud"&&(n.seeds=Math.max(n.seeds,t)),!Ni[e]||n.trips.includes(e)?!1:(n.trips.push(e),n.hp=n.breath=100,!0)}function Px(n,e,t=!1){return!e||e.hp<=0||Ut(n.pos,e.pos)>3.05||!t&&n.breath<10?0:(t||(n.breath-=10),e.hp=Math.max(0,e.hp-(t?33:26)-n.rank.armor*5),e.hp?1:(e.attack=0,n.kills++,2))}function Nx(n,e){n.route&&(n.tide=rs(n.tide+e/28))}function Dx(n,e){return n.won||!n.route||!e||Ut(n.pos,As[n.route])>3||Ut(n.pos,e)>4?!1:(n.finish=n.route,n.route="",n.won=!0,n.track="",n.tide=0,!0)}var nt=(n,e,t="",i=!1)=>'<button data-go="'+n+'" class="'+(i?"sun":"")+'">'+e+(t?"<small>"+t+"</small>":"")+"</button>",z2=["Raise four generations","Build both watchtowers","Read the tide","Reach high ground"];function Zp(n){let e=Yp(n),t=["Generation "+n.gen+" / 4",n.towers+" / 2 towers",n.charted?"Seen from the watchtower":"Watch from the village",n.route?"Call Pip on the ridge":"Choose one ridge"];return'<ol class="chapters">'+z2.map((i,s)=>'<li class="'+(s<e?"done":s===e?"current":"")+'"><b>'+(s<e?"\u2713":s+1)+"</b><div>"+i+"<small>"+(s<e?"Complete":t[s])+"</small></div></li>").join("")+"</ol>"}function mc(n,e){let t=Ha(n,e,"");return t?n.gen<4?"Generation "+n.gen+" of 4. Pip needs "+["three more meals","two more meals","one more meal"][n.meals]+" to grow. Finishing a new adventure can also sustain a generation.":t[3]:"You saved Pip. Explore freely or view the ending."}function Ux(n,e,t){let i={cell:"Feed on three golden clusters in each pool. Hold Swim while steering to move faster. Blue plankton protects you from a sting.",orbit:"Steer to each world and scan inside its ring. After four scans you will return to the coast.",star:"Find three tall flowers and sing beside each one. Their petals open in response to your call.",reef:"Swim to each of three gardens and use Bloom. Follow the beacon home and use Return. You can hold the action button.",wind:"Follow the circling seabirds. Hold Lift in the updrafts, then use Free ray.",cloud:"Jump between the crowns. When you reach the nest, use Call to bring Fern home."},s=e==="shore"&&n.track==="star"?"star":e;return'<div class="nextstep"><strong>'+(e==="title"?n.won?"Your family is safe":"Get Pip to high ground":s==="shore"?"Your next step":s==="cell"?"Begin as a cell":s==="orbit"?"Orbital survey":Ba(s))+"</strong><p>"+(i[s]||(e==="title"&&n.gen===1&&!n.meals&&!n.trips.length?"Start on shore with Pip or begin life in the tidal pools. The water rises when you choose a ridge.":mc(n,t)))+"</p></div>"+Zp(n)+"<p><strong>Find your way.</strong> Use WASD or the left stick. Drag to look. Press Q or tap Follow to face your destination. Hold \u2191 or Follow for help walking there. Open the map with M.</p><p><strong>Care for Pip.</strong> Find orange sunfruit. Press E or tap Feed and wait while Pip eats. If danger approaches, step away to leave the fruit for later. Press R or tap Call Pip to bring Pip close.</p><p><strong>First swim.</strong> Swim together in the pond to prepare for the Long Tide. If Pip hesitates later, call or wait nearby. Families with tide fins can enter the water right away.</p><p><strong>Natural selection.</strong> Young are born with different traits. Broad fins help in the pond, long legs on the open shore and sails on windy slopes. Thick plates help where hunters stalk the family.</p><p><strong>Follow a descendant.</strong> Share three meals or complete a new habitat. Choose which survivor to follow. Your sibling travels beside you with a different trait. Open the Family journal on the Map or press J to see how the population changed.</p><p><strong>Watch the banks.</strong> Hunters hear running and smell food. Walk quietly with Brace (B or right click) or slip into deep water. When one crouches, move aside or brace just before it lunges. Bite with F or left click. Hold Shift or Run to sprint. Press Space or double-tap Run for a short bound on land.</p><p><strong>The Long Tide.</strong> Bring reeds to the village twice to build the towers. Watch the water, choose one ridge, then call Pip at the top. If a path floods, swim or climb around it.</p><p><strong>Saved games.</strong> Pause with P or the pause button. Choose Saved games to name a new save, load a family or delete a save. Continue follows your latest autosave on this device.</p>"+nt("back","Got it","",!0)}function Fx(n){let e=Vh(n),t={star:"Lantern call",reef:"Deep water",wind:"Windy slopes",cloud:"Long climbs"},i=r=>r==="star"?nt(r,"Starfall Grove <span>"+n.star+" / 3</span>","Sing to three flowers \xB7 Lantern call"):nt(r,Ni[r].name,Ni[r].tip+" \xB7 "+t[r]),s=e.map(r=>'<div class="earned"><div><b>\u2713 '+Ba(r)+"</b><small>"+t[r]+"</small></div>"+(r==="star"?"":nt("replay-"+r,"Replay"))+"</div>").join("");return'<div class="divider">Other habitats</div>'+(e.length<4?'<p class="aside">'+(n.gen<4?"A first visit can support a generation. Pip keeps any meals you shared.":"Optional. Your family can finish the story without these.")+"</p>":"")+["star",...Object.keys(Ni)].filter(r=>!e.includes(r)).map(i).join("")+s+(n.towers===2?nt("orbit","Orbital survey","Optional journey \xB7 Observe four worlds from space."):"")}function Ox(n,e,t,i){let[s,r,o]=e,a=i?"Hold Follow":"Hold \u2191",l=i?"Tap "+o:"Press E",c={Feed:"share sunfruit",Sing:"sing to the flower",Gather:"gather reeds",Build:"build the "+(n.towers?"tide mill":"watchtower"),Watch:"look out over the water",Escape:"choose a ridge",Call:"call Pip to safety"},u={Feed:"a sunfruit shrub",Sing:"the next flower",Gather:"the reed beds",Build:"the village",Watch:"the watchtower",Escape:"the village",Call:"the ridge"},h=o==="Feed"?["Pip is hungry","Pip is growing","One more meal"][n.meals]:r,f=t?l+" to "+c[o]+".":a+" to find "+u[o]+".";return[h,f,""]}var{atan2:So,cos:rr,exp:Kp,hypot:Ga,max:gc,min:Qp,PI:H2,sin:os}=Math,sr=(n,e,t)=>Qp(t,gc(e,n)),Bx=n=>So(os(n),rr(n)),G2={};function kx(n,e,t,i){let s=[[4.35,13.4],[-16,-5.1],[15,-8.6]],r=n.map((c,u)=>{let h=s[u]||[20*os(u*2.4),20*rr(u*2.4)],f=[.88,1.01,.95][u%3];return c.root.scale.setScalar(f),{animal:c,scale:f,p:e.resolve(...h),yaw:So(h[1],-h[0]),speed:0,lean:0,pitch:0,alert:0,side:u%2?-1:1,clock:u*4.73,blocked:0}}),o,a;function l(c,u,h,f){let d=os(h)*f,m=rr(h)*f;for(let y of[.93,-.86,.44,-.4,0]){let p=c+d*y,g=u+m*y,x=e.resolve(p,g);c+=x[0]-p,u+=x[1]-g}return[c,u]}return function(u,h,f,d,m,y,p){for(let G of r)G.animal.root.visible=f==="shore";if(f!=="shore"){o=a=void 0;return}let g=sr(u,0,.075),[x,v]=d.pos,b=m.position,M=b.x-x,w=b.z-v,_=M*M+w*w,S=(x-(o??x))/(g||1),I=(v-(a??v))/(g||1),R=Ga(S,I),N=R<15?.42:0;o=x,a=v;let U=[[x,v,2.18,5.3]];for(let G of[y,p]){let{position:C,scale:H,visible:F}=G.root;F&&U.push([C.x,C.z,1.02+H.x,4.4])}for(let G of d.hunters||[])G.hp>0&&U.push([...G.pos,2.3,6.2]);for(let G=0;G<(d.towers||0);G++)U.push([G?3.1:-3.1,38,2.8,4.1]);for(let[G,C]of r.entries()){let ie=function(ue,xe,Ae,W){let ve=k-ue,me=E-xe,Ce=Ga(ve,me);if(Ce>=Ae)return;let Le=1-Ce/Ae,Ne=W*Le*Le;fe+=Ne*(Ce>.001?ve/Ce:C.side),de+=Ne*(Ce>.001?me/Ce:0),le=gc(le,Le)},ye=function(ue,xe,Ae){let W=Fe-ue,ve=Re-xe,me=Ga(W,ve);if(me>=Ae)return;let Ce=Qp(Ae-me,ze);Fe+=Ce*(me>.001?W/me:os(Te)),Re+=Ce*(me>.001?ve/me:rr(Te))},{animal:H,p:F,scale:D}=C,[k,E]=F,A=Ga(k,E);C.clock+=g;let B=C.clock%(12.8+G*1.31),Z=So(k,E)+H2/2,ce=17.2+2.67*os(.32*C.clock+G)+G*1.55,Y=Z+sr((A-ce)*.38,-1.29,1.29)+.2*os(C.clock*1.21),fe=os(Y),de=rr(Y),le=0;for(let[ue,xe,,Ae]of U)ie(ue,xe,Ae,7);for(let ue of r)ue!==C&&ie(...ue.p,3.8,8);if(i(F,d.pos)<7.5){let ue=sr(((k-x)*S+(E-v)*I)/(S*S+I*I||1),0,N);if(ue>0&&R>.05){ie(x+S*ue,v+I*ue,3.7,8);let xe=((k-x)*I-(E-v)*S)/R,Ae=Math.sign(xe)||C.side,W=sr((3.95-Math.abs(xe))*.48,0,1.48);fe+=Ae*I*ue*W,de-=Ae*S*ue*W}}let Se=sr(((k-x)*M+(E-v)*w)/(_||1),0,1);ie(b.x,b.z,3.95,8),Se>0&&Se<1&&ie(x+M*Se,v+w*Se,2.34,6),A<13.65&&ie(0,0,14.1,38);let Ee=So(fe,de),te=D*(1.65+.13*C.speed),ge=k+te*os(Ee),oe=E+te*rr(Ee),z=e.resolve(ge,oe),$=z[0]-ge,J=z[1]-oe,_e=Ga($,J);C.blocked=gc(0,C.blocked-g);let V=Ee;if(_e>.003){let ue=So($,J);C.blocked||(C.side=Math.sign(Bx(Ee-ue))||C.side),C.blocked=.66,V=ue+C.side*1.34}C.alert=gc(C.alert-g*.41,le);let X=C.alert>.25,ee=!X&&B>8.2+G*1.31,he=Bx(V-C.yaw),we=sr(he,-1,1)*(X?6.3:3.1),Te=C.yaw+(ee?0:we*g),O=ee?0:X?3.9+Qp(1.7,C.alert*2):1.62+.21*os(C.clock*1.35);C.speed+=(O*gc(.12,rr(he))-C.speed)*(1-Kp(-g*(X?11:6)));let Fe=k+os(Te)*g*C.speed,Re=E+rr(Te)*g*C.speed,ze=g*(N?sr(R+2,7.4,11.4):7.4);for(let[ue,xe,Ae]of U)ye(ue,xe,Ae);for(let ue of r)ue!==C&&ye(...ue.p,1.11*(D+ue.scale));let We=Ga(Fe-k,Re-E);We>ze&&(Fe=k+(Fe-k)*ze/We,Re=E+(Re-E)*ze/We);let se=l(Fe,Re,Te,D);i(se,F)<=ze+g*.7+1e-4&&(C.p=se,C.yaw=Te);let De=i(F,C.p)/(g||1),P=e.ground(...C.p)<(d.tide||0)*3-.37,T=os(C.yaw)*.55*D,K=rr(C.yaw)*.55*D,Me=(ue,xe)=>e.ground(C.p[0]+ue,C.p[1]+xe),be=P?0:So(Me(T,K)-Me(-T,-K),1.1*D),Pe=P?0:So(Me(K,-T)-Me(-K,T),1.1*D);C.pitch+=(-sr(be,-.48,.48)-C.pitch)*(1-Kp(-16*g)),C.lean+=(sr(Pe,-.27,.27)-C.lean)*(1-Kp(-14*g)),t(H,C.p),H.root.rotation.set(C.pitch,C.yaw,C.lean,"YXZ");let Oe=De>2.94?"run":De>.24?"walk":ee?"feed":"idle";H.update(g,Oe,G2,h)}}}var{min:Wh,max:Xh,sin:zx,cos:Hx}=Math;function Jp(){return{boost:0,span:0,turn:0,flash:0,settle:0,pace:0,braced:0}}var xc=n=>Number.isFinite(n)?Wh(3,Xh(0,n)):0;function Gx(n,e,t,i){let s=xc(n?.legs),r=xc(n?.fins),o=e?3.65*(.64+.2*r)-.1*s:3.65+.54*s-.11*r;if(i)return{speed:o*.48,breath:-4};if(!t)return{speed:o,breath:14};let a=xc(n?.wings),l=xc(n?.armor),c=o*(1.7+.09*a-.075*l),u=-13+s-a+(xc(n?.star)>1?3:0);return{speed:c,breath:u}}function Vx(n,e,t,i){return n.boost||n.settle||e.breath<16?!1:(e.breath-=16,n.turn=t,n.span=n.boost=.5+.04*e.rank.legs+.08*e.rank.wings,n.pace=(i?6.45:4.35)+.52*e.rank.legs,e.heading=t,!0)}function Wx(n,e,t,i){if(n.flash=Xh(0,n.flash-t),n.settle=n.settle-t<1e-9?0:n.settle-t,!n.boost)return 0;let s=Wh(n.boost,t);for(let o=s;o>0;o-=.026){let a=Wh(o,.026)*n.pace;e.pos=i(e.pos,zx(n.turn)*a,Hx(n.turn)*a)}n.boost-=s,n.boost<1e-9&&(n.boost=0,n.settle=Xh(0,.26-(t-s)));let r=n.boost/n.span;return 4*r*(1-r)*(.43+.115*e.rank.legs)}function $p(n,e){let t=qp(n,e);if(t<0||Ut(n.pos,e[t])>2.48||n.gen>=4||n.meals>=3)return null;let i=e[t],s=i[0]-n.pos[0],r=i[1]-n.pos[1],o=s||r?Math.atan2(s,r):n.heading,a=Xh(.81,1.52-Ut(n.pos,i));return{i:t,p:i,a:o,side:[i[0]-a*Hx(o),i[1]+a*zx(o)],elapsed:0}}function Xx(n,e,t,i,s){return s||Ut(n.pos,e.p)>2.5||n.eaten.includes(e.i)?"stop":Ut(t,e.p)>1.85?"wait":(e.elapsed+=i,e.elapsed<1.65-1e-9?"eat":(n.eaten.push(e.i),n.meals++,n.hp=Wh(100,n.hp+15),"done"))}function qx(n,e,t,i,s,r){if(n.swam||n.rank.fins||n.won)return"follow";if(i&&s)return n.swam=!0,"learned";if(!n.route||!i||(r&&(e.waited=!0),e.waited))return"follow";let o=e.hesitate||0;return e.hesitate=o+t,e.hesitate>=2.8?(e.waited=!0,"follow"):o?"wait":"listen"}var{min:qh,max:as,ceil:V2,atan2:Zx,sin:vc,cos:Zh}=Math,Va=(n,e)=>Zx(e[0]-n[0],e[1]-n[1]),W2=(n,e,t)=>n+Zx(vc(e-n),Zh(e-n))*t,Yx=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite),or=n=>Number.isFinite(n)?as(0,n):0,Wa=(n,e)=>sn(n,e)<-.55,em=1.05,Kx=.31;function _c(n,e,t){let i=as(1,V2(Ut(n,e)/.34));for(let s=1;s<=i;s++){let r=(e[0]-n[0])*s/i,o=(e[1]-n[1])*s/i,a=n[0]+r,l=n[1]+o;if(Wa(a,l))return!1;if(t){let[c,u]=t(n,r,o);if((a-c)**2+(l-u)**2>1e-4)return!1}}return!0}function tm(n,e,t){n.lastSeen=[...e],n.alert=t}function Yh(n){n.alert=0,n.lastSeen=null}function yc(n){n.attack=n.lunge=0,n.aim=null}function nm(n){if(n.route||n.hp<=0||Wa(...n.pos))return!1;let e=!1;for(let t of n.hunters)t.hp<=0||Ut(t.pos,n.pos)>14||!_c(t.pos,n.pos)||(tm(t,n.pos,5.5),e=!0);return e}function X2(n,e){let t=Va(n.pos,e.pos),i=Ut(n.pos,e.pos)+.95;n.aim=[n.pos[0]+vc(t)*i,n.pos[1]+Zh(t)*i],n.delay=n.attack=em,n.angle=t,n.behavior="crouch",n.action="brace"}function q2(n,e){n.action="idle",n.behavior="idle",n.death=as(0,or(n.death)-e),n.cool=as(0,or(n.cool)-e),n.stun=as(0,or(n.stun)-e),n.alert=as(0,or(n.alert)-e),(!n.alert||!Yx(n.lastSeen)||Ut(n.lastSeen,n.pos)>24)&&Yh(n),n.attack=or(n.attack),n.lunge=or(n.lunge),!Yx(n.aim)||Ut(n.aim,n.pos)>6.5||n.attack>em||n.lunge>Kx?yc(n):n.attack&&(n.delay=em),n.hp||(yc(n),Yh(n))}function jp(n,e,t,i,s){let r=Ut(n.pos,e);if(r<.24)return;let o=Va(n.pos,e),a=qh(r,i*t);n.angle=W2(n.angle,o,qh(1,i*8));let l=vc(o-Va(n.pos,[0,0]))<0?-1:1;for(let c of[0,l*.85,l*1.68,-l*1.68]){let u=s(n.pos,vc(o+c)*a,Zh(o+c)*a);if(!(Ut(u,n.pos)<a*.12)&&!(Wa(...u)&&!Wa(...n.pos))){n.pos=u,n.action=t>3?"run":"walk";return}}}function Qx(n,e,t,i,s,r){if(n.hp<=0)return null;let o=i.guard&&n.breath>2&&!e.boost;e.braced=o?or(e.braced)+t:0,e.bite=as(0,or(e.bite)-t),e.recover=as(0,or(e.recover)-t);let a=n.route||i.protected,l=Wa(...n.pos),c=i.moving&&i.speed&&!o,u=c?13:o||!i.moving?4:i.wading?9:6.5,h=null,f=1/0,d=null;i.feeding&&!a&&nm(n);function m(y,p){let g=y.hp;Px(n,y,p==="counter")&&(p==="bite"?(e.bite=.51,n.heading=Va(n.pos,y.pos)):(y.stun=1.55,y.behavior="recover",e.recover=.45),y.hp?tm(y,n.pos,2.2):(y.death=1,yc(y),Yh(y)),r(p,y,!y.hp,g-y.hp))}for(let[y,p]of n.hunters.entries()){if(q2(p,t),p.hp<=0)continue;let g=Ur[y],x=Ut(p.pos,n.pos);Number.isFinite(p.angle)||(p.angle=Va(p.pos,g));let v=Ut(g,p.pos)<18||x<3.05,b=!a&&!l&&v&&x<=u&&_c(p.pos,n.pos,s);if(a||!v?Yh(p):b&&tm(p,n.pos,2.2),(a||p.stun)&&yc(p),p.stun)p.behavior="recover";else if(p.attack)p.attack=as(0,p.attack-t),p.action="brace",p.behavior="crouch",p.attack||(p.lunge=Kx);else if(p.lunge){p.behavior="lunge",p.action="bite";let w=qh(1,t/p.lunge),_=p.pos,S=[_[0]+(p.aim[0]-_[0])*w,_[1]+(p.aim[1]-_[1])*w];if(p.lunge=as(0,p.lunge-t),_c(_,S,s)?p.pos=S:p.lunge=0,!l&&Ut(p.pos,n.pos)<2.3&&_c(p.pos,n.pos,s)&&(p.lunge=0,!e.recover))if(o&&e.braced<=.55)m(p,"counter");else{e.recover=.94,e.flash=.24;let I=qh(n.hp,o?4:as(7,17-3*n.rank.armor));if(n.hp-=I,r(o?"block":"hurt",p,!1,I),!n.hp)return null}p.lunge||(p.cool=1.15,yc(p))}else if(b&&x<=4.6&&!p.cool)X2(p,n),r("alert",p);else if(b){let w=x<5.25||c;p.behavior=w?"pursue":"stalk",x>2.28&&jp(p,n.pos,w?4.45:2.05,t,s)}else p.alert>0?(p.behavior="search",jp(p,p.lastSeen,2.25,t,s)):Ut(p.pos,g)>.36&&(p.behavior="return",jp(p,g,1.85,t,s));if(!p.hp||a||l)continue;let M=Ut(p.pos,n.pos);if(M<1.86&&!e.boost&&!p.attack&&!p.lunge){let w=M===0?p.angle+Math.PI:Va(n.pos,p.pos),_=s(p.pos,(1.86-M)*vc(w),(1.86-M)*Zh(w));Wa(..._)||(p.pos=_)}(p.attack||p.lunge)&&(!d||p.attack<d.attack)&&(d=p),M<f&&(M<=3.05||b)&&_c(p.pos,n.pos,s)&&(f=M,h=p)}return i.bite&&!e.bite&&!e.boost&&!a&&(!h||f>3.05?r("miss"):n.breath<10?r("tired"):m(h,"bite")),d?.hp>0?d:h?.hp>0?h:null}var{sin:wo,cos:bc,PI:To,min:rm,max:wc,exp:Y2}=Math,im=n=>rm(1,wc(0,n)),qa=n=>n.map(e=>new Ue(e)),Z2=qa([7688249,4864038,9660231,5850928]),K2=qa([13083767,9726790,11833961]),Q2=qa([9287859,12443611,15267565]),Jx=qa([10319412,11896643,9275444,14658644]),J2=qa([5534004,9346625,4486967]),[$2,j2,ew]=qa([14334351,11705202,13744245]),$x=0,Mc=1,sm=2,Sc=3,Xa=4;function tw(n,e){let t=new Ol;t.setAttribute("position",new $e([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new zl(new Float32Array(12*e),12);i.setUsage(Ki);for(let[o,a]of[["center",0],["ink",4],["drift",8]])t.setAttribute(o,new ds(i,4,a));let s=new Kn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),r=new pt(t,s);return r.name="Silt, soil and spray",r.frustumCulled=!1,r.renderOrder=4,n.add(r),{buffer:i.array,finish(o){r.visible=o!==0,t.instanceCount=o,o&&(i.clearUpdateRanges(),i.addUpdateRange(0,12*o),i.needsUpdate=!0)}}}function nw(n,e){let t=new St;t.setAttribute("position",new $e([0,0,-1,-.38,.08,-.46,.43,.14,-.49,.05,.21,0,-.36,.2,.34,.35,.24,.41,-.08,.48,1],3)),t.setIndex([0,1,3,0,3,2,1,4,3,2,3,5,4,6,3,5,3,6]),t.computeVertexNormals();let i=new Tn(t,new Pn({side:Lt}),e);return i.instanceMatrix.setUsage(Ki),i.frustumCulled=!1,i.name="Windblown leaves",n.add(i),i}function iw(n,e,t){let i=new St,s=new zs(new Float32Array(e*(t+1)*3*7),7);s.setUsage(Ki),i.setAttribute("position",new ds(s,3,0)),i.setAttribute("color",new ds(s,4,3));let r=[];for(let a=0;a<e;a++)for(let l=0;l<t;l++)for(let c=0;c<2;c++){let u=(a*(t+1)+l)*3+c;r.push(u,u+1,u+3,u+1,u+4,u+3)}i.setIndex(r);let o=new pt(i,new Ht({vertexColors:!0,side:Lt,transparent:!0,depthWrite:!1,forceSinglePass:!0}));return o.frustumCulled=!1,o.name="Surface ripples",o.renderOrder=3,n.add(o),{buffer:s.array,finish(a){o.visible=a!==0,i.setDrawRange(0,a*t*12),a&&(s.clearUpdateRanges(),s.addUpdateRange(0,a*(t+1)*21),s.needsUpdate=!0)}}}function jx(n,e){let t=new Kt;t.name="Shore effects",n.add(t);let i=22,s=Array.from({length:112},()=>({live:!1})),r=Array.from({length:16},()=>({live:!1})),o=Array.from({length:16},()=>({})),a=tw(t,s.length),l=nw(t,s.length),c=iw(t,r.length,i),u=new At,h=0,f=0,d=0,m=0,y=0,p=17,g=!1,x=1;function v(F=0,D=1){return p=Math.imul(p,1664525)+1013904223>>>0,F+(D-F)*(p/4294967296)}let b=F=>F[Math.floor(v()*F.length)];function M(){h=f=d=m=y=0,g=!1,x=1,p=17;for(let F of s)F.live=!1;for(let F of r)F.live=!1;a.finish(0),c.finish(0),l.count=0,t.visible=!1}function w(F,D){if(!Number.isFinite(D?.[0])||!Number.isFinite(D?.[1]))return;let k=o[rm(d,o.length-1)];k.kind=F,k.x=D[0],k.z=D[1],d=rm(o.length,d+1)}function _(F,D,k,E,A,B,Z,ce,Y,fe,de=0){let le=s[h];h=(h+1)%s.length,le.live=!0,le.type=F,le.color=D,le.age=-de,le.life=fe,le.x=k,le.y=E,le.z=A,le.vx=wo(B)*Z,le.vy=ce,le.vz=bc(B)*Z,le.size=Y,le.phase=v(0,2*To),le.spin=v(4,9),le.drag=F===Xa?1.73:F===Mc||F===Sc?2.7:.41,le.weight=F===Xa?3.25:F===Sc?.64:F===Mc?.46:9.81}function S(F,D,k,E,A){let B=r[f];f=(f+1)%r.length,B.live=!0,B.x=F,B.z=D,B.age=-A,B.life=v(.63,.94),B.a=k,B.span=v(2.5,3.46),B.speed=E*v(1.21,1.72)}function I(F,D,k,E){let A=e(F,D);if(A<m+.007){S(F,D,k,E,0),S(F,D,k+v(-.41,.41),E*.82,.098);for(let Z=0;Z<Math.ceil(11*E);Z++){let ce=k+v(-1.25,1.25);_(sm,b(Q2),F,m+.018,D,ce,v(.41,2.25)*E,v(.62,2.92)*E,v(.012,.039),.83,v(0,.055))}return}let B=A<.75;for(let Z=0;Z<Math.ceil(6*E);Z++){let ce=k+v(-.99,.99);_($x,b(B?K2:Z2),F,A+.041,D,ce,v(.67,2.44)*E,v(.8,2.14)*E,v(.013,.035),.62,v(0,.04))}if(A>m+.14)for(let Z=0;Z<3;Z++)_(Mc,B?$2:j2,F,A+.046,D,k+v(-.92,.92),v(.79,1.69)*E,v(.28,.59)*E,v(.16,.29)*E,v(.43,.78),Z*.023);!B&&E>.79&&_(Xa,b(Jx),F,A+.055,D,k+v(-.8,.8),v(.81,1.69),v(1.14,1.64)*E,v(.047,.087),1.03)}function R(F,D,k,E,A,B){let Z=wo(y),ce=bc(y);I(F+Z*k+ce*E*.263,D+ce*k-Z*E*.263,B,A)}function N(F,D,k){let E=k==="pickup",A=k==="victory",B=wc(m,e(F,D)),Z=E?.21:A?1.62:.93;for(let ce=0;ce<(E?9:A?22:14);ce++){let Y=ce%4===0,fe=F+v(-Z,Z),de=D+v(-Z,Z),le=wc(e(fe,de),m,B),ie=E?v(.49,.82):A?v(.51,1.56):v(.14,.58);_(Y?Xa:Sc,Y?b(E?J2:Jx):ew,fe,le+ie,de,E?v(-To,To):v(.66,1.87),v(.45,1.31),v(.13,.76),Y?v(.044,.083):v(.009,.021),A?1.63:1.06,v(0,E?.14:A?.72:.44))}}function U({kind:F,x:D,z:k}){if(F==="splash"){if(g)return;x=-x,R(D,k,-.39,x,.67,y+To-x*.72)}else if(F==="bound")for(let E of[-1,1])R(D,k,-.46,E,1.04,y+To-E*.49);else if(F==="hit"||F==="hurt"||F==="counter"){let E=F==="hit"?y:y+To;for(let A of[-1,1])R(D,k,F==="hit"?-.33:.38,A,F==="counter"?1.1:.86,E+A*.82)}else(F==="pickup"||F==="victory"||F==="evolve")&&N(D,k,F)}function G(F){let D=a.buffer,k=0,E=0;for(let A of s){if(!A.live||(A.age+=F,A.age<0))continue;if(A.age>=A.life){A.live=!1;continue}let B=A.age,Z=B/A.life,ce=A.phase+A.spin*B,Y=(1-Y2(-A.drag*B))/A.drag,fe=A.type===Xa||A.type===Sc||A.type===Mc,de=A.x+A.vx*Y+(fe?.55*(B-Y):0),le=A.z+A.vz*Y+(fe?.18*(B-Y):0),ie=A.y+A.vy*Y-A.weight*(B-Y)/A.drag,Se=wc(m,e(de,le));if(ie<=Se){A.live=!1;continue}let Ee=im((1-Z)*3)*im((ie-Se)*14);if(A.type===Xa){u.position.set(de,ie,le),u.rotation.set(.49*wo(ce),ce,.65*bc(ce*1.7)),u.scale.setScalar(A.size*Ee),u.updateMatrix(),l.setMatrixAt(E,u.matrix),l.setColorAt(E++,A.color);continue}let te=A.type===Mc,ge=te?A.size*(.42+1.32*Z):A.size,oe=te?.28*(1-Z):A.type===sm?.71:A.type===Sc?.62:.94,z=A.type===sm?.012:A.type===$x?.003:0;D[k++]=de,D[k++]=ie,D[k++]=le,D[k++]=ge,D[k++]=A.color.r,D[k++]=A.color.g,D[k++]=A.color.b,D[k++]=oe*Ee,D[k++]=z*A.vx,D[k++]=z*(A.vy-A.weight*B),D[k++]=z*A.vz,D[k++]=A.type}return l.count=E,E&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0),a.finish(k/12),E+k}function C(F){let D=c.buffer,k=0,E=0;for(let A of r){if(!A.live||(A.age+=F,A.age<0))continue;if(A.age>=A.life){A.live=!1;continue}let B=A.age/A.life,Z=.12+A.speed*B*(1.25-.25*B);for(let ce=0;ce<=i;ce++){let Y=ce/i,fe=A.a+A.span*(Y-.5),de=wo(fe),le=bc(fe),ie=Z*(1+.029*wo(fe*7+A.x)+.014*wo(fe*16+A.z)),Se=m-e(A.x+ie*de,A.z+ie*le),Ee=im(Se*8)*wo(Y*To)*(1-B)*(.72+.27*bc(fe*5+B*3)),te=.042+.056*(1-B);for(let ge=0;ge<3;ge++){let oe=ie+(ge-1)*te;D[E++]=A.x+de*oe,D[E++]=m+.021,D[E++]=A.z+le*oe,D[E++]=ge===1?.87:.034,D[E++]=ge===1?.97:.22,D[E++]=ge===1?.92:.26,D[E++]=Ee*(ge===1?.63:ge===0?.19:0)}}k++}return c.finish(k),k}function H(F,D,k=!1){let E=wc(0,F);y=D.heading||0,m=3*(D.tide||0);for(let A=0;A<d;A++)U(o[A]);if(d=0,g&&!k)for(let A of[-1,1])R(D.pos[0],D.pos[1],.48,A,.92,y+A*1.21);g=k,t.visible=G(E)+C(E)>0}return M(),{burst:w,update:H,reset:M}}var{sin:Xt,PI:Eo,exp:sA,min:sw,max:am}=Math,rw=2*Eo,Ct=(n,e)=>n+Math.random()*(e-n),om=n=>n[Math.floor(Math.random()*n.length)],e1=()=>Math.random()*2-1;function ow(n,e){let t=Math.ceil(e*14),i=n.createBuffer(1,t,e),s=n.createBuffer(1,t,e),r=i.getChannelData(0),o=s.getChannelData(0),a=0,l=0,c=0;for(let u=0;u<t;u++){let h=e1();a=.997*a+.095*h,l=.965*l+.28*h,c=.58*c+.89*h,r[u]=(a+l+c+.16*h)*.158,o[u]=h}return{air:i,water:s}}function aw(n,e,t){let i={tern:.51,wren:.19,dove:.71,contact:.68,young:.45,hurt:.33,growl:.83}[t],s=n.createBuffer(1,Math.ceil(i*e),e),r=s.getChannelData(0),o=0,a=0,l=0,c=.01;for(let u=0;u<r.length;u++){let h=u/r.length,f=u/e,d=Xt(Eo*h),m=Xt(Eo*h**.77),y=e1();a+=.016*(y-a),l+=.34*(y-l);let p,g,x,v;switch(t){case"wren":p=1790+975*Xt(Eo*h**1.4)-690*h+46*Xt(158*f),g=d**1.25,x=.08,v=.036;break;case"tern":p=790+424*Xt(Eo*h**.58)-157*h+27*Xt(62*f+h),g=m*(.83+.17*Xt(57*f)),x=.22,v=.08;break;case"dove":p=365+41*d-96*h+7*Xt(51*f),g=m**1.6,x=.14,v=.055;break;case"growl":p=72+21*Xt(Eo*h**.72)-23*h+6*Xt(69*f)+4*Xt(112*f),g=m**.76*(.76+.13*Xt(113*f)+.11*Xt(67*f+.8)),x=1,v=.58;break;case"hurt":p=189+152*Xt(Eo*h**.42)-85*h+12*Xt(67*f),g=m**1.4,x=.74,v=.38;break;default:{let _=t==="young";p=(_?347:193)*(1+.29*d+.12*Xt(6*h)-.17*h+.042*Xt(36*f)),g=m*(.84+.16*Xt(27*f)),x=_?.31:.49,v=.21}}o+=rw*p*(1+a*x*2.4)/e;let b=Xt(o)+x*(.81*Xt(2*o+.7)+.55*Xt(3*o-.37)+.27*Xt(5*o+.24)),M=t==="growl"?.48*Xt(.5*o)*Xt(4*o+l)+.22*Xt(7*o):0,w=g*(b+M+v*l*(.72+.25*Xt(o)));r[u]=w,c=am(c,Math.abs(w))}for(let u=0;u<r.length;u++)r[u]/=c;return s}function t1(n){let e=sw(24e3,n.sampleRate),{air:t,water:i}=ow(n,e),s=new Map,r=new Map,o=new Set,a=k=>{let E=n.createGain();return E.gain.value=k,E.connect(n.destination),E},l=a(0),c=a(0),u=a(.88),h=!0,f="quiet",d=1,m=0,y=0,p=0,g=0;function x(k,E,A,B){k.cancelScheduledValues(E),k.setTargetAtTime(A,E,B)}function v(k,E){for(let A of o)!E&&A.mix===u||(A.src.stop(k+.08),o.delete(A))}function b(k,E,A,B,Z,ce,Y,fe,de,le=!1){if(o.size>=(le?24:k===u?22:16))return;let ie=n.createBufferSource(),Se=n.createGain(),Ee=n.createStereoPanner();Ee.pan.value=ce,Ee.connect(k),ie.buffer=A,ie.playbackRate.value=B;let te;if(de){let[$,J,_e]=de;te=n.createBiquadFilter(),te.type="bandpass",te.Q.value=_e,te.frequency.setValueAtTime($,E),te.frequency.exponentialRampToValueAtTime(J,E+Z),ie.connect(te).connect(Se)}else ie.connect(Se);Se.connect(Ee);let ge=Se.gain;ge.setValueAtTime(0,E);for(let[$,J]of fe)ge.linearRampToValueAtTime(Y*J,E+Z*$);ge.linearRampToValueAtTime(0,E+Z);let oe={src:ie,mix:k};o.add(oe),ie.onended=()=>{o.delete(oe),ie.disconnect(),te?.disconnect(),Se.disconnect(),Ee.disconnect()};let z=Ct(0,am(0,A.duration-Z*B-.002));ie.start(E,z),ie.stop(E+Z+.005)}let M=[[.13,.36],[.29,.86],[.39,1],[.55,.67],[.61,.74],[.78,.28],[.92,.08]],w=[[.18,.26],[.36,.82],[.4,1],[.54,.69],[.75,.35],[.92,.05]],_=[[.045,.88],[.12,1],[.28,.6],[.58,.23],[.85,.04]],S=[[.02,1],[.92,1]];function I(k,E,A,B,Z,ce,Y,fe,de=.83,le=_){b(k,E,A,Ct(.84,1.1),B,ce,Z,le,[Y,fe,de])}function R(k,E,A,B,Z,ce=1){s.has(E)||s.set(E,aw(n,e,E));let Y=s.get(E);b(k,A,Y,ce,Y.duration/ce,B,Z,S,null,E==="growl"||E==="hurt")}function N(k,E){let A=Ct(-.52,.52),B=Ct(.83,1.15),Z=Ct(5.4,8.25);I(l,k,t,Z,.151*B,A,Ct(108,170),Ct(225,342),.62,E?[[.04,.68],[.21,1],[.47,.76],[.71,.26],[.87,.09]]:M),I(l,k+Z*.14,i,Z*.58,.068*B,A*.56,1720,586,.61,w),I(l,k+Z*.32,t,Z*.61,.068*B,-A,1260,332,.8,w),m=k+Z*Ct(.49,.74)}function U(k){let E=om([-1,1])*Ct(.39,.81),A=Ct(7.2,10.7);I(l,k,t,A,.077,E,Ct(280,530),720,.76,M),I(l,k+.43,t,A*.73,.046,-E,1260,Ct(1890,2970),.87,w),y=k+A*Ct(.52,.79)}function G(k){let E=Ct(-.85,.85),A=Ct(.88,1.13),B=om(["tern","wren","dove"]),Z=B==="wren"?.024:B==="dove"?.048:.033;if(R(l,B,k,E,Z,A),B==="wren"){let ce=Ct(.161,.29);R(l,B,k+ce,E,Z*.74,A*Ct(.91,1.16)),Math.random()<.47&&R(l,B,k+ce*1.87,E,Z*.49,A*.9)}Math.random()<.36&&R(l,B,k+Ct(.93,2.14),-E*.76,Z*.48,A*Ct(.8,1.04)),p=k+Ct(5.1,13.4)}function C(k){let E=Ct(4.3,7.1),A=Ct(-.43,.43);I(c,k,t,E,.34,A,Ct(90,130),Ct(62,88),1.28,M),I(c,k+.21,t,E*.89,.17,-A,Ct(237,319),126,2.7,w),f==="urgent"&&I(c,k+.37,i,E*.77,.082,-A,810,2020,.58,M),g=k+E*Ct(.44,.61)}function H(k,E=!0){let A=n.currentTime;E!==h&&(h=E,x(u.gain,A,E?.88:0,.012),E||(v(A,!0),r.clear()));let B=E&&n.state==="running"?k:"quiet";if(B!==f){if(B==="quiet")x(l.gain,A,0,.014),x(c.gain,A,0,.014),v(A,!1);else{let Z=f==="quiet";x(l.gain,A,B==="calm"?1.17:B==="urgent"?1.28:.98,.67),x(c.gain,A,B==="urgent"?.95:B==="chase"?.64:0,.56),Z&&(N(A+.008,!0),y=A+.12,p=A+Ct(1.8,5.6),g=A)}f=B}f!=="quiet"&&(A>=m&&N(A+.008,!1),A>=y&&U(A+.008),f==="calm"?A>=p&&G(A+.008):(A>=g&&C(A+.008),p=am(p,A+3.7)))}function F(k){if(!h||n.state!=="running")return;let E=n.currentTime+.004;if(E<(r.get(k)??0))return;let A=Ct(.92,1.08),B=Ct(-.11,.11),Z=.1;switch(k){case"step":{d=-d;let ce=d*.09,Y=Ct(.8,1.16);I(u,E,t,.14,.359*Y,ce,264*A,103,.66),I(u,E+.013,i,.15,.134*Y,ce,1670*A,516,.84);break}case"splash":{d=-d;let ce=d*.17;I(u,E,t,.285,.236,ce,435*A,145,.56),I(u,E+.014,i,.32,.174,ce,2500*A,643,.78),I(u,E+Ct(.055,.108),i,.16,.082,-ce*.61,2050,3610,.77),Z=.14;break}case"feed":I(u,E,i,.115,.13,B,1630,390,.75),I(u,E+.081,t,.27,.17,B,631,261,.63),I(u,E+Ct(.17,.23),i,.085,.093,B,2120,750,.98),Z=.29;break;case"pickup":I(u,E,t,.149,.117,B,880,1900,.6),Z=.21;break;case"bound":I(u,E,t,.32,.216,B,483,1380,.8,w),I(u,E+.016,i,.19,.086,-B,1550,602,.65),Z=.22;break;case"young":R(u,"young",E,.27,.092,A),Z=1.45;break;case"call":R(u,"contact",E,0,.156,A),R(u,"young",E+Ct(.54,.81),om([-.34,.34]),.071,A*1.07),Z=1.02;break;case"alert":R(u,"growl",E,B,.242,A),I(u,E,t,.76,.178,B,587,235,1.12,w),Z=.72;break;case"hurt":R(u,"hurt",E,B,.157,A),I(u,E+.018,t,.26,.162,B,751,251,.74),Z=.29;break;case"counter":case"hit":I(u,E,t,.231,.51,B,372*A,96,.64),I(u,E+.009,i,.14,.197,B,1770*A,310,.76),k==="counter"&&I(u,E+.068,t,.29,.203,-B,932,188,.87),Z=.18;break;case"miss":I(u,E,t,.202,.164,B,1520*A,382,.67,w),Z=.19;break;case"evolve":I(u,E,t,1.12,.155,-.25,479,1295,.72,M),I(u,E+.11,i,.94,.074,.25,1790,812,.65,w),Z=1.13;break;default:return}r.set(k,E+Z)}function D(){H("quiet",!1)}return{update:H,cue:F,stop:D}}var n1={legs:`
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
    <path fill="#d4a867" d="M24 15 Q26 10 30 12 Q33 16 28 18Z"/> `};function Kh(n){return Object.hasOwn(n1,n)?`<svg class="sketch" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#f5e4bd" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
      ${n1[n]}
    </g>
  </svg>`:""}var lm={trails:["Open paths","Long-legged young kept up on long trips between feeding grounds."],water:["Deep water","Young with broad fins could reach food on the far bank."],hunters:["Hunting grounds","Thick plates helped the young survive Bankstalker bites."],heights:["Windy slopes","Young with wide sails could ride the updrafts across gaps."],mixed:["Mixed coast","Several different builds survived along this stretch of coast."]},lw={legs:["Longer strides","Farther strides","Tall running legs"],armor:["Thicker plates","Overlapping plates","Heavy armor"],wings:["Wider sails","Broad sails","Full wind sails"],fins:["Broader fins","Deep fins","Full tide fins"]};function cm(n){return lm[n.habitat][1]}function um(n,e){return lw[e][n.rank[e]]||Es[e][0]}function i1(n,e){return'<button class="heir" data-go="pick-'+e+'">'+Kh(e)+"<div>"+um(n,e)+"<small>"+Es[e][1]+"</small></div></button>"}function s1(n){return n.gen>=4?"Four generations on Orra":lm[Vp(n)][0]+" \xB7 Generation "+n.gen}function r1(n){let{born:e,records:t}=n.population,i={mixed:"The young already differ at birth. Some have longer legs. Others have wider fins, sails or thicker plates.",water:"Your family has been crossing deep water. Young with broad fins have an easier swim.",hunters:"Bankstalkers have been closing in. Young with thick plates are more likely to survive a bite.",heights:"Your family has been traveling high on the slopes. Here the wind can lift a youngster with wide sails.",trails:"Your family has been foraging on dry ground. Long-legged young can travel farther between meals."},s=vi.filter(c=>n.rank[c]).map(c=>Es[c][0].toLowerCase()),o="<p>"+(n.gen<4?i[Vp(n)]:"Your family has reached the fourth generation.")+(s.length?" Your family carries "+new Intl.ListFormat("en").format(s)+".":"")+"</p>",a=t.slice().reverse().map(c=>{let u=vi.indexOf(c.followed),h=c.sibling?" Your sibling inherited "+Es[c.sibling][0].toLowerCase()+".":"";return"<li>"+Kh(c.followed)+"<div><small>Generation "+c.gen+" &nbsp; \xB7 &nbsp; "+lm[c.habitat][0]+"</small><strong>"+Es[c.followed][0]+"</strong><p>"+cm(c)+" Across the coast, "+c.survivors[u]+" of "+c.born[u]+" with "+Es[c.followed][0].toLowerCase()+" survived."+h+"</p></div></li>"}).join(""),l='<table class="census"><caption>Young born on the coast</caption><thead><tr><th>Trait</th><th>First record</th><th>Now</th></tr></thead><tbody>'+vi.map((c,u)=>'<tr><th scope="row">'+Kh(c)+Es[c][0]+"</th><td>"+(t[0]?.born[u]??e[u])+"</td><td>"+e[u]+"</td></tr>").join("")+"</tbody></table>";return o+(a?'<ol class="ancestry">'+a+"</ol>":"")+l+'<p class="aside">Each season, survivors raise the next generation. Four of the 48 young come from neighboring habitats, bringing rare traits back to the coast.</p>'}var{sin:Ro,cos:Qh,PI:l1,max:Ao,min:o1,abs:fA}=Math,hm=l1*2,cw=Q,{clamp:c1}=js,a1=["legs","armor","fins","wings"],uw=[16759127,16751188,5307356,16767604];function u1(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function hw(){let n=document.createElement("canvas"),e=n.width=960,t=n.height=560,i=n.getContext("2d"),s=u1(7531),r=i.createLinearGradient(0,0,0,t);["#365754","#8bb99b","#ffdf92","#548f78","#10383e"].forEach((u,h)=>r.addColorStop(h/4,u)),i.fillStyle=r,i.fillRect(0,0,e,t);let o=i.createRadialGradient(693,104,0,693,104,361);o.addColorStop(0,"#fff5bd"),o.addColorStop(.43,"#ffe49699"),o.addColorStop(1,"#ffd67900"),i.fillStyle=o,i.fillRect(0,0,e,t);let a=(u,h,f,d,m,y=0)=>{i.fillStyle=m,i.beginPath(),i.ellipse(u,h,f,d,y,0,hm),i.fill()};i.save(),i.filter="blur(7px)";for(let u=0;u<3;u++){let h=["#5786774f","#2b64596b","#123f3d98"][u];for(let f=0;f<14;f++){let d=f%2?-20+s()*(605-u*225):e+20-s()*(605-u*225),m=9+s()*8+u*5;i.strokeStyle=h,i.lineWidth=m,i.beginPath(),i.moveTo(d,400),i.quadraticCurveTo(d+s()*110-55,220,d-40,-50),i.stroke();for(let y=0;y<5;y++)a(d-75+s()*139,-62+s()*156,65,41,h,s()*.8-.4)}for(let f=0;f<39;f++)a(s()*e,349+u*52+s()*67,129,31+s()*25,h,s()*.19-.09)}for(let u=0;u<7;u++){let h=530+s()*300;i.fillStyle="#ffeb9c17",i.beginPath(),i.moveTo(h,-30),i.lineTo(h-345,406),i.lineTo(h-253,406),i.lineTo(h+28,-30),i.fill()}i.restore();for(let u=0;u<120;u++){let h=s()*e,f=s()*t,d=s()>.6,m=d?4+s()*11:1+s()*2;a(h,f,m,m,d?"#fff4a919":"#fffac47b")}let l=i.createRadialGradient(e/2,211,165,e/2,211,534);l.addColorStop(0,"#0b242900"),l.addColorStop(1,"#03202ae3"),i.fillStyle=l,i.fillRect(0,0,e,t);let c=new to(n);return c.colorSpace=on,c}function fw(n){let e=u1(821),t=new Xi(1.37,1.19,.38,54,9),i=t.getAttribute("position"),s=new Ue,r=[];for(let x=0;x<i.count;x++){let v=i.getX(x),b=i.getY(x)-.19,M=i.getZ(x),w=Math.atan2(M,v),_=1+.029*Ro(3*w+.3)+.019*Qh(11*w)+.012*Ro(19*w)+.016*Ro(35*b);Math.hypot(v,M)>.9&&(b-=.015+.008*Ro(13*w),v*=_,M*=_),i.setXYZ(x,v,b,M),s.setHex(b>-.048?5796675:b>-.104?4544068:b>-.19?2967618:1848887),s.multiplyScalar(.82+e()*.35),r.push(s.r,s.g,s.b)}t.setAttribute("color",new $e(r,3)),t.computeVertexNormals();let o=new Pn({vertexColors:!0}),a=new pt(t,o);a.receiveShadow=!0,n.add(a);let l=new Cl(0,1.31,74,13);l.rotateX(-l1/2);let c=l.getAttribute("position"),u=[],h=new Ue(11770983),f=new Ue(7902805);for(let x=0;x<c.count;x++){let v=c.getX(x),b=c.getZ(x),M=Math.hypot(v,b),w=c1((M-.48)*1.7,0,1),_=1-.59*Math.exp(-6.3*v*v-2.5*b*b);s.copy(h).lerp(f,w).multiplyScalar(_*(.76+e()*.32)),u.push(s.r,s.g,s.b),c.setY(x,.001-w*(.007+e()*.009))}l.setAttribute("color",new $e(u,3));let d=new pt(l,o);d.receiveShadow=!0,n.add(d);let m=new Tn(new Tr(1,0),new Pn,174),y=new At,p=0;function g(x,v,b,M,w,_,S,I,R){y.position.set(x,b,v),y.rotation.set(S,I,0,"YXZ"),y.scale.set(M,w,_),y.updateMatrix(),m.setMatrixAt(p,y.matrix),m.setColorAt(p++,s.setHex(R))}for(let x=0;x<29;x++){let v=hm*x/29,b=1.14+.18*e(),M=Qh(v)*b,w=Ro(v)*b;g(M,w,-.026,.061+e()*.092,.074,.09,0,-v,x%3?3629380:4084038);for(let _=0;_<4;_++){let S=.039+.052*e(),I=_*2.4;g(M+.035*Ro(I),w+.035*Qh(I),S*.45,.023,S,.012,.42+e()*.83,I,_%2?5608790:9812569)}x%3===0&&g(M,w,.105,.029,.041,.027,.38,-v,x%2?16755780:16772524)}m.count=p,n.add(m)}function dw(n){n.add(new so(16774368,11853534,1.57));let e=new qi(16770227,2.47);e.position.set(3.5,5,3),e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-2,right:2,bottom:-2,top:2,near:.1,far:12}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.009,e.shadow.bias=-56e-5,n.add(e);let t=new qi(16763767,3.11);t.position.set(.24,2,-4);let i=new qi(10611966,.93);i.position.set(-3,.65,2),n.add(t,i)}function pw(){let n=new WeakMap,e={value:new Nt},t={value:new Ue},i=[/^(Fl|Fr|Hl|Hr)(Upper|Lower|Hock|Foot)$/,/^(Ram|Shield|Plate)/,/^(Gill|Tip|Web)/,/^Sail/];function s(r){if(!r.isSkinnedMesh)return;let o=n.get(r.geometry);if(!o){let a=r.geometry.clone(),l=r.material.clone(),c=a.attributes.skinIndex,u=a.attributes.skinWeight,h=r.skeleton.bones.map(d=>i.findIndex(m=>m.test(d.name))),f=new Float32Array(c.count*4);for(let d=0;d<c.count;d++)for(let m=0;m<4;m++){let y=h[c.getComponent(d,m)];y>=0&&(f[4*d+y]+=u.getComponent(d,m))}a.setAttribute("traitLink",new ln(f,4)),l.onBeforeCompile=d=>{d.uniforms.traitFocus=e,d.uniforms.traitLight=t,d.vertexShader=`attribute vec4 traitLink; varying vec4 marking;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
marking=traitLink;`),d.fragmentShader=`varying vec4 marking; uniform vec4 traitFocus; uniform vec3 traitLight;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=traitLight*dot(marking,traitFocus);`)},o={geometry:a,material:l},n.set(r.geometry,o)}r.geometry=o.geometry,r.material=o.material}return{highlight:s,glow(r,o){e.value.set(0,0,0,0).setComponent(r,1);let a=(.078+.233*Math.exp(-o*1.79)+.052*Qh(o*3.4))*(r===0?.61:1);t.value.setHex(uw[r]).multiplyScalar(a)}}}function mw(){let n=new cw,e=new Zn,t=new tt,i=new tt;return(r,o)=>(e.makeEmpty(),r.parent.updateMatrixWorld(!0),r.traverseVisible(a=>{if(!a.isMesh)return;let l=a.geometry.attributes.position;if(a.isInstancedMesh)for(let c=0;c<a.count;c++){a.getMatrixAt(c,i),t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld).multiply(i);for(let u=0;u<l.count;u+=4)e.expandByPoint(n.fromBufferAttribute(l,u).applyMatrix4(t))}else{t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld);for(let c=0;c<l.count;c+=9)e.expandByPoint(a.getVertexPosition(c,n).applyMatrix4(t))}}),e)}function h1(){let n=new wa({antialias:!0,alpha:!1,powerPreference:"low-power"});n.shadowMap.enabled=!0,n.shadowMap.type=ro;let e=new Sr,t=new Ks(-2,2,1,-1,.1,16);t.position.set(0,1.13,6),t.lookAt(0,0,0),t.updateMatrixWorld(),e.background=hw();let i=new Kt;e.add(i),dw(e),fw(i);let s=pw(),r=mw(),o,a,l,c=null,u=0,h=0,f=0,d=0,m="",y="",p,g,x,v,b=null;function M(){l?.abort(),l=null,c=null,o=a=null}function w(R){M(),o=R,a=R.getContext("2d"),l=new AbortController;let N={signal:l.signal};R.style.touchAction="pan-y",R.style.cursor="grab",R.addEventListener("pointerdown",U=>{U.isPrimary&&(c={id:U.pointerId,start:U.clientX,angle:u},R.setPointerCapture(U.pointerId),R.style.cursor="grabbing")},N),R.addEventListener("pointermove",U=>{c?.id===U.pointerId&&(u=c.angle+(U.clientX-c.start)*hm/Ao(1,R.clientWidth))},N),R.addEventListener("lostpointercapture",()=>{c=null,R.style.cursor="grab"},N)}function _(R){if(!R)return;i.remove(R.root);let N=new Set;R.root.traverse(U=>{U.isSkinnedMesh&&!N.has(U.skeleton)?(N.add(U.skeleton),U.skeleton.dispose()):U.isInstancedMesh&&U.dispose()})}function S(){M(),h=f=u=d=0,v=void 0,b=null}function I(R,N,U,G,C=!1){if(!R)return;let H=R.clientWidth,F=R.clientHeight;if(!H||!F)return;let D=o1(2,Ao(1.5,window.devicePixelRatio||1),960/H),k=Math.round(H*D),E=Math.round(F*D),A=a1.concat("star").map(te=>U[te]||0).join(","),B=A!==m||y!==G,Z=o!==R||R.width!==k||R.height!==E;if(d+=c1(Number(N)||0,0,.12),!Z&&!B&&v===C&&d<1/24)return;let ce=d;d=0,h+=ce,o!==R&&w(R),Z&&(R.width=k,R.height=E,n.setSize(k,E,!1),b=null),B&&(m=A,y=G,_(p),_(g),p=er("reed"),g=er("reed"),g.root.traverse(s.highlight),i.add(p.root,g.root),x={...U,[G]:o1(3,(U[G]||0)+1)}),f=B||v!==C?0:f+ce,v=C,p.update(ce,"idle",U,h),g.update(ce,"idle",x,h);let Y=Ao(0,a1.indexOf(G)),fe=[1.05,.91,.94,1.13][Y];i.rotation.y=fe+u+.079*Ro(h*.71),s.glow(Y,f),g.root.visible=!0;let de=r(g.root,t);p.root.visible=C,g.root.visible=!C;let le=k/E,ie=Ao(1.89,(de.max.x-de.min.x)/.85,(de.max.y-de.min.y)*le/.745),Se=(de.max.x+de.min.x)/2,Ee=(de.max.y+de.min.y)/2-ie/le*.045;if(!b||c||B)b={x:Se,y:Ee,wide:ie};else{let te=1-Math.exp(-ce*7);b.x+=(Se-b.x)*te,b.y+=(Ee-b.y)*te,b.wide+=(ie-b.wide)*te}b.wide=Ao(b.wide,Ao(b.x-de.min.x,de.max.x-b.x)*2.15,Ao(b.y-de.min.y,de.max.y-b.y)*le*2.18),t.left=b.x-b.wide/2,t.right=b.x+b.wide/2,t.top=b.y+b.wide/le/2,t.bottom=b.y-b.wide/le/2,t.updateProjectionMatrix(),n.render(e,t),a.drawImage(n.domElement,0,0,k,E)}return{render:I,reset:S}}var Co="tidekin.coast.v1",f1="tidekin.manual.v1.",Jh=36,gw="This browser could not save the game. Check storage permissions and free space, then try again.";function xw(n){let e=t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&Math.hypot(...t)<75;return n&&e(n.pip)&&e(n.partner)&&[n.facing,n.tilt,n.zoom,n.watch,n.warden,n.gather].every(Number.isFinite)&&n.zoom>=3.3&&n.zoom<=8&&n.tilt>=-.08&&n.tilt<=1.03&&(!Number.isInteger(n.meal)||Number.isFinite(n.ate))}function fm(n,e){if(e==null)return null;let t=n===Co;try{let{saveInfo:i,...s}=JSON.parse(e),{mode:r="shore",progress:o=null,view:a=null,name:l,updated:c}=i??{},u=r==="shore"?o===null:r==="cell"?Sp(o):r==="orbit"?Tp(o):Op(r,o);if(Tx(s)&&s.hp>0&&u&&(!i||i.version===1)&&(t||typeof l=="string"&&l.trim()&&l.length<=Jh))return{id:n,auto:t,raw:e,state:s,mode:r,progress:o,view:xw(a)?a:null,name:t?"Autosave":l,updated:Number.isSafeInteger(c)&&c>0&&c<864e13?c:0}}catch{}return{id:n,auto:t,raw:e,name:t?"Autosave":"Unreadable save",updated:0}}function d1(n,{state:e,mode:t,progress:i,view:s},r){let o=JSON.stringify({...e,saveInfo:{version:1,name:r,updated:Date.now(),mode:t,progress:i,view:s}}),a=fm(n,o);if(!a.state)throw Error("This game cannot be saved at this point. Resume play and try again.");return a}function p1(n=()=>localStorage){let e=null;function t(){if(e)return e;try{return fm(Co,n().getItem(Co))}catch{return null}}function i(l){let c=d1(Co,l);try{n().setItem(Co,c.raw),e=null}catch{e=c,c.temporary=!0}return c}function s(){let l=[],c=t(),u="";try{let h=n();for(let f=0;f<h.length;f++){let d=h.key(f);if(d?.startsWith(f1)){let m=fm(d,h.getItem(d));m&&l.push(m)}}}catch{u="Saved games are unavailable. Allow this site to store data in your browser."}return l.sort((h,f)=>f.updated-h.updated),c&&l.unshift(c),e&&(u="Your current progress is only in this tab. Check browser storage before closing it."),{rows:l,error:u}}function r(l){if(l===e)return;let c;try{c=n().getItem(l.id)}catch{throw Error("This browser could not access your saved games.")}if(c!==l.raw)throw Error("This save changed in another tab. Please select it again.")}function o(l,c,u){if(c=c.trim(),!c||c.length>Jh||c.toLowerCase()==="autosave")throw Error("Choose a name other than Autosave.");if(u){if(u.auto)throw Error("Choose a named save to overwrite.");r(u)}let h=u?.id??f1+crypto.getRandomValues(new Uint32Array(4)).join("-"),f=d1(h,l,c);try{n().setItem(h,f.raw)}catch{throw Error(gw)}return f}function a(l){if(r(l),l===e){e=null;return}try{n().removeItem(l.id)}catch{throw Error("This browser could not delete that save.")}}return{current:t,autosave:i,list:s,saveAs:o,remove:a,check:r}}var ar={morning:["#76b8ba","#f2dfab","#fff5b9","#74a39a","#467f70","#4daba3","#b1e5c7"],noon:["#72b5ce","#dedfba","#fff2c6","#72a3a8","#486f7c","#3799a6","#8dd7cd"],evening:["#a27d93","#ffbc86","#ffefb0","#aa7772","#795869","#48818b","#a8bfb1"],village:["#76aeac","#f6d79a","#fff1bd","#b8a273","#6d8b68","#478479","#93c4a0"],dusk:["#505b83","#d78e83","#ffe0a5","#805e76","#534662","#3e6379","#8494ab"],tide:["#33566a","#94b9b8","#d0e1cb","#628390","#345669","#2f727e","#99ceca"],dawn:["#d47860","#ffd58d","#fff9c4","#d68f64","#985748","#559393","#bae0b4"],moon:["#36567f","#afa4c5","#ffefc5","#787c9e","#4b6383","#398683","#98cfc2"]};function $h(n,e,t,i){return`
    <rect width="112" height="76" fill="${n[0]}"/>
    <path fill="${n[1]}" opacity=".38" d="M0 8 Q53 17 112 6 V49 H0Z"/>
    <path fill="${n[1]}" d="M0 26 Q29 20 67 24 T112 18 V47 H0Z"/>
    <circle fill="${n[2]}" opacity=".16" cx="${e}" cy="${t}" r="${i*1.8}"/>
    <circle fill="${n[2]}" opacity=".26" cx="${e}" cy="${t}" r="${i*1.24}"/>
    <circle fill="${n[2]}" cx="${e}" cy="${t}" r="${i}"/>
    <path fill="#ffedd1" opacity=".53" d="M0 15 Q18 16 21 13 T36 13 L51 15 L24 17 H0Z
      M57 22 Q67 19 72 21 Q78 16 88 20 L102 22Z M77 8 L93 7 Q97 5 104 7 L112 8Z"/>
    <path fill="${n[3]}" d="M0 25 L12 30 L17 29 L26 34 L38 27 L41 29 L47 24 L53 29
      L56 28 L65 34 L74 29 L80 32 L87 26 L90 27 L98 21 L104 26 L112 23 V51 H0Z"/>
    <path fill="${n[1]}" opacity=".54" d="M0 33 Q27 37 49 33 T112 33 V42 H0Z"/>
    <path fill="${n[4]}" d="M0 31 Q12 29 24 38 L33 36 L51 41 Q64 34 77 37 Q97 26 112 33 V48 H0Z"/>
    <path fill="${n[1]}" opacity=".44" d="M0 38 Q33 41 68 39 T112 40 V44 H0Z"/>
    <path fill="${n[5]}" d="M0 43 H112 V76 H0Z"/>
    <path fill="${n[6]}" d="M0 43 H112 V45 L87 44 L72 46 L48 45 L20 47 L30 45 H0Z
      M12 54 L31 52 L43 54Z M45 59 L69 57 L74 58Z M80 51 L94 50 L108 52Z
      M9 69 L39 67 L55 69Z M53 72 L86 70 L93 71Z"/>
    <path transform="translate(${e} 0)" fill="${n[2]}" opacity=".76"
      d="M-10 44 H9 L-2 46 H-8Z M-6 48 L13 47 L4 49Z M-7 51 H7 L-2 53Z
        M-12 56 L7 55 L11 56 L1 57Z M-7 61 L5 60 L12 61 L-4 62Z M-2 66 L4 65 L7 66Z"/>`}function Di(n,e,t,i="#27594b",s="#80a25a"){return`<g transform="translate(${n} ${e}) scale(${t})">
    <path fill="#163c37" d="M-6 1 Q2 -6 -3 -17 L-13 -24 L-4 -21 L-7 -27 L1 -18
      L5 -29 L4 -21 L13 -25 L4 -17 Q0 -5 6 1Z"/>
    <path fill="${i}" d="M-18 -21 Q-20 -26 -12 -27 Q-12 -32 -4 -31 Q1 -36 7 -30
      Q17 -31 16 -26 Q23 -25 18 -21 L9 -21 L7 -23 Q2 -19 -5 -22 Q-10 -19 -18 -21Z"/>
    <path fill="${s}" d="M-17 -25 Q-16 -27 -12 -27 Q-9 -33 -4 -31 Q1 -36 7 -30
      L3 -30 L0 -28 L-7 -29 L-10 -26Z M7 -27 Q13 -31 16 -26 L11 -27Z"/>
  </g>`}function Lo(n,e){return`<path transform="translate(${n} ${e})" stroke="#244344" stroke-width="1.4" fill="none"
    d="M0 0 Q3 0 5 3 Q6 0 10 -1 M13 -4 Q15 -4 16 -2 Q17 -4 20 -4 M10 6 L13 8 L16 5"/>`}function _w(n){let e=n===3?ar.evening:n===2?ar.noon:ar.morning;return $h(e,n===2?39:75,n===3?28:18,n===3?12:9)+(n===2?`
      <path fill="#366366" d="M0 46 V38 L12 37 L20 21 L29 18 L34 26 L31 34 L37 45
        L29 44 Q24 34 18 44Z"/>
      <path fill="#7b9b79" d="M12 37 L20 21 L29 18 L23 25 L22 30Z"/>`:"")+Di(97,43,.54,"#36685e","#81a65d")+`<path fill="#356346" d="M0 38 Q14 42 31 47 L50 50 L21 51 L5 55 H0Z
      M80 48 L91 43 L112 40 V52 L96 50Z"/>
    <path fill="#b0bb64" d="M0 38 Q19 43 28 43 L49 50 L20 47 L2 47Z M88 45 L112 41 V47Z"/>
    <path fill="#174341" d="M0 54 Q14 55 20 60 L36 64 L43 70 Q76 75 86 65 L112 54 V76 H0Z"/>
    <path fill="#538248" d="M0 51 L21 57 L37 64 L19 62 L4 56Z M112 55 L89 65 L92 61Z"/>`+(n===2?Di(99,62,1.62):Di(16,57,1.46,n===3?"#2f4042":"#21534a",n===3?"#be7542":"#96ad58"))+(n===3?Di(5,57,.85)+Lo(42,13):Lo(n===2?52:40,12))+`<path fill="#102f30" d="M0 60 L8 65 L10 54 L16 68 L24 63 L23 69 L38 76 H0Z
      M76 76 L91 66 L87 60 L96 65 L101 50 L104 63 L112 59 V76Z"/>
    <path fill="#e5ae54" d="M19 67 Q13 59 17 56 Q22 59 19 67 M23 68 Q23 60 27 61 Q29 64 23 68
      M94 68 Q87 61 90 58 Q94 58 94 68 M97 66 Q97 54 100 57 Q103 60 97 66"/>`}function m1(n,e,t){return`<g transform="translate(${n} ${e}) scale(${t})">
    <path fill="none" stroke="#493a30" stroke-width="2.5" d="M-8 0 L-5 -27 M8 0 L5 -27 M-7 -16 L7 -2 M7 -16 L-7 -2"/>
    <path fill="#553b30" d="M-10 -19 H10 L8 -15 H-8Z M-13 -25 L-5 -31 L0 -37 L6 -31 L13 -25Z"/>
    <path fill="#d88441" d="M-13 -25 L0 -37 L-3 -28 L7 -27Z"/>
    <path fill="#ffda7b" d="M-4 -25 H4 V-20 H-4Z"/>
    <path fill="#ad512e" d="M-1 -36 V-45 L10 -43 L0 -40 V-36Z"/>
  </g>`}function yw(n){let e=n.charted;return $h(e?ar.dusk:ar.village,86,e?28:15,e?10:8)+Di(9,42,.83)+Di(105,43,.58)+`<path fill="#25463a" d="M0 49 Q21 44 41 49 L64 53 L83 49 L112 47 V55 L87 54 L74 59 L32 55 L0 56Z"/>
    <path fill="#a3a45b" d="M6 49 L24 46 L60 49 L72 47 L99 51 L63 54 L23 51Z"/>
    <path fill="#533b32" d="M27 49 L26 42 L21 42 L34 31 L47 42 L43 42 V49Z"/>
    <path fill="#ca793a" d="M21 42 L34 31 L40 38 L32 36 L28 41Z"/>
    <path fill="#ffc565" d="M33 43 H37 V49 H33Z"/>`+(n.towers>1?m1(72,48,.8):"")+(n.towers?m1(51,51,1):"")+`<path fill="#143d39" d="M0 51 L16 57 L13 49 L19 54 L21 46 L24 60 L36 64 L59 76 H0Z
      M112 49 Q105 63 78 70 L70 76 H112Z"/>
    <path fill="none" stroke="#879a54" stroke-width="2" d="M4 48 L12 67 M15 68 L16 52 M20 72 L26 57 M95 71 L94 52 M98 69 L105 52"/>
    <path fill="#e2ab59" d="M5 54 Q0 44 4 42 Q8 44 5 54 M17 55 Q13 45 18 44 Q20 48 17 55 M26 62 Q24 55 30 51 L29 58Z
      M94 57 Q90 46 94 46 Q97 48 94 57 M103 57 Q102 48 107 47 Q110 51 103 57"/>`+(e?Lo(19,11):Lo(63,15))}function g1(n,e,t){return`<path transform="translate(${n} ${e}) scale(${t})" fill="#112e30"
    d="M-10 0 L-8 -5 Q-17 -6 -20 -12 Q-14 -8 -8 -9 L1 -9 L5 -14 L4 -18
      L8 -16 L10 -18 L11 -15 L16 -14 L13 -11 L10 -11 L6 -5 L7 0 H4 L2 -5
      L-4 -5 L-7 0Z"/>`}function vw(n,e){let t=e?n?ar.moon:ar.dawn:ar.tide,i=n?Di(86,43,1.2,"#25424e","#658488")+Di(66,44,.82,"#24434b","#61a091")+Di(108,42,1.56,"#1d3d45","#609284")+`<path fill="#163c42" d="M47 48 L61 41 L68 42 L77 38 L85 40 L91 35 L112 35 V51 L96 49 L84 50Z"/>
    <path fill="#69ac92" d="M47 48 L61 41 L68 42 L77 38 L76 41 L66 45Z M85 40 L91 35 L103 35 L94 37Z"/>`:`<path fill="#773f43" d="M52 47 L63 39 L70 21 L75 18 L77 34 L82 31 L88 10 L94 5 L96 30
      L99 28 L104 16 L112 11 V52 L94 49 L83 51Z"/>
    <path fill="#c3663c" d="M52 47 L63 39 L70 21 L75 18 L68 40 L77 34 L82 31 L88 10 L94 5 L88 36
      L79 43 L62 45Z M95 39 L99 28 L104 16 L112 11 L107 26Z"/>
    <path fill="#f6b96a" d="M63 39 L70 21 L75 18 L70 29Z M82 31 L88 10 L94 5 L88 21Z M99 28 L104 16 L112 11Z"/>`,s=e?`<path fill="#112e30" d="M0 50 L23 52 L34 50 L52 51 L62 57 L47 61 L39 72 L34 76 H0Z"/>
    <path fill="#376659" d="M0 51 L34 51 L52 52 L59 56 L40 54 L35 56 L19 54 L14 59Z
       M48 60 L60 57 L47 61 L39 72Z"/>`+g1(42,51,1)+g1(13,52,.65)+(n?Lo(6,11):Lo(54,9)):`<path fill="#1e4959" d="M0 56 Q13 60 26 54 Q47 46 53 52 Q44 50 44 56 Q49 64 69 58
      Q85 51 101 56 L112 54 V76 H0Z"/>
    <path fill="#398b94" d="M0 64 Q19 67 34 59 Q63 69 79 60 Q87 56 103 58 Q91 58 90 62 Q92 67 112 64 V76 H0Z"/>
    <path fill="#c9eadc" d="M0 54 Q13 58 26 52 Q47 44 53 52 Q43 50 44 56 L37 53 L25 56 Q12 61 0 57Z
       M43 64 Q60 66 77 58 Q91 52 103 58 Q91 56 89 62 L83 60 Q61 71 43 64Z
       M14 70 Q22 69 35 64 L31 68Z M63 73 Q70 73 87 67 L82 71Z"/><path fill="#1b3b48" d="M0 44 L9 46 L17 59 L27 62 L32 76 H0Z"/>`;return`<g${n?' transform="translate(112 0) scale(-1 1)"':""}>`+$h(t,37,e?21:25,e?16:9)+i+s+"</g>"}var $n=(n,e)=>e.map(([t,i,s])=>`<circle fill="${n}" cx="${t}" cy="${i}" r="${s}"/>`).join(""),x1={cell:`<rect width="112" height="76" fill="#103d50"/>
    <path fill="#116774" d="M0 0H112V18 Q86 5 72 25 T19 47 L0 58Z M66 76 Q96 66 112 37 V76Z"/>
    <path stroke="#398589" stroke-width="2" d="M0 24 Q12 17 15 4 Q29 26 63 0 M0 49 Q17 38 9 21 M81 76 Q85 62 112 60"/>
    <path stroke="#64dfbf" stroke-width="3" d="M48 43 C30 48 43 74 21 65 Q13 61 6 68"/>
    <ellipse transform="rotate(-27 58 33)" cx="58" cy="33" rx="26" ry="19" fill="#36bca8" stroke="#a4ffdb" stroke-width="3"/>
    <path fill="#208585" d="M35 39 Q42 49 60 43 T80 22 Q87 36 69 46 T35 39Z"/>
    ${$n("#155069",[[57,32,10],[70,22,3],[73,35,4],[47,42,3]])}
    ${$n("#baffdf",[[54,29,3],[62,33,2],[9,32,2],[87,13,1.5],[31,29,1.6],[81,64,2]])}
    ${$n("#ffdd86",[[58,36,2.5],[20,20,5],[95,48,5],[99,23,2],[67,63,3]])}`,reef:`<rect width="112" height="76" fill="#145576"/>
    <path fill="#20869a" d="M0 0H112V38 Q69 61 0 33Z"/>
    <path fill="#76d6c1" d="M0 0H112V5 Q97 11 78 8 T45 9 T0 6Z"/>
    <path fill="#c3f8d5" opacity=".35" d="M42 0H55L19 54L6 56Z M63 0H69L39 54Z M82 0H94L70 49Z"/>
    <path fill="#113952" d="M0 30 Q10 28 15 50 L40 61 L60 68 L89 55 L102 38 L112 35 V76H0Z"/>
    <path stroke="#fa8660" stroke-width="6" d="M35 70 Q26 59 36 46 L33 27 M32 54 L19 44 L18 35 M36 46 L48 39 L52 30 M31 62 L50 57 L58 46"/>
    <path stroke="#ffcf85" stroke-width="4" d="M18 37L15 32 M34 31L35 24 M48 39L46 31 M51 32L55 27 M55 51L65 50"/>
    <path fill="#61b692" d="M78 76 Q97 62 76 44 Q92 47 89 62 Q88 38 106 28 L97 59 L112 46 V76Z"/>
    <path fill="#ffce6e" d="M55 21 Q66 10 76 20 L84 14V27 L76 23 Q65 32 55 21 M70 35 Q78 28 84 34 L89 31V39L84 36 Q78 43 70 35"/>
    ${$n("#c7ffe1",[[23,22,2],[26,13,3],[69,43,1.3],[100,18,2]])}`,wind:`<rect width="112" height="76" fill="#80bad0"/>
    ${$n("#f7dfab",[[77,23,19]])}${$n("#fff5cc",[[77,23,14]])}
    <path fill="#ffedd1" d="M0 14 Q15 10 19 17 L39 19 H0Z M0 53 Q7 40 17 45 Q23 36 36 49 L64 51 L86 45 Q94 27 112 34 V76H0Z"/>
    <path fill="#dbaf8e" d="M0 59 L19 52 L57 57 L84 51 L103 48 L112 42 V76H0Z"/>
    <path fill="#a07d79" d="M0 76 V62 L15 58 L29 69 L55 73 L78 69 L104 55 L112 59 V76Z"/>
    <path stroke="#155978" stroke-width="3" d="M54 36 C72 47 63 64 88 60"/>
    <path fill="#135473" d="M43 22 Q51 25 55 19 Q71 11 97 15 Q72 24 64 35 Q58 44 48 42 Q30 31 9 42 Q21 21 43 22Z"/>
    <path fill="#238d93" d="M44 25 Q27 23 14 37 Q34 27 48 36Z M54 22 Q67 13 89 16 Q71 17 59 31Z"/>
    <path fill="#154e64" d="M44 26L39 15L47 20L51 12L53 24Z"/>
    ${$n("#b0ffde",[[33,27,2],[25,30,1.5],[45,25,1.5],[53,23,1.5],[66,20,2],[74,18,1.5]])}
    ${$n("#ffcf6d",[[89,60,3.5]])}`,cloud:$h(ar.morning,53,15,10)+`<path fill="#87bdb0" d="M0 39 H112V76H0Z"/>
    <path fill="#d0dfbb" d="M0 49 Q25 56 61 46 L96 47 L53 52 L19 58 L0 57Z M48 66 Q69 58 112 59 V66Z"/>`+Di(95,66,1.85)+Di(14,73,2)+Di(58,65,.89)+`<path stroke="#275749" stroke-width="2" d="M11 27 Q15 62 38 25 Q37 48 53 40 M70 21 Q71 53 95 21 M74 21 V42"/>
    <path fill="#164139" d="M0 49 Q19 62 16 69 Q29 66 38 76H0Z M68 76 Q79 61 94 64 Q99 54 112 51 V76Z"/>
    ${$n("#ee9263",[[24,25,3],[19,21,2],[86,19,3],[80,21,2],[57,36,2]])}`+Lo(40,17),orbit:`<rect width="112" height="76" fill="#17213f"/>
    <path fill="#433558" d="M0 18 Q40 53 112 8 V23 Q87 25 76 43 T0 52Z"/>
    ${$n("#fff1bf",[[10,10,1.4],[40,17,1],[17,39,1],[98,14,1.5],[92,45,1],[104,37,1.3],[33,27,1.6]])}
    ${$n("#93566a",[[63,32,27]])}${$n("#ec9161",[[63,32,23]])}
    ${$n("#ffecac",[[63,32,20]])}${$n("#1c213c",[[60,30,18.5]])}
    <path fill="#ffc971" d="M76 44L97 63L73 49L61 46Z"/>
    ${$n("#fffada",[[76,46,4]])}
    <path fill="#95dcd7" d="M0 47 Q42 44 84 76 H0Z"/>
    <path fill="#27688b" d="M0 50 Q37 47 76 76 H0Z"/>
    <path fill="#58ac9e" d="M0 57 L15 51 L29 55 L24 60 L43 67 L37 76 H23 L18 67Z"/>`};function _1(n={},e="shore"){return`<svg class="saveArt" viewBox="0 0 112 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
    focusable="false" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(x1,e)?x1[e]:n.won||n.route?vw((n.won?n.finish:n.route)==="west",n.won):n.towers||n.charted||n.gen>=4?yw(n):_w(n.gen||1)}</g></svg>`}var bw=new Intl.DateTimeFormat(void 0,{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"}),v1=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Mw({state:n,mode:e,progress:t}){if(e==="cell")return"Cell stage \xB7 Tidal pool "+Math.min(3,t.stage+1)+" of 3";if(e==="orbit")return"Orbital survey \xB7 "+t.known.length+" of 4 worlds";let i=Ni[e]?.name||(n.won?"Story complete":n.route?"Crossing to "+ka(n.route):n.track==="star"?"Starfall Grove":n.charted?"The Long Tide":n.gen===4?"Village \xB7 "+n.towers+" of 2 towers":"Shore \xB7 "+n.meals+" of 3 meals");return"Generation "+n.gen+" \xB7 "+i}function y1(n,e=""){let{name:t,state:i,updated:s,temporary:r}=n,o=r?"In this tab only":s?bw.format(s):"Earlier version";return'<article class="saveRow">'+(i?_1(i,n.mode):"")+'<div class="saveText"><strong dir="auto">'+v1(t)+"</strong>"+(i?"<div>"+Mw(n)+"</div><small>"+o+"</small>":"<div>Unable to read this save.</div>")+"</div>"+e+"</article>"}function b1({store:n,modal:e,playing:t,capture:i,load:s,exit:r,refresh:o,quit:a}){let l=[],c,u,h;function f(x="",v=!1){let b=n.list();l=b.rows;let M=t(),w=l.find(I=>I.auto);c=M?i():w?.state?w:null,o(w);let _=M?"Save your current game in a new slot or overwrite a named save.":w?.state?"Continue opens your autosave. Save it in a new slot or over a named save.":"Load a family to continue its story.",S=l.map((I,R)=>{let N=(I.state?nt("load-"+R,"Load"):"")+(c&&!I.auto&&I.state?nt("save-"+R,"Save"):"")+nt("delete-"+R,"Delete");return y1(I,'<div class="slotActions">'+N+"</div>")}).join("");e("saves","Saved games",(l.length||M?"<p>"+_+"</p>":"")+(c?nt("save-new",M?"Save as new":"Save a copy","",!0):"")+(x?'<p role="status" class="'+(v?"saveWarning":"saveNotice")+'">'+v1(x)+"</p>":"")+(b.error?'<p class="saveWarning" role="alert">'+b.error+"</p>":"")+(S||(b.error?"":'<div class="emptySaves"><strong>No saved games yet</strong><p>Start on shore or begin as a cell. Your first autosave will appear here.</p></div>'))+'<div class="saveFooter"><small>Saved in this browser on this device.</small>'+nt("save-back",M?"Back to pause":"Back to title")+"</div>")}function d(){let x=1,v=new Set(l.map(M=>M.name.toLowerCase()));for(;v.has("family "+x);)x++;e("saveName","Save as new",'<label for="saveName">Save name</label><input id="saveName" maxlength="'+Jh+'" autocomplete="off" enterkeyhint="done" dir="auto"><p id="nameError" class="saveWarning" role="alert"></p><div class="grid">'+nt("saves","Cancel")+nt("create-save","Save","",!0)+"</div>");let b=document.getElementById("saveName");b.value="Family "+x,b.focus(),b.select()}function m(){let x=document.getElementById("saveName"),v=x.value.trim();if(!v||l.some(b=>b.name.toLowerCase()===v.toLowerCase())||v.toLowerCase()==="autosave"){document.getElementById("nameError").textContent=v?"That name is already in use. Choose another name.":"Enter a save name.",x.focus();return}t()||n.check(c),n.saveAs(c,v),f("Saved \u201C"+v+"\u201D.")}function y(x,v){if(u=v,h=x,x==="load"&&(v.auto||!l.some(_=>_.auto)&&!t())){p();return}let[b,M,w]=x==="delete"?["Delete this save?",v.auto&&t()?"Deleting the autosave ends this session and returns you to the title. Named saves will stay here.":"This permanently removes only the save shown above.","Delete"]:x==="save"?["Overwrite this save?",(t()?"Your current game":"Your autosave")+" will replace the progress shown above.","Overwrite"]:["Load this game?","Loading replaces the autosave. Your named saves will stay here.","Load"];e("saveConfirm",b,y1(v)+"<p>"+M+'</p><div class="grid">'+nt("saves","Cancel")+nt("confirm-"+x,w,"",x!=="delete")+"</div>")}function p(){let x=u;if(h==="delete"){if(n.remove(x),x.auto&&t()){a();return}f("Deleted \u201C"+x.name+"\u201D.")}else if(h==="save")t()||n.check(c),n.saveAs(c,x.name,x),f("Updated \u201C"+x.name+"\u201D.");else{if(n.check(x),!x.auto&&n.current()?.raw!==l.find(v=>v.auto)?.raw)throw Error("The autosave changed in another tab. Please select a game again.");s(x)}}function g(x){try{if(x==="saves")f();else if(x==="save-back")r();else if(x==="save-new")d();else if(x==="create-save")m();else if(x==="confirm-"+h)p();else{let v=/^(load|save|delete)-(\d+)$/.exec(x);if(!v)return!1;y(v[1],l[Number(v[2])])}}catch(v){f(v.message,!0)}return!0}return{command:g}}var Et=n=>document.getElementById(n),mm=n=>document.querySelectorAll(n),{sin:bi,cos:ur,atan2:Br,hypot:fr,PI:Pc,min:Oi,max:Cn}=Math,Sw=Q,Fi=(n,e)=>{Et(n).textContent!==e&&(Et(n).textContent=e)},kt=(n,e)=>{Et(n).hidden=!e},ja=p1(),T1="tidekin.settings";function ww(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function Tw(n,e){try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}}var qt={sound:!0,music:!0,guidance:0,quality:1,reverse:!1,sensitivity:1,...ww(T1)},j=Oa(),ui=ja.current(),Mt="title",mt="",Wn=0,gm=0,E1=0,Uo=null,hr=null,Cc,Ot,Ka,Si,cs,mn,ei,Zt,Qa,Ec,A1,dr=0,Ui=.31,ko=5,Ja="",Rs=0,Cs=0,Tt=null,kr=0,Ls=0,Ln=0,Io=0,dm=0,Po=0,jh,ti=Jp(),us=!1,zo,af,Or,Lc="",No=!1;function hi(n){qt.sound&&af?.cue(n)}function Fo(n,e){zo.burst(n,e),hi(n)}function lf(){let n=mt&&mt!=="win"||Mt==="title"||document.hidden||!qt.music?"quiet":us?"chase":j.route?"urgent":"calm";af?.update(n,qt.sound)}var Tc,xm="",Qt={},lr={},ls=null,Ya=null,Do=[0,0],M1=0,ef=-1/0,nf=(n,e,t)=>n+Br(bi(e-n),ur(e-n))*t;function jn(n,e=3.5){Fi("notice",n),E1=e}function R1(){let n=Mt==="shore"?{facing:dr,tilt:Ui,zoom:ko,warden:Cs,watch:Ln,gather:Ls,pip:Rc(),partner:[ei.root.position.x,ei.root.position.z],meal:Tt?.i,ate:Tt?.elapsed}:null;return{state:j,mode:Mt,view:n,progress:Uo?.snapshot()??null}}function gn(){if(!(Mt==="title"||j.hp<=0||mt.startsWith("save"))){gm=5;try{ui=ja.autosave(R1()),ui.temporary&&jn("Storage unavailable. Keep this tab open to continue.")}catch(n){jn(n.message)}}}var Ew=b1({store:ja,modal:fi,playing:()=>Mt!=="title",capture:R1,load:O1,refresh:vm,exit(){cr(),Mt!=="title"&&Za()},quit(){F1(!1)}});function C1(){!Tc&&window.AudioContext&&(Tc=new AudioContext,af=t1(Tc),lf()),Tc?.state==="suspended"&&Tc.resume()}var Aw=matchMedia("(pointer:coarse)");function pm(){return Aw.matches||innerWidth<=850}function _m(){ef=-1/0,Qt={},lr={},ls=Ya=null,Do=[0,0],Et("stick").firstElementChild.style.transform=""}function L1(n){for(let e of["splash","toolbar","hud"])Et(e).inert=n}function fi(n,e,t){L1(!0),mt=n,_m(),kt("modal",!0),Et("sheet").dataset.page=n;let i=n==="saves"?"save-back":n.startsWith("save")?"saves":n==="help"?"back":n==="map"?"close":n==="lineage"?"map":"",s=i?'<button class="dismiss" aria-label="Close" data-go="'+i+'">\xD7</button>':"";Et("body").innerHTML=s+'<div class="section">Tidekin &nbsp; / &nbsp; '+(Mt==="title"?"THE LONG TIDE":n==="evolve"?"NATURAL SELECTION":"GENERATION "+j.gen)+'</div><h2 id="dialog-heading">'+e+"</h2>"+t,Et("sheet").scrollTop=0,Et("sheet").focus({preventScroll:!0})}function cr(){mt==="win"&&(kt("hud",!0),kt("toolbar",!0),Et("modal").classList.remove("outlook")),mt==="evolve"&&Or&&Or.reset(),No=!1,L1(!1),mt="",kt("modal",!1),_m()}function I1(){xm=mt,fi("help","How to play",Ux(Mt==="title"&&ui?.state?ui.state:j,Mt,Si.fruit))}function sf(){mt!=="settings"&&(xm=mt),fi("settings","Settings",nt("full","Fullscreen <span>"+(document.fullscreenElement?"Exit":"Enter")+"</span>")+nt("sound","Sound <span>"+(qt.sound?"On":"Off")+"</span>")+nt("music","Coast ambience <span>"+(qt.music?"On":"Off")+"</span>")+nt("guidance","Trail hints <span>"+["Brief","Always","On request"][qt.guidance]+"</span>")+nt("quality","Graphics <span>"+["Low","Balanced","High"][qt.quality]+"</span>")+nt("reverse","Invert vertical look <span>"+(qt.reverse?"On":"Off")+"</span>")+nt("sense","Look sensitivity <span>"+Math.round(qt.sensitivity*100)+"%</span>")+"<p>Open Saved games from the title or pause menu to keep a named copy. Progress stays in this browser.</p>"+nt("back","Done","",!0))}function Za(){Mt==="title"||mt||(gn(),fi("pause","Game paused",(Mt==="shore"?"<p>"+mc(j,Si.fruit)+"</p>":"")+nt("close","Resume","",!0)+nt("saves","Saved games <span>\u203A</span>","Save, load or delete a game")+(Mt==="shore"?j.route?nt("rest","Return to the pond"):nt("map","Map & adventures"):Mt!=="cell"?nt("leave","Return to shore"):"")+nt("help","How to play")+nt("settings","Settings")+nt("title","Return to title")))}function rf(){if(Mt!=="shore")return;let n=Ha(j,Si.fruit),e=j.route?nt("close","Continue to "+ka(j.route),"Follow the high ground and call Pip on the ridge.",!0):j.won?nt("ending","Story complete","Remember the crossing",!0):nt("main",j.track==="star"?"Return to the family story":"Follow the family story",mc(j,Si.fruit),!0);fi("map","Your coast",'<div class="atlas"><div>'+e+Zp(j)+nt("lineage","Family journal <span>\u203A</span>",s1(j))+'<canvas id="chart" width="760" height="422" aria-label="Island map"></canvas></div><div>'+(j.route?"<p>The low trails are flooding. Pip can swim. Stay close on the crossing.</p>":Fx(j))+"</div></div>"+nt("close","Back to shore"));let t=Et("chart").getContext("2d");t.save(),t.translate(380,210);for(let s=-72;s<72;s++)for(let r=-72;r<72;r++){let o=sn(r,s);fr(r,s)>70||(t.fillStyle=o<j.tide*3?"#166682":o<j.tide*3+.5?"#c6b682":o<3?"#397565":o<6?"#50816e":"#a7b397",t.fillRect(r*2.78,s*2.78,3,3))}t.textBaseline="middle",t.font="600 28px system-ui";function i(s,r,o,a=1){let[l,c]=s.map(u=>u*2.78);t.beginPath(),t.arc(l,c,9,0,Pc*2),t.fillStyle=o,t.fill(),t.textAlign=a===1?"left":"right",t.strokeStyle="#09282b",t.lineWidth=5,t.strokeText(r,l+a*15,c),t.fillText(r,l+a*15,c)}i([0,-38],"Starfall","#e3c5ed"),i(Fa,"Village","#faf0bc"),i(As.east,"Dawn Spires","#fff3cc"),i(As.west,"Moonwood","#fff3cc",-1),n&&!j.route&&n[0]!==Fa&&i(n[0],n[2]==="Feed"?"Sunfruit":n[2],"#ffd062"),i(j.pos,"You","#acfdec",-1),t.restore()}function P1(){Mt==="shore"&&fi("lineage","Family journal",r1(j)+nt("map","Back to map","",!0))}function cf(){let n=Cx(j);gn(),Lc=n.options[0],No=!1,fi("evolve","Generation "+(j.gen+1)+" of 4",'<div class="growView"><div><canvas id="creature" aria-label="Drag to turn the descendant"></canvas><div class="compare"><span>Drag to turn</span><button id="compare">Hold to see parent</button></div></div><div class="traits"><p class="season">'+cm(n)+'</p><div class="offspring">'+n.options.map(e=>i1(j,e)).join("")+"</div>"+nt("inherit","Follow this branch","",!0)+"</div></div>"),N1(Lc),Et("compare").onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId),No=!0},Et("compare").onlostpointercapture=()=>{No=!1},Et("compare").onkeydown=e=>{["Enter","Space"].includes(e.code)&&(No=!0)},Et("compare").onkeyup=Et("compare").onblur=()=>{No=!1}}function N1(n){Lc=n;for(let e of mm('.traits [data-go^="pick-"]'))e.setAttribute("aria-pressed",String(e.dataset.go==="pick-"+n));document.querySelector('[data-go="inherit"]').textContent="Follow the young with "+um(j,n).toLowerCase()}function ym(){let n=ka(j.finish||"east");Po=0,zo.reset(),kt("hud",!1),kt("toolbar",!1),Et("modal").classList.add("outlook"),fi("win","Above the tide","<p>The low paths lie underwater. Here at "+n+', Pip answers your call. Your family is safe.</p><div class="grid">'+nt("title","Finish the story","",!0)+nt("roam","Explore the coast")+"</div>")}function Rw(n){Wn+=n,Po+=n;let[e,t]=As[j.finish]||As.east,i=Br(-e,38-t),s=i+Pc/2,r=bi(s),o=ur(s);for(let[h,f,d,m]of[[ei,-2.06,.19,.92],[mn,0,.39,1],[Zt,1.51,-.67,.58]])h.root.visible=!0,h.root.rotation.set(0,i+d,0),h.root.scale.setScalar(m),Mi(h,[e+r*f,t+o*f]),h.update(n,h===mn&&Po<.94||h===Zt&&Po>.78&&Po<1.91?"sing":"idle",h===ei?Xp(j):j.rank,Wn+f);for(let h of[...Qa,...Ec])h.root.visible=!1;let a=Ot.aspect<.85,l=Cn(5.5,6/Ot.aspect)+.85*(1-Math.exp(-Po*.39)),c=i+(e<0?.63:-.16)+.06*bi(Po*.18),u=sn(e,t);Ot.position.set(e-bi(c)*l,u+l*.41,t-ur(c)*l),Ot.lookAt(e,u+(a?-1.74:-.01),t),Sm(1),Si.update(Wn,{...j,tide:1}),k1()}function D1(n,e){if(za(j)){cf();return}let t=n==="star"?"Your family learned the lantern call.":"Your family made it home from "+Ba(n)+".";fi("reward",Ba(n),"<p>"+(e?t:"The family remembers this place.")+"</p><p>"+mc(j,Si.fruit)+"</p>"+nt(j.won?"roam":"main",j.won?"Explore freely":"Follow the family story","",!0)+nt("map","View map"))}function U1(){fi("escape","The Long Tide","<p>From the watchtower you see the tide turning. The low paths will flood first. Lead Pip to either ridge, then call your family together. You can swim if the water overtakes you.</p>"+nt("east","Dawn Spires","A low crossing by the red stone ridge. A good route for swimmers.")+nt("west","Moonwood","The higher forest trail stays dry longer.")+nt("close","Stay in the village"))}function uf(n){Mt=n,cr(),ti=Jp(),us=!1,Tt=null,Ls=Ln=Io=0,kr=n==="shore"&&qt.guidance!==2?9:0,zo.reset(),Et("vignette").style.opacity="0",Ot.fov=49,Ot.updateProjectionMatrix(),kt("splash",n==="title"),kt("hud",n!=="title");let e=n==="cell"||n==="orbit",t=n==="shore";kt("sea",!e),kt("micro",e),kt("stats",t),kt("target",!1),kt("nav",!1),kt("objective",!0),kt("kb",!0),Et("hudbuttons").querySelector('[data-go="map"]').hidden=!t,document.querySelector('[data-go="pause"]').hidden=n==="title",Et("moves").classList.toggle("single",!t);for(let i of mm("#moves button:not(#primary)"))i.hidden=!t;kt("primary",!0),jn("",0),Rs=0,n==="title"&&vm(ja.current())}function vm(n){ui=n;let e=document.querySelector('[data-go="continue"]');e.hidden=!ui?.state,e.textContent=ui?.mode==="shore"&&ui.state.won&&!ui.state.track?"View completed story":ui?.mode==="cell"?"Continue as a cell":ui?.mode&&ui.mode!=="shore"?"Continue adventure":"Continue family",document.querySelector('[data-go="shore"]').classList.toggle("sun",e.hidden)}function hf(){if(Uo&&hr){cs.add(mn.root);let n=new Set;hr.traverse(e=>{for(let t of[e.geometry,...Array.isArray(e.material)?e.material:[e.material]])t&&!n.has(t)&&(t.dispose(),n.add(t))})}Uo=hr=null}function Oo(n){if(Ua(j),hf(),uf("shore"),dr=j.heading-Pc,Ui=.32,ko=5.35,n&&(dr=n.facing,Ui=n.tilt,ko=n.zoom,Cs=n.warden,Ln=n.watch,Ls=n.gather,Number.isInteger(n.meal))){let i=$p(j,Si.fruit);i&&i.i===n.meal&&(Tt={...i,elapsed:n.ate})}mn.root.rotation.set(0,j.heading,0);let[e,t]=j.pos;Mi(mn,j.pos),ei.root.rotation.y=Zt.root.rotation.y=j.heading,Mi(ei,n?.partner??Ka.resolve(e-1.8,t+1.9)),Mi(Zt,n?.pip??Ka.resolve(e+1.6,t+2)),ei.root.visible=Zt.root.visible=!0,gn(),za(j)&&cf()}function F1(n=!0){n&&gn(),hf(),j=Oa(),uf("title")}function O1(n){if(n?.state){if(hf(),j=JSON.parse(JSON.stringify(n.state)),j.won&&(j.route="",j.tide=0),(j.star===3||j.route)&&(j.track=""),Cs=0,n.mode!=="shore"){Ua(j),Ac(n.mode,n.progress);return}Oo(n.view),j.won&&!j.track?ym():!n.view&&!mt&&qt.guidance!==2&&Ha(j,Si.fruit)&&Bo()}}function S1(n){if(n==="continue"){O1(ja.current());return}if(ui&&mt!=="replace"){fi("replace","Start a new family?","<p>Starting over replaces your autosave. Named saves stay safe.</p>"+nt("saves","Saved games","Keep a copy of your autosave first.")+nt("new-"+n,"Replace autosave")+nt("close","Cancel","",!0));return}j=Oa(),Cs=0,n==="cell"?Ac(n):Oo()}function Ac(n,e){j.track="",hf(),uf(n),n==="cell"?Uo=sx(Et("micro"),e):n==="orbit"?Uo=cx(Et("micro"),e):(hr=new Sr,hr.background=new Ue(8902374),B1(hr),mn.root.scale.setScalar(1),Uo=yx(n,hr,Ot,mn,e)),gn()}async function Cw(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw Error()}catch{fi("full","Fullscreen unavailable","<p>Open the game in a standalone browser tab. On iPhone, choose Share and Add to Home Screen.</p>"+nt("close","Close"))}}function Fr(n){if(C1(),n==="full"){Cw();return}if(!((n==="saves"||mt.startsWith("save"))&&Ew.command(n)))if(n.startsWith("pick-")&&mt==="evolve")N1(n.slice(5));else if(["cell","shore","continue"].includes(n))S1(n);else if(n.startsWith("new-"))S1(n.slice(4));else if(n==="pause")Za();else if(n==="settings")sf();else if(n==="help")I1();else if(n==="back")cr(),xm==="pause"&&Za();else if(n==="close")cr();else if(n==="map")rf();else if(n==="lineage")P1();else if(n==="title")F1();else if(n==="leave")Oo();else if(n==="main"||n==="star"||n==="roam")j.track=n==="star"&&j.star<3?"star":"",cr(),Bo(),gn();else if(n==="ending"&&j.won)ym();else if(n==="lantern")!mt&&Mt==="shore"&&Mm();else if(n.startsWith("replay-")&&j.trips.includes(n.slice(7))){let e=n.slice(7);fi("replay","Replay "+Ni[e].name+"?","<p>You already finished this adventure. Replaying it is optional and won\u2019t advance the story.</p>"+nt("map","Back to map","",!0)+nt("again-"+e,"Replay adventure"))}else n.startsWith("again-")&&j.trips.includes(n.slice(6))?Ac(n.slice(6)):Ni[n]&&!j.trips.includes(n)?Ac(n):n==="orbit"&&j.towers===2&&!j.route?Ac("orbit"):n==="rest"?(j.route="",j.tide=0,j.pos=[0,17],j.hp=j.breath=100,Oo()):As[n]&&Ax(j,n)?(cr(),Bo(),hi("call"),gn()):n==="inherit"&&mt==="evolve"?Lx(j,Lc)&&(cr(),Fo("evolve",j.pos),Cs=2.35,Bo(),gn(),za(j)?cf():j.gen===4&&jn("Your family can now build watchtowers. Gather reeds by the village.")):["sound","music","reverse","quality","sense","guidance"].includes(n)&&(n==="sense"?qt.sensitivity=qt.sensitivity>=1.5?.5:qt.sensitivity+.25:n==="guidance"?(qt.guidance=(qt.guidance+1)%3,kr=0):qt[n]=n==="quality"?(qt[n]+1)%3:!qt[n],Tw(T1,qt),lf(),of(),sf())}function Bo(){kr=7;let n=Ic()?.[0];n&&(dr=Br(j.pos[0]-n[0],j.pos[1]-n[1]),Ui=.33)}function of(){let n=innerWidth,e=innerHeight,t=Oi(devicePixelRatio,[.75,1.2,1.8][qt.quality],Math.sqrt(24e5/(n*e)));Cc.setPixelRatio(t),Cc.setSize(n,e,!1),Ot.aspect=n/e,Ot.updateProjectionMatrix(),Et("micro").width=Math.round(n*Oi(1.5,devicePixelRatio)),Et("micro").height=Math.round(e*Oi(1.5,devicePixelRatio))}function B1(n){let e=new so(16775924,11322546,1.83),t=new qi(16773064,2.36);t.position.set(24,44,20),n.add(t,e),n===cs&&(jh={sky:e,star:t})}function Mi(n,e,t=0){n.root.position.set(e[0],Cn(sn(...e),j.tide*3-.37*n.root.scale.x)+t,e[1])}function $a(n,e,t,i=70){let s=n[0]+e,r=n[1]+t,o=Oi(1,i/Cn(.01,fr(s,r)));s*=o,r*=o;for(let a=0;a<j.towers;a++){let l=a?3.1:-3.1,c=fr(s-l,r-38);c<1.82&&(s=l+1.82*(s-l)/(c||1),r=38+1.82*(r-38)/(c||1))}return Ka.resolve(s,r)}function Lw(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(12,27,13,.72)"),s.addColorStop(.55,"rgba(12,27,13,.36)"),s.addColorStop(1,"rgba(12,27,13,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new pt(new Ai(2*e,2.6*e,6,8),new Ht({map:new to(t),transparent:!0,depthWrite:!1}));r.rotation.x=-Pc/2,r.scale.set(.64,1,1),n.root.add(r);let o=r.geometry.attributes.position,a=new tt;r.updateMatrix(),n.shade=()=>{if(!n.root.visible)return;n.root.updateMatrix();let l=a.multiplyMatrices(n.root.matrix,r.matrix).elements;if(r.visible=l[9]>.2&&sn(l[12],l[14])>=j.tide*3-.03,!!r.visible){for(let c=0;c<o.count;c++){let u=o.getX(c),h=o.getY(c),f=sn(l[12]+u*l[0]+h*l[4],l[14]+u*l[2]+h*l[6]);o.setZ(c,(f+.023-l[13]-u*l[1]-h*l[5])/l[9])}o.needsUpdate=!0}}}function k1(){mn.shade(),Zt.shade(),ei.shade(),Qa.forEach(n=>n.shade()),Ec.forEach(n=>n.shade()),Cc.render(cs,Ot)}function w1(n,e,t,i,s,r,o=null){let a=n.root.position,l=fr(e-a.x,t-a.z),c=Oi(l,i*Oi(11,1.25+l*2.4)),u=(e-a.x)/(l||1),h=(t-a.z)/(l||1),f=l>.18;n.root.scale.setScalar(s),f?Mi(n,$a([a.x,a.z],u*c,h*c)):Mi(n,[a.x,a.z]);let d=o&&fr(o[0]-a.x,o[1]-a.z)<=1.85;if(f||d){let y=d?Br(o[0]-a.x,o[1]-a.z):Br(u,h);n.root.rotation.y=nf(n.root.rotation.y,y,1-Math.exp(-i*7))}let m=sn(a.x,a.z)<j.tide*3-.31;n.update(i,m?"swim":d?"feed":l>1.75?"run":f?"walk":"idle",r,Wn+(n===Zt?.71:1.39))}function Ic(){return Ha(j,Si.fruit)}function bm(n){return!!n&&Ut(j.pos,n[0])<=(n[2]==="Feed"?2.48:2.95)}function Rc(){let n=Zt.root.position;return[n.x,n.z]}function Iw(n,e){if(!n){rf();return}if(!e){Bo();return}let t=n[2];if(kr=qt.guidance===2?0:6,t==="Feed"){Tt=$p(j,Si.fruit),Tt&&hi("call");return}if(Rs=.95,Ja="feed",t==="Sing"){if(Ja="sing",hi("call"),j.notes=0,j.rank.star=++j.star,j.hp=100,Cs=12,j.star===3){j.track="",gn(),D1("star",!0);return}jn(j.star===1?"Star feelers stir in the wind.":"Amber fins let you run farther.")}else if(t==="Gather")j.wood++,hi("feed"),jn("Carry the reeds back to the village.");else if(t==="Build")j.towers++,hi("step"),jn(j.towers===1?"One more bundle for the tide mill.":"The watchtower looks out over both ridges.");else if(t==="Watch")Rs=0,Ln=.001,dr=0,Ui=.32,jn("The birds are leaving the low ground.",3);else if(t==="Escape")U1();else if(t==="Call"){Mm();return}gn()}function Mm(){if(!(Tt||Ln||mt)){if(j.route&&bm(Ic())){if(Dx(j,Rc())){hi("call"),gn(),ym();return}jn("Wait for Pip to reach you, then call again.")}Ls>5||(ti.hesitate&&!ti.waited&&jn("Pip follows your voice.",1.5),Ls=6,Ja="sing",Rs=1.12,hi("call"),j.star===3&&j.ward<=0&&(j.ward=24,Cs=6,gn()))}}function Pw(n,e,t){if(n==="alert"){hi("alert");return}if(n==="miss"||n==="tired"){n==="miss"?(Ja="bite",Rs=.44,ti.bite=.38,hi(n)):jn("You need to catch your breath.",1.5);return}if(n==="hurt"||n==="block"){Tt=null,Fo("hurt",j.pos);return}n==="bite"&&(Ja="bite",Rs=.44),n==="counter"?Fo("counter",j.pos):Fo("hit",e.pos),t&&gn()}function Nw(n,e){let t=Qx(j,ti,n,{...e,protected:Cs>0||Ln>0},$a,Pw);us=!!t;for(let[i,s]of j.hunters.entries()){let r=Qa[i],o=Ut(s.pos,j.pos);r.root.visible=s.hp>0?o<36:s.death>0,r.root.visible&&(Mi(r,s.pos),r.crouch??=0,r.crouch+=(+(s.behavior==="crouch")-r.crouch)*(1-Math.exp(-n*9)),r.root.rotation.set(.09*r.crouch,s.angle||0,s.hp?0:1.33*(1-s.death),"YXZ"),r.root.scale.setScalar(1.13*(s.hp?1:rs(s.death*3))),r.root.scale.y*=1-.16*r.crouch,r.update(n,s.action||"idle",{},Wn+i*.47))}kt("target",us),t&&Fi("target",t.behavior==="crouch"?"The Bankstalker crouches.":t.behavior==="recover"?"It pulls back.":"A Bankstalker is close.")}function Dw(n){let[e,t]=j.pos,i=bi(j.heading),s=ur(j.heading),r=Ls||us,o=r?1.18:1.72,a=r?-.88:Tt?0:.24+.42*bi(Wn*.82);w1(ei,e-1.42*i+1.8*s,t-1.42*s-1.8*i,n,.92,Xp(j));let l=Tt?.side||[e+a*i-o*s,t+a*s+o*i],c=f=>sn(...f)<j.tide*3-.31,u=qx(j,ti,n,c(j.pos),c(Rc()),Ls>0);if(u==="listen"||u==="wait"){u==="listen"&&(hi("young"),jn("Pip hesitates at the water. "+(pm()?"Tap Call Pip.":"Press R to call."),2.8));let f=Rc();Mi(Zt,f),Zt.root.rotation.y=nf(Zt.root.rotation.y,Br(e-f[0],t-f[1]),1-Math.exp(-8*n)),Zt.update(n,"sing",j.rank,Wn)}else w1(Zt,...l,n,.53+j.meals*.1,j.rank,Tt?.p),u==="learned"&&(hi("young"),us||jn(j.route?"Pip paddles after you.":"Pip has learned to swim beside you."),gn());for(let[f,d,m]of[[ei,mn,1.75],[Zt,mn,1.38],[Zt,ei,1.41]]){let y=f.root.position,p=d.root.position,g=fr(y.x-p.x,y.z-p.z);g<m&&Mi(f,$a([p.x,p.z],m*(y.x-p.x)/(g||1),m*(y.z-p.z)/(g||1)))}if(!Tt)return;let h=Xx(j,Tt,Rc(),n,!1);if(h==="done"){Fo("feed",Tt.p),zo.burst("pickup",Tt.p),Tt=null,kr=qt.guidance===2?0:5;let f=nm(j);if(gn(),za(j)){cf();return}f&&jn("A Bankstalker has picked up the scent. Move quietly or cross the pond.",4)}else h==="stop"&&(Tt=null)}function Uw(n,e){if(j.time+=n,j.ward=Cn(0,j.ward-n),Cs=Cn(0,Cs-n),Rs=Cn(0,Rs-n),kr=Cn(0,kr-n),Ls=Cn(0,Ls-n),Nx(j,n),Ln&&(Ln+=n,Ln>=3.4)){Ln=0,j.charted=!0,gn(),U1();return}let t=Ic(),i=e.x,s=e.y,r=t&&(Qt.ArrowUp||Qt.follow)&&!Qt.KeyW;r&&!Ln&&!Tt&&(Bo(),i=0,s=Ut(j.pos,t[0])<1.6?0:1),Tt&&(Tt.brake=(Tt.brake||0)+n,(r||Tt.brake<.22)&&(i=0,s=0)),Ln&&(i=0,s=0,e={});let o=Oi(1,fr(i,s)),a=sn(...j.pos)<j.tide*3-.31;Tt&&(o>.08||e.guard||e.bite||e.jump)&&(Tt=null);let l=o>.05&&e.speed&&j.breath>1&&!e.guard,c=o>.05?dr+Br(i,-s):j.heading,u=j.pos;e.jump&&!a&&!e.guard&&Vx(ti,j,c,l)&&(Fo("bound",j.pos),Rs=0);let h=ti.boost>0,f=Wx(ti,j,n,$a),d=Gx(j.rank,a,l,e.guard);if(h||(j.breath=rs(j.breath+n*d.breath,0,100)),o>.05&&!h){let m=d.speed*o;j.heading=nf(j.heading,c,1-Math.exp(-10*n)),j.pos=$a(j.pos,n*m*bi(c),n*m*ur(c)),dm-=n,dm<0&&(dm=l?.23:e.guard?.52:.37,a?Fo("splash",j.pos):e.guard||(hi("step"),l&&zo.burst("splash",j.pos)))}else Tt&&(j.heading=nf(j.heading,Tt.a,1-Math.exp(-7*n)));if(Sx(j,Ut(u,j.pos),a,sn(...j.pos),us?n:0),a&&(j.hp=Oi(100,j.hp+n*(1.5+j.rank.fins))),t=Ic(),e.tap&&!Tt&&!h&&Iw(t,bm(t)),e.call&&Mm(),!(Mt!=="shore"||mt)){if(Nw(n,{...e,speed:l,moving:o>.05||h,wading:a,feeding:!!Tt}),!j.hp){fi("lost","Back to the pond","<p>Your family pulls you out of danger. Rest by the pond with Pip. Bankstalkers won\u2019t follow you into deep water.</p>"+nt("rest","Rejoin Pip","",!0));return}mn.root.rotation.y=j.heading,Mi(mn,j.pos,f),mn.update(n,h?j.rank.wings?"glide":"jump":Tt?"feed":Rs?Ja:e.guard?"brace":a?"swim":l?"run":o?"walk":"idle",j.rank,Wn),Dw(n),!mt&&(Si.update(Wn,j),Sm(j.tide),Ow(n),Fw(),(gm-=n)<=0&&gn())}}function Sm(n){let e=.12+.38*n;jh.sky.intensity=1.73-e*.54,jh.star.intensity=2.08-e*.64,jh.star.color.setRGB(1,.87-.21*e,.65-.18*e),Ka.update(Wn,n,e)}function Fw(){let n=Ic(),e=bm(n),t=qt.guidance===1||kr>0,i=!!n&&t&&!Tt&&!Ln&&!us;if(kt("nav",i&&!e),kt("objective",!Ln&&(i||e||!!Tt)),kt("kb",!Ln&&(t||us||e)),Tt)tf("Sharing sunfruit","Stay close while Pip eats.","","Feed");else if(n){tf(...Ox(j,n,e,pm()),e?n[2]:"Follow");let r=n[0],o=Br(r[0]-j.pos[0],-(r[1]-j.pos[1]))+dr;Et("bearing").style.transform="rotate("+(o-Pc/2)+"rad)",Fi("meters",Math.round(Ut(j.pos,r))+" m")}else tf("","","","Map");let s=j.star===3&&j.ward<=0;kt("lantern",!Ln),Et("lantern").disabled=Ls>5||!!Tt,Fi("lantern",(pm()?"":"R \xB7 ")+(s?"Lantern call":"Call Pip")),kt("health",j.hp<99||us),kt("breath",j.breath<97),Et("health").firstElementChild.style.width=j.hp+"%",Et("breath").firstElementChild.style.width=j.breath+"%",Et("vignette").style.opacity=String(ti.flash>0?ti.flash*1.6:j.hp<28?.16:0),Fi("kb",Tt?"Move to leave the fruit for later":us?"B  Brace    F  Bite    Shift  Run    Space  Bound":e?"E  "+n[2]+"     R  Call Pip     M  Map":"WASD  Move    Drag  Look    "+(n?"Q  Face goal    \u2191  Follow    ":"")+"M  Map    H  Help")}function Ow(n){Io+=(+!!Tt-Io)*(1-Math.exp(-n*3));let e=rs(Ln/2.9),t=e*e*(3-2*e),i=dr+.6*Io,s=mn.root.position.clone();s.y=Cn(sn(...j.pos),j.tide*3-.37)+.96,s.y+=t*9.5-.27*Io;let r=rs((1-Ot.aspect)*1.85),o=rs(.23*r+.26*Io);s.x+=(Zt.root.position.x-s.x)*o,s.z+=(Zt.root.position.z-s.z)*o,s.z-=t*8;let a=new Sw(bi(i)*ur(Ui),bi(Ui),ur(i)*ur(Ui)),l=(ko-.42*Io+6*t)*Cn(1,Oi(2.04,.825/Ot.aspect));for(let h=1.1;h<l;h+=.32){let f=s.clone().addScaledVector(a,h),[d,m]=$a([f.x,f.z],0,0,1/0);if(sn(f.x,f.z)>f.y-.25||fr(f.x-d,f.z-m)>.015){l=Cn(1.65,h-.35);break}}Ot.position.copy(s).addScaledVector(a,l);let c=Oi(ko,3.86)*Cn(1,Oi(1.5,.71/Ot.aspect)),u=l<c?Math.sqrt(Cn(0,c*c-(l*ur(Ui))**2))-l*bi(Ui):0;ti.lift=Cn(u,(ti.lift||0)*Math.exp(-n*5)),Ot.position.y+=ti.lift,Ot.position.y=Cn(Ot.position.y,sn(Ot.position.x,Ot.position.z)+.55,j.tide*3+.55),Ot.lookAt(s)}function tf(n,e,t,i){Fi("chapter",n),Fi("hint",e),Fi("count",t),Fi("primary",i)}function Bw(n){let e=Ot.aspect<.8,t=Wn*.19;Mi(mn,[0,17]),mn.root.rotation.set(0,-.93+.085*bi(t),0),mn.update(n,"idle",{legs:1},Wn),Zt.root.visible=!0,Zt.root.scale.setScalar(.49),Mi(Zt,[-1.16,18.22]),Zt.root.rotation.set(0,1.98+.14*bi(t*2.7),0),Zt.update(n,"idle",{},Wn+.8);let s=mn.root.position.clone();s.y+=.54;let r=e?3.94/Cn(.38,Ot.aspect):Cn(3.48,7.21/Ot.aspect);Ot.position.set(.21+.32*bi(t),s.y+.79,17+r),Ot.lookAt(s.x-(e?.52:r*Ot.aspect*.22),s.y+(e?.04:0),17),Si.update(Wn,{...j,eaten:[0,1,2,3,4]}),Sm(0),ei.root.visible=!1,Qa.forEach(o=>o.root.visible=!1)}function kw(n,e){let t=Uo.step(n,e);if(tf(t.title,t.hint,t.progress,t.action),kt("primary",!t.returning),Fi("kb",t.returning?"Returning to shore\u2026":"WASD  Steer       Space  "+t.action+"       P  Pause"),t.done){let i=Mt;if(i==="cell")j=Oa(),j.rank.fins=t.gifts>0?1:0,Oo(),hi("call");else if(i==="orbit")Oo(),jn("The Long Tide follows the eclipse.");else{let s=Ix(j,i,t.seeds||0);Oo(),mt||D1(i,s)}}else(gm-=n)<=0&&gn()}function z1(n){let e=Oi(.075,(n-M1)*.001)||.016;if(M1=n,!mt||Mt==="title"){Wn+=e,(E1-=e)<=0&&Fi("notice","");let t={x:rs(Do[0]+!!Qt.KeyD-!!Qt.KeyA+!!Qt.ArrowRight-!!Qt.ArrowLeft,-1,1),y:rs(Do[1]+!!Qt.KeyW-!!Qt.KeyS+!!Qt.ArrowUp-!!Qt.ArrowDown,-1,1),tap:!!lr.act,held:!!Qt.act,jump:!!lr.jump,bite:!!lr.bite,guard:!!Qt.guard,speed:!!Qt.speed,call:!!lr.KeyR,rank:j.rank};lr={},Mt==="title"?Bw(e):Mt==="shore"?Uw(e,t):kw(e,t),Mt==="shore"||Mt==="title"?(A1(e,Wn,Mt,j,Ot,ei,Zt),Mt==="shore"&&zo.update(e,j,ti.boost>0),k1()):hr&&Cc.render(hr,Ot)}else if(mt==="win")Rw(e);else if(mt==="evolve"){if(Or!==!1)try{Or||(Or=h1()),Or.render(Et("creature"),e,j.rank,Lc,No)}catch(t){console.warn("Evolution preview unavailable",t),Or=!1}Or===!1&&(kt("creature",!1),kt("compare",!1))}lf(),requestAnimationFrame(z1)}function zw(){let n={KeyE:"act",Enter:"act",Space:"act",KeyF:"bite",ShiftLeft:"speed",ShiftRight:"speed",KeyB:"guard"},e=r=>r==="Space"&&Mt==="shore"?"jump":n[r]||r,t=r=>{Qt[r]||(lr[r]=!0),Qt[r]=!0};window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat)return;let o=r.code;if(r.target.id==="saveName"){!r.isComposing&&(r.key==="Enter"||r.key==="Escape")&&(r.preventDefault(),Fr(r.key==="Enter"?"create-save":"saves"));return}if(!(r.target.closest?.("button[data-go]")&&["Space","Enter"].includes(o))){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(o)&&!mt&&Mt!=="title"&&r.preventDefault(),o==="F2"){r.preventDefault(),mt?mt==="settings"&&cr():sf();return}if(o==="Escape"||o==="KeyP"){mt.startsWith("save")?Fr(mt==="saves"?"save-back":"saves"):mt==="lineage"?rf():mt?["evolve","lost","win"].includes(mt)||cr():Za();return}if(mt==="evolve"&&r.target.id!=="compare"){if(/^Digit[12]$/.test(o)){let a=mm('.traits [data-go^="pick-"]')[Number(o.slice(-1))-1];a&&Fr(a.dataset.go)}o==="Enter"&&(r.preventDefault(),Fr("inherit"));return}if(!mt){if(Mt==="title"){o==="Digit1"&&Fr("cell"),o==="Digit2"&&Fr("shore"),o==="Enter"&&ui?.state&&r.target.tagName!=="BUTTON"&&Fr("continue");return}o==="KeyM"?rf():o==="KeyH"?I1():o==="KeyJ"&&Mt==="shore"?P1():o==="KeyQ"&&Mt==="shore"?Bo():t(e(o))}}}),onkeyup=r=>{Qt[e(r.code)]=!1,r.code==="Space"&&(Qt.jump=Qt.act=!1)},onblur=()=>{_m(),Za(),lf()},document.addEventListener("visibilitychange",()=>{document.hidden&&(gn(),Za())}),window.addEventListener("storage",r=>{Mt==="title"&&(r.key===Co||!r.key)&&vm(ja.current())}),window.addEventListener("pagehide",()=>{gn(),af?.stop()}),document.addEventListener("fullscreenchange",()=>{of(),mt==="settings"&&sf()}),document.addEventListener("contextmenu",r=>r.preventDefault()),document.addEventListener("click",r=>{let o=r.target.closest("button[data-go]");o&&(!mt||o.closest("#sheet"))&&(o.blur(),Fr(o.dataset.go))}),document.addEventListener("pointerdown",r=>{if(C1(),mt||Mt==="title")return;let o=r.target.closest("button");if(o){o.dataset.bind&&(o.setPointerCapture(r.pointerId),o.id==="primary"&&Mt==="shore"&&o.textContent==="Follow"&&(Qt.follow=!0),o.dataset.bind==="speed"&&(r.timeStamp-ef<320?(lr.jump=!0,ef=-1/0):ef=r.timeStamp),t(o.dataset.bind));return}if(r.target.closest("#stick")){Ya=r.pointerId,Et("stick").setPointerCapture(Ya),i(r);return}if(r.button===2){t("guard");return}ls={x:r.clientX,y:r.clientY,id:r.pointerId,d:0}});function i(r){let o=Et("stick").getBoundingClientRect(),a=(r.clientX-o.left)/o.width*2-1,l=(r.clientY-o.top)/o.height*2-1,c=Cn(.59,fr(a,l));Do=[a/c,-l/c],Et("stick").firstElementChild.style.transform="translate("+Do[0]*36+"px,"+-Do[1]*36+"px)"}document.addEventListener("pointermove",r=>{if(Ya===r.pointerId){i(r);return}if(ls?.id!==r.pointerId)return;let o=r.clientX-ls.x,a=r.clientY-ls.y;ls.x=r.clientX,ls.y=r.clientY,ls.d+=Math.abs(o)+Math.abs(a),Mt==="shore"&&!Ln&&(dr-=o*.006*qt.sensitivity,Ui=rs(Ui+a*.004*(qt.reverse?-1:1),-.08,1.03))});function s(r){let o=r.target.closest("button");o?.dataset.bind&&(Qt[o.dataset.bind]=!1),o?.id==="primary"&&(Qt.follow=!1),r.button===2&&(Qt.guard=!1),Ya===r.pointerId&&(Ya=null,Do=[0,0],Et("stick").firstElementChild.style.transform=""),ls?.id===r.pointerId&&(ls.d<8&&r.type==="pointerup"&&(lr[Mt==="shore"?"bite":"act"]=!0),ls=null)}document.addEventListener("pointerup",s),document.addEventListener("pointercancel",s),window.addEventListener("wheel",r=>{mt||(ko=rs(ko+r.deltaY*.004,3.3,8))}),window.addEventListener("resize",of)}async function Hw(){Cc=new wa({canvas:Et("sea"),antialias:!0,powerPreference:"high-performance"}),Ot=new xn(49,1,.05,430),of(),cs=new Sr,cs.background=new Ue(12051434),cs.fog=new xl(12706014,.016),B1(cs),Ka=ex(cs),Si=hx(cs,sn),zo=jx(cs,sn),await $g(),mn=er(),ei=er(),Zt=er(),Qa=Ur.map(()=>er("hunter")),Ec=Array.from({length:3},()=>er("shell")),A1=kx(Ec,Ka,Mi,Ut);for(let n of[mn,Zt,ei,...Qa,...Ec])cs.add(n.root),Lw(n,1.04);zw(),uf("title"),kt("beginnings",!0),kt("loading",!1),requestAnimationFrame(z1)}Hw().catch(n=>{console.error(n),Fi("loading","Could not load Tidekin. Use a browser with WebGL 2 and reload this page.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
