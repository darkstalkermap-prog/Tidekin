(()=>{var I0=0,dd=1,P0=2;var ho=1,L0=2,Ea=3,ns=0,fn=1,Ct=2,fo=0,Aa=1,po=2,pd=3,md=4,N0=5;var mo=100,D0=101,U0=102,F0=103,O0=104,B0=200,k0=201,z0=202,H0=203,gd=204,xd=205,G0=206,V0=207,W0=208,X0=209,q0=210,Y0=211,K0=212,Z0=213,J0=214,yu=0,vu=1,bu=2,la=3,Su=4,Mu=5,wu=6,Tu=7,jc=0,j0=1,$0=2,is=0,_d=1,yd=2,vd=3,bd=4,Sd=5,Md=6,wd=7,td="attached",Q0="detached",Td=300,go=301,Ra=302,Ju=303,ju=304,Ni=1e3,bi=1001,ua=1002,nn=1003,$u=1004;var xo=1005;var Yt=1006,Ca=1007;var $n=1008;var Qn=1009,Ed=1010,Ad=1011,Ia=1012,Qu=1013,Fi=1014,di=1015,Oi=1016,eh=1017,th=1018,_o=1020,Rd=35902,Cd=35899,Id=1021,Pd=1022,Mi=1023,Cs=1026,zs=1027,nh=1028,ih=1029,_r=1030,sh=1031;var rh=1033,$c=33776,Qc=33777,el=33778,tl=33779,oh=35840,ah=35841,ch=35842,lh=35843,uh=36196,hh=37492,fh=37496,dh=37488,ph=37489,nl=37490,mh=37491,gh=37808,xh=37809,_h=37810,yh=37811,vh=37812,bh=37813,Sh=37814,Mh=37815,wh=37816,Th=37817,Eh=37818,Ah=37819,Rh=37820,Ch=37821,Ih=36492,Ph=36494,Lh=36495,Nh=36283,Dh=36284,il=36285,Uh=36286,eg=2200,tg=2201,ng=2202,jr=2300,$r=2301,xu=2302,nd=2303,Kr=2400,Zr=2401,gc=2402,Fh=2500,ig=2501,Ld=0,sl=1,Pa=2,sg=3200;var La=0,rg=1,Hs="",en="srgb",Vn="srgb-linear",xc="linear",Lt="srgb";var _u=7680;var og=519,ag=512,cg=513,lg=514,Nd=515,ug=516,hg=517,Dd=518,Ud=519,Fd=35044,Gs=35048;var Od="300 es",Si=2e3,ha=2001;function U_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function F_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fg(){let i=fa("canvas");return i.style.display="block",i}var Um={},da=null;function _c(...i){let e="THREE."+i.shift();da?da("log",e,...i):console.log(e,...i)}function dg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=dg(i);let e="THREE."+i.shift();if(da)da("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=dg(i);let e="THREE."+i.shift();if(da)da("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jr(...i){let e=i.join(" ");e in Um||(Um[e]=!0,Ze(...i))}function pg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mg={[yu]:yu,[bu]:wu,[Su]:Su,[la]:Mu,[vu]:vu,[wu]:bu,[Tu]:Tu,[Mu]:la},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fm=1234567,fc=Math.PI/180,Qr=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Bd(i,e){return(i%e+e)%e}function O_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function B_(i,e,t){return i!==e?(t-i)/(e-i):0}function dc(i,e,t){return(1-t)*i+t*e}function k_(i,e,t,n){return dc(i,e,1-Math.exp(-t*n))}function z_(i,e=1){return e-Math.abs(Bd(i,e*2)-e)}function H_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function G_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function V_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function W_(i,e){return i+Math.random()*(e-i)}function X_(i){return i*(.5-Math.random())}function q_(i){i!==void 0&&(Fm=i);let e=Fm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y_(i){return i*fc}function K_(i){return i*Qr}function Z_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function J_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function j_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(i,e){if(e.constructor===Float32Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hd(i,e){if(e.constructor===Float32Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vs={DEG2RAD:fc,RAD2DEG:Qr,generateUUID:Bi,clamp:pt,euclideanModulo:Bd,mapLinear:O_,inverseLerp:B_,lerp:dc,damp:k_,pingpong:z_,smoothstep:H_,smootherstep:G_,randInt:V_,randFloat:W_,randFloatSpread:X_,seededRandom:q_,degToRad:Y_,radToDeg:K_,isPowerOfTwo:Z_,ceilPowerOfTwo:J_,floorPowerOfTwo:kd,setQuaternionFromProperEuler:j_,normalize:Hd,denormalize:zd},He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+v*a}else{c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+v*a;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Om.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Af.copy(this).projectOnVector(e),this.sub(Af)}reflect(e){return this.sub(Af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Af=new Y,Om=new tn,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],b=s[4],y=s[7],S=s[2],M=s[5],x=s[8];return r[0]=o*v+a*_+c*S,r[3]=o*m+a*b+c*M,r[6]=o*g+a*y+c*x,r[1]=l*v+u*_+h*S,r[4]=l*m+u*b+h*M,r[7]=l*g+u*y+h*x,r[2]=f*v+d*_+p*S,r[5]=f*m+d*b+p*M,r[8]=f*g+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rf.makeScale(e,t)),this}rotate(e){return Jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rf.makeRotation(-e)),this}translate(e,t){return Jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rf=new rt,Bm=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $_(){let i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?xc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:e,whitePoint:n,transfer:xc,toXYZ:Bm,fromXYZ:km,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Bm,fromXYZ:km,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var dt=$_();function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vo,Eu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vo===void 0&&(Vo=fa("canvas")),Vo.width=e.width,Vo.height=e.height;let s=Vo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rs(t[n]/255)*255):t[n]=Rs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q_=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cf(s[o].image)):r.push(Cf(s[o]))}else r=Cf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var e1=0,If=new Y,hn=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=Yt,o=$n,a=Mi,c=Qn,l=i.DEFAULT_ANISOTROPY,u=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Bi(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Td;hn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,S=(g+1)/2,M=(u+f)/4,x=(h+v)/4,w=(p+m)/4;return b>y&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=x/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Au=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yc=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ru=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wo.setFromMatrixColumn(e,0).length(),r=1/Wo.setFromMatrixColumn(e,1).length(),o=1/Wo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,v=l*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t1,e,n1)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),or.crossVectors(n,ai),or.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),or.crossVectors(n,ai)),or.normalize(),Hl.crossVectors(ai,or),s[0]=or.x,s[4]=Hl.x,s[8]=ai.x,s[1]=or.y,s[5]=Hl.y,s[9]=ai.y,s[2]=or.z,s[6]=Hl.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],b=n[7],y=n[11],S=n[15],M=s[0],x=s[4],w=s[8],F=s[12],C=s[1],B=s[5],I=s[9],k=s[13],T=s[2],N=s[6],R=s[10],P=s[14],G=s[3],D=s[7],H=s[11],Z=s[15];return r[0]=o*M+a*C+c*T+l*G,r[4]=o*x+a*B+c*N+l*D,r[8]=o*w+a*I+c*R+l*H,r[12]=o*F+a*k+c*P+l*Z,r[1]=u*M+h*C+f*T+d*G,r[5]=u*x+h*B+f*N+d*D,r[9]=u*w+h*I+f*R+d*H,r[13]=u*F+h*k+f*P+d*Z,r[2]=p*M+v*C+m*T+g*G,r[6]=p*x+v*B+m*N+g*D,r[10]=p*w+v*I+m*R+g*H,r[14]=p*F+v*k+m*P+g*Z,r[3]=_*M+b*C+y*T+S*G,r[7]=_*x+b*B+y*N+S*D,r[11]=_*w+b*I+y*R+S*H,r[15]=_*F+b*k+y*P+S*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=c*d-l*f,b=a*d-l*h,y=a*f-c*h,S=o*d-l*u,M=o*f-c*u,x=o*h-a*u;return t*(v*_-m*b+g*y)-n*(p*_-m*S+g*M)+s*(p*b-v*S+g*x)-r*(p*y-v*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,b=t*c-s*o,y=t*l-r*o,S=n*c-s*a,M=n*l-r*a,x=s*l-r*c,w=u*v-h*p,F=u*m-f*p,C=u*g-d*p,B=h*m-f*v,I=h*g-d*v,k=f*g-d*m,T=_*k-b*I+y*B+S*C-M*F+x*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/T;return e[0]=(a*k-c*I+l*B)*N,e[1]=(s*I-n*k-r*B)*N,e[2]=(v*x-m*M+g*S)*N,e[3]=(f*M-h*x-d*S)*N,e[4]=(c*C-o*k-l*F)*N,e[5]=(t*k-s*C+r*F)*N,e[6]=(m*y-p*x-g*b)*N,e[7]=(u*x-f*y+d*b)*N,e[8]=(o*I-a*C+l*w)*N,e[9]=(n*C-t*I-r*w)*N,e[10]=(p*M-v*y+g*_)*N,e[11]=(h*y-u*M-d*_)*N,e[12]=(a*F-o*B-c*w)*N,e[13]=(t*B-n*F+s*w)*N,e[14]=(v*b-p*S-m*_)*N,e[15]=(u*S-h*b+f*_)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,v=o*u,m=o*h,g=a*h,_=c*l,b=c*u,y=c*h,S=n.x,M=n.y,x=n.z;return s[0]=(1-(v+g))*S,s[1]=(d+y)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+b)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wo.set(s[0],s[1],s[2]).length(),a=Wo.set(s[4],s[5],s[6]).length(),c=Wo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let l=1/o,u=1/a,h=1/c;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,t.setFromRotationMatrix(Ci),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Si,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===Si)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ha)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Si,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===Si)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===ha)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wo=new Y,Ci=new nt,t1=new Y(0,0,0),n1=new Y(1,1,1),or=new Y,Hl=new Y,ai=new Y,zm=new nt,Hm=new tn,ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var vc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i1=0,Gm=new Y,Xo=new tn,bs=new nt,Gl=new Y,Qa=new Y,s1=new Y,r1=new tn,Vm=new Y(1,0,0),Wm=new Y(0,1,0),Xm=new Y(0,0,1),qm={type:"added"},o1={type:"removed"},qo={type:"childadded",child:null},Pf={type:"childremoved",child:null},Rt=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new ui,n=new tn,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new rt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.premultiply(Xo),this}rotateX(e){return this.rotateOnAxis(Vm,e)}rotateY(e){return this.rotateOnAxis(Wm,e)}rotateZ(e){return this.rotateOnAxis(Xm,e)}translateOnAxis(e,t){return Gm.copy(e).applyQuaternion(this.quaternion),this.position.add(Gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vm,e)}translateY(e){return this.translateOnAxis(Wm,e)}translateZ(e){return this.translateOnAxis(Xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gl.copy(e):Gl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Qa,Gl,this.up):bs.lookAt(Gl,Qa,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(bs),this.quaternion.premultiply(Xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qm),qo.child=e,this.dispatchEvent(qo),qo.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o1),Pf.child=e,this.dispatchEvent(Pf),Pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qm),qo.child=e,this.dispatchEvent(qo),qo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,s1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,r1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new Y(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},a1={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Vl={h:0,s:0,l:0};function Lf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Bd(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lf(o,r,e+1/3),this.g=Lf(o,r,e),this.b=Lf(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=gg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return dt.workingToColorSpace(Un.copy(this),e),Math.round(pt(Un.r*255,0,255))*65536+Math.round(pt(Un.g*255,0,255))*256+Math.round(pt(Un.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=en){dt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(Vl);let n=dc(ar.h,Vl.h,t),s=dc(ar.s,Vl.s,t),r=dc(ar.l,Vl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Oe;Oe.NAMES=gg;var bc=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Sc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ii=new Y,Ss=new Y,Nf=new Y,Ms=new Y,Yo=new Y,Ko=new Y,Ym=new Y,Df=new Y,Uf=new Y,Ff=new Y,Of=new At,Bf=new At,kf=new At,As=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),Ss.subVectors(n,t),Nf.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(Ss),c=Ii.dot(Nf),l=Ss.dot(Ss),u=Ss.dot(Nf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ms.x),c.addScaledVector(o,Ms.y),c.addScaledVector(a,Ms.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Of.setScalar(0),Bf.setScalar(0),kf.setScalar(0),Of.fromBufferAttribute(e,t),Bf.fromBufferAttribute(e,n),kf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Of,r.x),o.addScaledVector(Bf,r.y),o.addScaledVector(kf,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),Ss.subVectors(e,t),Ii.cross(Ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Ii.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yo.subVectors(s,n),Ko.subVectors(r,n),Df.subVectors(e,n);let c=Yo.dot(Df),l=Ko.dot(Df);if(c<=0&&l<=0)return t.copy(n);Uf.subVectors(e,s);let u=Yo.dot(Uf),h=Ko.dot(Uf);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Yo,o);Ff.subVectors(e,r);let d=Yo.dot(Ff),p=Ko.dot(Ff);if(p>=0&&d<=p)return t.copy(r);let v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ko,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Ym.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Ym,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Yo,o).addScaledVector(Ko,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wl.copy(n.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ec),Xl.subVectors(this.max,ec),Zo.subVectors(e.a,ec),Jo.subVectors(e.b,ec),jo.subVectors(e.c,ec),cr.subVectors(Jo,Zo),lr.subVectors(jo,Jo),Wr.subVectors(Zo,jo);let t=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-Wr.z,Wr.y,cr.z,0,-cr.x,lr.z,0,-lr.x,Wr.z,0,-Wr.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-Wr.y,Wr.x,0];return!zf(t,Zo,Jo,jo,Xl)||(t=[1,0,0,0,1,0,0,0,1],!zf(t,Zo,Jo,jo,Xl))?!1:(ql.crossVectors(cr,lr),t=[ql.x,ql.y,ql.z],zf(t,Zo,Jo,jo,Xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ws=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Pi=new Y,Wl=new Wn,Zo=new Y,Jo=new Y,jo=new Y,cr=new Y,lr=new Y,Wr=new Y,ec=new Y,Xl=new Y,ql=new Y,Xr=new Y;function zf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xr.fromArray(i,r);let a=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),c=e.dot(Xr),l=t.dot(Xr),u=n.dot(Xr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var cn=new Y,Yl=new He,c1=0,Vt=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?Oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yl.fromBufferAttribute(this,t),Yl.applyMatrix3(e),this.setXY(t,Yl.x,Yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}};var Mc=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wc=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},l1=new Wn,tc=new Y,Hf=new Y,Zn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tc.subVectors(e,this.center);let t=tc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(tc,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tc.copy(e.center).add(Hf)),this.expandByPoint(tc.copy(e.center).sub(Hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},u1=0,vi=new nt,Gf=new Rt,$o=new Y,ci=new Wn,nc=new Wn,vn=new Y,yt=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U_(e)?wc:Mc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return Gf.lookAt(e),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];nc.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ci.min,nc.min),ci.expandByPoint(vn),vn.addVectors(ci.max,nc.max),ci.expandByPoint(vn)):(ci.expandByPoint(nc.min),ci.expandByPoint(nc.max))}ci.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&($o.fromBufferAttribute(e,l),vn.add($o)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new Y,c[F]=new Y;let u=new Y,h=new Y,f=new Y,d=new He,p=new He,v=new He,m=new Y,g=new Y;function _(F,C,B){l[F]=l[C]=l[B]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,B),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,B),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(I),a[F].add(m),a[C].add(m),a[B].add(m),c[F].add(g),c[C].add(g),c[B].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,C=b.length;F<C;++F){let B=b[F],I=B.start,k=B.count;for(let T=I,N=I+k;T<N;T+=3)_(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let y=new Y,S=new Y,M=new Y,x=new Y;function w(F){M.fromBufferAttribute(s,F),x.copy(M);let C=a[F];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(x,C);let I=S.dot(c[F])<0?-1:1;o.setXYZW(F,y.x,y.y,y.z,I)}for(let F=0,C=n.count;F<C;++F)l[F]&&w(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,u=new Y,h=new Y;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new Vt(f,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Km(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Km(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Km(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new Y,ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_c("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_c("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.data.array)}},Vf=new Y,h1=new Y,f1=new rt,Li=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vf.subVectors(n,t).cross(h1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||f1.getNormalMatrix(e),s=this.coplanarPoint(Vf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},d1=0,En=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Aa,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=xd,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=og,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_u,this.stencilZFail=_u,this.stencilZPass=_u,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ga=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qo,ic=new Y,ea=new Y,ta=new Y,na=new He,sc=new He,xg=new nt,Kl=new Y,rc=new Y,Zl=new Y,Zm=new He,Wf=new He,Jm=new He,Tc=class extends Rt{constructor(e=new ga){if(super(),this.isSprite=!0,this.type="Sprite",Qo===void 0){Qo=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Is(t,5);Qo.setIndex([0,1,2,0,2,3]),Qo.setAttribute("position",new ji(n,3,0,!1)),Qo.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=Qo,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),xg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Jl(Kl.set(-.5,-.5,0),ta,o,ea,s,r),Jl(rc.set(.5,-.5,0),ta,o,ea,s,r),Jl(Zl.set(.5,.5,0),ta,o,ea,s,r),Zm.set(0,0),Wf.set(1,0),Jm.set(1,1);let a=e.ray.intersectTriangle(Kl,rc,Zl,!1,ic);if(a===null&&(Jl(rc.set(-.5,.5,0),ta,o,ea,s,r),Wf.set(0,1),a=e.ray.intersectTriangle(Kl,Zl,rc,!1,ic),a===null))return;let c=e.ray.origin.distanceTo(ic);c<e.near||c>e.far||t.push({distance:c,point:ic.clone(),uv:As.getInterpolation(ic,Kl,rc,Zl,Zm,Wf,Jm,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Jl(i,e,t,n,s,r){na.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sc.x=r*na.x-s*na.y,sc.y=s*na.x+r*na.y):sc.copy(na),i.copy(e),i.x+=sc.x,i.y+=sc.y,i.applyMatrix4(xg)}var Ts=new Y,Xf=new Y,jl=new Y,$l=new Y,eo=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xf.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),$l.copy(this.origin).sub(Xf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jl),a=$l.dot(this.direction),c=-$l.dot(jl),l=$l.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Xf).addScaledVector(jl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),s=Ts.dot(Ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,b=n.z-o.z,y=Math.abs(c),S=Math.abs(l),M=Math.abs(u),x,w,F,C,B,I,k,T,N,R,P,G;if(y>=S&&y>=M?(F=c,I=h,N=p,G=g,c>=0?(x=l,w=u,C=f,B=d,k=v,T=m,R=_,P=b):(x=u,w=l,C=d,B=f,k=m,T=v,R=b,P=_)):S>=M?(F=l,I=f,N=v,G=_,l>=0?(x=u,w=c,C=d,B=h,k=m,T=p,R=b,P=g):(x=c,w=u,C=h,B=d,k=p,T=m,R=g,P=b)):(F=u,I=d,N=m,G=b,u>=0?(x=c,w=l,C=h,B=f,k=p,T=v,R=g,P=_):(x=l,w=c,C=f,B=h,k=v,T=p,R=_,P=g)),F===0)return null;let D=x/F,H=w/F,Z=1/F,ie=C-D*I,K=B-H*I,U=k-D*N,z=T-H*N,W=R-D*G,re=P-H*G,ee=W*z-re*U,ge=ie*re-K*W,Be=U*K-z*ie;if(s){if(ee<0||ge<0||Be<0)return null}else if((ee<0||ge<0||Be<0)&&(ee>0||ge>0||Be>0))return null;let te=ee+ge+Be;if(te===0)return null;let Se=Z*(ee*I+ge*N+Be*G);return(te>0?Se<0:Se>0)?null:this.at(Se/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jm=new nt,qr=new eo,Ql=new Zn,$m=new Y,eu=new Y,tu=new Y,nu=new Y,qf=new Y,iu=new Y,Qm=new Y,su=new Y,gt=class extends Rt{constructor(e=new yt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){iu.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(qf.fromBufferAttribute(h,e),o?iu.addScaledVector(qf,u):iu.addScaledVector(qf.sub(t),u))}t.add(iu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(r),qr.copy(e.ray).recast(e.near),!(Ql.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Ql,$m)===null||qr.origin.distanceToSquared($m)>(e.far-e.near)**2))&&(jm.copy(r).invert(),qr.copy(e.ray).applyMatrix4(jm),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=b;y<S;y+=3){let M=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=ru(this,g,e,n,l,u,h,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=ru(this,o,e,n,l,u,h,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=b;y<S;y+=3){let M=y,x=y+1,w=y+2;s=ru(this,g,e,n,l,u,h,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,b=m+1,y=m+2;s=ru(this,o,e,n,l,u,h,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function p1(i,e,t,n,s,r,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ns,a),c===null)return null;su.copy(a),su.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(su);return l<t.near||l>t.far?null:{distance:l,point:su.clone(),object:i}}function ru(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,eu),i.getVertexPosition(c,tu),i.getVertexPosition(l,nu);let u=p1(i,e,t,n,eu,tu,nu,Qm);if(u){let h=new Y;As.getBarycoord(Qm,eu,tu,nu,h),s&&(u.uv=As.getInterpolatedAttribute(s,a,c,l,h,new He)),r&&(u.uv1=As.getInterpolatedAttribute(r,a,c,l,h,new He)),o&&(u.normal=As.getInterpolatedAttribute(o,a,c,l,h,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Y,materialIndex:0};As.getNormal(eu,tu,nu,f.normal),u.face=f,u.barycoord=h}return u}var oc=new At,e0=new At,t0=new At,m1=new At,n0=new nt,ou=new Y,Yf=new Zn,i0=new nt,Kf=new eo,Ec=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=td,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ou),this.boundingBox.expandByPoint(ou)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ou),this.boundingSphere.expandByPoint(ou)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yf.copy(this.boundingSphere),Yf.applyMatrix4(s),e.ray.intersectsSphere(Yf)!==!1&&(i0.copy(s).invert(),Kf.copy(e.ray).applyMatrix4(i0),!(this.boundingBox!==null&&Kf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;e0.fromBufferAttribute(s.attributes.skinIndex,e),t0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(oc.copy(t),t.set(0,0,0,0)):(oc.set(t.x,t.y,t.z,1),t.set(0,0,0)),oc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=t0.getComponent(r);if(o!==0){let a=e0.getComponent(r);n0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(m1.copy(oc).applyMatrix4(n0),o)}}return t.isVector4&&(t.w=oc.w),t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,u=nn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s0=new nt,g1=new nt,Ac=class i{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:g1;s0.multiplyMatrices(a,t[r]),s0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $i(t,e,e,Mi,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new xa),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ps=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new nt,r0=new nt,au=[],o0=new Wn,x1=new nt,ac=new gt,cc=new Zn,Xn=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),o0.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(o0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),cc.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ac.geometry=this.geometry,ac.material=this.material,ac.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(n),e.ray.intersectsSphere(cc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),r0.multiplyMatrices(n,ia),ac.matrixWorld=r0,ac.raycast(e,au);for(let o=0,a=au.length;o<a;o++){let c=au[o];c.instanceId=r,c.object=this,t.push(c)}au.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,nh,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new Zn,_1=new He(.5,.5),cu=new Y,dr=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-o,d-u,g-p,S-_).normalize(),s[1].setComponents(l+o,d+u,g+p,S+_).normalize(),s[2].setComponents(l+a,d+h,g+v,S+b).normalize(),s[3].setComponents(l-a,d-h,g-v,S-b).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,g-m,S-y).normalize();else if(s[4].setComponents(l-c,d-f,g-m,S-y).normalize(),t===Si)s[5].setComponents(l+c,d+f,g+m,S+y).normalize();else if(t===ha)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=_1.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cu.x=s.normal.x>0?e.max.x:e.min.x,cu.y=s.normal.y>0?e.max.y:e.min.y,cu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},a0=new nt,Cu=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];a0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new dr),n[s].setFromProjectionMatrix(a0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Iu=new Y,Pu=new Y,c0=new nt,lc=new eo,lu=new Zn,Zf=new Y,l0=new Y,to=class extends Rt{constructor(e=new yt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Iu.fromBufferAttribute(t,s-1),Pu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Iu.distanceTo(Pu);e.setAttribute("lineDistance",new $e(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(s),lu.radius+=r,e.ray.intersectsSphere(lu)===!1)return;c0.copy(s).invert(),lc.copy(e.ray).applyMatrix4(c0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){let g=u.getX(v),_=u.getX(v+1),b=uu(this,e,lc,c,g,_,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(d),g=uu(this,e,lc,c,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){let g=uu(this,e,lc,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=uu(this,e,lc,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uu(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Iu.fromBufferAttribute(a,s),Pu.fromBufferAttribute(a,r),t.distanceSqToSegment(Iu,Pu,Zf,l0)>n)return;Zf.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zf);if(!(l<e.near||l>e.far))return{distance:l,point:l0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var u0=new Y,h0=new Y,Rc=class extends to{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)u0.fromBufferAttribute(t,s),h0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+u0.distanceTo(h0);e.setAttribute("lineDistance",new $e(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cc=class extends to{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pr=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},f0=new nt,id=new eo,hu=new Zn,fu=new Y,no=class extends Rt{constructor(e=new yt,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(s),hu.radius+=r,e.ray.intersectsSphere(hu)===!1)return;f0.copy(s).invert(),id.copy(e.ray).applyMatrix4(f0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=l.getX(p);fu.fromBufferAttribute(h,m),d0(fu,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)fu.fromBufferAttribute(h,p),d0(fu,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function d0(i,e,t,n,s,r,o){let a=id.distanceSqToPoint(i);if(a<t){let c=new Y;id.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ic=class extends hn{constructor(e=[],t=go,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ls=class extends hn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ns=class extends hn{constructor(e,t,n=Fi,s,r,o,a=nn,c=nn,l,u=Cs,h=1){if(u!==Cs&&u!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pc=class extends Ns{constructor(e,t=Fi,n=go,s,r,o=nn,a=nn,c,l=Cs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lc=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ya=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function p(v,m,g,_,b,y,S,M,x,w,F){let C=y/x,B=S/w,I=y/2,k=S/2,T=M/2,N=x+1,R=w+1,P=0,G=0,D=new Y;for(let H=0;H<R;H++){let Z=H*B-k;for(let ie=0;ie<N;ie++){let K=ie*C-I;D[v]=K*_,D[m]=Z*b,D[g]=T,l.push(D.x,D.y,D.z),D[v]=0,D[m]=0,D[g]=M>0?1:-1,u.push(D.x,D.y,D.z),h.push(ie/x),h.push(1-H/w),P+=1}}for(let H=0;H<w;H++)for(let Z=0;Z<x;Z++){let ie=f+Z+N*H,K=f+Z+N*(H+1),U=f+(Z+1)+N*(H+1),z=f+(Z+1)+N*H;c.push(ie,K,z),c.push(K,U,z),G+=6}a.addGroup(d,G,F),d+=G,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hi=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,g=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function _(){let y=new Y,S=new Y,M=0,x=(t-e)/n;for(let w=0;w<=r;w++){let F=[],C=w/r,B=C*(t-e)+e;for(let I=0;I<=s;I++){let k=I/s,T=k*c+a,N=Math.sin(T),R=Math.cos(T);S.x=B*N,S.y=-C*n+m,S.z=B*R,h.push(S.x,S.y,S.z),y.set(N,x,R).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-C),F.push(p++)}v.push(F)}for(let w=0;w<s;w++)for(let F=0;F<r;F++){let C=v[F][w],B=v[F+1][w],I=v[F+1][w+1],k=v[F][w+1];(e>0||F!==0)&&(u.push(C,B,k),M+=3),(t>0||F!==r-1)&&(u.push(B,I,k),M+=3)}l.addGroup(g,M,0),g+=M}function b(y){let S=p,M=new He,x=new Y,w=0,F=y===!0?e:t,C=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let B=p;for(let I=0;I<=s;I++){let T=I/s*c+a,N=Math.cos(T),R=Math.sin(T);x.x=F*R,x.y=m*C,x.z=F*N,h.push(x.x,x.y,x.z),f.push(0,C,0),M.x=N*.5+.5,M.y=R*.5*C+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let k=S+I,T=B+I;y===!0?u.push(T,T+1,k):u.push(T+1,T,k),w+=3}l.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nc=class i extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new Y,y=new Y,S=new Y;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],y),d(t[M+2],S),c(b,y,S,_)}function c(_,b,y,S){let M=S+1,x=[];for(let w=0;w<=M;w++){x[w]=[];let F=_.clone().lerp(y,w/M),C=b.clone().lerp(y,w/M),B=M-w;for(let I=0;I<=B;I++)I===0&&w===M?x[w][I]=F:x[w][I]=F.clone().lerp(C,I/B)}for(let w=0;w<M;w++)for(let F=0;F<2*(M-w)-1;F++){let C=Math.floor(F/2);F%2===0?(f(x[w][C+1]),f(x[w+1][C]),f(x[w][C])):(f(x[w][C+1]),f(x[w+1][C+1]),f(x[w+1][C]))}}function l(_){let b=new Y;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let _=new Y;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(y,1-S)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let b=o[_+0],y=o[_+2],S=o[_+4],M=Math.max(b,y,S),x=Math.min(b,y,S);M>.9&&x<.1&&(b<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){let _=new Y,b=new Y,y=new Y,S=new Y,M=new He,x=new He,w=new He;for(let F=0,C=0;F<r.length;F+=9,C+=6){_.set(r[F+0],r[F+1],r[F+2]),b.set(r[F+3],r[F+4],r[F+5]),y.set(r[F+6],r[F+7],r[F+8]),M.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),S.copy(_).add(b).add(y).divideScalar(3);let B=m(S);v(M,C+0,_,B),v(x,C+2,b,B),v(w,C+4,y,B)}}function v(_,b,y,S){S<0&&_.x===1&&(o[b]=_.x-1),y.x===0&&y.z===0&&(o[b]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new He:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],o=[],a=new Y,c=new nt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new Y)}r[0]=new Y,o[0]=new Y;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},va=class extends fi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lu=class extends va{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gd(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var p0=new Y,m0=new Y,Jf=new Gd,jf=new Gd,$f=new Gd,Nu=class extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(m0.subVectors(s[0],s[1]).add(s[0]),l=m0);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(p0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=p0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Jf.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,v,m),jf.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,v,m),$f.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Jf.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),jf.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),$f.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Jf.calc(c),jf.calc(c),$f.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function g0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function y1(i,e){let t=1-i;return t*t*e}function v1(i,e){return 2*(1-i)*i*e}function b1(i,e){return i*i*e}function pc(i,e,t,n){return y1(i,e)+v1(i,t)+b1(i,n)}function S1(i,e){let t=1-i;return t*t*t*e}function M1(i,e){let t=1-i;return 3*t*t*i*e}function w1(i,e){return 3*(1-i)*i*i*e}function T1(i,e){return i*i*i*e}function mc(i,e,t,n,s){return S1(i,e)+M1(i,t)+w1(i,n)+T1(i,s)}var Dc=class extends fi{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mc(e,s.x,r.x,o.x,a.x),mc(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Du=class extends fi{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mc(e,s.x,r.x,o.x,a.x),mc(e,s.y,r.y,o.y,a.y),mc(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends fi{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uu=class extends fi{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends fi{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pc(e,s.x,r.x,o.x),pc(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fu=class extends fi{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pc(e,s.x,r.x,o.x),pc(e,s.y,r.y,o.y),pc(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(g0(a,c.x,l.x,u.x,h.x),g0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},x0=Object.freeze({__proto__:null,ArcCurve:Lu,CatmullRomCurve3:Nu,CubicBezierCurve:Dc,CubicBezierCurve3:Du,EllipseCurve:va,LineCurve:Uc,LineCurve3:Uu,QuadraticBezierCurve:Fc,QuadraticBezierCurve3:Fu,SplineCurve:Oc}),Ou=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new x0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new x0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bc=class extends Ou{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uc(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fc(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Dc(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new va(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ba=class extends Bc{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Bc().fromJSON(s))}return this}};function E1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_g(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=P1(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return kc(r,o,t,a,c,l,0),o}function _g(i,e,t,n,s){let r;if(s===G1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_0(o/n|0,i[o],i[o+1],r);return r&&Sa(r,r.next)&&(Hc(r),r=r.next),r}function io(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sa(t,t.next)||qt(t.prev,t,t.next)===0)){if(Hc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kc(i,e,t,n,s,r,o){if(!i)return;!o&&r&&F1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?R1(i,n,s,r):A1(i)){e.push(c.i,i.i,l.i),Hc(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=C1(io(i),e),kc(i,e,t,n,s,r,2)):o===2&&I1(i,e,t,n,s,r):kc(io(i),e,t,n,s,r,1);break}}}function A1(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&uc(s,a,r,c,o,l,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function R1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),v=Math.max(a,c,l),m=Math.max(u,h,f),g=sd(d,p,e,t,n),_=sd(v,m,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&uc(a,u,c,h,l,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&uc(a,u,c,h,l,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&uc(a,u,c,h,l,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&uc(a,u,c,h,l,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function C1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Sa(n,s)&&vg(n,t,t.next,s)&&zc(n,s)&&zc(s,n)&&(e.push(n.i,t.i,s.i),Hc(t),Hc(t.next),t=i=s),t=t.next}while(t!==i);return io(t)}function I1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k1(o,a)){let c=bg(o,a);o=io(o,o.next),c=io(c,c.next),kc(o,e,t,n,s,r,0),kc(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function P1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=_g(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(B1(l))}s.sort(L1);for(let r=0;r<s.length;r++)t=N1(s[r],t);return t}function L1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function N1(i,e){let t=D1(i,e);if(!t)return e;let n=bg(t,i);return io(n,n.next),io(t,t.next)}function D1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Sa(i,t))return t;do{if(Sa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&yg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);zc(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&U1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function U1(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function F1(i,e,t,n){let s=i;do s.z===0&&(s.z=sd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,O1(s)}function O1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function sd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function B1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function uc(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&yg(i,e,t,n,s,r,o,a)}function k1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!z1(i,e)&&(zc(i,e)&&zc(e,i)&&H1(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Sa(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sa(i,e){return i.x===e.x&&i.y===e.y}function vg(i,e,t,n){let s=pu(qt(i,e,t)),r=pu(qt(i,e,n)),o=pu(qt(t,n,i)),a=pu(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&du(i,t,e)||r===0&&du(i,n,e)||o===0&&du(t,i,n)||a===0&&du(t,e,n))}function du(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pu(i){return i>0?1:i<0?-1:0}function z1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zc(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function H1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bg(i,e){let t=rd(i.i,i.x,i.y),n=rd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _0(i,e,t,n){let s=rd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var od=class{static triangulate(e,t,n=2){return E1(e,t,n)}},ca=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];y0(e),v0(n,e);let o=e.length;t.forEach(y0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,v0(n,t[c]);let a=od.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function y0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function v0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var mr=class i extends Nc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var so=class i extends Nc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fn=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-o;for(let b=0;b<l;b++){let y=b*h-r;p.push(y,-_,0),v.push(0,0,1),m.push(b/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let b=_+l*g,y=_+l*(g+1),S=_+1+l*(g+1),M=_+1+l*g;d.push(b,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gr=class i extends yt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new Y,p=new He;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,b=_,y=_+n+1,S=_+n+2,M=_+1;a.push(b,y,M),a.push(y,S,M)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gc=class i extends yt{constructor(e=new ba([new He(0,.5),new He(-.5,-.5),new He(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;ca.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];ca.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=ca.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],b=_[0]+h,y=_[1]+h,S=_[2]+h;n.push(b,y,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return V1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function V1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qi=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Y,f=new Y,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,y=o+b*a,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),x=0;g===0&&o===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let F=w/t,C=s+F*r;h.x=-M*Math.cos(C),h.y=S,h.z=M*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(F+x,1-b),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let b=u[g][_+1],y=u[g][_],S=u[g+1][_],M=u[g+1][_+1];(g!==0||o>0)&&d.push(b,y,M),(g!==n-1||c<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ro=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new Y,d=new Y,p=new Y;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,y=(s+1)*v+m;c.push(g,_,y),c.push(_,b,y)}this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function yo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(b0(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(b0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=yo(i[t]);for(let s in n)e[s]=n[s]}return e}function b0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function W1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Sg={clone:yo,merge:On},X1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X1,this.fragmentShader=q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=W1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bu=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oo=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends oo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vc=class extends En{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=jc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jn=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=jc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ku=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zu=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Y1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function S0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function K1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hu=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kr,endingEnd:Kr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zr:r=e,a=2*t-n;break;case gc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zr:o=e,c=2*n-t;break;case gc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+_*o[l+S]+b*o[c+S]+y*o[h+S];return r}},Wc=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Gu=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vu=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[l+p],m=o[c+p],g=d*f+p*2,_=h[g],b=h[g+1],y=e*f+p*2,S=u[y],M=u[y+1],x=J1(n,t,_,S,s);r[p]=Mg(x,v,b,M,m)}return r}};function Mg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Z1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function J1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Mg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Z1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),hc(e.settings)&&(n.settings={inTangents:hr(e.settings.inTangents,Array),outTangents:hr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case xu:t=this.InterpolantFactoryMethodSmooth;break;case nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return xu;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;hc(this.settings)&&(M0(this.settings.inTangents,e),M0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;hc(this.settings)&&(w0(this.settings.inTangents,e),w0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){st("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&F_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,hc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function M0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function w0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=$r;var Ds=class extends jn{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=jr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Xc.prototype.ValueTypeName="color";var Us=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Us.prototype.ValueTypeName="number";var Wu=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fs=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends jn{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=jr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};xr.prototype.ValueTypeName="vector";var ao=class{constructor(e="",t=-1,n=[],s=Fh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push($1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Y1(c);c=S0(c,1,u),l=S0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Us(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function j1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return xr;case"color":return Xc;case"quaternion":return Fs;case"bool":case"boolean":return Ds;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=j1(i.type);if(i.times===void 0){let n=[],s=[];K1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),hc(i.settings)&&(t.settings={inTangents:hr(i.settings.inTangents,Float32Array),outTangents:hr(i.settings.outTangents,Float32Array)}),t}var Ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(T0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!T0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function T0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wg=new Xu,ts=class{constructor(e){this.manager=e!==void 0?e:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es={},ad=class extends Error{constructor(e,t){super(e),this.response=t}},Ma=class extends ts{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Es[e]!==void 0){Es[e].push({onLoad:t,onProgress:n,onError:s});return}Es[e]=[],Es[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Es[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(g){_();function _(){h.read().then(({done:b,value:y})=>{if(b)g.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let M=0,x=u.length;M<x;M++){let w=u[M];w.onProgress&&w.onProgress(S)}g.enqueue(y),_()}},b=>{g.error(b)})}}});return new Response(m)}else throw new ad(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ji.add(`file:${e}`,l);let u=Es[e];delete Es[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Es[e];if(u===void 0)throw this.manager.itemError(e),l;delete Es[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sa=new WeakMap,qu=class extends ts{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=sa.get(o);h===void 0&&(h=[],sa.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=fa("img");function c(){u(),t&&t(this);let h=sa.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}sa.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ji.remove(`image:${e}`);let f=sa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}sa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ji.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var qc=class extends ts{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new qu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},co=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lo=class extends co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qf=new nt,E0=new Y,A0=new Y,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;E0.setFromMatrixPosition(e.matrixWorld),t.position.copy(E0),A0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(A0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ha||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mu=new Y,gu=new tn,Zi=new Y,Yc=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mu,gu,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mu,gu,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mu,gu,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mu,gu,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ur=new Y,R0=new He,C0=new He,un=class extends Yc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,R0,C0),t.subVectors(C0,R0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cd=class extends wa{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Kc=class extends co{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ld=class extends wa{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},uo=class extends co{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ld}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends Yc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ud=class extends wa{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new ud}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ks=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ed=new WeakMap,Zc=class extends ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ji.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{ed.has(o)===!0?(s&&s(ed.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ji.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ed.set(c,l),Ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ji.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=-90,oa=1,Ta=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(ra,oa,e,t);s.layers=this.layers,this.add(s);let r=new un(ra,oa,e,t);r.layers=this.layers,this.add(r);let o=new un(ra,oa,e,t);o.layers=this.layers,this.add(o);let a=new un(ra,oa,e,t);a.layers=this.layers,this.add(a);let c=new un(ra,oa,e,t);c.layers=this.layers,this.add(c);let l=new un(ra,oa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yu=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ku=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){tn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;tn.multiplyQuaternionsFlat(e,o,e,t,e,n),tn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Wd="\\[\\]\\.:\\/",Q1=new RegExp("["+Wd+"]","g"),Xd="[^"+Wd+"]",ey="[^"+Wd.replace("\\.","")+"]",ty=/((?:WC+[\/:])*)/.source.replace("WC",Xd),ny=/(WCOD+)?/.source.replace("WCOD",ey),iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xd),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xd),ry=new RegExp("^"+ty+ny+iy+sy+"$"),oy=["material","materials","bones","map"],hd=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(e){let t=ry.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=hd;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Kr,endingEnd:Kr};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=tg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ig:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Fh:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===ng;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===eg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Zr,s.endingEnd=Zr):(e?s.endingStart=this.zeroSlopeAtStart?Zr:Kr:s.endingStart=gc,t?s.endingEnd=this.zeroSlopeAtEnd?Zr:Kr:s.endingEnd=gc)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},ay=new Float32Array(1),Jc=class extends Di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;p=new Ku(Ot.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Wc(new Float32Array(2),new Float32Array(2),1,ay),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?ao.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Fh),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Zu(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ao.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var fd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function qd(i,e,t,n){let s=cy(n);switch(t){case Id:return i*e;case nh:return i*e/s.components*s.byteLength;case ih:return i*e/s.components*s.byteLength;case _r:return i*e*2/s.components*s.byteLength;case sh:return i*e*2/s.components*s.byteLength;case Pd:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case rh:return i*e*4/s.components*s.byteLength;case $c:case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(i,16)*Math.max(e,8)/4;case oh:case ch:return Math.max(i,8)*Math.max(e,8)/2;case uh:case hh:case dh:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fh:case nl:case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nh:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case il:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cy(i){switch(i){case Qn:case Ed:return{byteLength:1,components:1};case Ia:case Ad:case Oi:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Fi:case Qu:case di:return{byteLength:4,components:1};case Rd:case Cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function uy(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,my=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xy=`#ifdef USE_AOMAP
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
#endif`,_y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yy=`#ifdef USE_BATCHING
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
#endif`,vy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,by=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,My=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ty=`#ifdef USE_BUMPMAP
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dy=`#define PI 3.141592653589793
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
} // validated`,Uy=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jy=`#ifdef USE_GRADIENTMAP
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
}`,$y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,cv=`uniform sampler2D dfgLUT;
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
}`,lv=`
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zv=`float getShadowMask() {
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
}`,Jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qv=`#ifdef USE_SKINNING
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
#endif`,eb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sb=`#ifdef USE_TRANSMISSION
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
#endif`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hb=`uniform sampler2D t2D;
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform float backgroundBlurriness;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`#include <common>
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
}`,xb=`#if DEPTH_PACKING == 3200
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
}`,_b=`#define DISTANCE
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
}`,yb=`#define DISTANCE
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`uniform float scale;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,wb=`#include <common>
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Eb=`#define LAMBERT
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
}`,Ab=`#define LAMBERT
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
}`,Rb=`#define MATCAP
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
}`,Cb=`#define MATCAP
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
}`,Ib=`#define NORMAL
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
}`,Pb=`#define NORMAL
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
}`,Lb=`#define PHONG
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
}`,Nb=`#define PHONG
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
}`,Db=`#define STANDARD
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
}`,Ub=`#define STANDARD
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
}`,Fb=`#define TOON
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
}`,Ob=`#define TOON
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
}`,Bb=`uniform float size;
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
}`,kb=`uniform vec3 diffuse;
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
}`,zb=`#include <common>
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
}`,Hb=`uniform vec3 color;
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
}`,Gb=`uniform float rotation;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:hy,alphahash_pars_fragment:fy,alphamap_fragment:dy,alphamap_pars_fragment:py,alphatest_fragment:my,alphatest_pars_fragment:gy,aomap_fragment:xy,aomap_pars_fragment:_y,batching_pars_vertex:yy,batching_vertex:vy,begin_vertex:by,beginnormal_vertex:Sy,bsdfs:My,iridescence_fragment:wy,bumpmap_pars_fragment:Ty,clipping_planes_fragment:Ey,clipping_planes_pars_fragment:Ay,clipping_planes_pars_vertex:Ry,clipping_planes_vertex:Cy,color_fragment:Iy,color_pars_fragment:Py,color_pars_vertex:Ly,color_vertex:Ny,common:Dy,defaultnormal_vertex:Uy,displacementmap_pars_vertex:Fy,displacementmap_vertex:Oy,emissivemap_fragment:By,emissivemap_pars_fragment:ky,colorspace_fragment:zy,colorspace_pars_fragment:Hy,envmap_fragment:Gy,envmap_common_pars_fragment:Vy,envmap_pars_fragment:Wy,envmap_pars_vertex:Xy,envmap_physical_pars_fragment:nv,envmap_vertex:qy,fog_vertex:Yy,fog_pars_vertex:Ky,fog_fragment:Zy,fog_pars_fragment:Jy,gradientmap_pars_fragment:jy,lightmap_pars_fragment:$y,lights_lambert_fragment:Qy,lights_lambert_pars_fragment:ev,lights_pars_begin:tv,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:ov,lights_physical_fragment:av,lights_physical_pars_fragment:cv,lights_fragment_begin:lv,lights_fragment_maps:uv,lights_fragment_end:hv,lightprobes_pars_fragment:fv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:pv,logdepthbuf_pars_vertex:mv,logdepthbuf_vertex:gv,map_fragment:xv,map_pars_fragment:_v,map_particle_fragment:yv,map_particle_pars_fragment:vv,metalnessmap_fragment:bv,metalnessmap_pars_fragment:Sv,morphinstance_vertex:Mv,morphcolor_vertex:wv,morphnormal_vertex:Tv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Av,normal_fragment_begin:Rv,normal_fragment_maps:Cv,normal_pars_fragment:Iv,normal_pars_vertex:Pv,normal_vertex:Lv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Uv,clearcoat_pars_fragment:Fv,iridescence_pars_fragment:Ov,opaque_fragment:Bv,packing:kv,premultiplied_alpha_fragment:zv,project_vertex:Hv,dithering_fragment:Gv,dithering_pars_fragment:Vv,roughnessmap_fragment:Wv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:qv,shadowmap_pars_vertex:Yv,shadowmap_vertex:Kv,shadowmask_pars_fragment:Zv,skinbase_vertex:Jv,skinning_pars_vertex:jv,skinning_vertex:$v,skinnormal_vertex:Qv,specularmap_fragment:eb,specularmap_pars_fragment:tb,tonemapping_fragment:nb,tonemapping_pars_fragment:ib,transmission_fragment:sb,transmission_pars_fragment:rb,uv_pars_fragment:ob,uv_pars_vertex:ab,uv_vertex:cb,worldpos_vertex:lb,background_vert:ub,background_frag:hb,backgroundCube_vert:fb,backgroundCube_frag:db,cube_vert:pb,cube_frag:mb,depth_vert:gb,depth_frag:xb,distance_vert:_b,distance_frag:yb,equirect_vert:vb,equirect_frag:bb,linedashed_vert:Sb,linedashed_frag:Mb,meshbasic_vert:wb,meshbasic_frag:Tb,meshlambert_vert:Eb,meshlambert_frag:Ab,meshmatcap_vert:Rb,meshmatcap_frag:Cb,meshnormal_vert:Ib,meshnormal_frag:Pb,meshphong_vert:Lb,meshphong_frag:Nb,meshphysical_vert:Db,meshphysical_frag:Ub,meshtoon_vert:Fb,meshtoon_frag:Ob,points_vert:Bb,points_frag:kb,shadow_vert:zb,shadow_frag:Hb,sprite_vert:Gb,sprite_frag:Vb},Ve={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},rs={basic:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:On([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:On([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:On([Ve.points,Ve.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:On([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:On([Ve.common,Ve.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:On([Ve.sprite,Ve.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:On([Ve.common,Ve.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:On([Ve.lights,Ve.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};rs.physical={uniforms:On([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Bh={r:0,b:0,g:0},Wb=new nt,Yg=new rt;Yg.set(-1,0,0,0,1,0,0,0,1);function Xb(i,e,t,n,s,r){let o=new Oe(0),a=s===!0?0:1,c,l,u=null,h=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=e.get(b,y)}return b}function p(_){let b=!1,y=d(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,b){let y=d(b);y&&y.isCubeTexture?(l===void 0&&(l=new gt(new ya(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:yo(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yg),l.material.toneMapped=dt.getTransfer(y.colorSpace)!==Lt,(u!==y||h!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new gt(new Fn(2,2),new An({name:"BackgroundMaterial",uniforms:yo(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=dt.getTransfer(y.colorSpace)!==Lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,b){_.getRGB(Bh,Vd(i)),t.buffers.color.setClear(Bh.r,Bh.g,Bh.b,b,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:v,dispose:g}}function qb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(B,I,k,T,N){let R=!1,P=h(B,T,k,I);r!==P&&(r=P,l(r.object)),R=d(B,T,k,N),R&&p(B,T,k,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,y(B,I,k,T),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function h(B,I,k,T){let N=T.wireframe===!0,R=n[I.id];R===void 0&&(R={},n[I.id]=R);let P=B.isInstancedMesh===!0?B.id:0,G=R[P];G===void 0&&(G={},R[P]=G);let D=G[k.id];D===void 0&&(D={},G[k.id]=D);let H=D[N];return H===void 0&&(H=f(c()),D[N]=H),H}function f(B){let I=[],k=[],T=[];for(let N=0;N<t;N++)I[N]=0,k[N]=0,T[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:T,object:B,attributes:{},index:null}}function d(B,I,k,T){let N=r.attributes,R=I.attributes,P=0,G=k.getAttributes();for(let D in G)if(G[D].location>=0){let Z=N[D],ie=R[D];if(ie===void 0&&(D==="instanceMatrix"&&B.instanceMatrix&&(ie=B.instanceMatrix),D==="instanceColor"&&B.instanceColor&&(ie=B.instanceColor)),Z===void 0||Z.attribute!==ie||ie&&Z.data!==ie.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function p(B,I,k,T){let N={},R=I.attributes,P=0,G=k.getAttributes();for(let D in G)if(G[D].location>=0){let Z=R[D];Z===void 0&&(D==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),D==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor));let ie={};ie.attribute=Z,Z&&Z.data&&(ie.data=Z.data),N[D]=ie,P++}r.attributes=N,r.attributesNum=P,r.index=T}function v(){let B=r.newAttributes;for(let I=0,k=B.length;I<k;I++)B[I]=0}function m(B){g(B,0)}function g(B,I){let k=r.newAttributes,T=r.enabledAttributes,N=r.attributeDivisors;k[B]=1,T[B]===0&&(i.enableVertexAttribArray(B),T[B]=1),N[B]!==I&&(i.vertexAttribDivisor(B,I),N[B]=I)}function _(){let B=r.newAttributes,I=r.enabledAttributes;for(let k=0,T=I.length;k<T;k++)I[k]!==B[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function b(B,I,k,T,N,R,P){P===!0?i.vertexAttribIPointer(B,I,k,N,R):i.vertexAttribPointer(B,I,k,T,N,R)}function y(B,I,k,T){v();let N=T.attributes,R=k.getAttributes(),P=I.defaultAttributeValues;for(let G in R){let D=R[G];if(D.location>=0){let H=N[G];if(H===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(H=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(H=B.instanceColor)),H!==void 0){let Z=H.normalized,ie=H.itemSize,K=e.get(H);if(K===void 0)continue;let U=K.buffer,z=K.type,W=K.bytesPerElement,re=z===i.INT||z===i.UNSIGNED_INT||H.gpuType===Qu;if(H.isInterleavedBufferAttribute){let ee=H.data,ge=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Be=H.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let te=0;te<D.locationSize;te++)g(D.location+te,ee.meshPerAttribute);B.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let te=0;te<D.locationSize;te++)m(D.location+te);i.bindBuffer(i.ARRAY_BUFFER,U);for(let te=0;te<D.locationSize;te++)b(D.location+te,ie/D.locationSize,z,Z,ge*W,(Be+ie/D.locationSize*te)*W,re)}else{if(H.isInstancedBufferAttribute){for(let ee=0;ee<D.locationSize;ee++)g(D.location+ee,H.meshPerAttribute);B.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ee=0;ee<D.locationSize;ee++)m(D.location+ee);i.bindBuffer(i.ARRAY_BUFFER,U);for(let ee=0;ee<D.locationSize;ee++)b(D.location+ee,ie/D.locationSize,z,Z,ie*W,ie/D.locationSize*ee*W,re)}}else if(P!==void 0){let Z=P[G];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(D.location,Z);break;case 3:i.vertexAttrib3fv(D.location,Z);break;case 4:i.vertexAttrib4fv(D.location,Z);break;default:i.vertexAttrib1fv(D.location,Z)}}}}_()}function S(){F();for(let B in n){let I=n[B];for(let k in I){let T=I[k];for(let N in T){let R=T[N];for(let P in R)u(R[P].object),delete R[P];delete T[N]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let I=n[B.id];for(let k in I){let T=I[k];for(let N in T){let R=T[N];for(let P in R)u(R[P].object),delete R[P];delete T[N]}}delete n[B.id]}function x(B){for(let I in n){let k=n[I];for(let T in k){let N=k[T];if(N[B.id]===void 0)continue;let R=N[B.id];for(let P in R)u(R[P].object),delete R[P];delete N[B.id]}}}function w(B){for(let I in n){let k=n[I],T=B.isInstancedMesh===!0?B.id:0,N=k[T];if(N!==void 0){for(let R in N){let P=N[R];for(let G in P)u(P[G].object),delete P[G];delete N[R]}delete k[T],Object.keys(k).length===0&&delete n[I]}}}function F(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Yb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Kb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==di&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:M}}function Zb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Li,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,b=_*4,y=g.clippingState||null;c.value=y,y=u(p,f,b,d);for(let S=0;S!==b;++S)y[S]=t[S];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=d;b!==v;++b,y+=4)o.copy(h[b]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var al=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ic(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ya(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:fo});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Yt),new Ta(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Tg=256,Jb=3,jb=20,Kg=256,Zg=16,$b=3,Qb=new Y,eS=new Oe,zh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new gt(new ya(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qb}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(eS));let m=new Ta(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tg,kd(e))}_fromTexture(e,t){e.mapping===go||e.mapping===Ra?this._setSize(e.image.length===0?Tg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eg(e,!1,!1),n=Math.log2(e)-Jb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===go||e.mapping===Ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ag()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tS(),this._integrationMaterial=nS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$b)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Kg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Eg(i,e,t){return new al(i,{minFilter:$n,generateMipmaps:e,type:Oi,colorSpace:Vn,depthBuffer:t})}function cl(i,e,t){return new An({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:fn,blending:fo,depthTest:!1,depthWrite:!1})}function tS(){return cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kg}u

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
	`)}function nS(){return cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zg}},`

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
	`)}function iS(){return cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jb}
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
	`)}function Ag(){return cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rg(){return cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ju||d===ju)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new al(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ju||d===ju,v=d===go||d===Ra;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new zh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new zh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Ju?f.mapping=go:d===ju&&(f.mapping=Ra),f}function c(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function rS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Jr("WebGLRenderer: "+n+" extension not supported."),s}}}function oS(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?wc:Mc,y=new b(Math.ceil(_/3)*6,1),S=y.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,F=0;w<_;w+=3){let C=x[w+0],B=x[w+1],I=x[w+2];S[F++]=C,S[F++]=B,S[F++]=B,S[F++]=I,S[F++]=I,S[F++]=C}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let F=x+0,C=x+1,B=x+2;S[w++]=F,S[w++]=C,S[w++]=C,S[w++]=B,S[w++]=B,S[w++]=F}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function aS(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function cS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lS(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let F=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*h),x=new yc(M,y,S,h);x.type=di,x.needsUpdate=!0;let w=b*4;for(let C=0;C<h;C++){let B=m[C],I=g[C],k=_[C],T=y*S*4*C;for(let N=0;N<B.count;N++){let R=N*w;d===!0&&(s.fromBufferAttribute(B,N),M[T+R+0]=s.x,M[T+R+1]=s.y,M[T+R+2]=s.z,M[T+R+3]=0),p===!0&&(s.fromBufferAttribute(I,N),M[T+R+4]=s.x,M[T+R+5]=s.y,M[T+R+6]=s.z,M[T+R+7]=0),v===!0&&(s.fromBufferAttribute(k,N),M[T+R+8]=s.x,M[T+R+9]=s.y,M[T+R+10]=s.z,M[T+R+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new He(y,S)},n.set(a,f),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uS(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var hS={[_d]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[vd]:"CINEON_TONE_MAPPING",[bd]:"ACES_FILMIC_TONE_MAPPING",[Md]:"AGX_TONE_MAPPING",[wd]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function fS(i,e,t,n,s,r){let o=new li(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new yt;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let h=new Bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gt(u,h),d=new Bs(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,b=[],y=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),c!==null&&c.setSize(S,M);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let M=o.width,x=o.height;b.length>0&&a===null&&(a=new li(M,x,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),c=new li(M,x,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(F=>F.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ns(M,x),r===!0&&(l.format=zs,l.type=_o)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let F=0;F<b.length;F++){let C=b[F];C.setSize&&C.setSize(M,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,M){if(m||S.toneMapping===is&&b.length===0)return!1;if(_=M,M!==null){let x=M.width,w=M.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=is,!0},this.hasRenderPass=function(){return y},this.end=function(S,M){S.toneMapping=g,m=!0;let x=o,w=a;for(let F=0;F<b.length;F++){let C=b[F];C.enabled!==!1&&(C.render(S,w,x,M),C.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},dt.getTransfer(p)===Lt&&(h.defines.SRGB_TRANSFER="");let F=hS[v];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Jg=new hn,jg=new Ns(1,1),$g=new Pc(1),Qg=new yc,ex=new Ru,tx=new Ic,Cg=[],Ig=[],Pg=new Float32Array(16),Lg=new Float32Array(9),Ng=new Float32Array(4);function Ua(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cg[s];if(r===void 0&&(r=new Float32Array(s),Cg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hh(i,e){let t=Ig[e];t===void 0&&(t=new Int32Array(e),Ig[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function gS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function xS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;Ng.set(n),i.uniformMatrix2fv(this.addr,!1,Ng),pn(t,n)}}function _S(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;Lg.set(n),i.uniformMatrix3fv(this.addr,!1,Lg),pn(t,n)}}function yS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;Pg.set(n),i.uniformMatrix4fv(this.addr,!1,Pg),pn(t,n)}}function vS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function SS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function MS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function wS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function TS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function ES(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function AS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Gh(i){return i.version===0&&(i.compareFunction=Ud,i.needsUpdate=!0),i}function RS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gh(jg):r=Jg,t.setTexture2D(e||r,s)}function CS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ex,s)}function IS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gh($g):r=tx,t.setTextureCube(e||r,s)}function PS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qg,s)}function LS(i){switch(i){case 5126:return dS;case 35664:return pS;case 35665:return mS;case 35666:return gS;case 35674:return xS;case 35675:return _S;case 35676:return yS;case 5124:case 35670:return vS;case 35667:case 35671:return bS;case 35668:case 35672:return SS;case 35669:case 35673:return MS;case 5125:return wS;case 36294:return TS;case 36295:return ES;case 36296:return AS;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return IS;case 36289:case 36303:case 36311:case 36292:return PS}}function NS(i,e){i.uniform1fv(this.addr,e)}function DS(i,e){let t=Ua(e,this.size,2);i.uniform2fv(this.addr,t)}function US(i,e){let t=Ua(e,this.size,3);i.uniform3fv(this.addr,t)}function FS(i,e){let t=Ua(e,this.size,4);i.uniform4fv(this.addr,t)}function OS(i,e){let t=Ua(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BS(i,e){let t=Ua(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kS(i,e){let t=Ua(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zS(i,e){i.uniform1iv(this.addr,e)}function HS(i,e){i.uniform2iv(this.addr,e)}function GS(i,e){i.uniform3iv(this.addr,e)}function VS(i,e){i.uniform4iv(this.addr,e)}function WS(i,e){i.uniform1uiv(this.addr,e)}function XS(i,e){i.uniform2uiv(this.addr,e)}function qS(i,e){i.uniform3uiv(this.addr,e)}function YS(i,e){i.uniform4uiv(this.addr,e)}function KS(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gh(jg):o=Jg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ZS(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ex,r[o])}function JS(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gh($g):o=tx;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function jS(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qg,r[o])}function $S(i){switch(i){case 5126:return NS;case 35664:return DS;case 35665:return US;case 35666:return FS;case 35674:return OS;case 35675:return BS;case 35676:return kS;case 5124:case 35670:return zS;case 35667:case 35671:return HS;case 35668:case 35672:return GS;case 35669:case 35673:return VS;case 5125:return WS;case 36294:return XS;case 36295:return qS;case 36296:return YS;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return ZS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return jS}}var Zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LS(t.type)}},Jd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$S(t.type)}},jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function Dg(i,e){i.seq.push(e),i.map[e.id]=e}function QS(i,e,t){let n=i.name,s=n.length;for(Yd.lastIndex=0;;){let r=Yd.exec(n),o=Yd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dg(t,l===void 0?new Zd(a,i,e):new Jd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new jd(a),Dg(t,h)),t=h}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);QS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ug(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eM=37297,tM=0;function nM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fg=new rt;function iM(i){dt._getMatrix(Fg,dt.workingColorSpace,i);let e=`mat3( ${Fg.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case xc:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Og(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nM(i.getShaderSource(e),a)}else return r}function sM(i,e){let t=iM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rM={[_d]:"Linear",[yd]:"Reinhard",[vd]:"Cineon",[bd]:"ACESFilmic",[Md]:"AgX",[wd]:"Neutral",[Sd]:"Custom"};function oM(i,e){let t=rM[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kh=new Y;function aM(){dt.getLuminanceCoefficients(kh);let i=kh.x.toFixed(4),e=kh.y.toFixed(4),t=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function lM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ol(i){return i!==""}function Bg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(i){return i.replace(hM,fM)}function fM(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $d(t)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(i){return i.replace(dM,pM)}function pM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var mM={[ho]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function gM(i){return mM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xM={[Ra]:"ENVMAP_MODE_REFRACTION"};function _M(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yM={[jc]:"ENVMAP_BLENDING_MULTIPLY",[j0]:"ENVMAP_BLENDING_MIX",[$0]:"ENVMAP_BLENDING_ADD"};function vM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yM[i.combine]||"ENVMAP_BLENDING_NONE"}function bM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=gM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_M(t),h=vM(t),f=cM(t),d=lM(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ol).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ol).join(`
`),m.length>0&&(m+=`
`)):(v=[Hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),m=[Hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?ft.tonemapping_pars_fragment:"",t.toneMapping!==is?oM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,sM("linearToOutputTexel",t.outputColorSpace),aM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ol).join(`
`)),o=$d(o),o=Bg(o,t),o=kg(o,t),a=$d(a),a=Bg(a,t),a=kg(a,t),o=zg(o),a=zg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,b=g+m+a,y=Ug(s,s.VERTEX_SHADER,_),S=Ug(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(S)||"",T=B.trim(),N=I.trim(),R=k.trim(),P=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let D=Og(s,y,"vertex"),H=Og(s,S,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+T+`
`+D+`
`+H)}else T!==""?Ze("WebGLProgram: Program Info Log:",T):(N===""||R==="")&&(G=!1);G&&(C.diagnostics={runnable:P,programLog:T,vertexShader:{log:N,prefix:v},fragmentShader:{log:R,prefix:m}})}s.deleteShader(y),s.deleteShader(S),x=new Na(s,p),w=uM(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,eM)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var SM=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ep(e),t.set(e,n)),n}},ep=class{constructor(e){this.id=SM++,this.code=e,this.usedTimes=0}};function MM(i){return i===_r||i===nl||i===il}function wM(i,e,t,n,s,r){let o=new vc,a=new Qd,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,F,C,B,I){let k=C.fog,T=B.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||N,R),G=f[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let H=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Z=H!==void 0?H.length:0,ie=0;T.morphAttributes.position!==void 0&&(ie=1),T.morphAttributes.normal!==void 0&&(ie=2),T.morphAttributes.color!==void 0&&(ie=3);let K,U,z,W;if(G){let Ge=rs[G];K=Ge.vertexShader,U=Ge.fragmentShader}else{K=x.vertexShader,U=x.fragmentShader;let Ge=a.getVertexShaderStage(x),Nt=a.getFragmentShaderStage(x);a.update(x,Ge,Nt),z=Ge.id,W=Nt.id}let re=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,Be=B.isBatchedMesh===!0,te=!!x.map,Se=!!x.matcap,ce=!!P,ye=ce&&P.isPMREMTexture===!0,Fe=!!x.aoMap,Je=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,q=!!x.displacementMap,$=!!x.emissiveMap,j=!!x.metalnessMap,oe=!!x.roughnessMap,ne=x.anisotropy>0,O=x.clearcoat>0,be=x.diffuseRoughness>0,Me=x.dispersion>0,Ae=x.retroreflectivity>0,de=x.iridescence>0,fe=x.sheen>0,Te=x.transmission>0,Ce=ne&&!!x.anisotropyMap,L=O&&!!x.clearcoatMap,E=O&&!!x.clearcoatNormalMap,Q=O&&!!x.clearcoatRoughnessMap,Ee=be&&!!x.diffuseRoughnessMap,we=de&&!!x.iridescenceMap,Ne=de&&!!x.iridescenceThicknessMap,De=fe&&!!x.sheenColorMap,ue=fe&&!!x.sheenRoughnessMap,xe=!!x.specularMap,Re=!!x.specularColorMap,X=!!x.specularIntensityMap,ve=Te&&!!x.transmissionMap,me=Te&&!!x.thicknessMap,Ie=!!x.gradientMap,Pe=!!x.alphaMap,Ue=x.alphaTest>0,je=!!x.alphaHash,ht=!!x.extensions,Le=is;x.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Le=i.toneMapping);let tt=ye?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,lt={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:U,defines:x.defines,customVertexShaderID:z,customFragmentShaderID:W,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Be,batchingColor:Be&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:Se,envMap:ce,envMapMode:ce&&P.mapping,envMapPMREM:ye,envMapMaxLod:ye?tt.length-1:null,envMapSize:ye?tt[0].width:null,aoMap:Fe,lightMap:Je,bumpMap:_e,normalMap:he,displacementMap:q,emissiveMap:$,normalMapObjectSpace:he&&x.normalMapType===rg,normalMapTangentSpace:he&&x.normalMapType===La,packedNormalMap:he&&x.normalMapType===La&&MM(x.normalMap.format),metalnessMap:j,roughnessMap:oe,anisotropy:ne,anisotropyMap:Ce,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Q,diffuseRoughness:be,diffuseRoughnessMap:Ee,dispersion:Me,retroreflection:Ae,iridescence:de,iridescenceMap:we,iridescenceThicknessMap:Ne,sheen:fe,sheenColorMap:De,sheenRoughnessMap:ue,specularMap:xe,specularColorMap:Re,specularIntensityMap:X,transmission:Te,transmissionMap:ve,thicknessMap:me,gradientMap:Ie,opaque:x.transparent===!1&&x.blending===Aa&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ue,alphaHash:je,combine:x.combine,mapUv:te&&d(x.map.channel),aoMapUv:Fe&&d(x.aoMap.channel),lightMapUv:Je&&d(x.lightMap.channel),bumpMapUv:_e&&d(x.bumpMap.channel),normalMapUv:he&&d(x.normalMap.channel),displacementMapUv:q&&d(x.displacementMap.channel),emissiveMapUv:$&&d(x.emissiveMap.channel),metalnessMapUv:j&&d(x.metalnessMap.channel),roughnessMapUv:oe&&d(x.roughnessMap.channel),anisotropyMapUv:Ce&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:we&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(x.sheenRoughnessMap.channel),specularMapUv:xe&&d(x.specularMap.channel),specularColorMapUv:Re&&d(x.specularColorMap.channel),specularIntensityMapUv:X&&d(x.specularIntensityMap.channel),transmissionMapUv:ve&&d(x.transmissionMap.channel),thicknessMapUv:me&&d(x.thicknessMap.channel),alphaMapUv:Pe&&d(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(he||ne),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!T.attributes.uv&&(te||Pe),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ie,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:$&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ct,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ht&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&x.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)w.push(F),w.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],F;if(w){let C=rs[w];F=Sg.clone(C.uniforms)}else F=x.uniforms;return F}function b(x,w){let F=u.get(w);return F!==void 0?++F.usedTimes:(F=new bM(i,w,x,s),l.push(F),u.set(w,F)),F}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:M}}function TM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function EM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function c(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let b=a(f,d,p,v,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(f,d,p,v,m,g){let _=a(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||EM),n.length>1&&n.sort(d||Gg),s.length>1&&s.sort(d||Gg)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function AM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vg,i.set(n,[o])):s>=r.length?(o=new Vg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function RM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Oe};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function CM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var IM=0;function PM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function LM(i){let e=new RM,t=CM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let s=new Y,r=new nt,o=new nt;function a(l){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,_=0,b=0,y=0,S=0,M=0,x=0,w=0,F=0,C=0;l.sort(PM);for(let I=0,k=l.length;I<k;I++){let T=l[I],N=T.color,R=T.intensity,P=T.distance,G=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===_r?G=T.shadow.map.texture:G=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=N.r*R,h+=N.g*R,f+=N.b*R;else if(T.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(T.sh.coefficients[D],R);C++}else if(T.isSunLight){let D=e.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,Z=t.get(T);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=G;let ie=H.getViewportCount();for(let K=0;K<ie;K++)n.sunShadowMatrix[v+K]=H.getMatrix(K),n.sunShadowCascade[v+K]=H._cascadeData[K];v+=ie,p++}n.sun[d]=D,d++}else if(T.isDirectionalLight){let D=e.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,Z=t.get(T);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=T.shadow.matrix,S++}n.directional[m]=D,m++}else if(T.isSpotLight){let D=e.get(T);D.position.setFromMatrixPosition(T.matrixWorld),D.color.copy(N).multiplyScalar(R),D.distance=P,D.coneCos=Math.cos(T.angle),D.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),D.decay=T.decay,n.spot[_]=D;let H=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,H.updateMatrices(T),T.castShadow&&F++),n.spotLightMatrix[_]=H.matrix,T.castShadow){let Z=t.get(T);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=G,x++}_++}else if(T.isRectAreaLight){let D=e.get(T);D.color.copy(N).multiplyScalar(R),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),n.rectArea[b]=D,b++}else if(T.isPointLight){let D=e.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),D.distance=T.distance,D.decay=T.decay,T.castShadow){let H=T.shadow,Z=t.get(T);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=D,g++}else if(T.isHemisphereLight){let D=e.get(T);D.skyColor.copy(T.color).multiplyScalar(R),D.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[y]=D,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let B=n.hash;(B.sunLength!==d||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==_||B.rectAreaLength!==b||B.hemiLength!==y||B.numSunShadows!==p||B.numDirectionalShadows!==S||B.numPointShadows!==M||B.numSpotShadows!==x||B.numSpotMaps!==w||B.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=C,B.sunLength=d,B.directionalLength=m,B.pointLength=g,B.spotLength=_,B.rectAreaLength=b,B.hemiLength=y,B.numSunShadows=p,B.numDirectionalShadows=S,B.numPointShadows=M,B.numSpotShadows=x,B.numSpotMaps=w,B.numLightProbes=C,n.version=IM++)}function c(l,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let y=l[_];if(y.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Wg(i){let e=new LM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function NM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wg(i),e.set(s,[a])):r>=o.length?(a=new Wg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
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
}`,FM=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],OM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Xg=new nt,rl=new Y,Kd=new Y;function BM(i,e,t){let n=new dr,s=new He,r=new He,o=new At,a=new ku,c=new zu,l={},u=t.maxTextureSize,h={[ns]:fn,[fn]:ns,[Ct]:Ct},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:DM,fragmentShader:UM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let g=this.type;this.render=function(M,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===L0&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),I=i.state;I.setBlending(fo),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(N=>N.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,N=M.length;T<N;T++){let R=M[T],P=R.shadow;if(P===void 0){Ze("WebGLShadowMap:",R,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let G=P.getFrameExtents();s.multiply(G),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,P.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=D,P.map===null||k===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Ea){if(R.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new li(s.x,s.y,{format:_r,type:Oi,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),P.map.texture.name=R.name+".shadowMap",P.map.depthTexture=new Ns(s.x,s.y,di),P.map.depthTexture.name=R.name+".shadowMapDepth",P.map.depthTexture.format=Cs,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=nn,P.map.depthTexture.magFilter=nn}else R.isPointLight?(P.map=new al(s.x),P.map.depthTexture=new Pc(s.x,Fi)):(P.map=new li(s.x,s.y),P.map.depthTexture=new Ns(s.x,s.y,Fi)),P.map.depthTexture.name=R.name+".shadowMap",P.map.depthTexture.format=Cs,this.type===ho?(P.map.depthTexture.compareFunction=D?Dd:Nd,P.map.depthTexture.minFilter=Yt,P.map.depthTexture.magFilter=Yt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=nn,P.map.depthTexture.magFilter=nn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let H=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();R.isPointLight!==!0&&P.updateMatrices(R,w);let Z=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let ie=0;ie<H;ie++){let K=P.getCamera(ie);if(R.isPointLight){let U=P.camera,z=P.matrix,W=R.distance||U.far;W!==U.far&&(U.far=W,U.updateProjectionMatrix()),rl.setFromMatrixPosition(R.matrixWorld),U.position.copy(rl),Kd.copy(U.position),Kd.add(FM[ie]),U.up.copy(OM[ie]),U.lookAt(Kd),U.updateMatrixWorld(),z.makeTranslation(-rl.x,-rl.y,-rl.z),Xg.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Xg,U.coordinateSystem,U.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(P.map),i.clear());let U=P.getViewport(ie);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),I.viewport(o)}n=P.getFrustum(ie),y(x,w,K,R,Z,this.type)}P.isPointLightShadow!==!0&&this.type===Ea&&_(P,w),P.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,B)};function _(M,x){let w=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new li(s.x,s.y,{format:_r,type:Oi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function b(M,x,w,F){let C=null,B=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)C=B;else if(C=w.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=C.uuid,k=x.uuid,T=l[I];T===void 0&&(T={},l[I]=T);let N=T[k];N===void 0&&(N=C.clone(),T[k]=N,x.addEventListener("dispose",S)),C=N}if(C.visible=x.visible,C.wireframe=x.wireframe,F===Ea?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=w}return C}function y(M,x,w,F,C,B){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Ea)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let T=e.update(M),N=M.material;if(Array.isArray(N)){let R=T.groups;for(let P=0,G=R.length;P<G;P++){let D=R[P],H=N[D.materialIndex];if(H&&H.visible){let Z=b(M,H,F,B);M.onBeforeShadow(i,M,x,w,T,Z,D),i.renderBufferDirect(w,null,T,Z,M,D),M.onAfterShadow(i,M,x,w,T,Z,D)}}}else if(N.visible){let R=b(M,N,F,B);M.onBeforeShadow(i,M,x,w,T,R,null),i.renderBufferDirect(w,null,T,R,M,null),M.onAfterShadow(i,M,x,w,T,R,null)}}let k=M.children;for(let T=0,N=k.length;T<N;T++)y(k[T],x,w,F,C,B)}function S(M){M.target.removeEventListener("dispose",S);for(let w in l){let F=l[w],C=M.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function kM(i,e){function t(){let X=!1,ve=new At,me=null,Ie=new At(0,0,0,0);return{setMask:function(Pe){me!==Pe&&!X&&(i.colorMask(Pe,Pe,Pe,Pe),me=Pe)},setLocked:function(Pe){X=Pe},setClear:function(Pe,Ue,je,ht,Le){Le===!0&&(Pe*=ht,Ue*=ht,je*=ht),ve.set(Pe,Ue,je,ht),Ie.equals(ve)===!1&&(i.clearColor(Pe,Ue,je,ht),Ie.copy(ve))},reset:function(){X=!1,me=null,Ie.set(-1,0,0,0)}}}function n(){let X=!1,ve=!1,me=null,Ie=null,Pe=null;return{setReversed:function(Ue){if(ve!==Ue){let je=e.get("EXT_clip_control");Ue?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ve=Ue;let ht=Pe;Pe=null,this.setClear(ht)}},getReversed:function(){return ve},setTest:function(Ue){Ue?ee(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Ue){me!==Ue&&!X&&(i.depthMask(Ue),me=Ue)},setFunc:function(Ue){if(ve&&(Ue=mg[Ue]),Ie!==Ue){switch(Ue){case yu:i.depthFunc(i.NEVER);break;case vu:i.depthFunc(i.ALWAYS);break;case bu:i.depthFunc(i.LESS);break;case la:i.depthFunc(i.LEQUAL);break;case Su:i.depthFunc(i.EQUAL);break;case Mu:i.depthFunc(i.GEQUAL);break;case wu:i.depthFunc(i.GREATER);break;case Tu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Ue}},setLocked:function(Ue){X=Ue},setClear:function(Ue){Pe!==Ue&&(Pe=Ue,ve&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){X=!1,me=null,Ie=null,Pe=null,ve=!1}}}function s(){let X=!1,ve=null,me=null,Ie=null,Pe=null,Ue=null,je=null,ht=null,Le=null;return{setTest:function(tt){X||(tt?ee(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(tt){ve!==tt&&!X&&(i.stencilMask(tt),ve=tt)},setFunc:function(tt,lt,Ge){(me!==tt||Ie!==lt||Pe!==Ge)&&(i.stencilFunc(tt,lt,Ge),me=tt,Ie=lt,Pe=Ge)},setOp:function(tt,lt,Ge){(Ue!==tt||je!==lt||ht!==Ge)&&(i.stencilOp(tt,lt,Ge),Ue=tt,je=lt,ht=Ge)},setLocked:function(tt){X=tt},setClear:function(tt){Le!==tt&&(i.clearStencil(tt),Le=tt)},reset:function(){X=!1,ve=null,me=null,Ie=null,Pe=null,Ue=null,je=null,ht=null,Le=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,S=null,M=null,x=null,w=new Oe(0,0,0),F=0,C=!1,B=null,I=null,k=null,T=null,N=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,G=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),P=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),P=G>=2);let H=null,Z={},ie=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),U=new At().fromArray(ie),z=new At().fromArray(K);function W(X,ve,me,Ie){let Pe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(X,Ue),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<me;je++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ve+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ue}let re={};re[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(la),_e(!1),he(dd),ee(i.CULL_FACE),Fe(fo);function ee(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function ge(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Be(X,ve){return f[X]!==ve?(i.bindFramebuffer(X,ve),f[X]=ve,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ve),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function te(X,ve){let me=p,Ie=!1;if(X){me=d.get(ve),me===void 0&&(me=[],d.set(ve,me));let Pe=X.textures;if(me.length!==Pe.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,je=Pe.length;Ue<je;Ue++)me[Ue]=i.COLOR_ATTACHMENT0+Ue;me.length=Pe.length,Ie=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(me)}function Se(X){return v!==X?(i.useProgram(X),v=X,!0):!1}let ce={[mo]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[U0]:i.FUNC_REVERSE_SUBTRACT};ce[F0]=i.MIN,ce[O0]=i.MAX;let ye={[B0]:i.ZERO,[k0]:i.ONE,[z0]:i.SRC_COLOR,[gd]:i.SRC_ALPHA,[q0]:i.SRC_ALPHA_SATURATE,[W0]:i.DST_COLOR,[G0]:i.DST_ALPHA,[H0]:i.ONE_MINUS_SRC_COLOR,[xd]:i.ONE_MINUS_SRC_ALPHA,[X0]:i.ONE_MINUS_DST_COLOR,[V0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[K0]:i.ONE_MINUS_CONSTANT_COLOR,[Z0]:i.CONSTANT_ALPHA,[J0]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(X,ve,me,Ie,Pe,Ue,je,ht,Le,tt){if(X===fo){m===!0&&(ge(i.BLEND),m=!1);return}if(m===!1&&(ee(i.BLEND),m=!0),X!==N0){if(X!==g||tt!==C){if((_!==mo||S!==mo)&&(i.blendEquation(i.FUNC_ADD),_=mo,S=mo),tt)switch(X){case Aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.ONE,i.ONE);break;case pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case md:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",X);break}else switch(X){case Aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pd:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",X);break}b=null,y=null,M=null,x=null,w.set(0,0,0),F=0,g=X,C=tt}return}Pe=Pe||ve,Ue=Ue||me,je=je||Ie,(ve!==_||Pe!==S)&&(i.blendEquationSeparate(ce[ve],ce[Pe]),_=ve,S=Pe),(me!==b||Ie!==y||Ue!==M||je!==x)&&(i.blendFuncSeparate(ye[me],ye[Ie],ye[Ue],ye[je]),b=me,y=Ie,M=Ue,x=je),(ht.equals(w)===!1||Le!==F)&&(i.blendColor(ht.r,ht.g,ht.b,Le),w.copy(ht),F=Le),g=X,C=!1}function Je(X,ve){X.side===Ct?ge(i.CULL_FACE):ee(i.CULL_FACE);let me=X.side===fn;ve&&(me=!me),_e(me),X.blending===Aa&&X.transparent===!1?Fe(fo):Fe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ie=X.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),$(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(X){B!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),B=X)}function he(X){X!==I0?(ee(i.CULL_FACE),X!==I&&(X===dd?i.cullFace(i.BACK):X===P0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),I=X}function q(X){X!==k&&(P&&i.lineWidth(X),k=X)}function $(X,ve,me){X?(ee(i.POLYGON_OFFSET_FILL),(T!==ve||N!==me)&&(T=ve,N=me,o.getReversed()&&(ve=-ve,me=-me),i.polygonOffset(ve,me))):ge(i.POLYGON_OFFSET_FILL)}function j(X){X?ee(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function oe(X){X===void 0&&(X=i.TEXTURE0+R-1),H!==X&&(i.activeTexture(X),H=X)}function ne(X,ve,me){me===void 0&&(H===null?me=i.TEXTURE0+R-1:me=H);let Ie=Z[me];Ie===void 0&&(Ie={type:void 0,texture:void 0},Z[me]=Ie),(Ie.type!==X||Ie.texture!==ve)&&(H!==me&&(i.activeTexture(me),H=me),i.bindTexture(X,ve||re[X]),Ie.type=X,Ie.texture=ve)}function O(){let X=Z[H];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function de(){try{i.texSubImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function Ce(){try{i.texStorage2D(...arguments)}catch(X){st("WebGLState:",X)}}function L(){try{i.texStorage3D(...arguments)}catch(X){st("WebGLState:",X)}}function E(){try{i.texImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function Q(){try{i.texImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function Ee(X){return h[X]!==void 0?h[X]:i.getParameter(X)}function we(X,ve){h[X]!==ve&&(i.pixelStorei(X,ve),h[X]=ve)}function Ne(X){U.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),U.copy(X))}function De(X){z.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),z.copy(X))}function ue(X,ve){let me=l.get(ve);me===void 0&&(me=new WeakMap,l.set(ve,me));let Ie=me.get(X);Ie===void 0&&(Ie=i.getUniformBlockIndex(ve,X.name),i.uniformBlockBinding(ve,Ie,Ie),me.set(X,Ie))}function xe(X,ve,me){let Pe=l.get(ve).get(X);c[Pe]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,me),c[Pe]=me)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,Z={},f={},c={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,S=null,M=null,x=null,w=new Oe(0,0,0),F=0,C=!1,B=null,I=null,k=null,T=null,N=null,U.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ge,bindFramebuffer:Be,drawBuffers:te,useProgram:Se,setBlending:Fe,setMaterial:Je,setFlipSided:_e,setCullFace:he,setLineWidth:q,setPolygonOffset:$,setScissorTest:j,activeTexture:oe,bindTexture:ne,unbindTexture:O,compressedTexImage2D:be,compressedTexImage3D:Me,texImage2D:E,texImage3D:Q,pixelStorei:we,getParameter:Ee,updateUBOMapping:ue,uniformBlockBinding:xe,texStorage2D:Ce,texStorage3D:L,texSubImage2D:Ae,texSubImage3D:de,compressedTexSubImage2D:fe,compressedTexSubImage3D:Te,scissor:Ne,viewport:De,reset:Re}}function zM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return m?new OffscreenCanvas(L,E):fa("canvas")}function _(L,E,Q){let Ee=1,we=Ce(L);if((we.width>Q||we.height>Q)&&(Ee=Q/Math.max(we.width,we.height)),Ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ne=Math.floor(Ee*we.width),De=Math.floor(Ee*we.height);f===void 0&&(f=g(Ne,De));let ue=E?g(Ne,De):f;return ue.width=Ne,ue.height=De,ue.getContext("2d").drawImage(L,0,0,Ne,De),Ze("WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+Ne+"x"+De+")."),ue}else return"data"in L&&Ze("WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),L;return L}function b(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,E,Q,Ee,we,Ne=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let De;Ee&&(De=e.get("EXT_texture_norm16"),De||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=E;if(E===i.RED&&(Q===i.FLOAT&&(ue=i.R32F),Q===i.HALF_FLOAT&&(ue=i.R16F),Q===i.UNSIGNED_BYTE&&(ue=i.R8),Q===i.UNSIGNED_SHORT&&De&&(ue=De.R16_EXT),Q===i.SHORT&&De&&(ue=De.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ue=i.R8UI),Q===i.UNSIGNED_SHORT&&(ue=i.R16UI),Q===i.UNSIGNED_INT&&(ue=i.R32UI),Q===i.BYTE&&(ue=i.R8I),Q===i.SHORT&&(ue=i.R16I),Q===i.INT&&(ue=i.R32I)),E===i.RG&&(Q===i.FLOAT&&(ue=i.RG32F),Q===i.HALF_FLOAT&&(ue=i.RG16F),Q===i.UNSIGNED_BYTE&&(ue=i.RG8),Q===i.UNSIGNED_SHORT&&De&&(ue=De.RG16_EXT),Q===i.SHORT&&De&&(ue=De.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ue=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ue=i.RG16UI),Q===i.UNSIGNED_INT&&(ue=i.RG32UI),Q===i.BYTE&&(ue=i.RG8I),Q===i.SHORT&&(ue=i.RG16I),Q===i.INT&&(ue=i.RG32I)),E===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),Q===i.UNSIGNED_INT&&(ue=i.RGB32UI),Q===i.BYTE&&(ue=i.RGB8I),Q===i.SHORT&&(ue=i.RGB16I),Q===i.INT&&(ue=i.RGB32I)),E===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ue=i.RGBA32UI),Q===i.BYTE&&(ue=i.RGBA8I),Q===i.SHORT&&(ue=i.RGBA16I),Q===i.INT&&(ue=i.RGBA32I)),E===i.RGB&&(Q===i.UNSIGNED_SHORT&&De&&(ue=De.RGB16_EXT),Q===i.SHORT&&De&&(ue=De.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),E===i.RGBA){let xe=Ne?xc:dt.getTransfer(we);Q===i.FLOAT&&(ue=i.RGBA32F),Q===i.HALF_FLOAT&&(ue=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ue=xe===Lt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&De&&(ue=De.RGBA16_EXT),Q===i.SHORT&&De&&(ue=De.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(L,E){let Q;return L?E===null||E===Fi||E===_o?Q=i.DEPTH24_STENCIL8:E===di?Q=i.DEPTH32F_STENCIL8:E===Ia&&(Q=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fi||E===_o?Q=i.DEPTH_COMPONENT24:E===di?Q=i.DEPTH_COMPONENT32F:E===Ia&&(Q=i.DEPTH_COMPONENT16),Q}function w(L,E){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Yt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function F(L){let E=new WeakRef(L);n.get(L).__ref=E,p.add(E),v.register(L,E,E)}function C(L){let E=n.get(L).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function B(L){k(L.target)}function I(L){T(L.target)}function k(L){L.removeEventListener("dispose",B),C(L),R(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function T(L){L.removeEventListener("dispose",I),C(L),G(L)}function N(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?T(E):k(E))}p.clear(),h.clear()}function R(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Q=L.source,Ee=d.get(Q);if(Ee){let we=Ee[E.__cacheKey];we.usedTimes--,we.usedTimes===0&&P(L),Object.keys(Ee).length===0&&d.delete(Q)}n.remove(L)}function P(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let Q=L.source,Ee=d.get(Q);delete Ee[E.__cacheKey],o.memory.textures--}function G(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&k(Q),L.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(E.__webglFramebuffer[we]))for(let Ne=0;Ne<E.__webglFramebuffer[we].length;Ne++)i.deleteFramebuffer(E.__webglFramebuffer[we][Ne]);else i.deleteFramebuffer(E.__webglFramebuffer[we]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[we])}else{if(Array.isArray(E.__webglFramebuffer))for(let we=0;we<E.__webglFramebuffer.length;we++)i.deleteFramebuffer(E.__webglFramebuffer[we]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let we=0;we<E.__webglColorRenderbuffer.length;we++)E.__webglColorRenderbuffer[we]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[we]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Ee=L.textures;for(let we=0,Ne=Ee.length;we<Ne;we++){let De=n.get(Ee[we]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),o.memory.textures--),n.remove(Ee[we])}n.remove(L)}let D=0;function H(){D=0}function Z(){return D}function ie(L){D=L}function K(){let L=D;return L>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function U(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function z(L,E){let Q=n.get(L);if(L.isVideoTexture&&fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let Ee=L.image;if(Ee===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(Q,L,E);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+E)}function W(L,E){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Je(Q,L,E);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+E)}function re(L,E){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Je(Q,L,E);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+E)}function ee(L,E){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){_e(Q,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+E)}let ge={[Ni]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},Be={[nn]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},te={[ag]:i.NEVER,[Ud]:i.ALWAYS,[cg]:i.LESS,[Nd]:i.LEQUAL,[lg]:i.EQUAL,[Dd]:i.GEQUAL,[ug]:i.GREATER,[hg]:i.NOTEQUAL};function Se(L,E){if(E.type===di&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Yt||E.magFilter===Ca||E.magFilter===xo||E.magFilter===$n||E.minFilter===Yt||E.minFilter===Ca||E.minFilter===xo||E.minFilter===$n)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ge[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ge[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ge[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Be[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Be[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==xo&&E.minFilter!==$n||E.type===di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(L,E){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",B),F(E));let Ee=E.source,we=d.get(Ee);we===void 0&&(we={},d.set(Ee,we));let Ne=U(E);if(Ne!==L.__cacheKey){we[Ne]===void 0&&(we[Ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),we[Ne].usedTimes++;let De=we[L.__cacheKey];De!==void 0&&(we[L.__cacheKey].usedTimes--,De.usedTimes===0&&P(E)),L.__cacheKey=Ne,L.__webglTexture=we[Ne].texture}return Q}function ye(L,E,Q){return Math.floor(Math.floor(L/Q)/E)}function Fe(L,E,Q,Ee){let Ne=L.updateRanges;if(Ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Q,Ee,E.data);else{Ne.sort((X,ve)=>X.start-ve.start);let De=0;for(let X=1;X<Ne.length;X++){let ve=Ne[De],me=Ne[X],Ie=ve.start+ve.count,Pe=ye(me.start,E.width,4),Ue=ye(ve.start,E.width,4);me.start<=Ie+1&&Pe===Ue&&ye(me.start+me.count-1,E.width,4)===Pe?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++De,Ne[De]=me)}Ne.length=De+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let X=0,ve=Ne.length;X<ve;X++){let me=Ne[X],Ie=Math.floor(me.start/4),Pe=Math.ceil(me.count/4),Ue=Ie%E.width,je=Math.floor(Ie/E.width),ht=Pe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Ue,je,ht,Le,Q,Ee,E.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Je(L,E,Q){let Ee=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Ee=i.TEXTURE_3D);let we=ce(L,E),Ne=E.source;t.bindTexture(Ee,L.__webglTexture,i.TEXTURE0+Q);let De=n.get(Ne);if(Ne.version!==De.__version||we===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Le=dt.getPrimaries(dt.workingColorSpace),tt=E.colorSpace===Hs?null:dt.getPrimaries(E.colorSpace),lt=E.colorSpace===Hs||Le===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let xe=_(E.image,!1,s.maxTextureSize);xe=Te(E,xe);let Re=r.convert(E.format,E.colorSpace),X=r.convert(E.type),ve=M(E.internalFormat,Re,X,E.normalized,E.colorSpace,E.isVideoTexture);Se(Ee,E);let me,Ie=E.mipmaps,Pe=E.isVideoTexture!==!0,Ue=De.__version===void 0||we===!0,je=Ne.dataReady,ht=w(E,xe);if(E.isDepthTexture)ve=x(E.format===zs,E.type),Ue&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,ve,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ve,xe.width,xe.height,0,Re,X,null));else if(E.isDataTexture)if(Ie.length>0){Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ht,ve,Ie[0].width,Ie[0].height);for(let Le=0,tt=Ie.length;Le<tt;Le++)me=Ie[Le],Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,me.width,me.height,Re,X,me.data):t.texImage2D(i.TEXTURE_2D,Le,ve,me.width,me.height,0,Re,X,me.data);E.generateMipmaps=!1}else Pe?(Ue&&t.texStorage2D(i.TEXTURE_2D,ht,ve,xe.width,xe.height),je&&Fe(E,xe,Re,X)):t.texImage2D(i.TEXTURE_2D,0,ve,xe.width,xe.height,0,Re,X,xe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Pe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ve,Ie[0].width,Ie[0].height,xe.depth);for(let Le=0,tt=Ie.length;Le<tt;Le++)if(me=Ie[Le],E.format!==Mi)if(Re!==null)if(Pe){if(je)if(E.layerUpdates.size>0){let lt=qd(me.width,me.height,E.format,E.type);for(let Ge of E.layerUpdates){let Nt=me.data.subarray(Ge*lt/me.data.BYTES_PER_ELEMENT,(Ge+1)*lt/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Ge,me.width,me.height,1,Re,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,me.width,me.height,xe.depth,Re,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ve,me.width,me.height,xe.depth,0,me.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,me.width,me.height,xe.depth,Re,X,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ve,me.width,me.height,xe.depth,0,Re,X,me.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ht,ve,Ie[0].width,Ie[0].height);for(let Le=0,tt=Ie.length;Le<tt;Le++)me=Ie[Le],E.format!==Mi?Re!==null?Pe?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,me.width,me.height,Re,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ve,me.width,me.height,0,me.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,me.width,me.height,Re,X,me.data):t.texImage2D(i.TEXTURE_2D,Le,ve,me.width,me.height,0,Re,X,me.data)}else if(E.isDataArrayTexture)if(Pe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ve,xe.width,xe.height,xe.depth),je)if(E.layerUpdates.size>0){let Le=qd(xe.width,xe.height,E.format,E.type);for(let tt of E.layerUpdates){let lt=xe.data.subarray(tt*Le/xe.data.BYTES_PER_ELEMENT,(tt+1)*Le/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,xe.width,xe.height,1,Re,X,lt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,X,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,xe.width,xe.height,xe.depth,0,Re,X,xe.data);else if(E.isData3DTexture)Pe?(Ue&&t.texStorage3D(i.TEXTURE_3D,ht,ve,xe.width,xe.height,xe.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,X,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ve,xe.width,xe.height,xe.depth,0,Re,X,xe.data);else if(E.isFramebufferTexture){if(Ue)if(Pe)t.texStorage2D(i.TEXTURE_2D,ht,ve,xe.width,xe.height);else{let Le=xe.width,tt=xe.height;for(let lt=0;lt<ht;lt++)t.texImage2D(i.TEXTURE_2D,lt,ve,Le,tt,0,Re,X,null),Le>>=1,tt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Le=i.canvas;if(Le.hasAttribute("layoutsubtree")||Le.setAttribute("layoutsubtree","true"),xe.parentNode!==Le){Le.appendChild(xe),h.add(E),Le.onpaint=tt=>{let lt=tt.changedElements;for(let Ge of h)lt.includes(Ge.image)&&(Ge.needsUpdate=!0)},Le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,xe);else{let lt=i.RGBA,Ge=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,Ge,Nt,xe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Pe&&Ue){let Le=Ce(Ie[0]);t.texStorage2D(i.TEXTURE_2D,ht,ve,Le.width,Le.height)}for(let Le=0,tt=Ie.length;Le<tt;Le++)me=Ie[Le],Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Re,X,me):t.texImage2D(i.TEXTURE_2D,Le,ve,Re,X,me);E.generateMipmaps=!1}else if(Pe){if(Ue){let Le=Ce(xe);t.texStorage2D(i.TEXTURE_2D,ht,ve,Le.width,Le.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,X,xe)}else t.texImage2D(i.TEXTURE_2D,0,ve,Re,X,xe);b(E)&&E.mipmapsAutoUpdate===!0&&y(Ee),De.__version=Ne.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function _e(L,E,Q){if(E.image.length!==6)return;let Ee=ce(L,E),we=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);let Ne=n.get(we);if(we.version!==Ne.__version||Ee===!0){t.activeTexture(i.TEXTURE0+Q);let De=dt.getPrimaries(dt.workingColorSpace),ue=E.colorSpace===Hs?null:dt.getPrimaries(E.colorSpace),xe=E.colorSpace===Hs||De===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=E.isCompressedTexture||E.image[0].isCompressedTexture,X=E.image[0]&&E.image[0].isDataTexture,ve=[];for(let Ge=0;Ge<6;Ge++)!Re&&!X?ve[Ge]=_(E.image[Ge],!0,s.maxCubemapSize):ve[Ge]=X?E.image[Ge].image:E.image[Ge],ve[Ge]=Te(E,ve[Ge]);let me=ve[0],Ie=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),Ue=M(E.internalFormat,Ie,Pe,E.normalized,E.colorSpace),je=E.isVideoTexture!==!0,ht=Ne.__version===void 0||Ee===!0,Le=we.dataReady,tt=w(E,me);Se(i.TEXTURE_CUBE_MAP,E);let lt;if(E.isDepthTexture){if(Ue=x(E.format===zs,E.type),ht)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,me.width,me.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,me.width,me.height,0,Ie,Pe,null)}else if(Re){je&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ue,me.width,me.height);for(let Ge=0;Ge<6;Ge++){lt=ve[Ge].mipmaps;for(let Nt=0;Nt<lt.length;Nt++){let _n=lt[Nt];E.format!==Mi?Ie!==null?je?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt,0,0,_n.width,_n.height,Ie,_n.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt,Ue,_n.width,_n.height,0,_n.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt,0,0,_n.width,_n.height,Ie,Pe,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt,Ue,_n.width,_n.height,0,Ie,Pe,_n.data)}}}else{if(lt=E.mipmaps,je&&ht){lt.length>0&&tt++;let Ge=Ce(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ue,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(X){je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,ve[Ge].width,ve[Ge].height,Ie,Pe,ve[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,ve[Ge].width,ve[Ge].height,0,Ie,Pe,ve[Ge].data);for(let Nt=0;Nt<lt.length;Nt++){let sr=lt[Nt].image[Ge].image;je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt+1,0,0,sr.width,sr.height,Ie,Pe,sr.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt+1,Ue,sr.width,sr.height,0,Ie,Pe,sr.data)}}else{je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ie,Pe,ve[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,Ie,Pe,ve[Ge]);for(let Nt=0;Nt<lt.length;Nt++){let _n=lt[Nt];je?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt+1,0,0,Ie,Pe,_n.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Nt+1,Ue,Ie,Pe,_n.image[Ge])}}}b(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ne.__version=we.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function he(L,E,Q,Ee,we,Ne){let De=r.convert(Q.format,Q.colorSpace),ue=r.convert(Q.type),xe=M(Q.internalFormat,De,ue,Q.normalized,Q.colorSpace),Re=n.get(E),X=n.get(Q);if(X.__renderTarget=E,!Re.__hasExternalTextures){let ve=Math.max(1,E.width>>Ne),me=Math.max(1,E.height>>Ne);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,Ne,xe,ve,me,E.depth,0,De,ue,null):t.texImage2D(we,Ne,xe,ve,me,0,De,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,we,X.__webglTexture,0,Ae(E)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,we,X.__webglTexture,Ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(L,E,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let Ee=E.depthTexture,we=Ee&&Ee.isDepthTexture?Ee.type:null,Ne=x(E.stencilBuffer,we),De=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(E),Ne,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(E),Ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,L)}else{let Ee=E.textures;for(let we=0;we<Ee.length;we++){let Ne=Ee[we],De=r.convert(Ne.format,Ne.colorSpace),ue=r.convert(Ne.type),xe=M(Ne.internalFormat,De,ue,Ne.normalized,Ne.colorSpace);de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(E),xe,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(E),xe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(L,E,Q){let Ee=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let we=n.get(E.depthTexture);we.__renderTarget=E;let Ne=Ee?E.depthTexture.image[0]:E.depthTexture.image;(!we.__webglTexture||Ne.width!==E.width||Ne.height!==E.height)&&(Ne.width=E.width,Ne.height=E.height,E.depthTexture.needsUpdate=!0),Ee?ee(E.depthTexture,0):z(E.depthTexture,0);let De=we.__webglTexture,ue=Ae(E),xe=Ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Re=E.depthTexture.format===zs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Cs)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,De,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,De,0);else if(E.depthTexture.format===zs)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,De,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(L){let E=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let Ee=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Ee){let we=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Ee.removeEventListener("dispose",we)};Ee.addEventListener("dispose",we),E.__depthDisposeCallback=we}E.__boundDepthTexture=Ee}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Q)for(let Ee=0;Ee<6;Ee++)$(E.__webglFramebuffer[Ee],L,Ee);else L.texture.mipmaps.length>0?$(E.__webglFramebuffer[0],L,0):$(E.__webglFramebuffer,L,0);else if(Q){E.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Ee]),E.__webglDepthbuffer[Ee]===void 0)E.__webglDepthbuffer[Ee]=i.createRenderbuffer(),q(E.__webglDepthbuffer[Ee],L,!1);else{let we=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=E.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,Ne)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),q(E.__webglDepthbuffer,L,!1);else{let we=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,Ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,E,Q){let Ee=n.get(L);E!==void 0&&he(Ee.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&j(L)}function ne(L){let E=L.texture,Q=n.get(L),Ee=n.get(E);L.addEventListener("dispose",I),F(L);let we=L.textures,Ne=L.isWebGLCubeRenderTarget===!0,De=we.length>1;if(De||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=E.version,o.memory.textures++),Ne){Q.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(E.mipmaps.length>0){Q.__webglFramebuffer[ue]=[];for(let xe=0;xe<E.mipmaps.length;xe++)Q.__webglFramebuffer[ue][xe]=i.createFramebuffer()}else Q.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ue=0;ue<E.mipmaps.length;ue++)Q.__webglFramebuffer[ue]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(De)for(let ue=0,xe=we.length;ue<xe;ue++){let Re=n.get(we[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ue=0;ue<we.length;ue++){let xe=we[ue];Q.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ue]);let Re=r.convert(xe.format,xe.colorSpace),X=r.convert(xe.type),ve=M(xe.internalFormat,Re,X,xe.normalized,xe.colorSpace,L.isXRRenderTarget===!0),me=Ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ve,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),q(Q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),Se(i.TEXTURE_CUBE_MAP,E);for(let ue=0;ue<6;ue++)if(E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)he(Q.__webglFramebuffer[ue][xe],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe);else he(Q.__webglFramebuffer[ue],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);b(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(De){for(let ue=0,xe=we.length;ue<xe;ue++){let Re=we[ue],X=n.get(Re),ve=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,X.__webglTexture),Se(ve,Re),he(Q.__webglFramebuffer,L,Re,i.COLOR_ATTACHMENT0+ue,ve,0),b(Re)&&y(ve)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ee.__webglTexture),Se(ue,E),E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)he(Q.__webglFramebuffer[xe],L,E,i.COLOR_ATTACHMENT0,ue,xe);else he(Q.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,ue,0);b(E)?y(ue):E.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&j(L)}function O(L){let E=L.textures;for(let Q=0,Ee=E.length;Q<Ee;Q++){let we=E[Q];if(b(we)&&we.mipmapsAutoUpdate===!0){let Ne=S(L),De=n.get(we).__webglTexture;t.bindTexture(Ne,De),y(Ne),t.unbindTexture()}}}let be=[];function Me(L){if(L.samples>0){if(de(L)===!1){let E=L.textures,Q=L.width,Ee=L.height,we=i.COLOR_BUFFER_BIT,Ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(L),ue=E.length>1;if(ue)for(let Re=0;Re<E.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<E.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let X=n.get(E[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,Q,Ee,0,0,Q,Ee,we,i.NEAREST),c===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&be.push(Ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<E.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let X=n.get(E[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ae(L){return Math.min(s.maxSamples,L.samples)}function de(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function fe(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Te(L,E){let Q=L.colorSpace,Ee=L.format,we=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Vn&&Q!==Hs&&(dt.getTransfer(Q)===Lt?(Ee!==Mi||we!==Qn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",Q)),E}function Ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=H,this.getTextureUnits=Z,this.setTextureUnits=ie,this.setTexture2D=z,this.setTexture2DArray=W,this.setTexture3D=re,this.setTextureCube=ee,this.rebindTextures=oe,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=he,this.useMultisampledRTT=de,this.dispose=N}function HM(i,e){function t(n,s=Hs){let r,o=dt.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ed)return i.BYTE;if(n===Ad)return i.SHORT;if(n===Ia)return i.UNSIGNED_SHORT;if(n===Qu)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Id)return i.ALPHA;if(n===Pd)return i.RGB;if(n===Mi)return i.RGBA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===nh)return i.RED;if(n===ih)return i.RED_INTEGER;if(n===_r)return i.RG;if(n===sh)return i.RG_INTEGER;if(n===rh)return i.RGBA_INTEGER;if(n===$c||n===Qc||n===el||n===tl)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$c)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===ch||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uh||n===hh||n===fh||n===dh||n===ph||n===nl||n===mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uh||n===hh)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nl)return r.COMPRESSED_RG11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gh||n===xh||n===_h||n===yh||n===vh||n===bh||n===Sh||n===Mh||n===wh||n===Th||n===Eh||n===Ah||n===Rh||n===Ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_h)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ch)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Ph||n===Lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ih)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nh||n===Dh||n===il||n===Uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_o?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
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

}`,tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:GM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},np=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new tp,g={},_=t.getContextAttributes(),b=null,y=null,S=[],M=[],x=new He,w=null,F=null,C=new un;C.viewport=new At;let B=new un;B.viewport=new At;let I=[C,B],k=new Yu,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let z=S[U];return z===void 0&&(z=new ma,S[U]=z),z.getTargetRaySpace()},this.getControllerGrip=function(U){let z=S[U];return z===void 0&&(z=new ma,S[U]=z),z.getGripSpace()},this.getHand=function(U){let z=S[U];return z===void 0&&(z=new ma,S[U]=z),z.getHandSpace()};function R(U){let z=M.indexOf(U.inputSource);if(z===-1)return;let W=S[z];W!==void 0&&(W.update(U.inputSource,U.frame,l||o),W.dispatchEvent({type:U.type,data:U.inputSource}))}function P(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",G);for(let U=0;U<S.length;U++){let z=M[U];z!==null&&(M[U]=null,S[U].disconnect(z))}T=null,N=null,m.reset();for(let U in g)delete g[U];if(e.setRenderTarget(b),d=null,f=null,h=null,s=null,y=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),F!==null){let U=F.camera;U.fov=F.fov,U.zoom=F.zoom,U.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",P),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,re=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=_.stencil?zs:Cs,re=_.stencil?_o:Fi);let ge={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new li(f.textureWidth,f.textureHeight,{format:Mi,type:Qn,depthTexture:new Ns(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let W={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new li(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(U){for(let z=0;z<U.removed.length;z++){let W=U.removed[z],re=M.indexOf(W);re>=0&&(M[re]=null,S[re].disconnect(W))}for(let z=0;z<U.added.length;z++){let W=U.added[z],re=M.indexOf(W);if(re===-1){for(let ge=0;ge<S.length;ge++)if(ge>=M.length){M.push(W),re=ge;break}else if(M[ge]===null){M[ge]=W,re=ge;break}if(re===-1)break}let ee=S[re];ee&&ee.connect(W)}}function D(U,z){z===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(z.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let z=U.near,W=U.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(W=m.depthFar)),k.near=B.near=C.near=z,k.far=B.far=C.far=W,(T!==k.near||N!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),T=k.near,N=k.far),k.layers.mask=U.layers.mask|6,C.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let re=U.parent,ee=k.cameras;D(k,re);for(let ge=0;ge<ee.length;ge++)D(ee[ge],re);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&U.isPerspectiveCamera&&(F={camera:U,fov:U.fov,zoom:U.zoom}),H(U,k,re)};function H(U,z,W){W===null?U.matrix.copy(z.matrixWorld):(U.matrix.copy(W.matrixWorld),U.matrix.invert(),U.matrix.multiply(z.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(z.projectionMatrix),U.projectionMatrixInverse.copy(z.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Qr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(U){return g[U]};let Z=null;function ie(U,z){if(u=z.getViewerPose(l||o),p=z,u!==null){let W=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let re=!1;W.length!==k.cameras.length&&(k.cameras.length=0,re=!0);for(let te=0;te<W.length;te++){let Se=W[te],ce=null;if(d!==null)ce=d.getViewport(Se);else{let Fe=h.getViewSubImage(f,Se);ce=Fe.viewport,te===0&&(e.setRenderTargetTextures(y,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(y))}let ye=I[te];ye===void 0&&(ye=new un,ye.layers.enable(te),ye.viewport=new At,I[te]=ye),ye.matrix.fromArray(Se.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Se.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ce.x,ce.y,ce.width,ce.height),te===0&&(k.matrix.copy(ye.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),re===!0&&k.cameras.push(ye)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let te=h.getDepthInformation(W[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(ee&&ee.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let te=0;te<W.length;te++){let Se=W[te].camera;if(Se){let ce=g[Se];ce||(ce=new Lc,g[Se]=ce);let ye=h.getCameraImage(Se);ce.sourceTexture=ye}}}}for(let W=0;W<S.length;W++){let re=M[W],ee=S[W];re!==null&&ee!==void 0&&ee.update(re,z,l||o)}Z&&Z(U,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),p=null}let K=new qg;K.setAnimationLoop(ie),this.setAnimationLoop=function(U){Z=U},this.dispose=function(){}}},WM=new nt,nx=new rt;nx.set(-1,0,0,0,1,0,0,0,1);function XM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Vd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(WM.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qM(i,e,t,n){let s={},r={};function o(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,b){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let S=b.program;n.updateUBOMapping(_,S);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let b=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let w=y[M];if(Array.isArray(w))for(let F=0,C=w.length;F<C;F++)u(w[F],M,F,S);else u(w,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,y,S){if(f(_,b,y,S)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let F=0;F<x.length;F++){let C=x[F],B=v(C,!0);h(C,_.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function h(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function f(_,b,y,S){let M=_.value,x=b+"_"+y;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],F=!1;for(let C=0;C<M.length;C++)d(M[C],w,C)===!0&&(F=!0);return F}return d(M,S,x)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let S=b[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,S=16;for(let x=0,w=b.length;x<w;x++){let F=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,B=F.length;C<B;C++){let I=F[C],k=Array.isArray(I.value)?I.value:[I.value],T=Array.isArray(b[x])||Array.isArray(I.value),N=y;for(let P=0,G=k.length;P<G;P++){let D=k[P],H=v(D,T),Z=y%S,ie=Z%H.boundary,K=Z+ie;y+=ie,K!==0&&S-K<H.storage&&(y+=S-K),P===0&&(N=y),y+=H.storage}let R=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new R((y-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var YM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function KM(){return ss===null&&(ss=new $i(YM,16,16,_r,Oi),ss.name="DFG_LUT",ss.minFilter=Yt,ss.magFilter=Yt,ss.wrapS=bi,ss.wrapT=bi,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Da=class{constructor(e={}){let{canvas:t=fg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([rh,sh,ih]),g=new Set([Qn,Fi,Ia,_o,eh,th]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,M=null,x=[],w=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,I=null,k=null,T=null,N=null;this._outputColorSpace=en;let R=0,P=0,G=null,D=-1,H=null,Z=new At,ie=new At,K=null,U=new Oe(0),z=0,W=t.width,re=t.height,ee=1,ge=null,Be=null,te=new At(0,0,W,re),Se=new At(0,0,W,re),ce=!1,ye=new dr,Fe=new Cu,Je=!1,_e=!1,he=new nt,q=new Y,$=new At,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ne(){return G===null?ee:1}let O=n;function be(A,J){return t.getContext(A,J)}let Me,Ae,de,fe,Te,Ce,L,E,Q,Ee,we,Ne,De,ue,xe,Re,X,ve,me,Ie,Pe,Ue,je;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),O===null){let J="webgl2";if(O=be(J,A),O===null)throw be(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(A){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),st("WebGLRenderer: "+A.message),A}function ht(){Me=new rS(O),Me.init(),Pe=new HM(O,Me),Ae=new Kb(O,Me,e,Pe),de=new kM(O,Me),Ae.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),k=O.createFramebuffer(),T=O.createFramebuffer(),N=O.createFramebuffer(),fe=new cS(O),Te=new TM,Ce=new zM(O,Me,de,Te,Ae,Pe,fe),L=new sS(C),E=new uy(O),Ue=new qb(O,E),Q=new oS(O,E,fe,Ue),Ee=new uS(O,Q,E,Ue,fe),ve=new lS(O,Ae,Ce),xe=new Zb(Te),we=new wM(C,L,Me,Ae,Ue,xe),Ne=new XM(C,Te),De=new AM,ue=new NM(Me),X=new Xb(C,L,de,Ee,p,c),Re=new BM(C,Ee,Ae),je=new qM(O,fe,Ae,de),me=new Yb(O,Me,fe),Ie=new aS(O,Me,fe),fe.programs=we.programs,C.capabilities=Ae,C.extensions=Me,C.properties=Te,C.renderLists=De,C.shadowMap=Re,C.state=de,C.info=fe}v!==Qn&&(F=new fS(v,t.width,t.height,a,s,r));let Le=new np(C,O);this.xr=Le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(A){A!==void 0&&(ee=A,this.setSize(W,re,!1))},this.getSize=function(A){return A.set(W,re)},this.setSize=function(A,J,pe=!0){if(Le.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,re=J,t.width=Math.floor(A*ee),t.height=Math.floor(J*ee),pe===!0&&(t.style.width=A+"px",t.style.height=J+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(W*ee,re*ee).floor()},this.setDrawingBufferSize=function(A,J,pe){W=A,re=J,ee=pe,t.width=Math.floor(A*pe),t.height=Math.floor(J*pe),this.setViewport(0,0,A,J)},this.setEffects=function(A){if(v===Qn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let J=0;J<A.length;J++)if(A[J].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,J,pe,ae){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,J,pe,ae),de.viewport(Z.copy(te).multiplyScalar(ne()).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,J,pe,ae){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,J,pe,ae),de.scissor(ie.copy(Se).multiplyScalar(ne()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){de.setScissorTest(ce=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){Be=A},this.getClearColor=function(A){return A.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,pe=!0){let ae=0;if(A){let le=!1;if(G!==null){let ze=G.texture.format;le=m.has(ze)}if(le){let ze=G.texture.type,Xe=g.has(ze),ke=X.getClearColor(),We=X.getClearAlpha(),Ke=ke.r,at=ke.g,bt=ke.b;Xe?(_[0]=Ke,_[1]=at,_[2]=bt,_[3]=We,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Ke,b[1]=at,b[2]=bt,b[3]=We,O.clearBufferiv(O.COLOR,0,b))}else ae|=O.COLOR_BUFFER_BIT}J&&(ae|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(ae|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&O.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),X.dispose(),De.dispose(),ue.dispose(),Ce.dispose(),Te.dispose(),L.dispose(),Ee.dispose(),Q.dispose(),Ue.dispose(),je.dispose(),we.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Tm),Le.removeEventListener("sessionend",Em),Hr.stop()};function tt(A){A.preventDefault(),_c("WebGLRenderer: Context Lost."),B=!0}function lt(){_c("WebGLRenderer: Context Restored."),B=!1;let A=fe.autoReset,J=Re.enabled,pe=Re.autoUpdate,ae=Re.needsUpdate,le=Re.type;ht(),fe.autoReset=A,Re.enabled=J,Re.autoUpdate=pe,Re.needsUpdate=ae,Re.type=le}function Ge(A){st("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Nt(A){let J=A.target;J.removeEventListener("dispose",Nt),_n(J)}function _n(A){sr(A),Te.remove(A)}function sr(A){let J=Te.get(A).programs;J!==void 0&&(J.forEach(function(pe){we.releaseProgram(pe)}),A.isShaderMaterial&&we.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,pe,ae,le,ze){J===null&&(J=j);let Xe=le.isMesh&&le.matrixWorld.determinantAffine()<0,ke=L_(A,J,pe,ae,le);de.setMaterial(ae,Xe);let We=pe.index,Ke=1;if(ae.wireframe===!0){if(We=Q.getWireframeAttribute(pe),We===void 0)return;Ke=2}let at=pe.drawRange,bt=pe.attributes.position,qe=at.start*Ke,St=(at.start+at.count)*Ke;ze!==null&&(qe=Math.max(qe,ze.start*Ke),St=Math.min(St,(ze.start+ze.count)*Ke)),We!==null?(qe=Math.max(qe,0),St=Math.min(St,We.count)):bt!=null&&(qe=Math.max(qe,0),St=Math.min(St,bt.count));let an=St-qe;if(an<0||an===1/0)return;Ue.setup(le,ae,ke,pe,We);let Ht,zt=me;if(We!==null&&(Ht=E.get(We),zt=Ie,zt.setIndex(Ht)),le.isMesh)ae.wireframe===!0?(de.setLineWidth(ae.wireframeLinewidth*ne()),zt.setMode(O.LINES)):zt.setMode(O.TRIANGLES);else if(le.isLine){let Ln=ae.linewidth;Ln===void 0&&(Ln=1),de.setLineWidth(Ln*ne()),le.isLineSegments?zt.setMode(O.LINES):le.isLineLoop?zt.setMode(O.LINE_LOOP):zt.setMode(O.LINE_STRIP)}else le.isPoints?zt.setMode(O.POINTS):le.isSprite&&zt.setMode(O.TRIANGLES);if(le.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))zt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Ln=le._multiDrawStarts,Ye=le._multiDrawCounts,Hn=le._multiDrawCount,Et=We?E.get(We).bytesPerElement:1,Gr=Te.get(ae).currentProgram.getUniforms();for(let Nn=0;Nn<Hn;Nn++)Gr.setValue(O,"_gl_DrawID",Nn),zt.render(Ln[Nn]/Et,Ye[Nn])}else if(le.isInstancedMesh)zt.renderInstances(qe,an,le.count);else if(pe.isInstancedBufferGeometry){let Ln=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ye=Math.min(pe.instanceCount,Ln);zt.renderInstances(qe,an,Ye)}else zt.render(qe,an)};function wm(A,J,pe,ae){I!==null&&A.isNodeMaterial&&I.setObject(ae,A),Je===!0&&xe.setState(A,pe,!1),A.transparent===!0&&A.side===Ct&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,$a(A,J,ae),A.side=ns,A.needsUpdate=!0,$a(A,J,ae),A.side=Ct):$a(A,J,ae)}this.compile=function(A,J,pe=null){pe===null&&(pe=A),I!==null&&I.renderStart(A,J,pe),M=ue.get(pe),M.init(J),w.push(M),pe.traverseVisible(function(le){le.isLight&&le.layers.test(J.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),A!==pe&&A.traverseVisible(function(le){le.isLight&&le.layers.test(J.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),_e=this.localClippingEnabled,Je=xe.init(this.clippingPlanes,_e),Je===!0&&xe.setGlobalState(this.clippingPlanes,J),I!==null&&Re.render(M.state.shadowsArray,pe,J);let ae=new Set;return A.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let ze=le.material;if(ze)if(Array.isArray(ze))for(let Xe=0;Xe<ze.length;Xe++){let ke=ze[Xe];wm(ke,pe,J,le),ae.add(ke)}else wm(ze,pe,J,le),ae.add(ze)}),M=w.pop(),I!==null&&I.renderEnd(),ae},this.compileAsync=function(A,J,pe=null){let ae=this.compile(A,J,pe);return new Promise(le=>{function ze(){if(ae.forEach(function(Xe){let We=Te.get(Xe).currentProgram;(We===void 0||We.isReady())&&ae.delete(Xe)}),ae.size===0){le(A);return}setTimeout(ze,10)}Me.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Tf=null;function I_(A){Tf&&Tf(A)}function Tm(){Hr.stop()}function Em(){Hr.start()}let Hr=new qg;Hr.setAnimationLoop(I_),typeof self<"u"&&Hr.setContext(self),this.setAnimationLoop=function(A){Tf=A,Le.setAnimationLoop(A),A===null?Hr.stop():Hr.start()},Le.addEventListener("sessionstart",Tm),Le.addEventListener("sessionend",Em),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;I!==null&&I.renderStart(A,J);let pe=Le.enabled===!0&&Le.isPresenting===!0,ae=F!==null&&(G===null||pe)&&F.begin(C,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(J),J=Le.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,J,G),M=ue.get(A,w.length),M.init(J),M.state.textureUnits=Ce.getTextureUnits(),w.push(M),he.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Fe.setFromArrayCamera(J):ye.setFromProjectionMatrix(he,Si,J.reversedDepth),_e=this.localClippingEnabled,Je=xe.init(this.clippingPlanes,_e),S=De.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Xe=C.xr.getDepthSensingMesh();Xe!==null&&Ef(Xe,J,-1/0,C.sortObjects)}Ef(A,J,0,C.sortObjects),S.finish(),I!==null&&I.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(ge,Be),oe=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,oe&&X.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Je===!0&&xe.beginShadows();let le=M.state.shadowsArray;if(Re.render(le,A,J),Je===!0&&xe.endShadows(),(ae&&F.hasRenderPass())===!1){let Xe=S.opaque,ke=S.transmissive;if(M.setupLights(),J.isArrayCamera){let We=J.cameras;if(ke.length>0)for(let Ke=0,at=We.length;Ke<at;Ke++){let bt=We[Ke];Rm(Xe,ke,A,bt)}oe&&X.render(A);for(let Ke=0,at=We.length;Ke<at;Ke++){let bt=We[Ke];Am(S,A,bt,bt.viewport)}}else ke.length>0&&Rm(Xe,ke,A,J),oe&&X.render(A),Am(S,A,J)}G!==null&&P===0&&(Ce.updateMultisampleRenderTarget(G),Ce.updateRenderTargetMipmap(G)),ae&&F.end(C),A.isScene===!0&&A.onAfterRender(C,A,J),Ue.resetDefaultState(),D=-1,H=null,w.pop(),w.length>0?(M=w[w.length-1],Ce.setTextureUnits(M.state.textureUnits),Je===!0&&xe.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,I!==null&&I.renderEnd()};function Ef(A,J,pe,ae){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)pe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Xe=J.isArrayCamera?Fe:ye;if(!A.frustumCulled||A.intersectsFrustum(Xe)){ae&&$.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);let ke=Ee.update(A),We=A.material;We.visible&&S.push(A,ke,We,pe,$.z,null,J)}}else if(A.isMesh||A.isLine||A.isPoints){let Xe=J.isArrayCamera?Fe:ye;if(!A.frustumCulled||A.intersectsFrustum(Xe)){let ke=Ee.update(A),We=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$.copy(A.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),$.copy(ke.boundingSphere.center)),$.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(We)){let Ke=ke.groups;for(let at=0,bt=Ke.length;at<bt;at++){let qe=Ke[at],St=We[qe.materialIndex];St&&St.visible&&S.push(A,ke,St,pe,$.z,qe,J)}}else We.visible&&S.push(A,ke,We,pe,$.z,null,J)}}}let ze=A.children;for(let Xe=0,ke=ze.length;Xe<ke;Xe++)Ef(ze[Xe],J,pe,ae)}function Am(A,J,pe,ae){let{opaque:le,transmissive:ze,transparent:Xe}=A;M.setupLightsView(pe),Je===!0&&xe.setGlobalState(C.clippingPlanes,pe),ae&&de.viewport(Z.copy(ae)),le.length>0&&kl(le,J,pe),ze.length>0&&kl(ze,J,pe),Xe.length>0&&kl(Xe,J,pe),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Rm(A,J,pe,ae){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ae.id]===void 0){let qe=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ae.id]=new li(1,1,{generateMipmaps:!0,type:qe?Oi:Qn,minFilter:$n,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ze=M.state.transmissionRenderTarget[ae.id],Xe=ae.viewport||Z;ze.setSize(Xe.z*C.transmissionResolutionScale,Xe.w*C.transmissionResolutionScale);let ke=C.getRenderTarget(),We=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(ze),C.getClearColor(U),z=C.getClearAlpha(),z<1&&C.setClearColor(16777215,.5),C.clear(),oe&&X.render(pe);let at=C.toneMapping;C.toneMapping=is;let bt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),M.setupLightsView(ae),Je===!0&&xe.setGlobalState(C.clippingPlanes,ae),kl(A,pe,ae),Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze),Me.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let St=0,an=J.length;St<an;St++){let Ht=J[St],{object:zt,geometry:Ln,material:Ye,group:Hn}=Ht;if(Ye.side===Ct&&zt.layers.test(ae.layers)){let Et=Ye.side;Ye.side=fn,Ye.needsUpdate=!0,Cm(zt,pe,ae,Ln,Ye,Hn),Ye.side=Et,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze))}C.setRenderTarget(ke,We,Ke),C.setClearColor(U,z),bt!==void 0&&(ae.viewport=bt),C.toneMapping=at}function kl(A,J,pe){let ae=J.isScene===!0?J.overrideMaterial:null;for(let le=0,ze=A.length;le<ze;le++){let Xe=A[le],{object:ke,geometry:We,group:Ke}=Xe,at=Xe.material;at.allowOverride===!0&&ae!==null&&(at=ae),ke.layers.test(pe.layers)&&Cm(ke,J,pe,We,at,Ke)}}function Cm(A,J,pe,ae,le,ze){I!==null&&le.isNodeMaterial&&I.setObject(A,le),A.onBeforeRender(C,J,pe,ae,le,ze),A.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),le.onBeforeRender(C,J,pe,ae,A,ze),le.transparent===!0&&le.side===Ct&&le.forceSinglePass===!1?(le.side=fn,le.needsUpdate=!0,C.renderBufferDirect(pe,J,ae,le,A,ze),le.side=ns,le.needsUpdate=!0,C.renderBufferDirect(pe,J,ae,le,A,ze),le.side=Ct):C.renderBufferDirect(pe,J,ae,le,A,ze),A.onAfterRender(C,J,pe,ae,le,ze)}function Im(A){let J=0;for(let pe of A)pe.texture!==null&&J++;return J}function $a(A,J,pe){J.isScene!==!0&&(J=j);let ae=Te.get(A),le=M.state.lights,ze=M.state.shadowsArray,Xe=le.state.version,ke=we.getParameters(A,le.state,ze,J,pe,M.state.lightProbeGridArray),We=we.getProgramCacheKey(ke),Ke=ae.programs;ae.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?J.environment:null,ae.fog=J.fog;let at=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ae.envMap=L.get(A.envMap||ae.environment,at),ae.envMapRotation=ae.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",Nt),Ke=new Map,ae.programs=Ke,ae.programVariants=new Map);let bt=Ke.get(We);if(bt!==void 0){if(ae.currentProgram===bt&&ae.lightsStateVersion===Xe)return Lm(A,ke),bt}else ke.uniforms=we.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,pe,ke),A.onBeforeCompile(ke,C),bt=we.acquireProgram(ke,We),Ke.set(We,bt),ae.uniforms=ke.uniforms;let qe=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=xe.uniform),Lm(A,ke),ae.needsLights=D_(A),ae.lightsStateVersion=Xe,ae.needsLights&&(qe.ambientLightColor.value=le.state.ambient,qe.lightProbe.value=le.state.probe,qe.sunLights.value=le.state.sun,qe.sunLightShadows.value=le.state.sunShadow,qe.directionalLights.value=le.state.directional,qe.directionalLightShadows.value=le.state.directionalShadow,qe.spotLights.value=le.state.spot,qe.spotLightShadows.value=le.state.spotShadow,qe.rectAreaLights.value=le.state.rectArea,qe.ltc_1.value=le.state.rectAreaLTC1,qe.ltc_2.value=le.state.rectAreaLTC2,qe.pointLights.value=le.state.point,qe.pointLightShadows.value=le.state.pointShadow,qe.hemisphereLights.value=le.state.hemi,qe.sunShadowMatrix.value=le.state.sunShadowMatrix,qe.sunShadowCascade.value=le.state.sunShadowCascade,qe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,qe.spotLightMatrix.value=le.state.spotLightMatrix,qe.spotLightMap.value=le.state.spotLightMap,qe.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=Im(M.state.lightProbeGridArray),ae.currentProgram=bt,ae.uniformsList=null,bt}function P_(A,J,pe,ae,le){let ze=Te.get(A),Xe=ze.currentProgram.id+","+ae+","+le,ke=ze.programVariants.get(Xe);return ke===void 0?(ke=$a(A,J,pe),ze.programVariants.set(Xe,ke)):(ze.currentProgram=ke,ze.uniformsList=null,ze.outputColorSpace=ae,ze.toneMapping=le),ke}function Pm(A){if(A.uniformsList===null){let J=A.currentProgram.getUniforms();A.uniformsList=Na.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function Lm(A,J){let pe=Te.get(A);pe.outputColorSpace=J.outputColorSpace,pe.batching=J.batching,pe.batchingColor=J.batchingColor,pe.instancing=J.instancing,pe.instancingColor=J.instancingColor,pe.instancingMorph=J.instancingMorph,pe.skinning=J.skinning,pe.morphTargets=J.morphTargets,pe.morphNormals=J.morphNormals,pe.morphColors=J.morphColors,pe.morphTargetsCount=J.morphTargetsCount,pe.numClippingPlanes=J.numClippingPlanes,pe.numIntersection=J.numClipIntersection,pe.vertexAlphas=J.vertexAlphas,pe.vertexTangents=J.vertexTangents,pe.toneMapping=J.toneMapping}function L_(A,J,pe,ae,le){J.isScene!==!0&&(J=j),Ce.resetTextureUnits();let ze=J.fog,Xe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?J.environment:null,ke=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:dt.workingColorSpace,We=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ke=L.get(ae.envMap||Xe,We),at=ae.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,bt=!!pe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),qe=!!pe.morphAttributes.position,St=!!pe.morphAttributes.normal,an=!!pe.morphAttributes.color,Ht=is;ae.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ht=C.toneMapping);let zt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Ln=zt!==void 0?zt.length:0,Ye=Te.get(ae),Hn=M.state.lights;if(Je===!0&&(_e===!0||A!==H)){let Xt=A===H&&ae.id===D;xe.setState(ae,A,Xt)}let Et=!1,Gr=!1;ae.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Hn.state.version||le.isBatchedMesh&&Ye.batching===!1||!le.isBatchedMesh&&Ye.batching===!0||le.isBatchedMesh&&Ye.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Ye.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Ye.instancing===!1||!le.isInstancedMesh&&Ye.instancing===!0||le.isSkinnedMesh&&Ye.skinning===!1||!le.isSkinnedMesh&&Ye.skinning===!0||le.isInstancedMesh&&Ye.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ye.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ye.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ye.instancingMorph===!1&&le.morphTexture!==null||Ye.envMap!==Ke||ae.fog===!0&&Ye.fog!==ze||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==xe.numPlanes||Ye.numIntersection!==xe.numIntersection)||Ye.vertexAlphas!==at||Ye.vertexTangents!==bt||Ye.morphTargets!==qe||Ye.morphNormals!==St||Ye.morphColors!==an||Ye.morphTargetsCount!==Ln||Ye.numLightProbeGrids!==Im(M.state.lightProbeGridArray)?Et=!0:(Ye.outputColorSpace!==ke||Ye.toneMapping!==Ht)&&(Gr=!0):(Et=!0,Ye.__version=ae.version);let Nn=Ye.currentProgram;(Et===!0||Gr===!0)&&(Nn=Gr===!0?P_(ae,J,le,ke,Ht):$a(ae,J,le),I&&ae.isNodeMaterial&&I.onUpdateProgram(ae,Nn,Ye));let zl=!1,rr=!1,Vr=!1,wt=Nn.getUniforms(),Tn=Ye.uniforms;if(de.useProgram(Nn.program)&&(zl=!0,rr=!0,Vr=!0),ae.id!==D&&(D=ae.id,rr=!0),zl||H!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(O,"projectionMatrix",A.projectionMatrix),wt.setValue(O,"viewMatrix",A.matrixWorldInverse);let yn=wt.map.cameraPosition;yn!==void 0&&yn.setValue(O,q.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&wt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,rr=!0,Vr=!0)}if(Ye.needsLights&&(Hn.state.sunShadowMap.length>0&&wt.setValue(O,"sunShadowMap",Hn.state.sunShadowMap,Ce),Hn.state.directionalShadowMap.length>0&&wt.setValue(O,"directionalShadowMap",Hn.state.directionalShadowMap,Ce),Hn.state.spotShadowMap.length>0&&wt.setValue(O,"spotShadowMap",Hn.state.spotShadowMap,Ce),Hn.state.pointShadowMap.length>0&&wt.setValue(O,"pointShadowMap",Hn.state.pointShadowMap,Ce)),le.isSkinnedMesh){wt.setOptional(O,le,"bindMatrix"),wt.setOptional(O,le,"bindMatrixInverse");let Xt=le.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),wt.setValue(O,"boneTexture",Xt.boneTexture,Ce))}le.isBatchedMesh&&(wt.setOptional(O,le,"batchingTexture"),wt.setValue(O,"batchingTexture",le._matricesTexture,Ce),wt.setOptional(O,le,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",le._indirectTexture,Ce),wt.setOptional(O,le,"batchingColorTexture"),le._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",le._colorsTexture,Ce));let Ri=pe.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&ve.update(le,pe,Nn),(rr||Ye.receiveShadow!==le.receiveShadow)&&(Ye.receiveShadow=le.receiveShadow,wt.setValue(O,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&J.environment!==null&&(Tn.envMapIntensity.value=J.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=KM()),rr){if(wt.setValue(O,"toneMappingExposure",C.toneMappingExposure),Ye.needsLights&&N_(Tn,Vr),ze&&ae.fog===!0&&Ne.refreshFogUniforms(Tn,ze),Ne.refreshMaterialUniforms(Tn,ae,ee,re,M.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Xt=y,yn=0;for(let vs of M.state.lightProbeGridArray)vs.texture!==null&&(Xt.textures[yn]=vs.texture,Xt.min[yn]=vs.boundingBox.min,Xt.max[yn]=vs.boundingBox.max,Xt.resolution[yn]=vs.resolution,yn++);for(let vs in Xt)Xt[vs].length=yn;Tn.probesSH.value=Xt.textures,Tn.probesMin.value=Xt.min,Tn.probesMax.value=Xt.max,Tn.probesResolution.value=Xt.resolution}Na.upload(O,Pm(Ye),Tn,Ce)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Na.upload(O,Pm(Ye),Tn,Ce),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&wt.setValue(O,"center",le.center),wt.setValue(O,"modelViewMatrix",le.modelViewMatrix),wt.setValue(O,"normalMatrix",le.normalMatrix),wt.setValue(O,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){let Xt=ae.uniformsGroups;for(let yn=0,vs=Xt.length;yn<vs;yn++){let Dm=Xt[yn];je.update(Dm,Nn),je.bind(Dm,Nn)}}return Nn}function N_(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.sunLights.needsUpdate=J,A.sunLightShadows.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function D_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,J,pe){let ae=Te.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=J,Te.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:pe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){let pe=Te.get(A);pe.__webglFramebuffer=J,pe.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(A,J=0,pe=0){G=A,R=J,P=pe;let ae=null,le=!1,ze=!1;if(A){let ke=Te.get(A);if(ke.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,ke.__webglFramebuffer),Z.copy(A.viewport),ie.copy(A.scissor),K=A.scissorTest,de.viewport(Z),de.scissor(ie),de.setScissorTest(K),D=-1;return}else if(ke.__webglFramebuffer===void 0)Ce.setupRenderTarget(A);else if(ke.__hasExternalTextures)Ce.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let at=A.depthTexture;if(ke.__boundDepthTexture!==at){if(at!==null&&Te.has(at)&&(A.width!==at.image.width||A.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let Ke=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[J])?ae=Ke[J][pe]:ae=Ke[J],le=!0):A.samples>0&&Ce.useMultisampledRTT(A)===!1?ae=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?ae=Ke[pe]:ae=Ke,Z.copy(A.viewport),ie.copy(A.scissor),K=A.scissorTest}else Z.copy(te).multiplyScalar(ee).floor(),ie.copy(Se).multiplyScalar(ee).floor(),K=ce;if(pe!==0&&(ae=k),de.bindFramebuffer(O.FRAMEBUFFER,ae)&&de.drawBuffers(A,ae),de.viewport(Z),de.scissor(ie),de.setScissorTest(K),le){let ke=Te.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+J,ke.__webglTexture,pe)}else if(ze){let ke=J;for(let We=0;We<A.textures.length;We++){let Ke=Te.get(A.textures[We]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+We,Ke.__webglTexture,pe,ke)}}else if(A!==null&&pe!==0){let ke=Te.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,pe)}D=-1};function Nm(A){let J=Te.get(A);return(J.__readFormat!==A.format||J.__readType!==A.type)&&(J.__readFormat=A.format,J.__readType=A.type,J.__formatReadable=Ae.textureFormatReadable(A.format),J.__typeReadable=Ae.textureTypeReadable(A.type)),J}this.readRenderTargetPixels=function(A,J,pe,ae,le,ze,Xe,ke=0){if(!(A&&A.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(We=We[Xe],Array.isArray(We)&&(We=We[0])),We){de.bindFramebuffer(O.FRAMEBUFFER,We);try{let Ke=A.textures[ke],at=Ke.format,bt=Ke.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let qe=Nm(Ke);if(qe.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-ae&&pe>=0&&pe<=A.height-le&&O.readPixels(J,pe,ae,le,Pe.convert(at),Pe.convert(bt),ze)}finally{let Ke=G!==null?Te.get(G).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,J,pe,ae,le,ze,Xe,ke=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(We=We[Xe],Array.isArray(We)&&(We=We[0])),We)if(J>=0&&J<=A.width-ae&&pe>=0&&pe<=A.height-le){de.bindFramebuffer(O.FRAMEBUFFER,We);let Ke=A.textures[ke],at=Ke.format,bt=Ke.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let qe=Nm(Ke);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.bufferData(O.PIXEL_PACK_BUFFER,ze.byteLength,O.STREAM_READ),O.readPixels(J,pe,ae,le,Pe.convert(at),Pe.convert(bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let an=G!==null?Te.get(G).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,an);let Ht=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await pg(O,Ht,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ze),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(St),O.deleteSync(Ht),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,pe=0){let ae=Math.pow(2,-pe),le=Math.floor(A.image.width*ae),ze=Math.floor(A.image.height*ae),Xe=J!==null?J.x:0,ke=J!==null?J.y:0;Ce.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,pe,0,0,Xe,ke,le,ze),de.unbindTexture()},this.copyTextureToTexture=function(A,J,pe=null,ae=null,le=0,ze=0){let Xe,ke,We,Ke,at,bt,qe,St,an,Ht=A.isCompressedTexture?A.mipmaps[ze]:A.image;if(pe!==null)Xe=pe.max.x-pe.min.x,ke=pe.max.y-pe.min.y,We=pe.isBox3?pe.max.z-pe.min.z:1,Ke=pe.min.x,at=pe.min.y,bt=pe.isBox3?pe.min.z:0;else{let wt=Math.pow(2,-le);Xe=Math.floor(Ht.width*wt),ke=Math.floor(Ht.height*wt),A.isDataArrayTexture?We=Ht.depth:A.isData3DTexture?We=Math.floor(Ht.depth*wt):We=1,Ke=0,at=0,bt=0}ae!==null?(qe=ae.x,St=ae.y,an=ae.z):(qe=0,St=0,an=0);let zt=Pe.convert(J.format),Ln=Pe.convert(J.type),Ye;J.isData3DTexture?(Ce.setTexture3D(J,0),Ye=O.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ce.setTexture2DArray(J,0),Ye=O.TEXTURE_2D_ARRAY):(Ce.setTexture2D(J,0),Ye=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment);let Hn=de.getParameter(O.UNPACK_ROW_LENGTH),Et=de.getParameter(O.UNPACK_IMAGE_HEIGHT),Gr=de.getParameter(O.UNPACK_SKIP_PIXELS),Nn=de.getParameter(O.UNPACK_SKIP_ROWS),zl=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,Ht.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ht.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),de.pixelStorei(O.UNPACK_SKIP_ROWS,at),de.pixelStorei(O.UNPACK_SKIP_IMAGES,bt);let rr=A.isDataArrayTexture||A.isData3DTexture,Vr=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){let wt=Te.get(A),Tn=Te.get(J),Ri=Te.get(wt.__renderTarget),Xt=Te.get(Tn.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Ri.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let yn=0;yn<We;yn++)rr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,le,bt+yn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(J).__webglTexture,ze,an+yn)),O.blitFramebuffer(Ke,at,Ke+Xe,at+ke,qe,St,qe+Xe,St+ke,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(le!==0||A.isRenderTargetTexture||Te.has(A)){let wt=Te.get(A),Tn=Te.get(J);de.bindFramebuffer(O.READ_FRAMEBUFFER,T),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let Ri=0;Ri<We;Ri++)rr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,le,bt+Ri):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,le),Vr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tn.__webglTexture,ze,an+Ri):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tn.__webglTexture,ze),le!==0?O.blitFramebuffer(Ke,at,Ke+Xe,at+ke,qe,St,qe+Xe,St+ke,O.COLOR_BUFFER_BIT,O.NEAREST):Vr?O.copyTexSubImage3D(Ye,ze,qe,St,an+Ri,Ke,at,Xe,ke):O.copyTexSubImage2D(Ye,ze,qe,St,Ke,at,Xe,ke);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vr?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ye,ze,qe,St,an,Xe,ke,We,zt,Ln,Ht.data):J.isCompressedArrayTexture?O.compressedTexSubImage3D(Ye,ze,qe,St,an,Xe,ke,We,zt,Ht.data):O.texSubImage3D(Ye,ze,qe,St,an,Xe,ke,We,zt,Ln,Ht):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ze,qe,St,Xe,ke,zt,Ln,Ht.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ze,qe,St,Ht.width,Ht.height,zt,Ht.data):O.texSubImage2D(O.TEXTURE_2D,ze,qe,St,Xe,ke,zt,Ln,Ht);de.pixelStorei(O.UNPACK_ROW_LENGTH,Hn),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Gr),de.pixelStorei(O.UNPACK_SKIP_ROWS,Nn),de.pixelStorei(O.UNPACK_SKIP_IMAGES,zl),ze===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&O.generateMipmap(Ye),de.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ce.setTextureCube(A,0):A.isData3DTexture?Ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ce.setTexture2DArray(A,0):Ce.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){R=0,P=0,G=null,de.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function ip(i,e){if(e===Ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Pa||e===sl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Pa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Vh(i){let e=new Map,t=new Map,n=i.clone();return ix(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ix(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ix(i.children[n],e.children[n],t)}var Wh=class extends ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new up(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new Xh(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xh(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ks.extractUrlBase(e);o=ks.resolveURL(l,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ma(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===cx){try{o[mt.KHR_BINARY_GLTF]=new Tp(e)}catch(h){s&&s(h);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Lp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case mt.KHR_MATERIALS_UNLIT:o[h]=new cp;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ep(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[h]=new Ap;break;case mt.KHR_MESH_QUANTIZATION:o[h]=new Rp;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ZM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ap=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Oe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Vn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ui(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new uo(u),l.distance=h;break;case"spot":l=new Kc(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),os(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},cp=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}},lp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},up=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}},hp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},fp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},dp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},pp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},mp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},gp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],Vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(s)}},yp=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Sp=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Mp=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Xh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},wp=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==wi.TRIANGLES&&l.mode!==wi.TRIANGLE_STRIP&&l.mode!==wi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let v=new nt,m=new Y,g=new tn,_=new Y(1,1,1),b=new Xn(p.geometry,p.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,S),c.SCALE&&_.fromBufferAttribute(c.SCALE,S),b.setMatrixAt(S,v.compose(m,g,_));let y=null;for(let S in c)if(S==="_COLOR_0"){let M=c[S];b.instanceColor=new Ps(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let x=b.geometry;y=new yt,y.name=x.name;for(let w in x.attributes)y.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)y.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)y.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),b.geometry=y}let M=c[S];y.setAttribute(S,new Ps(M.array,M.itemSize,M.normalized))}Rt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},cx="glTF",ll=12,sx={JSON:1313821514,BIN:5130562},Tp=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ll),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ll,r=new DataView(e,ll),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===sx.JSON){let l=new Uint8Array(e,ll+o,a);this.content=n.decode(l)}else if(c===sx.BIN){let l=ll+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ep=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Ip[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Ip[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Fa[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let v=d.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}h(d)},a,l,Vn,f)})})}},Ap=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Rp=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},qh=class extends es{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*l,v=p-l,m=-2*d+3*f,g=d-f,_=1-m,b=g-f+h;for(let y=0;y!==a;y++){let S=o[v+y+a],M=o[v+y+c]*u,x=o[p+y+a],w=o[p+y]*u;r[y]=_*S+b*M+m*x+g*w}return r}},JM=new tn,Cp=class extends qh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return JM.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rx={9728:nn,9729:Yt,9984:$u,9985:Ca,9986:xo,9987:$n},ox={33071:bi,33648:ua,10497:Ni},sp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ip={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jM={CUBICSPLINE:void 0,LINEAR:$r,STEP:jr},rp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $M(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new oo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ns})),i.DefaultMaterial}function vo(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function QM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ew(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tw(i){let e,t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+op(t.attributes):e=i.indices+":"+op(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+op(i.targets[n]);return e}function op(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Pp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iw=new nt,Lp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ZM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new qc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Zc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ma(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return vo(r,a,s),os(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=sp[s.type],a=Fa[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=sp[s.type],l=Fa[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,m;if(d&&d!==h){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,b=t.cache.get(_);b||(v=new l(a,g*d,s.count*d/u),b=new Is(v,d/u),t.cache.add(_,b)),m=new ji(b,c,f%d/u,p)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),m=new Vt(v,c,p);if(s.sparse!==void 0){let g=sp.SCALAR,_=Fa[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,S=new _(o[1],b,s.sparse.count*g),M=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=S.length;x<w;x++){let F=S[x];if(m.setX(F,M[x*c]),c>=2&&m.setY(F,M[x*c+1]),c>=3&&m.setZ(F,M[x*c+2]),c>=4&&m.setW(F,M[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=rx[f.magFilter]||Yt,u.minFilter=rx[f.minFilter]||$n,u.wrapS=ox[f.wrapS]||Ni,u.wrapT=ox[f.wrapT]||Ni,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let g=new hn(m);g.needsUpdate=!0,d(g)}),t.load(ks.resolveURL(f,r.path),v,void 0,p)})})}let h=u.then(function(f){return l===!0&&a.revokeObjectURL(c),os(f,o),f.userData.mimeType=o.mimeType||nw(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new pr,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _a,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return oo}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[mt.KHR_MATERIALS_UNLIT]){let h=s[mt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Vn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,en)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let u=r.alphaMode||rp.OPAQUE;if(u===rp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===rp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let h=r.emissiveFactor;a.emissive=new Oe().setRGB(h[0],h[1],h[2],Vn)}return r.emissiveTexture!==void 0&&o!==Bt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,en)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),os(h,r),t.associations.set(h,{materials:e}),r.extensions&&vo(s,h,r),h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ax(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=tw(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ax(new yt,l,t),l.mode===wi.TRIANGLE_STRIP?f=f.then(d=>ip(d,sl)):l.mode===wi.TRIANGLE_FAN&&(f=f.then(d=>ip(d,Pa))),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?$M(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let v=u[d],m=o[d],g,_=l[d];if(m.mode===wi.TRIANGLES||m.mode===wi.TRIANGLE_STRIP||m.mode===wi.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&y?new Ec(v,_):new gt(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===wi.LINES)g=new Rc(v,_);else if(m.mode===wi.LINE_STRIP)g=new to(v,_);else if(m.mode===wi.LINE_LOOP)g=new Cc(v,_);else if(m.mode===wi.POINTS)g=new no(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&ew(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),os(g,r),m.extensions&&vo(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&vo(s,h[0],r),h[0];let f=new Dt;r.extensions&&vo(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(Vs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Bs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new nt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ac(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],v=h[3],m=h[4],g=[];for(let b=0,y=f.length;b<y;b++){let S=f[b],M=d[b],x=p[b],w=v[b],F=m[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,M,x,w,F);if(C)for(let B=0;B<C.length;B++)g.push(C[B])}let _=new ao(r,void 0,g);return os(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,iw)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new Y().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new xa:l.length>1?u=new Dt:l.length===1?u=l[0]:u=new Rt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),os(u,r),r.extensions&&vo(n,u,r),r.matrix!==void 0){let h=new nt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Dt;n.name&&(r.name=s.createUniqueName(n.name)),os(r,n),n.extensions&&vo(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(Vh(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof En||f instanceof hn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}vr[r.path]===vr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(vr[r.path]){case vr.weights:u=Us;break;case vr.rotation:u=Fs;break;case vr.translation:case vr.scale:u=xr;break;default:n.itemSize===1?u=Us:u=xr;break}let h=s.interpolation!==void 0?jM[s.interpolation]:$r,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let v=new u(c[d]+"."+vr[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Pp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fs?Cp:qh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sw(i,e,t){let n=e.attributes,s=new Wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new Y(c[0],c[1],c[2]),new Y(l[0],l[1],l[2])),a.normalized){let u=Pp(Fa[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new Y,c=new Y;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=Pp(Fa[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Zn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ax(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Ip[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==Vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),os(i,e),sw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?QM(i,e.targets,t):i})}var bn=Y,br=tn,Jh=nt,{clamp:lx,smoothstep:Ti}=Vs,rw=Math.PI*2,ow=["reed","hunter","shell"],fx=new Map,aw={reed:{ReedHide:4748901,ReedSaddle:2440772,ReedScale:8562315,ReedCopper:14185791,ReedHorn:7362636,ReedBelly:12893845},hunter:{HunterHide:11095870,HunterScute:4267812,HunterHorn:14786907,HunterBelly:15053697},shell:{ReedHide:9074760,ReedSaddle:6508612,ReedScale:11112792,ReedCopper:13996105,ReedHorn:4929576,ReedBelly:14536857}};function cw(i,e){let t=i.material,n=aw[e][t.name];if(n===void 0)return;t.color.setHex(n),t.roughness=.64;let s=i.geometry.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){let a=s.getX(o),c=s.getY(o),l=s.getZ(o),u=Math.sin(.34*a+.21*c+.42*Math.sin(l*.58)),h=Math.sin(2.4*c-a*1.13+.79*l),f=.86+.1*u+.075*h+.16*Ti(c,9,49);r[3*o]=f,r[3*o+1]=f,r[3*o+2]=f+.025}i.geometry.setAttribute("color",new Vt(r,3)),t.vertexColors=!0}var Yh;async function dx(){if(!Yh){let i=new Wh;Yh=Promise.all(ow.map(async e=>{let t=await i.loadAsync("./assets/"+e+".glb");t.scene.traverse(n=>{n.isMesh&&cw(n,e)}),fx.set(e,t)})).catch(e=>{throw Yh=null,e})}await Yh}var Np=[],lw=new Bt({vertexColors:!0,side:Ct});function uw(i){if(Np[i])return Np[i];let e=new yt,t=[],n=[],s=[],r=32,o=12,a=new Oe;for(let c=0;c<=r;c++)for(let l=0;l<o;l++){let u=c/r,h=rw*l/o,f=Math.cos(h),d=Math.sin(h),p=Math.sin(Math.PI*u),v=Math.abs(f),m=u-.07*v,g=Math.hypot((u-.68)*9,v*1.38),_,b,y,S,M;if(i===0?(S=57,_=1.8-u+3.15*Ti(u,.73,.89),_*=1-Ti(u,.93,1),b=.89*_,y=16.8*u*u-6*p,M=u>.94?14221309:u>.83||.51<u&&u<.59?4194296:u>.76?16757829:Math.cos(u*59)>.4?606039:829108):(S=i===1?48:44,_=i===1?(5.5+3*u)*p:1.3*(1-u)+5.1*Math.pow(Math.sin(Math.PI*Ti(u,.3,1)),.75),b=1.25*p,y=(i===1?2.2*p:5.3*u*u-2*p)+.34*_*f*f,M=g<.48||v>.97||u>.94?6619122:g<.96||u<.17||m>.32&&m<.39?1188940:g<1.12||m>.79?16772251:i===1?15964704:16729942),t.push(S*u,(_+.035)*f,y+(b+.035)*d),a.setHex(M).multiplyScalar(.89+.22*d+.19*v),n.push(a.r,a.g,a.b),c>0){let x=(c-1)*o+l,w=(c-1)*o+(l+1)%o;s.push(x,w,w+o,x,w+o,x+o)}}return e.setAttribute("position",new $e(t,3)),e.setAttribute("color",new $e(n,3)),e.setIndex(s),Np[i]=e,e}var hl=new bn(0,1,0),ux=new bn(1,0,0),hx=new bn(-1,0,0),ul=new bn(0,0,1),Oa=new bn,Kh=new bn,Zh=new bn,hw=new Jh;function fl(i,e,t,n=!1){return Oa.copy(e).normalize(),n?(Kh.crossVectors(t,Oa).normalize(),Zh.crossVectors(Oa,Kh)):(Zh.crossVectors(Oa,t).normalize(),Kh.crossVectors(Zh,Oa)),i.setFromRotationMatrix(hw.makeBasis(Oa,Kh,Zh))}function fw(i,e){let t=["Head","Chest","Tip"].map((c,l)=>{let u=new Xn(uw(l),lw,[2,8,9][l]);return u.instanceMatrix.setUsage(Gs),u.frustumCulled=!1,u.visible=!1,i[c].add(u),{batch:u,mount:e[c]}}),n=new bn,s=new bn,r=new bn,o=new br,a=new Jh;return(c,l,u)=>{for(let h=0;h<3;h++){let{batch:f,mount:d}=t[h],p=Ti(c,h,h+1);if(f.visible=p>.005,!!f.visible){for(let v=0;v<f.count;v++){let m=v%2?1:-1,g=Math.sin(l*4.2+.4*v),_=1;if(h===0)n.set(60.2,68.8,6.1*m),s.set(-.055-.07*g,1+.26*u,m*(.96+.08*g)),fl(o,s,hx,!0);else if(h===1){let b=Math.floor(v*.5),y=.12+.35*b+.052*g+.11*u;_=1-.045*b,n.set(20-1.8*b,52.2+2*b,10.7*m),s.set(.047,Math.sin(y),m*Math.cos(y)),fl(o,s,hl)}else{let b=v-4,y=b*(.265+.013*g+.016*u);n.set(-106+.6*Math.abs(b),36,b*.11),_=1-.05*Math.abs(b),s.set(-.39-.067*g,Math.cos(y),Math.sin(y)),fl(o,s,hx,!0)}n.sub(d.position).applyQuaternion(d.inverse),o.premultiply(d.inverse),r.set(_*(1+.13*u),1,1).multiplyScalar(p),f.setMatrixAt(v,a.compose(n,o,r))}f.instanceMatrix.needsUpdate=!0}}}}function dw(i){let e={},t={},n=[];return i.updateMatrixWorld(!0),i.traverse(s=>{if(s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1),!s.isBone)return;let r=s.getWorldQuaternion(new br),o=s.getWorldPosition(new bn);e[s.name]=s,t[s.name]={position:o,rotation:r,inverse:r.clone().invert()},n.push({part:s,p:s.position.clone(),q:s.quaternion.clone(),s:s.scale.clone()})}),{bones:e,bind:t,animated:n}}function pw(i,e,t){let n=new Jc(i),s={};for(let a of e){let c=a.name.replace(/^(Reed12|Shell07|Hunter06)/i,"").toLowerCase();s[c]=n.clipAction(a)}let r,o;return(a,c)=>{for(let u of t)u.part.position.copy(u.p),u.part.quaternion.copy(u.q),u.part.scale.copy(u.s);let l=s[c]||c==="feed"&&s.bite||c==="bite"&&s.feed||s.idle;if(l){if(r!==l){let u=f=>f==="walk"||f==="run",h=r&&u(o)&&u(c)?r.time/r.getClip().duration:0;l.reset().setEffectiveWeight(1).play(),l.time=h*l.getClip().duration,r&&l.crossFadeFrom(r,c==="bite"?.075:.15,!1),r=l,o=c}l.timeScale=c==="run"?2.5:c==="walk"?1.88:1,n.update(a);for(let u of t)u.p.copy(u.part.position),u.q.copy(u.part.quaternion),u.s.copy(u.part.scale)}}}function mw(i,e,t){let n=fw(e,t),s=["L","R"].map((_,b)=>{let y=b?-1:1,S=new bn(-32,-2.3,y*47),M=S.clone().normalize().add(new bn(-68,46.1,y*20).normalize()),x=fl(new br,M,S).invert();return{sign:y,from:x,sail:e["Sail"+_],gill:e["Gill"+_],horn:e["Ram"+_],shield:e["Shield"+_],fan:e["Fan"+_]}}),r=["Fl","Fr","Hl","Hr"].map((_,b)=>{let y=["Upper","Lower","Hock","Foot"].map(M=>e[_+M]),S=y.map((M,x)=>x===3?new bn(10,-1,0).normalize():t[y[x+1].name].position.clone().sub(t[M.name].position).normalize());return{chain:y,axes:S,sign:b%2===0?1:-1,front:b<2,web:e["Web"+_]}}),o=[e.PlateHip,e.PlateBack,e.PlateChest],a=[e.Tail1,e.Tail2,e.Tail3,e.Tip],c=new bn,l=new bn,u=new br,h=new br,f=new br,d=new br,p=new br,v=new bn;function m(_,b,y){v.copy(b).applyQuaternion(t[_.name].inverse),_.quaternion.multiply(f.setFromAxisAngle(v,y))}function g(_,b,y,S,M,x){let{chain:w,axes:F,front:C,sign:B}=_;u.copy(t[w[0].parent.name].rotation);let I=M+(B>0?0:Math.PI)+(C?0:Math.PI+.4),k=Math.cos(I),T=Math.sin(I),N=1-Ti(x,.26,.52),R=Ti(x,.53,.8);function P(G,D,H,Z,ie=0){c.set(D,H,Z*B).normalize();let K=w[G];h.setFromUnitVectors(F[G],c).multiply(t[K.name].rotation),ie&&h.premultiply(p.setFromAxisAngle(c,ie*B)),f.copy(u).invert().multiply(h),K.quaternion.slerp(f,b),u.copy(h)}S?C?(P(0,-.24+.32*N+.43*R,-.69,.47),P(1,.91,-.23-.26*R,.16),P(2,-.52+.54*R+.39*N,-.81,.08),P(3,.85,-.51+.36*R,.14)):(P(0,.71-.96*N,-.74,.58),P(1,-.96,-.17-.18*N,.11),P(2,.51-.94*N,-.85,.11),P(3,.42-.86*N,-.71,.18)):y?C?(P(0,-.64,-.64,.44),P(1,.96,-.17,-.2),P(2,-.68,-.73,.04),P(3,.62,-.79,.04)):(P(0,-.17,-.87,.47),P(1,-.98,-.1,-.15),P(2,-.89,-.46,-.04),P(3,-.55,-.83,.04)):C?(P(0,-.32+.34*k,-.63-.05*T,.69+.24*T),P(1,.75+.36*k,-.29-.19*T,.36-.22*k+.44*T),P(2,-.28+.67*k,-.7-.2*T+.14*k,.43+.35*T),P(3,.59+.4*k,-.52-.18*T,.5+.35*T,.17-.38*T)):(P(0,.16+.34*k,-.5+.08*T,.83+.11*T),P(1,-.88+.33*k,-.2-.11*T,.17+.255*T),P(2,-.53+.58*k,-.52-.08*T,.42+.19*T),P(3,-.86+.54*k,-.7-.08*T,.62+.32*T,.17-.38*T))}return(_,b,y,S)=>{let{legs:M,fins:x,wings:w,armor:F,star:C}=_,{swim:B,glide:I,sing:k}=b,T=b.jump*(1-Ti(S,.78,1)),N=Math.max(B,I,T),R=I>B&&I>=T,P=T>=B&&T>=I&&T>.005,G=y*7.1,D=Math.sin(y*3.7),H=Math.sin(y*4.4),Z=Math.sin(y*14.26+.85*H),ie=1+.105*M,K=Ti(S,.07,.36)*(1-Ti(S,.56,.92));for(let U of s){let z=U.sign,W=.018+.315*x;U.gill.scale.setScalar(W+B*(.98-.78*W)),m(U.gill,ux,z*(.04*D+.11*B+.08*k)),U.horn.scale.setScalar(.012+.33*F),U.shield.scale.setScalar(.014+.33*F),U.fan.scale.setScalar((1+.077*x)*(1-.17*I)),m(U.fan,hl,z*(.29*k+.055*k*Z-.18*I)),m(U.fan,ul,.13*k+.035*D);let re=.016+.334*w,ee=Math.max(I,B*.88,T*K*.83),ge=re+B*.17*(1-re);if(ge+=(1.78+.115*w-ge)*I,U.sail.scale.setScalar(ge*(1+.1*T*K)),ee>.001){let Be=.23+.084*Math.sin(y*3.2+.37*z)+.16*T;c.set(-.4-.31*B,Be,z),l.set(1,.1+.035*D,0),fl(f,c,l).multiply(U.from);let te=t[U.sail.name];d.copy(te.inverse).multiply(f).multiply(te.rotation),f.identity().slerp(d,ee),U.sail.quaternion.multiply(f)}}for(let U of o)U.scale.set(1+.05*F,1+.255*F,1+.08*F);for(let U of r){let[z,,,W]=U.chain;z.scale.setScalar(ie),W.scale.set(1+.077*x+.22*B,1+.078*M+.12*B,1),U.web.scale.setScalar(.014+.325*x+B*(1-.295*x)),N>.005&&g(U,N,R,P,G,S)}e.Tip.scale.set(1+.19*x+.5*B*x,1+.043*x+.048*C,1+.22*x);for(let U=0;U<a.length;U++){let z=G-.76*(U+1);m(a[U],hl,(.12+.052*U)*B*Math.sin(z)+.05*I*Math.sin(y*3-.63*U)),m(a[U],ul,(U===0?-.14:-.023)*N+.02*D*N)}m(e.Tip,ux,.14*B*x*Math.cos(G-2.4)),m(e.Pelvis,hl,.079*B*Math.sin(G)),m(e.Spine,hl,-.104*B*Math.sin(G)),m(e.Neck,ul,k*(.22+.045*H)-.14*N),m(e.Head,ul,k*(.13+.019*Z)+.063*N),m(e.Jaw,ul,k*(-.24-.113*Z)-.025*B),n(C,y,k)}}function gw(i,e,t){let n=i==="hunter",s=i==="shell",r=n?12.9:s?10.1:14.35,o=n?4.6:s?4.8:5.35,a=n?3.4:3.15;return Object.values(e).filter(c=>/Foot$|_toes$/.test(c.name)).map(c=>{let l=[[-3.5,.14,0],[2,0,0],[r,.08,0],[r-2.55,.11,o],[r-2.55,.11,-o],[r*.54,.02,o*.92],[r*.54,.02,-o*.92]];return{bone:c,points:l.map(([u,h,f])=>new bn(u,h-a,f).applyQuaternion(t[c.name].inverse))}})}function Ws(i="reed"){let e=fx.get(i);if(!e)throw new Error("Call loadAnimals() before creating a "+i);let t=Vh(e.scene),{bones:n,bind:s,animated:r}=dw(t),o=pw(t,e.animations,r),a=i==="reed"?mw(t,n,s):null,c=new Dt,l=new Dt;c.add(l),l.add(t);let u=2.5/{reed:197.83,hunter:222,shell:156}[i];l.rotation.y=-Math.PI/2,l.scale.setScalar(u);let h=gw(i,n,s),f=new Jh,d=new Jh,p={legs:0,fins:0,wings:0,armor:0,star:0},v={swim:0,glide:0,sing:0,jump:0},m=0,g="",_=0;function b(y,S="idle",M={},x){let w=lx(Number.isFinite(y)?y:0,0,.12);m+=w;let F=Number.isFinite(x)?x:m,C=!g;_=S===g?_+w:0,g=S;let B=C?1:-Math.expm1(-w*4.2),I=C?1:-Math.expm1(-w*15);for(let T in p){let N=lx(Number(M?.[T])||0,0,3);p[T]+=(N-p[T])*B}for(let T in v)v[T]+=(+(S===T)-v[T])*I;o(w,S),a&&a(p,v,F,S==="jump"?_:1),t.position.y=0,l.updateMatrixWorld(!0),d.copy(t.matrixWorld).invert();let k=1/0;for(let{bone:T,points:N}of h){f.multiplyMatrices(d,T.matrixWorld);let R=f.elements;for(let P of N)k=Math.min(k,R[1]*P.x+R[5]*P.y+R[9]*P.z+R[13])}if(Number.isFinite(k)){let T=Math.max(v.swim,v.glide,v.jump*(1-Ti(_,.77,1))),N=Math.max(0,k+1.1)*Ti(k,.1,4),R=.36-k+(S==="run"?N:0),P=a?43*.105*p.legs:0;t.position.y=Math.max(R,Vs.lerp(R,P,T))}}return{root:c,update:b}}var Sr=Math.PI,Jt=Sr*2,{sin:xt,cos:Ut,abs:as,hypot:dl,floor:Xs,min:ml,max:So,sqrt:xw,atan2:Op}=Math,Ba=i=>So(0,ml(1,i)),pl=(i,e,t)=>i+(e-i)*t;function Rn(i,e,t){let n=Ba((t-i)/(e-i));return n*n*(3-2*n)}var Dp=(i,e,t)=>Math.exp(-(i*i+e*e)/(t*t));function cs(i,e){let t=Math.imul(i,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/4294967296}function gl(i,e){let t=Xs(i),n=Xs(e),s=Rn(0,1,i-t),r=Rn(0,1,e-n);return pl(pl(cs(t,n),cs(t+1,n),s),pl(cs(t,n+1),cs(t+1,n+1),s),r)}function bo(i,e){let t=as(i+1.14*xt(e*.21)+.33*Ut(e*.62)),n=as(e-1.12*xt(i*.28)+.52*Ut(i*.48)),s=as(e+.66*(as(i)-24))+So(0,23-as(i));return ml(n,t,s,as(dl(i,e)-13.7)*1.45)}function _w(i,e,t){if(t<=9)return-3*(1-Rn(1,9,t));let n=gl(.073*i,.073*e)-.46,s=gl(.24*i,.24*e)-.5,r=1.48+.93*xt(i*.114+.48*Ut(e*.19))*xt(e*.168)+.82*Ut(.22*e+.108*i)+1.82*n+.44*s,o=Rn(.25,5,bo(i,e)),a=9.8*Dp(as(i)-55,e+19,13.6)+5.2*Dp(i+13,e+57,16)+4.6*Dp(i-28,e-52,12),c=.49+.24*n+.12*s+Rn(12,26,t)*(So(.04,r)*(.57+.49*o)+a),l=70.3+1.36*(1+xt(Op(e,i)*9+n*2));return c*Rn(9,11,t)-(c+3.3)*Rn(l,l+5,t)}var ki=152,qs=Jt/ki,zi=[0,2,4,6,7,8,8.6,9,9.45,10,10.5];for(let i=11;i<=83;i++)zi.push(i);var Fp=zi.map(i=>Float32Array.from({length:ki},(e,t)=>_w(i*Ut(t*qs),i*xt(t*qs),i))),px=1/xt(qs);function Sn(i,e){let t=(Op(e,i)+Jt)%Jt,n=ml(ki-1,Xs(t/qs)),s=(n+1)%ki,r=So(0,(i*xt((n+1)*qs)-e*Ut((n+1)*qs))*px),o=So(0,(e*Ut(n*qs)-i*xt(n*qs))*px),a=r+o;if(a>=83)return-3.3;let c;if(a>=11)c=Xs(a);else for(c=0;a>=zi[c+1];)++c;let l=Fp[c],u=Fp[c+1],h=(a-zi[c])/(zi[c+1]-zi[c]);if(c&&o<=zi[c]*(1-h)){let d=o/zi[c];return l[n]*(1-h-d)+l[s]*d+u[n]*h}let f=r/zi[c+1];return u[n]*f+u[s]*(h-f)+l[s]*(1-h)}var ot=(i,e,t)=>new Y(i,e,t),Up=ot(0,1,0);var Zt=(i,e,t=0)=>ot(i*Ut(e),t,i*xt(e)),ei=(i,e,t=0)=>ot(i,Sn(i,e)+t,e),Mt=(i,e)=>i.clone().add(e),xl=i=>new Oe(i),Bn=(i,e,t)=>xl(i).lerp(xl(e),Ba(t)),ti=class{p=[];c=[];face(e,t,n,s,r=s,o=s){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let a of[s,r,o]){let c=a.isColor?a:xl(a);this.c.push(c.r,c.g,c.b)}}join(e,t){for(let n=0;n<e.length;n++){let s=(n+1)%e.length,[r,o]=e[n],[a,c]=e[s],[l,u]=t[s],[h,f]=t[n];this.face(r,h,a,o,f,c),this.face(h,l,a,f,u,c)}}rod(e,t,n,s,r,o=r,a=7){let c=t.clone().sub(e).normalize(),l=ot(0,0,0).crossVectors(as(c.y)>.91?ot(0,0,1):Up,c).normalize(),u=l.clone().cross(c),h=(v,m,g)=>Array.from({length:a},(_,b)=>{let y=b*Jt/a;return[Mt(v,l.clone().multiplyScalar(m*Ut(y))).addScaledVector(u,m*xt(y)),xl(g).multiplyScalar(.9+.1*Ut(b*7))]}),f=e.distanceTo(t),d=h(e.clone().addScaledVector(c,-ml(.13*f,.31*n)),n,r),p=h(t.clone().addScaledVector(c,ml(.13*f,.31*s)),s,o);this.join(d,p)}tuft(e,t,n,s,r,o,a=7,c=0){let l;for(let u=0;u<=3;u++){let h=[];for(let f=0;f<a;f++){let d=f*Jt/a+.29*u+c,p=!u||u===3?0:.85+.15*xt(4*d+c),v=Mt(e,ot(t*p*Ut(d),n*((u-1.5)*.61+.22*p*xt(3*d)),s*p*xt(d))),m=Bn(r,o,u/3+.13*xt(19*d));h.push([v,m])}if(u===2)this.join(l,h);else if(u)for(let f=0;f<a;f++){let d=(f+1)%a;u===1?this.face(l[f][0],h[d][0],h[f][0],l[f][1],h[d][1],h[f][1]):this.face(l[f][0],h[f][0],l[d][0],l[f][1],h[f][1],l[d][1])}l=h}}blade(e,t,n,s,r,o,a=3){let c=t.clone().cross(Up).normalize(),l=e,u=e;for(let h=1;h<=a;h++){let f=h/a,d=xt(f*Sr),p=e.clone().addScaledVector(t,f).addScaledVector(Up,s*d),v=p.clone().addScaledVector(c,-n*d),m=p.clone().addScaledVector(c,n*d),g=Bn(r,o,(h-1)/a),_=Bn(r,o,f);h>1&&this.face(l,v,u,g,_,g),h<a&&this.face(v,m,u,_,_,g),l=v,u=m}}geometry(){let e=new yt;return e.setAttribute("position",new $e(this.p,3)),e.setAttribute("color",new $e(this.c,3)),e.computeVertexNormals(),e}};function yw(){let i=[],e=[],t=[];for(let s=0;s<zi.length;s++)for(let r=0;r<ki;r++){let o=zi[s],a=r*qs,c=o*Ut(a),l=o*xt(a),u=Fp[s][r];i.push(c,u,l);let h=gl(c*.095,l*.095),f=gl(c*.55,l*.55),d=.45*h+.3*f+.25*cs(r,s),p=Bn(13014112,16772017,d+.13),v=Bn(615794,8510149,Rn(4,9,o)),m=Bn(3305540,10861638,d);m.lerp(Bn(8542521,15048773,d),Rn(19,49,c)*.89),m.lerp(Bn(1589072,3967079,d),Rn(17,39,-c)*.92),m.lerp(Bn(1791054,7186506,d),Rn(16,38,-l)*.88),m.lerp(Bn(5675073,14333257,d),Rn(20,43,l)*.76),m.lerp(Bn(7626833,12629376,d),Rn(5.2,10,u)*.74);let g=1-Rn(.63,2.41,bo(c,l)+.9*(f-.5));m.lerp(Bn(11236161,15386236,d),g*.87);let _=p.clone().lerp(m,Rn(11.2,16.35,o+2*(h-.5)));if(_.lerp(p,Rn(68,74,o+2*d)),_.lerp(v,1-Rn(7,9.35,o)),_.multiplyScalar(.87+.19*f+.14*cs(73*r,s)),e.push(_.r,_.g,_.b),s){let b=(s-1)*ki+r,y=(s-1)*ki+(r+1)%ki;s>1&&t.push(b,y,b+ki),t.push(b+ki,y,y+ki)}}let n=new yt;return n.setAttribute("position",new $e(i,3)),n.setAttribute("color",new $e(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function vw(i,e,t,n){let r=new Uint8Array(262144);for(let f=0;f<256;f++)for(let d=0;d<256;d++){let p=(d+f*256)*4;r[p]=Math.round(Ba((Sn((d+.5)*.625-80,(f+.5)*.625-80)+4)/20)*255),r[p+1]=cs(d,f)*255,r[p+2]=cs(d+34,f+93)*255,r[p+3]=255}let o=new $i(r,256,256);o.wrapS=o.wrapT=Ni,o.minFilter=o.magFilter=Yt,o.needsUpdate=!0;let a={field:{value:o},clock:e,flood:t,night:n},c=`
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
  `,l=new gt(new Qi(1,24,14),new An({side:fn,depthWrite:!1,uniforms:a,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:c+`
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
      }`}));l.frustumCulled=!1,l.renderOrder=-1e3,i.add(l);let u=new Fn(520,520);u.rotateX(-Sr/2);let h=new gt(u,new An({uniforms:a,transparent:!0,side:Ct,vertexShader:`
      uniform float flood;
      varying vec3 pos;
      void main(){
        pos=position+vec3(0.,flood,0.);
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,fragmentShader:c+`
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
      }`}));h.renderOrder=2,h.frustumCulled=!1,i.add(h)}function mx(i){let e=new Dt;e.name="Tidekin island",i.add(e);let t=1517719;function n(q=0,$=1){return t=Math.imul(t,1664525)+1013904223>>>0,pl(q,$,t/4294967296)}let s={value:0},r={value:0},o={value:0};vw(e,s,r,o);let a=new Jn({vertexColors:!0,side:Ct}),c=new Bt({vertexColors:!0,side:Ct}),l=new ti,u=new ti,h=new ti,f=new ti,d=new ti;function p(q,$=a){let j=q instanceof ti?q.geometry():q,oe=new gt(j,$);return oe.receiveShadow=!0,e.add(oe),oe}let v=yw(),m=[],g=v.attributes.position;for(let q=0;q<g.count;q++)m.push(g.getX(q)*.155,g.getZ(q)*.155);v.setAttribute("uv",new $e(m,2));let _=new Uint8Array(16384*4);for(let q=0;q<16384;q++){let $=q%128,j=Xs(q/128),oe=193+Xs(30*cs($,j)+31*gl(.15*$,.15*j));_.set([oe,oe,oe,255],4*q)}let b=new $i(_,128,128);b.wrapS=b.wrapT=Ni,b.generateMipmaps=!0,b.magFilter=Yt,b.minFilter=$n,b.needsUpdate=!0;let y=a.clone();y.map=b,p(v,y);function S(q,$,j=0,oe=!1){if(!$.length)return;let ne=a.clone();j&&(ne.customProgramCacheKey=()=>"breeze"+j,ne.onBeforeCompile=Me=>{Me.uniforms.breeze=s,Me.vertexShader=`uniform float breeze;
`+Me.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 root=instanceMatrix[3].xyz;
          float arc=sin(breeze*1.58+root.x*.44+root.z*.37)+.35*sin(breeze*3.06+root.z);
          transformed.x+=arc*max(0.,position.y)*WAVE;
          transformed.z+=arc*max(0.,position.y)*WAVE*.32;
        `.replaceAll("WAVE",j.toFixed(4)))});let O=new Xn(q.geometry(),ne,$.length),be=new Rt;$.forEach(([Me,Ae,de,fe],Te)=>{be.rotation.y=de,be.scale.setScalar(Ae),be.position.copy(Me),be.updateMatrix(),O.setMatrixAt(Te,be.matrix),O.setColorAt(Te,xl(fe))}),O.receiveShadow=!0,O.castShadow=oe,e.add(O)}let M=[],x=[],w=[],F=[[0,17,5],[41,0,5],[-41,0,5],[0,-38,5],[0,38,6],[54,-19,5],[-54,-19,5],[-14,-16,3],[15,-22,3],[0,10,4],[-34,-18,4],[34,18,4]];for(let[q,$]of[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5],[-10,21],[12,27]])F.push([q,$,1.66]);function C(q,$,j){return F.every(([oe,ne,O])=>(q-oe)**2+($-ne)**2>(O+j)**2)&&M.every(([oe,ne,O])=>(q-oe)**2+($-ne)**2>(O+j+.8)**2)}function B(q,$,j,oe=.36){function ne(O,be,Me){let Ae=q+Ut(O)*be,de=$+xt(O)*be*.89;x.push(Ae,Sn(Ae,de)+.04,de),w.push(.018,.034,.021,Me)}for(let O=0;O<8;O++)ne(0,0,oe),ne(O*Sr/4,j,0),ne((O+1)*Sr/4,j,0)}function I(q,$,j){M.push([q,$,j]),B(q,$,j*1.87,.54)}function k(q,$){for(let j=0;j<3;j++){let oe=!1;for(let[ne,O,be]of M){let Me=q-ne,Ae=$-O,de=be+.36,fe=Me*Me+Ae*Ae;if(fe>=de*de)continue;let Te=(de+.005)/(xw(fe)||1);q=ne+(fe?Me*Te:de+.005),$=O+Ae*Te,oe=!0}if(!oe)break}return[q,$]}function T(q,$,j,oe,ne,O,be,Me=1){let de=n(0,Jt),fe;for(let Te=0;Te<5;Te++){let Ce=[],L=[0,.38,.74,.95,1][Te];for(let E=0;E<7;E++){let Q=de+E*Jt/7,Ee=[1.3,.96,.77,.48,.018][Te]*j*(1+Me*.16*Ut(E*3+de)),we=Mt($,Zt(Ee,Q,oe*L+Me*oe*.026*Ut(E*7.97)*L));we.addScaledVector(be,L*L),Ce.push([we,Bn(ne,O,L*.97+.11*xt(E*4+de))])}fe&&q.join(fe,Ce),fe=Ce}}for(let q=0;q<66;q++){let $=q*2.39996,j=n(95,151),oe=Ba((j-95)/60),ne=Bn(7382696,11783893,oe),O=Bn(5279378,11321034,oe);T(d,Zt(j,$,-8),n(6,18),n(15,38)+10*xt(9*$),ne,O,Zt(3,$))}p(d,new Bt({vertexColors:!0,side:Ct,fog:!1}));for(let q=0;q<20;q++){let $=q*2.39996,j=n(7,18),oe=43+j*Ut($),ne=j*xt($),O=n(1.25,3.01);if(!C(oe,ne,O*1.23)||bo(oe,ne)<2.2||dl(oe-45,as(ne)-5.8)<O*1.23+2.75)continue;let be=ei(oe,ne,-1.95),Me=n(5,14);I(oe,ne,O*1.23),T(l,be,O,Me,8404528,16758612,Zt(1.2,$));let Ae=Mt(be,Zt(1.2,$,Me-.5));T(l,Ae,O*.37,n(1,3),16175964,16772546,Zt(.38,$))}function N(q,$,j,oe,ne){let O=ne?0:oe,be=ne?oe:0,Me=ei(q-O,$-be,-1.2),Ae=ei(q+O,$+be,-1.2),de=So(Me.y,Ae.y)+j;I(Me.x,Me.z,1.72),I(Ae.x,Ae.z,1.72);let fe=Ce=>ot(q-O*Ut(Ce),pl(Ce<Sr/2?Me.y:Ae.y,de,xt(Ce)),$-be*Ut(Ce)+.52*xt(Ce)),Te;for(let Ce=0;Ce<=26;Ce++){let L=Sr*Ce/26,E=fe(L),Q=fe(L+.004).sub(fe(L-.004)).normalize(),Ee=ot(0,0,0).crossVectors(Q,ne?ot(1,0,0):ot(0,0,1)).normalize(),we=Ee.clone().cross(Q),Ne=[];for(let De=0;De<10;De++){let ue=De*Jt/10+.31*L,xe=(1.6-.99*xt(L))*(1+.085*xt(ue*4+.73*Ce)+.047*Ut(Ce*3.2)),Re=E.clone().addScaledVector(Ee,xe*Ut(ue)).addScaledVector(we,xe*xt(ue));Ne.push([Re,Bn(ne?8927528:4141860,ne?16368497:9925699,.28+.31*xt(L)+.18*Ut(4*ue)+.11*xt(3.1*Ce))])}if(Te&&u.join(Te,Ne),Te=Ne,Ce>=6&&Ce<=20&&Ce%2===0){u.tuft(E,1.3,.62,1.35,2514234,ne?12375888:9167227,6);let De=E.clone().add(ot(.15,-n(.71,2.58),0));u.rod(E,De,.062,.032,4487484,10672219,4),f.tuft(De,.12,.25,.12,16089916,16772225,5)}}}N(45,0,10.3,5.8,!0),N(0,-46,10.4,5.7,!1);function R(q,$,j,oe){if(!C(q,$,j*1.32))return;I(q,$,j*1.25);let ne=ei(q,$,-.66),O=ne;for(let be=1;be<=5;be++){let Me=Mt(ne,Zt(j*.52,be*1.08,1.68*be*j));u.rod(O,Me,(1.28-be*.146)*j,(1.19-be*.146)*j,3746110,oe?5589073:8537909,8),O=Me}for(let be=0;be<6;be++){let Me=be*2.39996+q,Ae=Mt(ne,Zt(j*1.97,Me));Ae.y=Sn(Ae.x,Ae.z)-.24,u.rod(Mt(ne,ot(0,2.41*j,0)),Ae,.52*j,.11*j,6372909,4932391,5);let de=Mt(ne,Zt(2.06*j,Me,j*(5.69+be*.4))),fe=Mt(ne,Zt(3.17*j,Me+.19,j*(7.11+.48*be)));u.rod(Mt(ne,ot(0,(4.3+be*.5)*j,0)),de,.59*j,.32*j,4400694,6703417,5),u.rod(de,fe,.35*j,.09*j,6703417,9524533,5);let Te=oe?1255769:7611982,Ce=oe?be%2?3648941:6065327:be%2?16744310:16757372;u.tuft(fe,3.06*j,1.97*j,3.06*j,Te,Ce,8,Me),u.tuft(Mt(fe,Zt(j*1.5,Me,1.37*j)),2.22*j,1.34*j,2.05*j,Te,Ce,6,Me);let L=Mt(fe,ot(.14,-n(1.45,3.4)*j,.14));u.rod(fe,L,.053,.022,1461323,7974253,4),f.tuft(L,.15,.35,.15,oe?511743:16740180,oe?12910580:16772502,5)}}for(let[q,$,j]of[[-34,8,1.52],[-39,-9,1.1],[-50,1,1.95],[-44,12,1.36],[-27,-5,1.24]])R(q,$,j,!0);for(let[q,$,j]of[[-9,-29,1.14],[9,-34,1.33],[13,-45,1.64],[-12,-43,1.49],[-5,-55,1.64]])R(q,$,j,!1);for(let q of[-1,1])for(let $=0;$<7;$++){let j=Jt*$/7,oe=q*(54+Ut(j)*6.6),ne=-19+xt(j)*6.6;if(!C(oe,ne,1)||oe*q<52)continue;let O=ei(oe,ne,-1.2),be=n(3.41,5.07);I(oe,ne,.81),T(l,O,1,be,5002583,12824976,Zt(.05,j)),f.tuft(Mt(O,ot(0,be+.13,0)),.26,.61,.26,q>0?16292642:1694437,16777147,5)}for(let q=0;q<8;q++){let $=Jt*q/8+.16,j=Ut($)*11.26,oe=38+xt($)*9.7;if(!C(j,oe,2.02)||as(j)<3)continue;let ne=ei(j,oe,-.32);I(j,oe,2.48),u.rod(Mt(ne,ot(0,-1.86,0)),Mt(ne,ot(0,.31,0)),1.87,1.96,4404005,7294519,12);let O=Op(38-oe,-j);u.rod(ne,Mt(ne,ot(0,3.36,0)),1.85,1.75,8407085,14788185,12);for(let Ae=0;Ae<9;Ae++){let de=Mt(ne,Zt(1.83,O+Sr/9+Ae*Jt/9,-.47));u.rod(de,Mt(de,ot(0,3.93,0)),.1,.086,4927514,7950902,5)}for(let Ae=0;Ae<3;Ae++){let de=2.72-.81*Ae,fe=2.85+Ae*.67,Te=Ae===1?q%2?954760:12208947:11428400;u.rod(Mt(ne,ot(0,fe,0)),Mt(ne,ot(0,fe+.92,0)),de,So(.11,de-1.18),Te,16764519,14)}let be=Mt(ne,Zt(1.81,O,1.37));u.rod(Mt(be,ot(0,-1.31,0)),Mt(be,ot(0,.77,0)),.62,.54,2170660,6895399,8),u.tuft(Mt(be,ot(0,.72,0)),.69,.63,.69,4663082,6567213,8);let Me=Mt(ne,ot(0,4.93,0));u.rod(Me,Mt(Me,ot(0,1.77,0)),.12,.067,5846817,9656375),f.face(Mt(Me,ot(0,1.75,0)),Mt(Me,ot(1.62,1.17,0)),Mt(Me,ot(0,.81,0)),q%2?16740670:3464647),f.tuft(Mt(be,Zt(.71,O,1)),.19,.35,.19,16745776,16772992,6)}function P(q,$,j,oe){let ne=ei(q,$,-.1),O=Mt(ne,ot(.15*j,1.77*j,.07*j));u.rod(ne,O,.098*j,.053*j,1067569,11979073,5);for(let be=0;be<8;be++){let Me=Jt*be/8;h.blade(ne,Zt(j*1.46,Me,.45*j),.29*j,.58*j,870713,8637257),h.blade(O,Zt(j*1.22,Me,.25*j),.28*j,.31*j,oe,16763847),h.blade(O,Zt(j*.83,Me+.39,.59*j),.26*j,.12*j,16756277,oe)}f.tuft(Mt(O,ot(0,.31*j,0)),.31*j,.29*j,.31*j,16750388,16773240,6),B(q,$,j*1.31)}for(let[q,$,j,oe]of[[0,-38,1.49,15880358],[-14,-16,.97,1231037],[15,-22,1.04,16156468]]){for(let ne of[-1,1]){let O=q+ne*3.28,be=$-.92;M.every(([Me,Ae,de])=>dl(O-Me,be-Ae)>de+1.73)&&(I(O,be,.63*j),P(O,be,j,oe))}for(let ne=0;ne<6;ne++){let O=q+(ne%2?1:-1)*n(3.4,6),be=$+n(-3.5,3.5),Me=j*n(.37,.56);M.every(([Ae,de,fe])=>dl(O-Ae,be-de)>fe+Me+1)&&P(O,be,Me,oe)}}let G=new ti,D=new ti,H=new ti,Z=new ti,ie=new ti,K=[],U=[],z=[],W=[],re=[],ee=ot(.52,2.54,.15),ge=ot(.67,4.49,0);G.rod(ot(0,-.41,0),ee,.34,.23,5978152,10775861,6),G.rod(ee,ge,.26,.18,8736811,11897160,6);for(let q=0;q<13;q++){let $=q*2.39996;G.blade(ge,Zt(2.37-.056*q,$,.21*q-1.43),.47,1.01,1199158,q%3?10274886:5290596,5)}D.rod(ot(0,-.5,0),ot(0,4.7,0),.48,.29,5059114,9002298,7);for(let q=0;q<4;q++){let $=q*2.39996;D.tuft(Zt(q===3?0:1.12,$,3.7+q*.69),1.93,1.85,1.92,1461318,q%2?10080086:6798681,6,$)}for(let q=0;q<7;q++){let $=q*2.39996;H.blade(ot(0,-.025,0),Zt(.64-.068*q,$,.23+.084*q),.13,.14,2117680,q%2?12311379:7386961,2)}for(let q=0;q<5;q++){let $=Jt*q/5;Z.blade(ot(0,.28,0),Zt(.25,$,.17),.12,.055,16753214,16774082,2)}Z.rod(ot(0,-.05,0),ot(0,.35,0),.041,.038,1001259,11786050,3),ie.tuft(ot(0,.17,0),.76,.63,.57,4932935,13088659,5);for(let[q,$,j]of[[-7.6,11,1.14],[8.1,12,.89],[-12,4,1],[12,3,1.21],[-8,-9.4,1.29],[7,-10.7,1.12]])C(q,$,.49)&&(I(q,$,.45*j),K.push([ei(q,$),j,n(0,Jt),16777215]));for(let q=0;q<308;q++){let $=n(0,Jt),j=n(19,69),oe=j*Ut($),ne=j*xt($),O=n(.82,1.67);if(!C(oe,ne,1.28*O)||bo(oe,ne)<3.56||cs(Xs(oe/6),Xs(ne/6))<.19)continue;let be=j<29||oe>22||ne>33;I(oe,ne,(be?.53:.67)*O);let Me=oe<-22?8965887:ne<-23?16765865:oe>29?16764799:15990748;if((be?K:U).push([ei(oe,ne),O,n(0,Jt),Me]),K.length+U.length>=134)break}for(let q=0;q<337;q++){let $=n(0,Jt),j=n(10,68),oe=j*Ut($),ne=j*xt($);if(bo(oe,ne)<1.82||!C(oe,ne,.52))continue;let O=n(.45,1.49);for(let be=0;be<4;be++){let Me=oe+n(-.91,.91),Ae=ne+n(-.88,.88),de=Me<-20?9168624:Me>20?16757580:16777215;z.push([ei(Me,Ae),n(.41,.84)*O,n(0,Jt),de]),(be===1||be===2)&&W.push([ei(Me,Ae),n(.74,1.65)*O,$,be===1?16738648:16768375])}}for(let q=0;q<273;q++){let $=n(0,Jt),j=q%3?n(8.1,11.66):n(14,66),oe=j*Ut($),ne=j*xt($);if(bo(oe,ne)<1.42||!C(oe,ne,.3))continue;let O=n(.11,.53);re.push([ei(oe,ne),O,n(0,Jt),q%2?16773835:12762295]),B(oe,ne,O*.94)}for(let q=0;q<580;q++){let $=n(0,Jt),j=q<240?n(11.1,21):n(18,53),oe=Ut($)*j,ne=xt($)*j;if(bo(oe,ne)<1.51||!C(oe,ne,.09))continue;let O=n(.27,.64);for(let be=0;be<3;be++){let Me=oe+n(-.37,.37),Ae=ne+n(-.31,.31);z.push([ei(Me,Ae),O*n(.7,1.26),be*2.4+$,be===1?16770688:11399065])}q%3===1&&W.push([ei(oe,ne),O*1.73,$,16759966])}S(G,K,.019,!0),S(D,U,.009,!0),S(H,z,.14),S(Z,W,.12),S(ie,re),p(l).castShadow=!0,p(u).castShadow=!0,p(h),p(f,c);let Be=new yt;Be.setAttribute("position",new $e(x,3)),Be.setAttribute("color",new $e(w,4)),p(Be,new Bt({side:Ct,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));let te=new ti;for(let q=0;q<13;q++){let $=Zt(n(16,49),n(0,Jt),n(11,21));for(let j of[-1,1]){let oe=Mt($,ot(.62*j,.32,.09));te.face($,oe,Mt($,ot(0,.02,.31)),4478036,16771788,12437170),te.face(oe,Mt($,ot(1.23*j,.21,.13)),Mt(oe,ot(0,0,.17)),16774099)}}let Se=p(te,c),ce=new Float32Array(639);for(let q=0;q<213;q++){let $=n(0,Jt),j=n(11,46),oe=Ut($)*j,ne=xt($)*j;ce.set([oe,Sn(oe,ne)+n(.35,4.7),ne],q*3)}let ye=new yt;ye.setAttribute("position",new Vt(ce,3));let Fe=new Uint8Array(256*4);for(let q=0;q<256;q++){let $=1-Ba(dl(q%16-7.5,Xs(q/16)-7.5)/7.5);Fe.set([255,255,255,255*$*$],q*4)}let Je=new $i(Fe,16,16);Je.magFilter=Yt,Je.needsUpdate=!0;let _e=new no(ye,new pr({map:Je,size:.13,color:16769683,transparent:!0,opacity:.88,depthWrite:!1}));e.add(_e);function he(q,$=0,j=!1){o.value=j?1:0,s.value=q,r.value=3*Ba($),Se.rotation.y=q*.083,Se.position.y=xt(q*.83)*.67,_e.position.set(.68*xt(q*.39),.37*xt(q*.96),.29*Ut(q*.71))}return{group:e,ground:Sn,resolve:k,update:he}}var{sin:Qe,cos:vt,atan2:_l,min:Ys,max:mi,sqrt:bw,hypot:vl,PI:ls,exp:Mo,abs:Sw}=Math,pi=2*ls,Bp=[[-315,-99],[128,156],[399,-94],[-405,80],[-139,-171],[382,110],[130,-180],[-415,-61],[-85,192]],gx=[[161,-72],[-219,135],[-26,-191]],wo=i=>Ys(1,mi(0,i)),jh=i=>wo(i)**2*(3-2*wo(i)),kp=(i,e)=>[e*vt(i),e*Qe(i)],yl=(i,e)=>vl(i.x-e.x,i.y-e.y),zp=1.92;function Hp(i){let e=vl(i.x/572,i.y/237);e>1&&(i.x/=e,i.y/=e)}function $h(i,e,t){return i+(e-i)*t}function Mw(i){let e=i.createElement("canvas"),t=e.width=512,n=e.height=320,s=e.getContext("2d"),r=s.createImageData(t,n);for(let o=0;o<n;o++)for(let a=0;a<t;a++){let c=a*.056,l=o*.071,u=c+.63*Qe(1.52*l+.41*vt(2*c))+.39*Qe(.63*c-.72*l),h=l+.93*vt(.61*c+.54*Qe(l*2))+.41*vt(1.53*c-.36*l),f=Sw(Qe(u*1.63)+vt(h*2.19)+.3*vt(2*u+h)),d=Mo(-f*9)+.18*Mo(-f*2),p=4*(o*t+a);r.data[p]=78,r.data[p+1]=237,r.data[p+2]=231,r.data[p+3]=Ys(255,18+d*146+17*Qe(.65*u-h))}return s.putImageData(r,0,0),e}function xx(i){let e=i.getContext("2d"),t=Mw(i.ownerDocument||document),n={x:-130,y:20,vx:0,vy:0,angle:0},s=[[235,-5],[-270,92],[67,-167]].map(([_e,he])=>({x:_e,y:he,homeX:_e,homeY:he,angle:ls,cool:2,warn:0,dash:0})),r=7362,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=Array.from({length:222},()=>{let _e=pi*o(),he=bw(o());return[vt(_e)*he*617,Qe(_e)*he*273,1+o()*2.5,pi*o()]}),c=[],l=[],u=Bp.map(([_e,he])=>({x:_e,y:he})),h={x:0,y:0},f=0,d=0,p=0,v=0,m=0,g=0,_=0,b=1,y=0,S=!1,M=!1,x=!1,w=!1,F=!1,C=!1,B=0,I=[],k,T,N,R,P,G;function D(){k=i.width||1,T=i.height||1,G=T>k*1.12,R=k*.5,P=T*(G?.458:.466),N=G?Ys(k*.94/548,T*.568/1236):Ys(k*.965/1236,T*.6/554)}function H(_e,he,q,$=1){for(let j=0;j<q;j++){let oe=o()*pi,ne=o()*114+28;c.push({x:_e.x,y:_e.y,vx:ne*vt(oe),vy:ne*Qe(oe),r:(2+o()*3)*$,life:.66+o()*.53,color:he})}}function Z(){for(let _e of s)Object.assign(_e,{x:_e.homeX,y:_e.homeY,warn:0,dash:0,cool:2.36})}function ie(){for(let he=0;he<3;he++){let q=Ys(2,d)*3+he,$=u[q],j=.39*f+he*2.15;$.x=Bp[q][0]+19*vt(j)+6*vt(.8*f-he),$.y=Bp[q][1]+19*Qe(j)+6*Qe(.8*f-he)}let _e=Ys(d,2);h.x=gx[_e][0]+9*vt(.61*f+_e),h.y=gx[_e][1]+9*Qe(.61*f+_e)}function K(_e,he){f+=_e,v=mi(0,v-_e),y=mi(0,y-_e),_=mi(0,_-_e);for(let de=c.length-1;de>=0;de--){let fe=c[de];fe.x+=fe.vx*_e,fe.y+=fe.vy*_e,fe.vx*=Mo(-_e*2.31),fe.vy*=Mo(-_e*2.31),(fe.life-=_e)<=0&&c.splice(de,1)}if(d===3)return;if(m>0){m=mi(0,m-_e),m||(d++,I.length=0,b=1,x=!1,M=!1,l.length=0,v=0,F=!1,Z(),H(n,"#b5ffe8",22,1.2));return}ie();let q=he.x||0,$=-(he.y||0),j=G?$:q,oe=G?-q:$,ne=vl(j,oe);g=mi(0,g-_e),(b>.38||!he.held&&!g&&b>.08)&&(M=!1),S=!!(he.held||g)&&ne>.04&&!M,b=wo(b+_e*(S?-.53:.19)),b||(M=!0);let O=(S?151:79)/mi(1,ne),be=j*O+12*Qe(.011*n.y+.42*f)+5*Qe(.013*n.x+.67*f),Me=oe*O+9*vt(.009*n.x-.47*f);n.vx=$h(n.vx,be,1-Mo(-7.75*_e)),n.vy=$h(n.vy,Me,1-Mo(-7.75*_e)),n.x+=n.vx*_e,n.y+=n.vy*_e,Hp(n);let Ae=_l(n.vy,n.vx)-n.angle;vl(n.vx,n.vy)>7&&(n.angle+=_l(Qe(Ae),vt(Ae))*(1-Mo(-_e*10))),(!l.length||f-l[0].birth>.036)&&(l.unshift({x:n.x,y:n.y,birth:f}),l.length>25&&l.pop()),!(p&1<<d)&&yl(n,h)<39&&(p|=1<<d,b=1,M=!1,x=!0,y=1.92,B++,H(h,"#64caff",24));for(let de=0;de<3;de++){if(I.includes(de))continue;let fe=u[d*3+de];if(!(yl(n,fe)>39)&&(I.push(de),_=.74,b=Ys(1,b+.34),H(fe,"#ffdd77",22),I.length===3)){m=zp,S=!1,g=0,n.vx=0,n.vy=0;return}}for(let de=0;de<=d;de++){let fe=s[de];if(fe.cool-=_e,fe.dash>0)fe.x+=vt(fe.angle)*252*_e,fe.y+=Qe(fe.angle)*252*_e,fe.dash=mi(0,fe.dash-_e);else if(fe.warn>0)fe.warn=mi(0,fe.warn-_e),fe.warn||(fe.dash=.74,fe.cool=4.6);else{let Te=yl(n,fe),Ce=fe.cool<=0&&Te<221&&v<=0,L=Ce?n.x:fe.homeX+104*vt(f*.53+2.1*de),E=Ce?n.y:fe.homeY+90*Qe(f*.53+2.1*de);fe.angle=_l(E-fe.y,L-fe.x);let Q=Ce?44:34;fe.x+=vt(fe.angle)*Q*_e,fe.y+=Qe(fe.angle)*Q*_e,Ce&&Te<169&&(fe.warn=.95)}if(Hp(fe),v<=0&&yl(fe,n)<38){C=x,w=!x&&!F&&I.length>0,w&&(I.pop(),F=!0);let Te=_l(n.y-fe.y,n.x-fe.x);fe.x-=72*vt(Te),fe.y-=72*Qe(Te),Hp(fe),n.vx=228*vt(Te),n.vy=228*Qe(Te),fe.cool=5,fe.warn=fe.dash=0,v=4.8,H(n,x?"#64d6ff":"#ff8c9b",19),x=!1,_=0}}}function U(_e){e.fillStyle=_e,e.fill()}function z(_e,he=1){e.strokeStyle=_e,e.lineWidth=he,e.stroke()}function W(_e,he,q,$,j=q,oe=0){e.beginPath(),e.ellipse(_e,he,q,j,oe,0,pi),U($)}function re(_e,he,q,$,j=1,oe=q,ne=0){e.beginPath(),e.ellipse(_e,he,q,oe,ne,0,pi),z($,j)}function ee(_e,he,q,$,j){let oe=e.createRadialGradient(_e,he,0,_e,he,q);oe.addColorStop(0,$),j&&oe.addColorStop(.39,j),oe.addColorStop(1,"rgba(0,0,0,0)"),W(_e,he,q,oe)}function ge(_e,he,q,$){W(_e,he,q,$),re(_e,he,q,"#8ce8e662",mi(.6,q*.061)),W(_e-q*.37,he-q*.54,q*.26,"#f0ffffa8",q*.11,-.49),W(_e+q*.45,he+q*.58,q*.1,"#c2fffb78")}function Be(){let _e=e.createRadialGradient(R*.88,P,.01,R,P,mi(k,T)*.78);_e.addColorStop(0,"#087877"),_e.addColorStop(.38,"#044151"),_e.addColorStop(.75,"#012338"),_e.addColorStop(1,"#011421"),e.fillStyle=_e,e.fillRect(0,0,k,T),e.save(),e.globalCompositeOperation="screen",e.globalAlpha=.24,e.drawImage(t,-k*(.19+.066*Qe(f*.087)),-T*(.19+.07*vt(f*.093)),k*1.42,T*1.42),e.globalAlpha=.13,e.drawImage(t,-k*(.28+.05*Qe(f*.14)),-T*(.34+.13*Qe(f*.11)),k*1.9,T*1.9),e.globalAlpha=1,ee(k*.22,T*.18,k*.54,"#70f5dc31","#128a9e13"),e.restore()}function te(){e.save(),e.scale(1,.423);let _e=e.createRadialGradient(0,0,371,0,0,682);_e.addColorStop(0,"#109d930a"),_e.addColorStop(.59,"#0b918812"),_e.addColorStop(.72,"#66edd32a"),_e.addColorStop(.79,"#88fff536"),_e.addColorStop(.81,"#113f593d"),_e.addColorStop(1,"#00293100"),W(0,0,686,_e);for(let he=0;he<5;he++){e.beginPath();for(let q=0;q<=156;q++){let $=pi*q/156,j=591+7*he+(2+he)*Qe(7*$+f*.76)+4*vt(9*$-f*.53+1.2*he);e.lineTo(j*vt($),j*Qe($))}z(he===1?"#90fbe875":"#94ffe524",he===1?2:1.5)}e.restore();for(let he=0;he<a.length;he++){let[q,$,j,oe]=a[he],ne=f*.37+oe,O=q+19*vt(ne)+8*Qe(ne*1.83),be=$+12*Qe(ne);he<24?(e.globalAlpha=.36,ge(O,be,j*3.36,"#5cd8e73a"),e.globalAlpha=1):(e.globalAlpha=.22+.16*vt(ne*2.7),W(O,be,j,"#aeffef",j*.38,oe+.12*Qe(ne)))}e.globalAlpha=1;for(let he=0;he<27;he++){let q=he*2.39996+f*.004,$=653+47*Qe(8*he),j=$*vt(q),oe=$*.43*Qe(q);e.save(),e.translate(j,oe),e.rotate(_l(.43*vt(q),-Qe(q))),e.globalAlpha=.36,ee(0,0,49,"#2cf1cc56");for(let ne=0;ne<6;ne++){let O=ne*8.5-22,be=3*Qe(.81*ne+f+he);W(O,be,4.4,"#51d89a8e",7.1),re(O,be,4.2,"#a9ffc963",1,7)}e.restore()}}function Se(_e,he,q){let $=f*2.41+q,j=Qe($)*.5+.5,oe=he?"#a1ecff":"#ffe58d",ne=he?"#177dff":"#f98716";e.save(),e.translate(_e.x,_e.y),e.globalCompositeOperation="screen",ee(0,0,54+j*9,he?"#1986ffda":"#ffa625bd",he?"#307cff54":"#ffb72f60"),re(0,0,22+j*4,he?"#a6e7ff87":"#ffd87573",1.22),e.restore(),e.save(),e.translate(_e.x,_e.y),e.rotate(.36*f+q);let O=he?4:7;for(let be=0;be<O;be++){let Me=pi*be/O,Ae=11.1+2*Qe(1.7*$+be),[de,fe]=kp(Me,Ae);W(de,fe,he?11:7.8,ne,he?5.47:6.9,Me),re(de,fe,he?11:7.8,oe,1.37,he?5.47:6.9,Me),W(de-1,fe-1,4.6,oe),W(de-2.1,fe-2,1.98,"#ffffff")}W(0,0,8,oe),W(-1,-1,5.46,"#fffde0");for(let be=0;be<7;be++){let[Me,Ae]=kp(be*2.39996+$*.19,28+4*Qe($+be));W(Me,Ae,1.31+.6*vt(be+$),oe)}e.restore()}function ce(_e,he){let q=f*1.74+he*2.13;if(e.save(),e.translate(_e.x,_e.y),e.rotate(_e.angle),_e.warn>0){let oe=1-_e.warn/.95,ne=e.createLinearGradient(0,0,195,0);ne.addColorStop(0,"#ff366da3"),ne.addColorStop(1,"#ff718b00"),e.fillStyle=ne,e.fillRect(0,-16,195,32),e.setLineDash([8,7]),e.lineDashOffset=-f*38,e.beginPath(),e.moveTo(0,0),e.lineTo(184,0),z("#ffb3b8bf",2.5),e.setLineDash([]),re(0,0,65-31*oe,"#ff577ab0",2.3)}_e.dash>0&&W(-27,0,56,"#fb346950",15),ee(0,0,63+_e.warn*27,"#ec035fdb","#ff315954");let $=_e.warn?1-.2*Qe(f*17):1;e.scale($,$);for(let oe=0;oe<12;oe++){let ne=pi*oe/12+q*.16,O=35.5+4.2*Qe(q*2.8+3*oe),be=O*vt(ne)-9,Me=O*Qe(ne);e.beginPath(),e.moveTo(16*vt(ne-.22),16*Qe(ne-.22)),e.quadraticCurveTo(28*vt(ne+.29),28*Qe(ne+.29),be,Me),e.quadraticCurveTo(22*vt(ne+.29),22*Qe(ne+.29),16*vt(ne+.31),16*Qe(ne+.31)),U(oe%2?"#cc205e":"#ff558d"),z("#ff98b3b3",1),W(be,Me,2.58,"#ffb4c6")}let j=e.createRadialGradient(-6,-6,1,0,0,24);j.addColorStop(0,"#f9559e"),j.addColorStop(.56,"#94154f"),j.addColorStop(1,"#ff73a2"),W(0,0,23,j,20),re(0,0,23,"#ffe1f1",1.46,20);for(let oe=0;oe<8;oe++){let ne=pi*oe/8-q*.69;W(16*vt(ne),13*Qe(ne),2.25,"#ffadc2c8")}W(4,0,11,"#55103f",9),re(4,0,11,_e.warn?"#ffefbc":"#ff5e8c",2.8,9),W(8,0,4,_e.warn?"#ffffff":"#ff63a7",6),e.restore()}function ye(_e,he,q=!1){let $=f+he;e.save(),e.scale(_e,_e);let j=d===0?"#64ffcb":d===1?"#8bf6fc":"#79ffd2",oe=Qe($*5.5),ne=S?17:8,O=d?3:1;for(let fe=0;fe<O;fe++){let Te=fe===0?0:fe===1?-1:1,Ce=Te?48:82;e.beginPath();for(let L=0;L<=24;L++){let E=L/24,Q=-26-E*Ce,Ee=Qe($*ne-E*8.42+he)*(1+E*12)+Te*(11+13*E),we=4.3*(1-E)+.61;e.lineTo(Q,Ee-we)}for(let L=24;L>=0;L--){let E=L/24;e.lineTo(-26-E*Ce,Qe($*ne-E*8.42+he)*(1+E*12)+Te*(11+13*E)+4.3*(1-E)+.61)}e.closePath(),U(Te?"#43e3d78f":"#4ef2d6e0"),z("#b8fff5be",1.24)}!q&&_>0&&re(0,0,43+(1-_/.74)*54,"#fff2b660",1.89),!q&&x&&(re(0,0,51+oe*2,"#71cdffc0",2.46,40),ee(0,0,79,"#025bfe40","#26a9ff34")),ee(0,0,72,v>3.8?"#ff4e8444":"#24fddb5c","#41dfb549");function be(fe,Te=1){let Ce=1+.043*vt(3*fe+2.92*$)+.059*Qe(2*fe-$*3.28)+.019*Qe(fe*7+f*4);return[Te*Ce*(38*vt(fe)+4),Te*Ce*(27+3*vt(fe))*Qe(fe)]}for(let fe=0;fe<28;fe++){let Te=pi*fe/28,[Ce,L]=be(Te),[E,Q]=be(Te+.14*Qe(7*$+fe*.4),1.25+.065*oe);e.beginPath(),e.moveTo(Ce,L),e.quadraticCurveTo($h(Ce,E,.5)+1.8*Qe($*4),$h(L,Q,.5),E,Q),z("#a7ffea9c",1.13),d>1&&fe%2===0&&W(E,Q,1.68,j)}let Me=e.createRadialGradient(3,-7,1,4,0,42);Me.addColorStop(0,"#48ddbe97"),Me.addColorStop(.64,"#107584c7"),Me.addColorStop(.92,"#7fffe2df"),Me.addColorStop(1,"#ffffff");for(let fe=0;fe<2;fe++){e.beginPath();for(let Te=0;Te<=66;Te++){let[Ce,L]=be(Te*pi/66,fe?.87:1);e.lineTo(Ce,L)}e.closePath(),fe||U(Me),z(v>3.85?"#ffc3be":fe?"#9cfffaa6":j,fe?1.51:3)}for(let fe=0;fe<33;fe++){let Te=fe*2.3999+$*.34,[Ce,L]=be(Te,.51+.22*Qe(fe*1.92+f*.86));W(Ce,L,1.8+Qe(fe*4+f),fe%4?"#beffe1ae":"#fff5a8")}for(let fe=0;fe<5;fe++){let Te=fe*pi/5+$*.58,[Ce,L]=be(Te,.655),E=Te+Qe($*2+fe)*.42;W(Ce,L,6.1,"#104e62bf",3.38,E+ls/2),re(Ce,L,6.1,"#83dfeb",1,3.38,E+ls/2);for(let Q=-1;Q<=1;Q++)W(Ce-2.83*Q*Qe(E),L+2.83*Q*vt(E),1.12,"#65ffcb")}let Ae=4+2.71*Qe($*2),de=2.83*vt($*1.67);ge(Ae,de,13.07,"#132d5aea"),re(Ae,de,13.11,j,1.7);for(let fe=0;fe<3;fe++){let Te=pi*fe/3+$,[Ce,L]=kp(Te,6.16);W(Ae+Ce,de+L,4.12,I.length>fe?"#ffe68a":"#7fafaeba"),W(Ae+Ce-1.24,de+L-1.12,1.59,"#ffffffc7")}e.beginPath(),e.ellipse(2,0,33,23,.04,3.85,5.28),z("#efffffc7",2.71),e.restore()}function Fe(){e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",Be(),e.save(),e.translate(R,P),G&&e.rotate(ls/2),e.scale(N,N),e.lineCap=e.lineJoin="round",te();for(let he of l){let q=wo(1-(f-he.birth)/.89);W(he.x,he.y,(S?18:12)*q,S?"#74ffe02f":"#89fede14")}if(!m&&d<3){for(let he=0;he<3;he++)I.includes(he)||Se(u[d*3+he],!1,he);p&1<<d||Se(h,!0,4)}if(d<3){e.globalAlpha=m?wo(m/zp):1;for(let he=0;he<=d;he++)ce(s[he],he);e.globalAlpha=1}for(let he of c)e.globalAlpha=wo(he.life),W(he.x,he.y,he.r*wo(he.life*2),he.color);e.globalAlpha=1,e.save(),e.translate(n.x,n.y),e.rotate(n.angle);let _e=1+.074*d+.032*I.length+.12*_;if(m){let he=1-m/zp,q=jh((he-.19)/.69),$=Qe(he*ls);ee(0,0,147*$+.05,"#edffdcce","#86ffe295"),e.save(),e.translate(0,18*q),e.rotate(q*.27),ye(_e*(1+.14*$),0),e.restore(),e.save(),e.globalAlpha=jh(he/.34)*(1-jh((he-.72)/.28)),e.translate(14*q,-84*q),e.rotate(-q*.62),ye(mi(.03,_e*jh(he/.54)*.93),1.48,!0),e.restore(),re(0,0,38+120*q,"#b8ffe36e",2.3)}else ye(_e,0),b<.995&&(e.beginPath(),e.arc(0,0,53,-ls*.42,ls*.42),z("#042b41cf",5.12),e.beginPath(),e.arc(0,0,53,-ls*.42,ls*(b*.84-.42)),z(M?"#ffab74":"#ceffe3",3.27));e.restore(),e.restore()}ie();function Je(_e,he={}){D(),he.tap&&!M&&!m&&d<3&&(g=.46);let q=Ys(.12,mi(0,_e));for(;q>1e-7;){let Me=Ys(.016666666666666666,q);K(Me,he),q-=Me}ie(),Fe();let $=1/0,j=[0,0];if(d<3&&!m)for(let Me=0;Me<3;Me++){if(I.includes(Me))continue;let Ae=u[d*3+Me],de=yl(Ae,n);if(de>=$)continue;$=de;let fe=(Ae.x-n.x)*N,Te=(Ae.y-n.y)*N;j=G?[-Te,fe]:[fe,Te]}let oe=d===3,ne=oe?"Ready for shore":"Tidal pool "+(d+1)+" of 3",O=oe?"Your first lineage is ready.":m?d===2?"Final division \xB7 heading to shore":"Dividing \xB7 next up is pool "+(d+2):v>3.3?w?"Stung \xB7 reclaim the gold you dropped":C?"Blue shield absorbed the sting":F?"Tougher membrane \xB7 your gold is safe":"Your membrane is recovering":y>0?"Blue shield \xB7 fins unlocked for shore":(he.held||g)&&vl(he.x||0,he.y||0)<=.04?"Steer while holding Burst to swim faster":s.some((Me,Ae)=>Ae<=d&&Me.warn>0)?"Pink charge \xB7 burst sideways to escape":M?"Burst recharging \xB7 keep swimming":x?"Collect gold \xB7 a blue gift protects your cell":f<6?"Swim to the gold clusters \xB7 avoid pink tendrils":"Collect gold \xB7 blue gifts protect your membrane",be="Gold "+(oe?3:I.length)+" / 3";return{title:ne,hint:O,action:"Burst",progress:be,aim:j,done:oe,gifts:B,mask:p,meals:d*3+I.length}}return{step:Je}}var{PI:Ei,sin:In,cos:To,abs:Eo,atan2:bl,hypot:Sl,min:Cn,max:Mn,floor:Gp,sqrt:ww,exp:kn}=Math,Mr=2*Ei,Gi=i=>Cn(1,Mn(0,i)),sn=i=>Gi(i)**2*(3-2*Gi(i)),$t=(i,e,t)=>i+(e-i)*t,ni=[{name:"Orra",type:"Ocean world",x:-225,y:126,r:137,color:"#72f2ed",news:"Salt water has reached the delta."},{name:"Cinder",type:"Volcanic moon",x:-552,y:-532,r:78,color:"#ff9961",news:"The Long Tide follows this eclipse."},{name:"Halcyon",type:"Ringed giant",x:479,y:-435,r:162,color:"#ffdaa2",news:"The rings reveal the flood path."},{name:"Rime",type:"Ice moon",x:631,y:442,r:82,color:"#abceff",news:"The ice splits at the peak of the tide."}];function Ml(i,e){let t=Math.imul(i,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/2147483648-1}function _x(i,e){let t=Gp(i),n=Gp(e),s=sn(i-t),r=sn(e-n);return $t($t(Ml(t,n),Ml(t+1,n),s),$t(Ml(t,n+1),Ml(t+1,n+1),s),r)}function Hi(i,e,t=4){let n=0,s=.65;for(let r=0;r<t;r++){n+=s*_x(i,e);let o=1.82*i-1.1*e+3.71;e=1.1*i+1.82*e+16.4,i=o,s*=.52}return n}function yx(i,e,t,n){let s=i.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d"),o=r.createImageData(e,t);for(let a=0;a<t;a++)for(let c=0;c<e;c++)n(o.data,4*(a*e+c),2*(c+.5)/e-1,2*(a+.5)/t-1);return r.putImageData(o,0,0),s}function Tw(i){return yx(i,466,336,(e,t,n,s)=>{let r=n*2.12+.34*s,o=s*2.73+.63*n,a=Hi(r*1.7,o*1.43),c=Hi(r*3+a*1.32,o*3-a*.54,6),l=Hi(r*9+c,o*9-c,3),u=s+.32*n+.18*a+.14*In(r*2.11)-.18,h=kn(-16*u*u),f=h*Gi(.38+c+.51*l)+.22*Gi(.46+.72*a),d=1-.68*sn((-l-.22)*2.1)*h,p=sn(.45-.75*n+a),v=kn(-33*(u+.027*c)**2)*sn(.2+1.4*c),m=kn(-3*((n-.67)**2+(s+.34)**2));e[t]=5+f*d*(84-71*p)+89*v+46*m,e[t+1]=11+f*d*(32+110*p)+68*v+15*m,e[t+2]=30+f*d*(83+60*p)+84*v+31*m,e[t+3]=255})}function Ew(i,e,t){let n=Math.round([412,212,392,206][e]*t),s=[[89,201,255],[255,96,36],[255,208,151],[176,219,255]][e];return yx(i,n,n,(r,o,a,c)=>{let l=a*a+c*c;if(l>=1)return;let u=ww(1-l),h=a*(1.34-.41*u),f=c*(1.34-.41*u),d=-.694*a-.53*c+.484*u,p=sn((d+.071)*3.55),v=.115+.94*Mn(0,d)**.69+.092*p,m=Hi(3*h+9.01*e,3*f-1.27),g=Hi(9*h+.54*m,9*f-.91*m,4),_=Hi(53*h,54*f,3),b,y,S,M=0;if(e===0){let F=Hi(2.95*h+.46*g+1.65,2.7*f+.29*m-2.06,7)-.105,C=sn(F*51+.45),B=sn((F+.21)*5.7),I=sn((Eo(f+.13*h)+.12*m-.908)*11),k=sn((F+.33*_-.34)*3.84),T=$t(0,1,Gi(.42+.28*m+.15*_));b=$t(5+16*B,59+41*m+83*k,C),y=$t(37+41*T+100*B,121+35*g+22*k,C),S=$t(92+53*T+55*B,70+33*g+44*k,C);let N=h-.26,R=f+.21,P=5.74*kn(-17*(N*N+R*R)),G=N*To(P)-R*In(P)+.09*g,D=N*In(P)+R*To(P)+.14*m,H=Hi(G*5.35,D*12.46,6),Z=Gi(I+.84*sn((H+.27*_-.13)*1.71)+.18*sn((H+.19)*1.25));b=$t(b,246,Z),y=$t(y,249,Z),S=$t(S,237,Z);let ie=kn(-73*((a+.37)**2+(c+.26)**2))*(1-C)*(1-Z);b+=119*ie,y+=97*ie,S+=83*ie,M=C*(1-p)*sn((_x(h*147,f*147)+g-.69)*3.5)*(1-Z)}else if(e===1){let F=Eo(Hi(5.6*h+.67*m,5.6*f+1.2*g,5)+.08*_),C=kn(-F*23)*sn((g+.47)*1.81),B=.39+.28*m+.23*g+.22*_;b=82+144*B,y=32+59*B,S=38+42*B,M=1.81*C+.53*kn(-F*7)}else if(e===2){let F=c+.16*a,C=a-.24,B=(F-.21)*1.88,I=6.9*kn(-23*(C*C+B*B)),k=(C*In(I)+B*To(I))/1.88+.21+.052*g+.024*_,T=Hi(h*2+2,k*24,5),N=.5+.5*In(k*36+1.71*T),R=.41+.21*In(k*82)+.29*m+.23*T,P=sn((N+.3*T-.42)*2);b=158+64*R+37*P,y=78+93*R+51*P,S=58+83*R+47*P;let G=sn((In(17*k+3.11)+T-.7)*2.16);b=$t(b,110,G),y=$t(y,171,G),S=$t(S,176,G)}else{let F=Eo(Hi(h*5+.32*m,f*6+.57*m,5)),C=Gi(.86+.36*m+.28*g+.27*_-.74*kn(-F*28));b=31+204*C,y=87+161*C,S=164+90*C}let x=(1-u)**3*(.12+.81*p),w=.39*(1-p);r[o]=b*v+x*s[0]+255*M,r[o+1]=y*v+x*s[1]+132*M+9*w,r[o+2]=S*v+x*s[2]+19*M+37*w,r[o+3]=255*Gi((1-l)*n*.33)})}function vx(i){let e=i.getContext("2d"),t=i.ownerDocument||document,n=Gi(Cn(i.width,i.height)/666)*.41+.59,s=Tw(t),r=ni.map((te,Se)=>Ew(t,Se,n)),o={x:0,y:0,vx:0,vy:0,heading:2.63},a={x:-68,y:39},c=[],l=new Set,u=72013,h=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=Array.from({length:700},()=>[h(),h(),h(),Mr*h()]),d=Array.from({length:245},()=>[h()*Mr,1.22+h()*.66,.26+.92*h()]),p,v,m,g,_,b,y=0,S=0,M=0,x=-1,w=0,F=0,C=0,B=null,I=!1,k=1.49,T=4.85;function N(){p=Mn(1,i.width),v=Mn(1,i.height),m=Cn(p/519,v/548),b=Cn(p/480,v/604),g=p*.5,_=v*.458}let R=te=>Sl(te.x-o.x,te.y-o.y)-te.r;function P(){let te=1/0,Se=-1;for(let ce=0;ce<4;ce++){let ye=R(ni[ce]);!l.has(ce)&&ye<te&&(te=ye,Se=ce)}return Se}function G(){B={x:o.x,y:o.y},M=.001}function D(te,Se){if(y+=te,F=Mn(0,F-te),w=Mn(0,w-te),M){M=Cn(T,M+te);let ne=sn(M/(T-.41)),O=ni[0],be=$t(B.x,O.x,ne),Me=$t(B.y,O.y-O.r*.71,ne);o.x=be+146*In(ne*Ei),o.y=Me-221*In(ne*Ei);let Ae=Ei*To(ne*Ei),fe=bl(O.y-O.r*.71-B.y-221*Ae,O.x-B.x+146*Ae)-o.heading;o.heading+=bl(In(fe),To(fe))*(1-kn(-te*5.61)),a.x=$t(a.x,o.x,1-kn(-te*4)),a.y=$t(a.y,o.y+O.r*.28,1-kn(-te*4)),I=M>=T;return}if(S>0){S=Mn(0,S-te),S||(x=C,l.add(x),w=1.65,C=P(),F=0,C<0&&G());return}let ce=Se.x||0,ye=-(Se.y||0),Fe=Sl(ce,ye),_e=113*(.44+.56*sn((R(ni[C])-29)/104))/Mn(1,Fe);if(o.vx=$t(o.vx,_e*ce,1-kn(-te*7.4)),o.vy=$t(o.vy,_e*ye,1-kn(-te*7.4)),Fe>.01){let ne=bl(ye,ce)-o.heading;o.heading+=bl(In(ne),To(ne))*(1-kn(-te*11))}o.x=Mn(-946,Cn(946,o.x+o.vx*te)),o.y=Mn(-862,Cn(812,o.y+o.vy*te));for(let[ne,O]of ni.entries()){let be=Sl(o.x-O.x,o.y-O.y);if(be<O.r+29){let Me=(o.x-O.x)/Mn(.01,be),Ae=(o.y-O.y)/Mn(.01,be);o.x=O.x+Me*(O.r+29),o.y=O.y+Ae*(O.r+29);let de=Cn(0,o.vx*Me+o.vy*Ae);if(o.vx-=Me*de,o.vy-=Ae*de,l.has(ne)&&de<0){let fe=o.vy*Me-o.vx*Ae,Te=Cn(-de,Mn(0,72-Eo(fe)))*(fe<0?-1:1);o.vx-=Ae*Te,o.vy+=Me*Te}}}(!c.length||y-c[0].t>.045)&&(c.unshift({x:o.x,y:o.y,t:y}),c.length>23&&c.pop());let he=P();he!==C&&R(ni[he])+19<R(ni[C])&&(C=he);let q=ni[C],$=R(q),j=Cn(.36,101/(q.r+$)),oe=1-kn(-te*4.31);a.x=$t(a.x,o.x+(q.x-o.x)*j,oe),a.y=$t(a.y,o.y+(q.y-o.y)*j,oe),$<=91&&(F>0||Se.held)&&(F=0,S=k,o.vx=o.vy=0)}function H(te,Se,ce,ye,Fe=ce,Je=0){e.fillStyle=ye,e.beginPath(),e.ellipse(te,Se,ce,Fe,Je,0,Mr),e.fill()}function Z(te,Se,ce,ye,Fe=1,Je=0,_e=Mr){e.strokeStyle=ye,e.lineWidth=Fe,e.beginPath(),e.arc(te,Se,ce,Je,_e),e.stroke()}function ie(te,Se,ce,ye){let Fe=e.createRadialGradient(te,Se,0,te,Se,ce);Fe.addColorStop(0,ye+"d3"),Fe.addColorStop(.29,ye+"58"),Fe.addColorStop(1,ye+"00"),H(te,Se,ce,Fe)}function K(te,Se){e.beginPath();for(let ce=0;ce<Se.length;ce+=2)e.lineTo(Se[ce],Se[ce+1]);e.closePath(),e.fillStyle=te,e.fill()}function U(){e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.drawImage(s,(-.145-91e-6*a.x)*p,(-.149-91e-6*a.y)*v,p*1.3,v*1.3),e.globalCompositeOperation="screen";let te=ye=>ye-Gp(ye);for(let ye=0;ye<f.length;ye++){let[Fe,Je,_e,he]=f[ye],q=.013+.109*_e**4,$=te(Fe-a.x*q*m/p)*p,j=te(Je-a.y*q*m/v)*v,oe=(.31+1.27*_e**3)*b,ne=ye%5===0?"#ffcd99":ye%4===0?"#85baff":"#e2faff";e.globalAlpha=.45+.39*In(1.53*y+he),ye%26===0&&(ie($,j,12*oe,ne),H($,j,.56*oe,ne,6*oe),H($,j,5*oe,ne,.57*oe)),H($,j,oe,ne)}let Se=p*(.84-57e-6*a.x),ce=v*(.23-69e-6*a.y);e.globalAlpha=.87,ie(Se,ce,172*b,"#e76c34"),ie(Se,ce,41*b,"#ffa94d"),H(Se,ce,46*b,"#ffb4706e",1.39*b),H(Se,ce,8.36*b,"#fff2b6"),H(Se,ce,7.4*b,"#fffef4"),e.globalAlpha=1,e.globalCompositeOperation="source-over"}function z(te,Se){e.save(),e.rotate(-.21),e.scale(1,.274);for(let ce=0;ce<43;ce++){let ye=(1.227+ce*.016)*te;if(ce>=24&&ce<27||ce===31||ce===6)continue;let Fe=ce<7?"#ffe3ac":ce>26?"#71d5dc":"#f5c49a";e.globalAlpha=.19+.59*Ml(ce,191)**2,Z(0,0,ye,Fe,(ce===23?.024:.0164)*te,Se?0:Ei,Se?Ei:Mr)}e.globalAlpha=.64;for(let[ce,ye,Fe]of d){let Je=ce+y*.149/ye;Se===In(Je)>0&&H(te*ye*To(Je),te*ye*In(Je),Fe,"#ffedce",Fe*2)}e.restore()}function W(te){let Se=ni[te],ce=Se.r;e.save(),e.translate(Se.x,Se.y),te===2&&z(ce,!1);let ye=e.createRadialGradient(0,0,ce*.79,0,0,ce*1.38);if(ye.addColorStop(0,Se.color+"bd"),ye.addColorStop(.35,Se.color+"59"),ye.addColorStop(.48,Se.color+"17"),ye.addColorStop(1,Se.color+"00"),H(0,0,ce*1.38,ye),e.drawImage(r[te],-ce,-ce,ce*2,ce*2),Z(0,0,ce*.996,Se.color+"7a",1.63,Ei*.85,1.63*Ei),te===2&&z(ce,!0),!M){let Fe=te===C,Je=l.has(te),_e=R(Se)<=91,he=Je?"#69f8cb":Fe?"#ffdb87":"#b4e8fb",q=ce+12+2.26*In(y*1.9);Fe&&(e.setLineDash([1.3,5]),Z(0,0,ce+91,_e?"#aaf9de9c":"#f5d79e6d",1.35),e.setLineDash([]));for(let $=0;$<4;$++){let j=$*Ei*.5+.47+(Fe?y*.12:0);Z(0,0,q,he,Fe?2.04:1.05,j,j+(Fe?.53:.23))}if(Je&&(H(0,-ce-16,10.8,"#071928"),Z(0,-ce-16,11,he,1.6),e.beginPath(),e.moveTo(-5,-ce-16),e.lineTo(-1,-ce-12),e.lineTo(5,-ce-20),e.lineWidth=2,e.strokeStyle=he,e.stroke()),Fe&&S){let $=1-S/k;e.save(),e.beginPath(),e.arc(0,0,ce,0,Mr),e.clip();let j=$t(-ce,ce,$),oe=e.createLinearGradient(0,j-ce*.67,0,j);oe.addColorStop(0,"#69fff000"),oe.addColorStop(1,"#8ffff578"),e.fillStyle=oe,e.fillRect(-ce,j-ce*.67,ce*2,ce*.67),e.fillStyle="#defffb",e.fillRect(-ce,j-1.5,2*ce,3);for(let ne=-3;ne<=3;ne++)e.beginPath(),e.ellipse(0,0,Eo(ne)*ce*.277+.1,ce,.17,0,Mr),e.strokeStyle="#85fad746",e.lineWidth=.84,e.stroke();e.restore(),Z(0,0,ce+7,"#acffda",3.6,-Ei/2,Mr*$-Ei/2)}}e.restore()}function re(){if(e.save(),e.translate(o.x,o.y),S){let ce=1-S/k;for(let ye=0;ye<3;ye++){let Fe=(3*ce+ye)/5;Z(0,0,16+Fe*179,"#82ffc670",1.54)}}e.rotate(o.heading);let te=M?1:Gi(Sl(o.vx,o.vy)/90),Se=1.18+.034*In(y*3.1);e.scale(Se,Se),ie(-11,0,37,"#29d6e3");for(let ce of[-1,1]){e.save(),e.scale(1,ce);let ye=15+te*26+In(y*27)*2;K("#19bef075",[-9,4,-ye,7,-9,10]),K("#affffc",[-11,5,-ye*.8,7,-11,8.8]),K("#085069",[-16,1,12,1,-7,19,-18,21,-11,11]),K("#dff7ea",[14,2,-9,18,-15,19,-6,7]),K("#ef9c40",[8,3,-14,18,-6,8]),K("#277888",[-11,5,8,6,-6,10,-15,10]),H(-11,7,4,"#99f9ff",1.59),H(-14,17,1.13,"#fff9d0"),e.restore()}K("#4b87a0",[-12,-4,7,-6,25,0,7,6,-12,4]),K("#fffbdd",[-6,-3,7,-5,25,0,2,0]),K("#e99e49",[-8,-2,10,0,-8,3,-17,0]),H(7,0,7,"#09374f",3.56),H(9,-.9,3.6,"#69efe9",1.32),e.restore()}function ee(te,Se,ce){let ye=te.x-o.x,Fe=te.y-o.y,Je=Sl(ye,Fe),_e=bl(Fe,ye),he=ye/Je,q=Fe/Je,$=Cn(he>0?(p*.88-Se)/he:(p*.12-Se)/he,q>0?(v*.691-ce)/q:(v*.228-ce)/q),j=Cn(Mn(66*b,$),Cn(141*b,(Je-te.r)*m*.62)),oe=Se+he*j,ne=ce+q*j,O=R(te)<=91,be=O?"#81ffe0":"#ffdb8c";O||(e.save(),e.translate(oe,ne),e.rotate(_e),e.scale(b,b),ie(0,0,20,"#ffc548"),K(be,[-8,-8,10,0,-8,8,-4,0]),e.restore());let Me=O?"Scan "+te.name:te.name+" \xB7 "+Math.ceil((R(te)-91)*8)+" km",Ae=Mn(10,14.3*b);e.font="600 "+Ae+"px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle";let de=e.measureText(Me).width+Ae*1.46,fe=Mn(de*.5+6,Cn(p-de*.5-6,oe)),Te=Mn(v*.208,Cn(v*.703,(O?ce:ne)+(Fe<0?-1:1)*(O?51:28)*b));e.fillStyle="#051624d9",e.beginPath(),e.roundRect(fe-de/2,Te-Ae,de,Ae*2,Ae*.88),e.fill(),e.fillStyle=be,e.fillText(Me,fe,Te)}function ge(){U();let te=sn((M-2.53)/2.25),Se=m*(1+te*3.81);if(e.save(),e.translate(g,_),e.scale(Se,Se),e.translate(-a.x,-a.y),e.lineCap="round",!M){for(let ce=1;ce<c.length;ce++){let ye=c[ce],Fe=c[ce-1];e.globalAlpha=.49*Gi(1-(y-ye.t)),e.strokeStyle="#6bfbe5",e.lineWidth=1.25+2.81*(1-ce/c.length),e.beginPath(),e.moveTo(ye.x,ye.y),e.lineTo(Fe.x,Fe.y),e.stroke()}e.globalAlpha=1}for(let ce=0;ce<4;ce++){let ye=ni[ce],Fe=ye.r*2.2;Eo(ye.x-a.x)<p/(2*Se)+Fe&&Eo(ye.y-a.y)<v*.64/Se+Fe&&W(ce)}M&&(e.globalAlpha=1-sn((M-3.37)/.73)),re(),e.restore(),!S&&!M&&ee(ni[C],g+(o.x-a.x)*m,_+(o.y-a.y)*m),M>3.31&&(e.fillStyle="rgba(189,246,239,"+sn((M-3.31)/1.54)+")",e.fillRect(0,0,p,v))}function Be(te,Se={}){N(),Se.tap&&!S&&!M&&(F=.33);let ce=Cn(.12,Mn(0,te));for(;ce>1e-7&&!I;){let he=Cn(ce,.016666666666666666);D(he,Se),ce-=he}ge();let ye=ni[C],Fe=!!ye&&!S&&R(ye)<=91,Je=M?"Return to Orra":S?ye.name:"Planetary survey",_e=M?M<1.71?ni[x].news:"Survey complete \xB7 returning to the coast":S?"Reading "+ye.name+" \xB7 "+ye.type.toLowerCase():Fe?"In range \xB7 scan "+ye.name+" now":w?ni[x].news:Se.held?"Scan armed \xB7 fly into the ring around "+ye.name:"Fly to "+ye.name+" \xB7 tap or hold Scan inside the ring";return{title:Je,hint:_e,progress:l.size+" / 4",action:"Scan",done:I,ready:Fe,aim:S||M?[0,0]:[(ye.x-o.x)*m,(ye.y-o.y)*m]}}return{step:Be}}var{PI:Yn,sin:Tt,cos:mn,min:bx,max:Qh,sqrt:Aw}=Math,xi=2*Yn,ct=(i=0,e=0,t=0)=>new Y(i,e,t),Rw=ct(0,1,0),_t=(i,e,t,n)=>ct(i.x+e,i.y+t,i.z+n),rn=(i,e,t,n=0)=>_t(i,e*mn(t),n,e*Tt(t)),gi=(i,e=1)=>new Oe(i).multiplyScalar(e),us=class{positions=[];colors=[];face(e,t,n,s,r=s,o=s){this.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let a of[s,r,o]){let c=a.isColor?a:gi(a);this.colors.push(c.r,c.g,c.b)}}join(e,t,n=!0){for(let s=0;s<e.length-(n?0:1);s++){let r=(s+1)%e.length,[o,a]=e[s],[c,l]=e[r],[u,h]=t[r],[f,d]=t[s];o.equals(c)||this.face(o,f,c,a,d,l),u.equals(f)||this.face(c,f,u,l,d,h)}}pole(e,t,n,s,r,o=r,a=7,c=!1){let l=t.clone().sub(e).normalize(),u=ct().crossVectors(l.y**2>.96?ct(0,0,1):Rw,l).normalize(),h=u.clone().cross(l),f=(p,v,m)=>Array.from({length:a},(g,_)=>{let b=xi*_/a;return[p.clone().addScaledVector(u,v*mn(b)).addScaledVector(h,v*Tt(b)),gi(m,.89+.11*mn(_*2.4))]}),d=f(t,s,o);if(this.join(f(e,n,r),d),c)for(let p=0;p<a;p++)this.face(t,d[(p+1)%a][0],d[p][0],o)}bulb(e,t,n=10,s=0){let r;for(let[o,a,c]of t){let l=Array.from({length:n},(u,h)=>{let f=xi*h/n,d=s?mn(f*s):0;return[rn(e,a*(1+.07*d),f,o),gi(c,.97+.09*d)]});r&&this.join(r,l),r=l}}blade(e,t,n,s,r,o,a,c,l=0,u=5){let h;for(let f=0;f<=u;f++){let d=f/u,p=f===u?0:Tt(d*Yn),v=t+l*d,m=r*p**.68,g=rn(e,n*d,v,s*d+o*p),_=gi(a).lerp(gi(c),d*d*.46+d*.54),b=S=>rn(g,S*m,v+Yn/2,-m*(.36+S*l)),y=[[b(-1),gi(_,.66)],[g,gi(_,1.17)],[b(1),gi(_,.82)]];h&&this.join(h,y,!1),h=y}}geometry(){let e=new yt;return e.setAttribute("position",new $e(this.positions,3)),e.setAttribute("color",new $e(this.colors,3)),e.computeVertexNormals(),e}};function Cw(){let i=new us,e=ct();i.bulb(e,[[0,0,11555091],[.043,.122,15557394],[.17,.201,16749076],[.32,.219,gi(16758821,1.46)],[.424,.174,gi(16767543,1.47)],[.455,.08,16773001],[.435,0,13134347]],18,6);for(let t=0;t<6;t++){let n=t*xi/6;i.blade(ct(0,.012,0),n,.16,.18,.053,-.05,2838828,8497720,.13,3);let s=rn(e,.236,n,.316);i.face(rn(s,.018,n+Yn/2),rn(s,-.021,n,.046),rn(s,-.018,n+Yn/2),16776128)}return i.pole(ct(0,.41,0),ct(.045,.55,0),.027,.016,7879960,9664038,6,!0),i.blade(ct(.034,.5,0),.39,.18,.054,.065,.042,3368747,12377925,.23),i.blade(ct(.034,.5,0),3.28,.116,.093,.045,.042,3368747,9290825,-.14),i}function Iw(i){let e=new us,[t,n,s]=[[1131388,2287824,12320754],[10167874,16748067,16772501],[6627975,16730524,16768502]][i],r=gi(n,1.57);for(let o=0;o<11;o++){let a=o*xi/11;e.blade(ct(),a,1.05+.13*Tt(3*a),.13+.12*mn(5*a),.29,.16,t,r,.18,7),e.blade(ct(0,.036,0),a+.26,.78,.42+.16*Tt(a*4),.204,.028,r,s,-.12,6),e.blade(ct(0,.058,0),a,.48,.63+.078*mn(6*a),.139,-.029,t,r,.092);let c=rn(ct(),.32,a,.67+.085*Tt(4*a));e.pole(ct(0,.15,0),c,.013,.019,15033893,16767561,4),e.bulb(c,[[-.065,0,15705378],[0,.044,16764206],[.06,0,16775813]],6)}return e.bulb(ct(),[[.05,0,t],[.29,.27,r],[.51,.19,16747799],[.69,.143,gi(16760099,2)],[.86,0,gi(16776621,2)]],12,6),e}function Pw(){let i=new us,e=ct(),t=ct(0,0,.097),n=ct(.222,.035,.159),s=ct(.149,.02,-.129),r=ct(.137,.036,.189),o=ct(.176,.027,.003),a=ct(.152,.03,.091);return i.face(e,t,r,15100213,16758339,16775852),i.face(e,r,o,16744757,16777162,16772485),i.face(r,n,o,16580592,5701605,16774050),i.face(e,o,s,15106396,16774050,4390890),i.face(e,s,ct(.043,0,-.087),16768360,6881279,16773792),i.face(_t(a,.027,.005,0),_t(a,-.024,.005,.03),_t(a,-.01,.005,-.037),3625088),i.pole(ct(.007,0,-.074),t,.011,.016,6699081,16755788,4),i.pole(t,ct(.041,.044,.154),.004,.001,16768132,16777215,3),i}function Lw(){let i=new us,e=ct();for(let t=0;t<13;t++){let n=t*2.39996,s=.166*Aw(t/12),r=rn(e,s*1.17,n,-.13),o=rn(e,s,n,.76),a=rn(e,s*2.16+.04,n,1.38+.32*Tt(n*3+.2));i.pole(r,o,.062,.054,9394209,16763990,6),i.pole(o,a,.054,.033,12681783,16770450,6,!0),i.blade(o,n,s*2.6+.18,.37,.061,.13,8750127,16373616,.26),t%3===0&&i.bulb(a,[[-.13,.044,11552290],[.045,.065,16421937],[.19,0,16771969]],6)}for(let t of[.26,.77]){i.pole(ct(0,t-.08,0),ct(0,t+.08,0),.259,.25,1132124,3786690,12);for(let n of[-.065,.06])i.pole(ct(0,t+n-.012,0),ct(0,t+n+.015,0),.263,.263,15713885,16772012,12)}return i}function Nw(i,e,t,n,s){let r=new us,o=new us,a=ct(),c=ct(0,n,0),l=s?1144972:11288112,u=s?6483921:16756555,h=6895651,f=12153145,d=15973729,p=(g,_)=>rn(a,1.52-.44*_,g*Yn/2+Yn/4,n*_),v=(g,_,b,y=h,S=b)=>r.pole(g,_,b,S,y,f,6,!0);for(let g=0;g<4;g++){let _=g*Yn/2+Yn/4,b=p(g,0);b.y=i(e+b.x,t+b.z)-i(e,t)-.18,v(b,p(g,1),.19,h,.124),r.pole(b,_t(b,0,.56,0),.265,.239,4208698,9790281,8,!0);for(let y=0;y<2;y++){let S=.21+y*.39,M=S+.34;v(p(g,S),p(g+1,M),.073),v(p(g,M),p(g+1,S),.073),v(p(g,S),p(g+1,S),.091);let x=p(g,S);r.pole(_t(x,0,-.071,0),_t(x,0,.074,0),.219,.21,l,u,7)}v(p(g,.68),rn(c,1.69,_,-.12),.096)}for(let g of[-1,1])v(ct(g*.32,.12,-1.18),_t(c,g*.32,.53,-1.31),.05);for(let g=.25;g<n;g+=.38){let _=-1.18-.13*g/n;v(ct(-.36,g,_),ct(.36,g,_),.044,f)}r.pole(_t(c,0,-.46,0),_t(c,0,-.15,0),1.24,1.79,h,f,12),r.pole(_t(c,0,-.16,0),c,1.82,1.82,l,d,12,!0);for(let g=0;g<12;g++){let _=xi*g/12,b=xi*(g+1)/12,y=rn(c,1.68,_);v(y,_t(y,0,.78,0),.051),v(_t(y,0,.69,0),rn(c,1.68,b,.69),.05,f),!(g===8||g===9)&&r.face(rn(c,1.83,_,-.13),rn(c,1.83,b,-.13),rn(c,1.93,(_+b)*.5,-.73),l,l,u)}let m;if(s){r.pole(c,_t(c,0,1.94,0),1.11,.83,h,f,10,!0),r.pole(_t(c,0,1.81,0),_t(c,0,2.97,0),1.45,.18,l,u,10,!0),v(_t(c,0,2.22,0),_t(c,0,3.44,0),.092),m=_t(c,0,1.51,-2.18),r.pole(_t(c,0,1.51,0),m,.18,.19,h,d,8,!0);for(let _ of[-1,1])v(_t(c,_*.65,.12,-1.11),_t(m,0,-.04,.34),.074);let g=(_,b,y=0)=>ct(_*mn(b),_*Tt(b),y);for(let _=0;_<5;_++){let b=xi*_/5;o.pole(a,g(2.12,b),.071,.035,h,d,6,!0);let y=g(.46,b),S=g(2.05,b),M=g(1.93,b+.38,.11),x=g(.75,b+.23,.08);o.face(y,S,x,l,u,1402256),o.face(x,S,M,1402256,u,16772275),o.face(S,g(2.18,b+.18,.042),M,16766308)}o.pole(ct(0,0,-.21),ct(0,0,.18),.231,.28,d,l,10,!0),o.pole(ct(0,0,-.248),ct(0,0,-.2),.167,.188,u,d,10,!0)}else{r.pole(c,_t(c,0,.54,0),1.1,.75,h,d,10,!0);for(let _=0;_<6;_++){let b=rn(c,1.08,xi*_/6);v(b,_t(b,0,2.64,0),.09,h,.064)}m=_t(c,0,1.43,0),o.bulb(a,[[-.89,0,l],[-.56,.54,15954968],[.21,.68,16765501],[.65,.31,16773783],[.89,0,16777215]],12,6);for(let _=0;_<6;_++){let b=xi*_/6;o.pole(rn(a,.59,b,-.49),rn(a,.72,b,.26),.026,.022,d,16776159,5)}for(let _=0;_<2;_++){let b=_t(c,0,2.34+_*.71,0);r.pole(_t(b,0,-.09,0),b,1.83-.5*_,1.94-.5*_,h,d,12),r.pole(b,_t(b,0,.99,0),1.94-.5*_,.63-.49*_,l,u,12,!0)}let g=_t(c,0,5.32,0);v(_t(c,0,3.73,0),g,.072),r.face(g,_t(g,-1.46,-.41,.27),_t(g,0,-.89,0),d,2606773,1468032)}return{frame:r,moving:o,hub:m}}function Sx(i,e){let t=[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5]],n=[[-14,-16,1],[15,-22,1.1],[0,-38,1.36]],s=[[-10,21],[12,27]],r=new Dt;r.name="Sunfruit and lantern groves",i.add(r);let o=new Jn({vertexColors:!0,side:Ct}),a=new Bt({vertexColors:!0,side:Ct}),c=(N,R,P=0)=>ct(N,e(N,R)+P,R),l=new Rt;function u(N,R,P=o,G=0){let D=N.geometry(),H=G?new Xn(D,P,G):new gt(D,P);return H.name=R,G&&(H.instanceMatrix.setUsage(Gs),H.frustumCulled=!1),H.receiveShadow=P===o,r.add(H),H}function h(N,R,P,G,D,H,Z,ie,K,U=K,z=K){l.position.set(P,G,D),l.rotation.set(H,Z,ie,"YXZ"),l.scale.set(K,U,z),l.updateMatrix(),N.setMatrixAt(R,l.matrix)}let f=new us,d=[],p=[];function v(N,R,P){let G=(D,H,Z)=>{d.push(D,e(D,H)+.034,H),p.push(.012,.029,.015,Z)};for(let D=0;D<12;D++){G(N,R,.57);for(let H of[D*xi/12,(D+1)*xi/12])G(N+P*mn(H),R+P*.94*Tt(H),0)}}function m(N,R,P,G){let D=c(N,R,.035);for(let H=0;H<12;H++){let Z=P+H*2.39996,ie=H>=7,K=(ie?.32:.61)*G*(1+.22*Tt(Z*5)),U=(ie?.39:.145)*G+.065*Tt(Z*3),z=Qh(U,e(N+K*mn(Z),R+K*Tt(Z))-D.y+.09);f.blade(D,Z,K,z,(ie?.096:.142)*G,.143*G,ie?1332277:933428,ie?12245328:H%2?4632679:10142775,.12*mn(Z),4)}v(N,R,.75*G)}let g=t.map(([N,R],P)=>{let G=1+.09*Tt(P*7.23),D=c(N,R,-.06),H=_t(D,0,.476*G,0);m(N,R,P*.867,G),f.pole(D,_t(H,0,.04,0),.072,.036,3692850,8826168);for(let Z=0;Z<5;Z++){let ie=xi*Z/5+P;f.blade(_t(H,0,-.096,0),ie,.249,.093,.069,.046,1927736,12312393,.13,3)}return H}),_=u(Cw(),"Ripe sunfruit",o,t.length),b=n.map(([N,R,P],G)=>{m(N,R,G,1.92*P);let D=c(N,R,-.12),H=_t(D,-.12*P,.79*P,.085*P),Z=_t(D,0,1.78*P,0);f.pole(D,H,.128*P,.083*P,1922100,6792005),f.pole(H,_t(Z,0,.095,0),.087*P,.13*P,6792005,8566598);for(let K=0;K<6;K++)f.blade(H,K*xi/6,.89*P,.49*P,.162*P,.14*P,1268799,8243578,.25);let ie=u(Iw(G),"Star blossom "+(G+1));return ie.position.copy(Z),{petals:ie,top:Z,s:P,open:0}});u(f,"Sunfruit leaves and star stems");let y=[];function S(N,R,P,G){let D=p.length;v(N,R,P),y.push({start:D,end:p.length,active:G,shown:!0})}s.forEach(([N,R],P)=>S(N,R,.84,G=>(G.wood??0)===P));for(let N=0;N<2;N++){let R=N?3.1:-3.1;S(R,38,2.62,P=>P.towers>N);for(let P=0;P<4;P++){let G=P*Yn/2+Yn/4;S(R+1.52*mn(G),38+1.52*Tt(G),.74,D=>D.towers>N)}}let M=new yt;M.setAttribute("position",new $e(d,3)),M.setAttribute("color",new $e(p,4));let x=new gt(M,new Bt({transparent:!0,depthWrite:!1,vertexColors:!0,side:Ct,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));x.name="Plant contact shadows",r.add(x);let w=u(Pw(),"Lantern moths",a,30),F=new us;F.bulb(ct(),[[-1.61,0,16022816],[0,.74,16771414],[1.61,0,16777201]],4);let C=u(F,"Golden pollen",a,t.length*2+36+6),B=u(Lw(),"Gathering bundle"),I=[-3.1,3.1].map((N,R)=>{let G=c(N,38),D=Nw(e,N,38,6.81-G.y,!!R),H=u(D.frame,R?"Tide mill":"Lantern tower");H.position.copy(G),H.castShadow=!0;let Z=u(D.moving,R?"Woven rotor":"Lantern",R?o:a);return H.add(Z),Z.position.copy(D.hub),{tower:H,rotor:Z,height:0}}),k;function T(N,R={}){let P=k===void 0?1/0:Qh(0,bx(.15,N-k));k=N;let G=3*(R.tide||0),D=0,H=0,Z=0,ie=(z,W,re,ee)=>{h(C,D++,z,W,re,0,N,0,ee)};for(let z=0;z<g.length;z++){if(R.eaten?.includes(z))continue;let W=g[z],re=N*2.45+z*4.13,ee=1.16+.052*Tt(re);h(_,H++,W.x,W.y,W.z,.052*Tt(re),z*2.4,.071*mn(re*.72),ee);for(let ge=0;ge<2;ge++){let Be=(N*.65+z*.379+.5*ge)%1;if(W.y+.28+Be*.61<G)continue;let te=re*.51+ge*Yn;ie(W.x+.324*Tt(te),W.y+.28+Be*.61,W.z+.324*mn(te),.056*Tt(Yn*Be))}}for(let z=0;z<b.length;z++){let W=b[z],{petals:re,top:ee,s:ge}=W,Be=R.star>z;W.open+=(Number(Be)-W.open)*(1-Math.exp(-P*3.2));let te=W.open,Se=ge*(.98+.33*te+.021*Tt(2*N+z));re.scale.set(Se,ge*(1.31-.19*te),Se),re.rotation.set(.19+.07*Tt(N*1.33+z),z*1.13+.32*te,.063*mn(N*1.51+z));for(let ce=0;ce<5;ce++){let ye=ce*2.4+z*.85,Fe=N*(.73+.054*ce)+ye,Je=ge*(1.13+.34*te+.28*Tt(2.43*Fe)),_e=ee.x+mn(Fe)*Je,he=ee.z+Tt(Fe)*Je,q=Qh(G,ee.y)+ge*(1.14+.22*Tt(Fe*4.7)+.14*ce)+.052*Tt(13*Fe),$=.17+.93*Tt(N*(24+1.2*ce)+ye),j=.72+.12*Tt(ye)+.18*te;for(let oe=-1;oe<=1;oe+=2)h(w,Z++,_e,q,he,.14*mn(3*Fe),-Fe,oe*$,j*oe,j,j)}if(te>.003)for(let ce=0;ce<12;ce++){let ye=(N*.41+ce*.412)%1,Fe=N*.78+ce*2.4,Je=ge*(.2+.77*ye);ie(ee.x+Je*mn(Fe),ee.y+ge*(.48+1.72*ye),ee.z+Je*Tt(Fe),.067*te*Tt(Yn*ye))}}let K=s[R.wood??0];if(B.visible=!!K,K){let[z,W]=K,re=e(z,W);B.position.set(z,re,W),B.rotation.set(.037*mn(2*N),.31,.079+.035*Tt(2.1*N));for(let ee=0;ee<6;ee++){let ge=(N*.47+ee/6)%1,Be=N*1.6+ee*2.4;ie(z+.392*mn(Be),re+.64+1.44*ge,W+.392*Tt(Be),.064*Tt(Yn*ge))}}for(let z=0;z<2;z++){let W=I[z],{tower:re,rotor:ee}=W,ge=R.towers>z;W.height=ge?bx(1,W.height+P*1.2):0;let Be=W.height;re.visible=ge,re.scale.y=Qh(.001,Be*Be*(3-2*Be)),z?ee.rotation.z=N*.61:(ee.rotation.y=N*.57,ee.scale.setScalar(1+.049*Tt(N*3.77)+.018*Tt(N*7.31)))}let U=M.attributes.color;for(let z of y){let W=z.active(R);if(z.shown!==W){z.shown=W;for(let re=z.start+3;re<z.end;re+=4)U.array[re]=W?p[re]:0;U.needsUpdate=!0}}_.count=H,w.count=Z,C.count=D,_.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=C.instanceMatrix.needsUpdate=!0}return T(0),k=void 0,{update:T,fruit:t,group:r}}var gn=Math.PI,fs=2*gn,{sin:et,cos:Qt,abs:wr,min:wl,max:Ao}=Math,se=(i=0,e=0,t=0)=>new Y(i,e,t),Dw=se(0,1,0),mA=se(0,0,1),_i=(i,e=0,t=1)=>wl(t,Ao(e,i)),hs=(i,e)=>1-Math.exp(-e*i),ef=i=>_i(i)**2*(3-2*_i(i)),ka=(i,e,t)=>i+Math.atan2(et(e-i),Qt(e-i))*t,Kn=(i,e=se())=>{let t=new Dt;return t.position.copy(e),i.add(t),t};function El(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Uw(){let i=[],e=[];for(let n=0;n<=9;n++){let s=n/9,r=.018+et(gn*s)**.74;for(let o=-1;o<=1;o++)i.push(o*r,s,.19*wr(o)*r+.3*s*s-et(gn*s)*.13);if(n<9)for(let o=0;o<2;o++){let a=3*n+o;e.push(a,a+1,a+3,a+3,a+1,a+4)}}let t=new yt;return t.setAttribute("position",new $e(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function Fw(){let i={egg:new Qi(1,12,8),chip:new mr(1,0),crown:new mr(1,1),stem:new hi(1,1,1,7),taper:new hi(.33,1,1,7),spike:new hi(.015,1,1,8),rim:new ro(1,.038,6,48),leaf:Uw()},e=new Jn({side:Ct}),t=new Bt({side:Ct});return function(s,r=!1){let o={};function a(h,f,d,p,v=0,m=0,g=0){let _=v?.isQuaternion?v:new tn().setFromEuler(new ui(v,m,g,"YXZ")),b=typeof p=="number"?se(p,p,p):p,y=[new nt().compose(d,_,b),new Oe(f)];(o[h]??=[]).push(y)}function c(h,f,d,p,v="stem"){let m=d.clone().sub(f);m.lengthSq()<1e-7||a(v,h,f.clone().lerp(d,.5),se(p,m.length(),p),new tn().setFromUnitVectors(Dw,m.normalize()))}function l(h,f,d,p,v,m){a("leaf",h,f,se(m,v,m),p,d)}function u(){for(let[h,f]of Object.entries(o)){if(!f.length)continue;let d=new Xn(i[h],r?t:e,f.length);for(let p=0;p<f.length;p++)d.setMatrixAt(p,f[p][0]),d.setColorAt(p,f[p][1]);s.add(d),f.length=0}}return{add:a,rod:c,leaf:l,flush:u}}}function Wp(i,e,t,n,s,r,o){i.background=new Oe(n),i.fog=new Sc(n,r,o);let a=new Qi(1,28,22),c=[],l=a.getAttribute("position"),u=new Oe(t),h=new Oe(s),f=new Oe(n);for(let p=0;p<l.count;p++){let v=l.getY(p),m=f.clone().lerp(v>0?u:h,_i(wr(v)*1.62)**.74);c.push(m.r,m.g,m.b)}a.setAttribute("color",new $e(c,3));let d=new gt(a,new Bt({side:fn,vertexColors:!0,fog:!1,depthWrite:!1}));return d.scale.setScalar(wl(e.far*.83,Ao(90,o*1.4))),d.renderOrder=-10,i.add(d),()=>d.position.copy(e.position)}function Xp(i,e,t,n,s,r,o,a=0,c=0){i.update(e,t,n,s),i.root.position.copy(r),i.root.rotation.set(a,o,c,"YXZ")}function qp(i){let e=Math.tan((i.fov||54)*gn/360);return _i(.51/e*Ao(1,1.04/i.aspect),.88,1.94)}function Yp(i){let e=0;return(t,n,s)=>(e=s&&n.held?e+t:0,!s||!n.tap&&e<i?!1:(e=0,!0))}function Kp(i,e,t){return{title:i,hint:e,progress:"Complete",action:"Done",returning:!0,done:t}}function Tl(i,e,t,n,s,r){for(let o=0;o<s;o++)i.leaf(n[o%n.length],e,fs*o/s,r+.14*et(o*2.4),t,t*.27)}function Zp(i,e,t,n,s,r,o){let a=Kn(i,t),c=e(a,!0),l=El(o);for(let u=0;u<s;u++){let h=se(l()-.5,l()-.5,l()-.5).multiply(n);c.add("chip",r,h,.014+l()*.032)}return c.flush(),u=>{a.position.y=t.y+.74*et(u*.54),a.rotation.y=.043*u}}function Jp(i,e,t){let n=Kn(i),s=e(n,!0);for(let o=0;o<24;o++){let a=o*fs/24;s.add("chip",o%3?t:16775631,se(et(a),.17*et(5*a),Qt(a)),se(.035,.052,.035),0,a)}s.flush();let r=2;return n.visible=!1,{start(o){r=0,n.position.copy(o),n.visible=!0},update(o){n.visible&&(r+=o,n.scale.setScalar(.56+ef(r/.8)*1.85),n.position.y+=o*1.45,n.rotation.y+=o,n.visible=r<.89)}}}function Ow(i){let e=new Fn(122,122,86,86),t=e.getAttribute("position"),n=[],s=new Oe(14795409),r=new Oe(2459020);e.rotateX(-gn/2);for(let a=0;a<t.count;a++){let c=t.getX(a),l=t.getZ(a),u=et(l*.93+c*.32+1.1*Qt(.61*c)),h=.7*et(.25*c+et(.4*l))+.3*Qt(l*.47)+.17*u;t.setY(a,h);let f=r.clone().lerp(s,_i(.57-h*.42+u*.14));n.push(f.r,f.g,f.b)}e.setAttribute("color",new $e(n,3)),e.computeVertexNormals();let o=new gt(e,new Jn({vertexColors:!0}));o.position.set(-7,-1,12),i.add(o)}function Vp(i,e,t,n,s){let r=Kn(i),o=e(r),a=Kn(r),c=e(a),l=El(14031+s);for(let u=0;u<n;u++){let h=se((u%4-1.5)*.95,l()*1.45,(u/4|0)*1.42+l()*.51),f=u%3===0?16738128:16761149;o.add("egg",f,h,se(.085,.18,.31)),o.add("egg",1652038,h.clone().add(se(0,0,.11)),se(.091,.185,.058)),o.add("egg",16774862,h.clone().add(se(0,0,-.11)),se(.086,.18,.035));for(let d of[-1,1])o.add("chip",6176,h.clone().add(se(.062*d,.04,.215)),.035),o.leaf(1681304,h.clone().add(se(.026*d,0,.015)),d*2.6,1.65,.18,.036),c.add("chip",f,h.clone().add(se(0,d*.07,-.369)),se(.024,.061,.16),d*.62)}return o.flush(),c.flush(),u=>{let h=s+u*.35;r.position.copy(t).add(se(5.4*et(h),.67*et(2*h),4.4*Qt(h))),r.rotation.y=Math.atan2(5.4*Qt(h),-4.4*et(h)),r.rotation.z=.09*et(h),a.position.x=.061*et(14*u+s)}}function Bw(i,e,t,n){let s=Kn(i,t),r=e(s),o=Kn(s),a=e(o),c=e(o,!0),l=[[16729712,16755582],[10579421,15773183],[16746275,16767075],[1690273,9437161]];r.rod(1338985,se(0,-5.8,0),se(),.21,"taper");for(let h=0;h<13;h++)r.leaf(h%2?4045209:1478277,se(0,-4.9+h*.33,0),h*2.4,1,.95+(12-h)*.057,.28);Tl(a,se(),1.65,l[n],12,1.16),Tl(a,se(0,.25,0),1.21,l[n].slice().reverse(),9,.78),c.add("egg",n===3?13238271:16772490,se(0,.59,0),se(.34,.57,.34));for(let h=0;h<10;h++){let f=h*fs/10,d=se(.53*Qt(f),.9+.12*et(3*f),.53*et(f));a.rod(16758594,se(),d,.033,"taper"),c.add("chip",16775881,d,.09)}r.flush(),a.flush(),c.flush();let u=0;return(h,f,d,p)=>{u+=(+d-u)*hs(4,f);let v=(d?1:p?.85:.63)+u*.37;o.rotation.y=h*.27,o.scale.set(v,.95+.12*et(2*h+n),v),o.rotation.z=.11*et(h+n),o.position.y=.13*Qt(h*1.84+n)}}function kw(i,e,t,n){let s=Wp(i,e,8448226,1535628,672351,7,40);Ow(i);let r=El(321),o=n(i),a=n(i,!0),c=se(4,2.75,-1.6),l=[c,se(4,3.4,19),se(-15,4.1,28),se(-25,2.7,8),c],u=l.slice(1).map((B,I)=>Bw(i,n,B,I)),h=["rain bells","ember fans","storm lilies","blue spring"],f=[Vp(i,n,se(-1,3,9),12,0),Vp(i,n,se(-7,4,23),9,4),Vp(i,n,se(-21,2,10),9,9)],d=Zp(i,n,se(-9,4,12),se(50,10,48),275,9825765,4),p=Jp(i,n,16774069);for(let B=0;B<78;B++){let I=fs*B/78,k=B%3===0?6:23+r()*5,T=se(-10+et(I)*k,-1,14+Qt(I)*k),N=1+r()*4;o.add("crown",B%2?3765625:4350070,T,se(1.6+r(),N,1.7+r()),.1,I,.1);for(let G=0;G<4;G++){let D=T.clone().add(se(r()*2-1,N*.79,r()*2-1));o.leaf(G%2?2800288:5614960,D,G*2.4,.23+r()*.65,1+r()*2,.28),o.add("chip",8020142,D,se(.33,.8,.33),0,0,G*.21)}if(B%2)continue;let R=T.clone().add(se(0,N*.8,0)),P=B%4?16735573:15439924;for(let G=-2;G<=2;G++){let D=R.clone().add(se(.34*G,.85+r()*.44,r()*.7-.35));o.rod(P,R,D,.11,"taper");for(let H of[-1,1]){let Z=D.clone().add(se(.29*H,.35+r()*.3,.12));o.rod(P,D,Z,.06,"taper"),a.add("chip",16762516,Z,.063)}}}for(let B=0;B<40;B++){let I=fs*B/40,k=6+r()*4,T=se(-10+et(I)*k,r()*.55-1.3,13+Qt(I)*k);o.add("egg",15495515,T,se(.55,.18,.58),.25,I,.1),o.add("egg",16764017,T.clone().add(se(.17,.16,0)),se(.47,.13,.42),.25,I,.2)}o.flush(),a.flush();let v=new Bt({color:8519663,transparent:!0,opacity:.045,blending:po,depthWrite:!1}),m=new hi(.46,1.85,18,10,1,!0);for(let B=0;B<16;B++){let I=new gt(m,v);I.position.set(8-r()*38,7,r()*34),I.rotation.z=-.32,i.add(I)}let g=se(0,3,2.65),_=g.clone(),b=Yp(.52),y=0,S=0,M=Math.atan2(4,16.35),x=M,w=0,F=0,C=0;return{step(B,I){S+=B;let k=l[y+1],T=k?k.clone().sub(g):se(),N=k?k.clone().sub(_).setY(0).normalize():se(et(M),0,Qt(M)),R=se(-N.z,0,N.x),P=T.dot(N),G=k&&T.length()<3.35;I.tap&&!G&&(F=.72),F=Ao(0,F-B);let D=I.held||F>0,H=_i(I.y+(D?1:0),-1,1);if(k){M=ka(M,Math.atan2(N.x,N.z),hs(3.7,B));let ge=_i(P*.35+.26,.6,3.5);w=_i(w+I.x*6.3*B,-ge,ge),wr(I.x)<.1&&(w*=Math.exp(-1.65*B));let Be=k.clone().sub(_).setY(0).length(),te=_i(P-H*B*(D?8.6:5.55),2.45,Be),Se=g.y;g.copy(k).addScaledVector(N,-te).addScaledVector(R,w),g.y=Se+(k.y+.3*et(S*1.37)-Se)*hs(2,B),x=ka(x,M-I.x*.42+(H<-.1?gn:0),hs(6,B)),G=g.distanceTo(k)<3.35}else C+=B;Xp(t,B,"swim",I.rank,S,g,x,.06*et(S*2.91),.18*I.x);let Z=qp(e),ie=se(et(M),0,Qt(M));e.position.copy(g).addScaledVector(ie,-5.35*Z),e.position.y+=2.51*Z;let K=g.clone().addScaledVector(ie,3.3);K.y+=.94,e.lookAt(K),s(),b(B,I,G)&&(p.start(k.clone().add(se(0,.45,0))),_.copy(g),y++,w=0,F=0),u.forEach((ge,Be)=>ge(S,B,Be<y,Be===y)),f.forEach(ge=>ge(S)),d(S),p.update(B);let U=l[y+1];if(!U)return Kp("Undertow","Gardens restored \u2022 Returning to shore",C>=1.1);let z=g.distanceTo(U),W=z<3.35,re=y===3,ee=re?"Return":"Bloom";return{title:"Undertow",hint:W?(I.held?"Keep holding ":"Tap ")+ee+(re?" to finish":" to wake the "+h[y]):"Hold Swim to reach the "+h[y]+" \u2022 "+Math.ceil(z)+" m",progress:re?"Final swim":y+" / 3 gardens",action:W?ee:"Swim",done:!1}}}}function zw(i,e){let t=Kn(i),n=e(t),s=e(t,!0);n.add("egg",1398900,se(),se(.91,.34,1.25)),n.add("egg",13041650,se(0,-.12,.04),se(.9,.26,1.2));let r=[];for(let h of[-1,1]){n.add("egg",729139,se(h*.54,.17,.84),se(.13,.125,.18)),s.add("chip",15989202,se(h*.56,.26,.89),.062),n.rod(3779237,se(h*.29,0,.9),se(h*.57,.12,1.55),.14,"taper");let f=Kn(t,se(h*.46,.04,.1)),d=e(f),p=e(f,!0);for(let v=0;v<12;v++){let m=v/11,g=1.03-.91*m,_=se(h*1.97*m,-.12*m,-.22*m-.53*m*m);d.add("egg",v%3?2330525:4042662,_,se(.27,.205-.13*m,g)),v%2===0&&p.add("egg",10289123,_.clone().add(se(0,.18-.107*m,g*.31)),se(.081,.037,.104))}d.flush(),p.flush(),r.push({side:f,s:h})}n.flush(),s.flush();let o=[],a=t,c=new hi(.065,.09,.55,7),l=new Jn({color:2196894});for(let h=0;h<6;h++){a=Kn(a,se(0,0,h?-.52:-1.06));let f=new gt(c,l);f.position.z=-.27,f.rotation.x=gn/2,a.add(f),o.push(a)}let u=e(a,!0);return u.add("egg",16768134,se(0,0,-.58),se(.15,.09,.33)),u.flush(),(h,f,d)=>{t.position.copy(h),t.rotation.set(.1*et(2*f),gn-ef(d*.75)*gn,.24*Qt(f*1.3));for(let{side:p,s:v}of r)p.rotation.z=v*.46*et(3.28*f);o.forEach((p,v)=>{p.rotation.y=.16*et(f*3.3-v*.5),p.rotation.x=.087*Qt(f*3-v*.4)})}}function Hw(i,e){let t=e(i),n=El(820);for(let a=0;a<108;a++){let c=a%2?1:-1,l=a>34,u=c*((l?32:17)+n()*(l?29:7)),h=n()*171-15,f=n()*3.5+1.6,d=n()*(l?25:16)+7;t.add("taper",a%2?8934477:8542805,se(u,d*.38,h),se(f*1.3,d*1.21,f*1.23));for(let p=0;p<5;p++){let v=[10575681,11432784,12615764,16759671,5732427][p];t.add("crown",v,se(u,d*(.19+p*.192),h),se(f*(1.3-p*.13),d*.25,f*(1.4-p*.15)))}for(let p=0;p<6;p++){let v=p*2.39996;t.add("crown",p%2?5410921:10929251,se(u+f*.59*et(v),d*1.14,h+f*.53*Qt(v)),se(f*.47,f*.32,f*.48))}}for(let a=0;a<118;a++){let c=se(n()*61-30,.16,n()*151-16);t.add("chip",10086877,c,se(1+n()*3,.083,.35))}t.flush();let s=new gt(new Fn(270,280),new Vc({color:1346967,shininess:74,specular:13762559}));s.rotation.x=-gn/2,s.position.z=53,i.add(s);let r=Kn(i),o=e(r,!0);for(let a=0;a<34;a++){let c=se(n()*91-45,21+n()*15,n()*144);for(let l=0;l<5;l++)o.add("crown",16773084,c.clone().add(se(l*3,et(gn*l/4)*1.2,0)),se(4.5,1.3+n(),3))}return o.flush(),a=>{r.position.x=1.2*et(a*.37)}}function Gw(i,e,t,n){let s=Kn(i,t),r=e(s),o=e(s,!0),a=n===5;r.add("rim",877675,se(),3.25),o.add("rim",a?16765028:11337709,se(0,0,-.02),2.98);for(let l=0;l<24;l++){let u=fs*l/24,h=se(3.16*et(u),3.16*Qt(u),0),f=se(3.7*et(u+.11),3.7*Qt(u+.11),-.04);r.rod(l%3===0?16761684:2662295,h,f,.165,"taper"),o.add("chip",l%3?16774590:16759622,f,.096)}for(let l of[-1,1])for(let u=0;u<6;u++){let h=(.54+.052*u)*gn,f=se(l*3.21*et(h),3.21*Qt(h),0),d=f.clone().add(se(l*(3.27-u*.39),2.15-u*.44,-.2));r.rod(u%2===0?16763507:16773570,f,d,.27,"spike"),o.add("chip",10289129,d,.11)}r.flush(),o.flush();let c=0;return(l,u,h,f)=>{h&&(c+=l),s.visible=c<.68,s.rotation.z=.052*et(u*1.17+n)+c*.67,s.scale.setScalar(h?1+c*1.8:f?1+.026*et(u*3.25):.97)}}function Vw(i,e,t,n){let s=Wp(i,e,3054279,16767404,8832954,20,91),r=Hw(i,n),o=[se(0,12,18),se(-4,14,34),se(1,16,51),se(5,12,68),se(-2,14,85),se(-5,15,101)],a=o.map((S,M)=>Gw(i,n,S,M)),c=zw(i,n),l=Jp(i,n,16770979),u=Zp(i,n,se(0,12,55),se(28,8,112),215,16774859,132),h=se(0,12,0),f=se(-4,15,113),d=Yp(.62),p=0,v=0,m=0,g=0,_=0,b=0,y=0;return{step(S,M){p+=S;let x=o[v]||f,w=x.z-h.z;o[v]&&M.tap&&(_=1.24),_=Ao(0,_-S);let F=_>0||M.held,C=x.x-h.x;y=o[v]&&w<=3.91&&Math.hypot(C,x.y-h.y)>=2.14&&wr(M.x)<.1?y+S:0;let I=y>.65&&F,k=!o[v]||I?_i(C*2,-5,5):-M.x*6.4;if(m+=(k-m)*hs(7,S),b)b+=S,h.z+=S*4.3;else{h.x=_i(h.x+m*S,-11,11),wr(M.x)<.08&&wr(C)<1.65&&(h.x+=C*hs(2.35,S));let G=x.y+(F||!o[v]?.12:-3.26)+.28*et(p*1.87);h.y+=(G-h.y)*hs(F?2.2:1.08,S);let D=Math.hypot(x.x-h.x,x.y-h.y)<2.14,H=5.5+_i(M.y,-1,1)*2.3,Z=o[v]?x.z-(D?0:3.9):x.z-3.5;h.z+=Ao(0,wl(S*H,Z-h.z)),o[v]&&h.z>=x.z-.002&&D&&(l.start(x),v++,y=0,_=Ao(_,.52)),d(S,M,!o[v]&&f.z-h.z<4.35)&&(b=.001,l.start(f))}g+=(m*.066-g)*hs(6,S),Xp(t,S,"glide",M.rank,p,h,m*.039,.035*et(p*3)+(F?-.083:.08),-g),r(p),u(p),a.forEach((G,D)=>G(S,p,D<v,D===v));let T=f.clone();b?(T.x+=3.5*et(b*1.8),T.y+=1.75*et(b*1.12),T.z+=b*4.32):T.y+=.42*et(p*2.3),c(T,p,b);let N=qp(e);if(e.position.set(h.x*.76,h.y+2.46*N,h.z-6.3*N),x=o[v]||f,e.lookAt(h.x*.65+x.x*.35,h.y+.42,h.z+6),s(),l.update(S),b)return Kp("Windways","Windray freed \u2022 Returning to shore",b>=2.2);if(!o[v]){let G=f.z-h.z<4.35;return{title:"Windways",progress:"Rescue",action:G?"Free ray":"Glide",done:!1,hint:G?M.held?"Keep holding to free the windray":"Tap Free ray to finish":"Six hoops cleared \u2022 Gliding to the windray"}}let R=x.x-h.x,P;return y>.65?P=M.held?"Keep holding Lift to line up":"Hold Lift to line up with this hoop":wr(R)>1.51?P="Steer "+(R>0?"left":"right")+" and hold Lift":h.y<x.y-1?P="Hold Lift to climb into the hoop":h.y>x.y+1.62?P="Glide down toward the lower hoop":P="Hold Lift and ride the updraft",{title:"Windways",hint:P,progress:v+" / 6 hoops",action:"Lift",done:!1}}}}function Mx(i,e,t){let n=Kn(i),s=e(n),r=Kn(n,se(0,.59,.2)),o=e(r);n.scale.setScalar(t),s.add("egg",1671062,se(0,.41,0),se(.29,.28,.43)),s.add("egg",16764259,se(0,.36,.14),se(.253,.254,.39)),o.add("egg",16748328,se(0,.1,0),se(.253,.25,.26)),o.add("egg",16773831,se(0,.04,.12),se(.21,.17,.18)),o.rod(16751126,se(0,.098,.17),se(0,.042,.57),.145,"spike");for(let c=-2;c<=2;c++)o.leaf(c%2?16761656:16077629,se(c*.038,.25,0),gn+c*.43,.88,.42-c*c*.032,.084);let a=[];for(let c of[-1,1]){let l=Kn(n,se(c*.21,.54,0)),u=e(l);o.add("egg",74812,se(c*.207,.14,.145),se(.052,.08,.07)),o.add("chip",16776952,se(c*.236,.173,.188),.021),s.rod(14510371,se(c*.14,.026,0),se(c*.1,.31,0),.037),s.add("egg",16286251,se(c*.14,.036,.069),se(.056,.037,.137)),s.leaf(1402233,se(c*.07,.49,-.17),gn+c*.22,1.8,1.14,.095),s.add("egg",16758338,se(c*.295,.239,-1.2),se(.065,.033,.08)),u.add("egg",965536,se(c*.32,0,0),se(.45,.11,.24));for(let h=0;h<7;h++){let f=se(c*(.14+h*.085),0,0),d=se(c*(.29+h*.136),-.03,-.49+h*.06);u.rod(h%2?1127518:2581911,f,d,.084,"spike"),u.add("chip",11862002,f.clone().lerp(d,.54).add(se(0,.052,0)),.04)}u.flush(),a.push({s:c,side:l})}return o.flush(),s.flush(),(c,l,u,h)=>{n.position.copy(c),n.rotation.y=u;for(let{side:f,s:d}of a)f.rotation.order="YXZ",f.rotation.y=d*(1-h)*1.3,f.rotation.z=d*(-.24+(h*.87+.068)*et(13*l));r.rotation.y=et(2.67*l)*.3,r.rotation.x=et(4.2*l)*.14}}function wx(i,e,t,n){let s=r=>e.clone().add(se(0,-r,0));i.add("taper",7818040,s(12),se(.69*t,22.5,.69*t)),i.add("stem",7688249,s(.63),se(.96*t,1.07,.96*t)),i.add("stem",7317063,s(.1),se(t,.2,t)),i.add("stem",11585888,s(.04),se(t*.8,.092,t*.8));for(let r=0;r<18;r++){let o=r*fs/18,a=se(et(o),0,Qt(o)),c=e.clone().addScaledVector(a,t*.93),l=c.clone().add(se(0,-.42,0));if(i.add("crown",r%3===0?5411399:3505237,l,se(.81,.46,.85)),i.rod(8144948,s(3.4),l,.41,"taper"),i.leaf(r%2?2392416:8432717,l,o,1.77,1.15,.42),r%3===0){let u=l.clone().add(se(.45,-2-n()*3,.4));i.rod(4752221,l,u,.068);for(let h=1;h<=5;h++)i.leaf(6860628,l.clone().lerp(u,h/5),o+h*2.4,2.51,.48,.15)}r%3===1&&(i.add("egg",r%2?16739398:16763459,c.clone().add(se(0,.16,0)),se(.124,.24,.122)),Tl(i,c,.42,[16745313,16764759],5,.98))}}function Ww(i,e,t,n){let s=Wp(i,e,3904715,16767904,14527625,13,59),r=El(78045),o=n(i),a=n(i,!0),c=[se(0,0,0),se(0,1,8),se(-1,1.95,16),se(1.2,2.36,24),se(1.35,3.55,32),se(-.6,4.18,40),se(.5,5.1,48)],l={2:1,4:-1,5:1},u={};for(let T=0;T<c.length;T++){let N=c[T];if(wx(o,N,T===6?3.5:2.48,r),!l[T])continue;let R=N.clone().add(se(-l[T]*6.33,.45,0));wx(o,R,2.19,r);let P=Kn(i,R),G=n(P,!0),D=n(P);D.add("egg",16751383,se(),se(.39,.67,.39)),G.add("rim",16768624,se(),.91),G.add("chip",16771206,se(0,.24,-.25),se(.27,.35,.25)),Tl(D,se(0,-.45,0),.67,[16751906,16763977],8,1.18),Tl(D,se(0,.5,0),.52,[4632184,12109632],5,.92),D.flush(),G.flush(),u[T]={q:R,sprout:P}}for(let T=0;T<106;T++){let N=se((T%2?1:-1)*(12.5+r()*29),-4+r()*16,r()*95-14),R=1.4+r()*3.9;o.add("taper",5849660,N.clone().add(se(0,-19,0)),se(R*.66,38,R*.65));for(let P=0;P<6;P++){let G=P*fs/6;o.add("crown",P%2?2456168:4754776,N.clone().add(se(R*et(G)*.74,r()*1.6,R*Qt(G)*.74)),se(R*.85,.49*R,R*.85))}o.add("crown",T%3?7708227:13737026,N.clone().add(se(0,R*.46,0)),se(R,.7*R,R)),a.add("crown",T%2?16768950:16772561,se(r()*60-30,-9-r()*4,r()*77-13),se(9,5,5))}let h=c[6].clone().add(se(-.89,0,1.48));for(let T=0;T<15;T++){let N=fs*T/15;o.add("egg",T%2?11956280:9986873,h.clone().add(se(.86*et(N),.15,.86*Qt(N))),se(.46,.16,.12),0,N,.14*et(T))}o.flush(),a.flush();let f=Mx(i,n,1.22),d=Mx(i,n,1.53),p=Jp(i,n,16768873),v=Zp(i,n,se(0,4,23),se(28,16,56),210,16771207,17),m=c[0].clone(),g=se(),_=se(),b=Yp(.53),y=!1,S=0,M=0,x=0,w=!1,F=!1,C=0,B=0,I=0,k=0;return{step(T,N){S+=T;let R=M+1;if(w&&R<6&&x>.77&&N.tap&&(y=!0),!w&&!B){let z=b(T,N,!0)||y;if(y=!1,M===6)z&&(B=.001,p.start(h));else{wr(N.x)>.33&&(k=Math.sign(N.x));let W=l[R]&&l[R]===k;_.copy(W?u[R].q:c[R]),I=ka(I,Math.atan2(_.x-m.x,_.z-m.z),hs(7,T)),z&&(F=!!W,w=!0,g.copy(m),x=0)}}if(w){x=wl(1,x+T);let z=x*.72+.28*ef(x);m.lerpVectors(g,_,z),m.y+=x*(1-x)*11.2,I=ka(I,Math.atan2(_.x-g.x,_.z-g.z),hs(15,T)),x>=1&&(M=R,w=!1,F&&(C++,u[R].sprout.visible=!1),p.start(m),k=0)}B&&(B+=T);for(let[z,{q:W,sprout:re}]of Object.entries(u))re.position.y=W.y+1.32+.16*et(3*S+Number(z)),re.rotation.y=.6*et(1.84*S);let P=ef(B/1.51),G=h.clone().add(se(-5+Qt(S)*3,4+.86*et(S*2),3+et(S)*3));G.lerp(h.clone().add(se(-1.24,0,0)),P),f(h,S,ka(gn,-gn/2,P),.18+.14*et(S*1.33)),d(G,S,ka(S+gn,gn/2,P),1-P),Xp(t,T,w?"jump":"idle",N.rank,S,m,I,w?-.23*et(x*fs):0);let D=qp(e),H=w?g.y+(_.y-g.y)*x:m.y,Z=w?_:c[wl(M+1,6)];e.position.set(m.x*.96,H+4.65*D,m.z-6.2*D);let ie=_i(e.aspect*.2,.09,.32);if(e.lookAt(m.x+(Z.x-m.x)*ie,H+.65+(w?.85*et(gn*x):0),m.z+3),s(),v(S),p.update(T),B)return{...Kp("Cloudroot","Fern is safe \u2022 Returning to shore",B>=2.34),progress:"Home \u2022 "+C+" seeds",seeds:C};let K=l[M+1],U="Tap Jump for the next crown, or hold to chain jumps";return w?U=F?"Landing on an amber seed":"Landing on crown "+R+" of 6":M===6?U=N.held?"Keep holding to call Fern":"Tap Call to reunite Fern with her parent":K&&(U=k===K?"Amber route selected \u2022 tap Jump":"Tap Jump, or steer "+(K>0?"right":"left")+" first for a seed"),{title:"Cloudroot",progress:(M===6?"Nest":M+" / 6")+" \u2022 "+C+" seeds",seeds:C,hint:U,action:M===6?"Call":"Jump",done:!1}}}}function Tx(i,e,t,n){n.root.parent!==e&&e.add(n.root);let s={reef:kw,wind:Vw,cloud:Ww}[i];if(!s)throw new RangeError("Unknown expedition "+i);let r=s(e,t,n,Fw()),o;return{step(a,c={}){return o?.done||(o=r.step(a,{x:0,y:0,...c})),o}}}var ii={reef:{name:"Undertow",at:[0,10],reward:"fins",tip:"Restore three coral gardens"},wind:{name:"Windways",at:[34,18],reward:"wings",tip:"Guide a windray through six hoops"},cloud:{name:"Cloudroot",at:[-34,-18],reward:"legs",tip:"Leap to the nest and call Fern"}},Zs={legs:["Spring legs","Run faster and spend less breath."],armor:["Stone plates","Take less damage and bite harder."],fins:["Tide fins","Swim faster and recover health in deep water."],wings:["Wind sails","Get a tailwind while sprinting and more time to escape."]},Xw=[[-14,-16],[15,-22],[0,-38]],qw=[[-10,21],[12,27]],Al=[0,38],Ks=[[17,13],[-20,-12],[6,-32],[-36,11],[37,-8]],Tr={east:[54,-19],west:[-54,-19]},Gt=(i,e)=>Math.hypot(e[0]-i[0],e[1]-i[1]),Er=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function Ar(){return{version:1,pos:[0,17],heading:Math.PI,hp:100,breath:100,gen:1,meals:0,star:0,rank:{legs:0,fins:0,wings:0,armor:0,star:0},eaten:[],trips:[],taught:[],track:"",finish:"",seeds:0,wood:0,towers:0,time:0,tide:0,route:"",remaining:0,charted:!1,won:!1,best:0,kills:0,ward:0,hunters:Ks.map(i=>({pos:[...i],hp:100,attack:0,cool:0})),notes:0}}function za(i){let e=t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&Math.hypot(...t)<72;return i?.version===1&&e(i.pos)&&Array.isArray(i.hunters)&&i.hunters.length===Ks.length&&i.hunters.every(t=>e(t.pos)&&Number.isFinite(t.hp))&&Object.keys(Ar().rank).every(t=>Number.isFinite(i.rank?.[t]))&&Array.isArray(i.eaten)&&Array.isArray(i.trips)&&i.trips.every(t=>Object.hasOwn(ii,t))&&[i.time,i.gen,i.star,i.hp,i.meals,i.tide,i.towers,i.wood,i.remaining].every(Number.isFinite)&&i.star>=0&&i.star<=3&&Number.isInteger(i.gen)&&i.gen>=1&&i.gen<=4&&i.meals>=0&&i.meals<=3&&Number.isInteger(i.towers)&&i.towers>=0&&i.towers<=2&&Number.isInteger(i.wood)&&i.wood>=i.towers&&i.wood<=Math.min(2,i.towers+1)&&(!i.taught||Array.isArray(i.taught)&&i.taught.every(t=>Rr(i).includes(t)))&&(!i.route||Object.hasOwn(Tr,i.route))}function Yw(i,e){let t=-1,n=1/0;return e.forEach((s,r)=>{let o=Gt(i.pos,s);!i.eaten.includes(r)&&o<n&&(n=o,t=r)}),t}function Rr(i){return i.star===3?[...i.trips,"star"]:i.trips}var Ha=i=>i==="star"?"Starfall Grove":ii[i].name,jp=i=>i==="east"?"Dawn Spires":"Moonwood";function tf(i){return i.gen>=4?"":Rr(i).find(e=>!i.taught?.includes(e))||""}function Rl(i){return i.gen<4&&(i.meals>=3||i.huntMedal===!0||!!tf(i))}function Ga(i,e,t=i.track){return i.route?[Tr[i.route],jp(i.route),"Call","Reach high ground and call Pip before time runs out."]:t==="star"&&i.star<3?[Xw[i.star],"Starfall Grove","Sing","Find the next flower and sing in the green band."]:i.won?null:i.gen<4?[e[Yw(i,e)],["","Feed Pip","Raise the heir","Grow your family"][i.gen],"Feed","Feed Pip three gold fruits or finish a new adventure."]:i.towers<2?i.wood>i.towers?[Al,"Return to the village","Build","Carry the reeds to the village and build a tower."]:[qw[i.wood],"Gather reeds","Gather","Collect a bundle of reeds for the next tower."]:i.charted?[Al,"The Long Tide","Escape","Choose an escape route at the village."]:[Al,"Reach orbit","Launch","Launch from the village and scan four worlds."]}function nf(i){return i.won?4:i.gen<4?0:i.towers<2?1:i.charted?3:2}function Ex(i,e){return nf(i)!==3||!Object.hasOwn(Tr,e)||i.route?!1:(i.route=e,i.remaining=Ro(i),i.safeWave=-1,i.crest=0,i.tide=0,i.track="",!0)}function Ax(i,e){if(!Object.hasOwn(Zs,e)||!Rl(i)||i.rank[e]>=3)return!1;let t=tf(i);return i.huntMedal?i.huntMedal=!1:i.meals>=3?i.meals=0:i.taught=[...i.taught||[],t],i.rank[e]++,i.gen++,i.breath=i.hp=100,i.gen===4&&(i.meals=0),i.rush||i.hunters.forEach((n,s)=>{n.hp<=0&&Gt(i.pos,Ks[s])>6&&Object.assign(n,{hp:100,pos:[...Ks[s]],attack:0,cool:2,stun:0,lunge:0,alert:0,death:0})}),!0}function Rx(i,e,t=0){if(e==="cloud"&&(i.seeds=Math.max(i.seeds,t)),!ii[e]||i.trips.includes(e))return!1;i.trips.push(e);let n=ii[e].reward;return i.rank[n]=Math.min(3,i.rank[n]+1),i.hp=i.breath=100,!0}function Cx(i,e,t=!1){return!e||e.hp<=0||Gt(i.pos,e.pos)>3.05||!t&&i.breath<10?0:(t||(i.breath-=10),e.hp=Math.max(0,e.hp-(t?33:26)-i.rank.armor*5),e.hp?1:(e.attack=0,i.kills++,i.hp=Math.min(100,i.hp+24),i.breath=Math.min(100,i.breath+14),2))}function Ro(i){return 38+3*i.trips.length+2*i.rank.wings+i.seeds}function Ix(i){return i.won||!i.route||i.remaining<=0||Gt(i.pos,Tr[i.route])>3?!1:(i.best=Math.min(i.best||1/0,Ro(i)-i.remaining),i.finish=i.route,i.route="",i.won=!0,i.track="",i.remaining=i.tide=0,!0)}var it=(i,e,t="",n=!1)=>'<button data-go="'+i+'" class="'+(n?"sun":"")+'">'+e+(t?"<small>"+t+"</small>":"")+"</button>",Kw=["Raise four generations","Build both watchtowers","Survey four worlds","Escape the Long Tide"];function sf(i){let e=nf(i),t=["Generation "+i.gen+" / 4",i.towers+" / 2 towers",i.charted?"Surveyed":"Launch from the village",i.route?"Call Pip on the ridge":"Choose one ridge"];return'<ol class="chapters">'+Kw.map((n,s)=>'<li class="'+(s<e?"done":s===e?"current":"")+'"><b>'+(s<e?"\u2713":s+1)+"</b><div>"+n+"<small>"+(s<e?"Complete":t[s])+"</small></div></li>").join("")+"</ol>"}function Cl(i,e){let t=Ga(i,e,"");return t?i.gen<4?"Generation "+i.gen+" of 4 \xB7 "+i.meals+" / 3 fruit. Defeat a hunter or finish a new adventure to evolve now.":t[3]:"You saved Pip. Explore freely or view the ending."}function Px(i,e,t){let n={cell:"Steer through three pools. Collect three gold clusters in each. Burst past pink hunters. Blue gifts absorb a sting.",orbit:"Steer to each world and scan inside its ring. After four scans, choose a ridge to escape the flood.",star:"At each flower, tap Sing as the marker crosses the green band. Sing two, then three, then four notes. A miss costs nothing.",reef:"Swim to each of three gardens and use Bloom. Follow the beacon home and use Return. You can hold the action button.",wind:"Guide the windray through six hoops, then reach the ray and use Free ray.",cloud:"Jump between the crowns. When you reach the nest, use Call to bring Fern home."},s=e==="shore"&&i.track==="star"?"star":e;return'<div class="nextstep"><strong>'+(e==="title"?i.won?"Your family is safe":"Get Pip to high ground":s==="shore"?"Your next step":s==="cell"?"Begin as a cell":s==="orbit"?"Orbital survey":Ha(s))+"</strong><p>"+(n[s]||(e==="title"&&i.gen===1&&!i.meals&&!i.trips.length?"Start as a cell or go straight to shore. The flood waits until you choose an escape route.":Cl(i,t)))+"</p></div>"+sf(i)+"<p><strong>Wild Rush.</strong> Choose this at the title for a separate 75-second challenge. Grab 12 pearls and race to the green beacon. Your family save stays safe.</p><p><strong>Move</strong> with WASD or the left stick. Drag to look. Hold \u2191 or the gold Follow button on shore. Press E or tap the gold action when you arrive.</p><p><strong>Grow.</strong> Feed Pip three times, defeat a hunter or finish a new adventure on the Map. Choose a trait and press Evolve. Generation four can build.</p><p><strong>Defend Pip.</strong> Use Bite (F or left click). Brace (B or right click) just before a lunge to counter. Use Space or tap Run to dash through a hunter or a wave.</p><p><strong>Finish.</strong> Gather and deliver reeds twice, then launch at the village. Scan four worlds, choose one ridge and call Pip at the top. You only need one rescue to finish.</p>"+it("back","Got it","",!0)}function Lx(i){let e=Rr(i),t={star:"Lantern call",...Object.fromEntries(Object.entries(ii).map(([r,o])=>[r,Zs[o.reward][0]]))},n=r=>r==="star"?it(r,"Starfall Grove <span>"+i.star+" / 3</span>","Sing to three flowers \xB7 Lantern call"):it(r,ii[r].name,ii[r].tip+" \xB7 "+t[r]),s=e.map(r=>'<div class="earned"><div><b>\u2713 '+Ha(r)+"</b><small>"+t[r]+" earned</small></div>"+(r==="star"?"":it("replay-"+r,"Replay"))+"</div>").join("");return'<div class="divider">Adventures <span>'+e.length+" / 4 complete</span></div>"+(e.length<4?'<p class="aside">'+(i.gen<4?"Finish a new adventure to earn an evolution instead of collecting three fruit.":"Optional. Your family can finish the story without these.")+"</p>":"")+["star",...Object.keys(ii)].filter(r=>!e.includes(r)).map(n).join("")+s}function Nx(i,e,t,n){let[s,r,o]=e,a=nf(i),c=n?"Hold Follow":"Hold \u2191",l=n?"Tap "+o:"Press E",u={Feed:"feed Pip",Gather:"gather reeds",Build:"build tower "+(i.towers+1),Launch:"launch to orbit",Escape:"choose a ridge",Call:"call Pip to safety"},h={Feed:"gold fruit",Gather:"the reeds",Build:"the village",Launch:"the launch site",Escape:"the village",Call:"high ground"};if(o==="Sing")return[r,t?(n?"Tap Sing":"Press E")+" in green \xB7 "+i.notes+" / "+(i.star+2)+" notes":c+" to reach the next flower.",i.star+" / 3 blooms"];let f=[i.meals+" / 3 fruit",i.towers+" / 2 towers","Launch",i.route?Math.ceil(i.remaining)+"s":"Ready"];return[a===0?"Gen "+i.gen+"/4 \xB7 "+r:a+1+"/4 \xB7 "+r,t?l+" to "+u[o]+".":c+" to reach "+h[o]+".",f[a]]}var{atan2:Co,cos:js,exp:$p,hypot:Va,max:Il,min:Qp,PI:Zw,sin:Vi}=Math,Js=(i,e,t)=>Qp(t,Il(e,i)),Dx=i=>Co(Vi(i),js(i)),Jw={};function Ux(i,e,t,n){let s=[[4.35,13.4],[-16,-5.1],[15,-8.6]],r=i.map((l,u)=>{let h=s[u]||[20*Vi(u*2.4),20*js(u*2.4)],f=[.88,1.01,.95][u%3];return l.root.scale.setScalar(f),{animal:l,scale:f,p:e.resolve(...h),yaw:Co(h[1],-h[0]),speed:0,lean:0,pitch:0,alert:0,side:u%2?-1:1,clock:u*4.73,blocked:0}}),o,a;function c(l,u,h,f){let d=Vi(h)*f,p=js(h)*f;for(let v of[.93,-.86,.44,-.4,0]){let m=l+d*v,g=u+p*v,_=e.resolve(m,g);l+=_[0]-m,u+=_[1]-g}return[l,u]}return function(u,h,f,d,p,v,m){for(let k of r)k.animal.root.visible=f==="shore";if(f!=="shore"){o=a=void 0;return}let g=Js(u,0,.075),[_,b]=d.pos,y=p.position,S=y.x-_,M=y.z-b,x=S*S+M*M,w=(_-(o??_))/(g||1),F=(b-(a??b))/(g||1),C=Va(w,F),B=C<15?.42:0;o=_,a=b;let I=[[_,b,2.18,5.3]];for(let k of[v,m]){let{position:T,scale:N,visible:R}=k.root;R&&I.push([T.x,T.z,1.02+N.x,4.4])}for(let k of d.hunters||[])k.hp>0&&I.push([...k.pos,2.3,6.2]);for(let k=0;k<(d.towers||0);k++)I.push([k?3.1:-3.1,38,2.8,4.1]);for(let[k,T]of r.entries()){let ee=function(ue,xe,Re,X){let ve=G-ue,me=D-xe,Ie=Va(ve,me);if(Ie>=Re)return;let Pe=1-Ie/Re,Ue=X*Pe*Pe;z+=Ue*(Ie>.001?ve/Ie:T.side),W+=Ue*(Ie>.001?me/Ie:0),re=Il(re,Pe)},de=function(ue,xe,Re){let X=be-ue,ve=Me-xe,me=Va(X,ve);if(me>=Re)return;let Ie=Qp(Re-me,Ae);be+=Ie*(me>.001?X/me:Vi(ne)),Me+=Ie*(me>.001?ve/me:js(ne))},{animal:N,p:R,scale:P}=T,[G,D]=R,H=Va(G,D);T.clock+=g;let Z=T.clock%(12.8+k*1.31),ie=Co(G,D)+Zw/2,K=17.2+2.67*Vi(.32*T.clock+k)+k*1.55,U=ie+Js((H-K)*.38,-1.29,1.29)+.2*Vi(T.clock*1.21),z=Vi(U),W=js(U),re=0;for(let[ue,xe,,Re]of I)ee(ue,xe,Re,7);for(let ue of r)ue!==T&&ee(...ue.p,3.8,8);if(n(R,d.pos)<7.5){let ue=Js(((G-_)*w+(D-b)*F)/(w*w+F*F||1),0,B);if(ue>0&&C>.05){ee(_+w*ue,b+F*ue,3.7,8);let xe=((G-_)*F-(D-b)*w)/C,Re=Math.sign(xe)||T.side,X=Js((3.95-Math.abs(xe))*.48,0,1.48);z+=Re*F*ue*X,W-=Re*w*ue*X}}let ge=Js(((G-_)*S+(D-b)*M)/(x||1),0,1);ee(y.x,y.z,3.95,8),ge>0&&ge<1&&ee(_+S*ge,b+M*ge,2.34,6),H<13.65&&ee(0,0,14.1,38);let Be=Co(z,W),te=P*(1.65+.13*T.speed),Se=G+te*Vi(Be),ce=D+te*js(Be),ye=e.resolve(Se,ce),Fe=ye[0]-Se,Je=ye[1]-ce,_e=Va(Fe,Je);T.blocked=Il(0,T.blocked-g);let he=Be;if(_e>.003){let ue=Co(Fe,Je);T.blocked||(T.side=Math.sign(Dx(Be-ue))||T.side),T.blocked=.66,he=ue+T.side*1.34}T.alert=Il(T.alert-g*.41,re);let q=T.alert>.25,$=!q&&Z>8.2+k*1.31,j=Dx(he-T.yaw),oe=Js(j,-1,1)*(q?6.3:3.1),ne=T.yaw+($?0:oe*g),O=$?0:q?3.9+Qp(1.7,T.alert*2):1.62+.21*Vi(T.clock*1.35);T.speed+=(O*Il(.12,js(j))-T.speed)*(1-$p(-g*(q?11:6)));let be=G+Vi(ne)*g*T.speed,Me=D+js(ne)*g*T.speed,Ae=g*(B?Js(C+2,7.4,11.4):7.4);for(let[ue,xe,Re]of I)de(ue,xe,Re);for(let ue of r)ue!==T&&de(...ue.p,1.11*(P+ue.scale));let fe=Va(be-G,Me-D);fe>Ae&&(be=G+(be-G)*Ae/fe,Me=D+(Me-D)*Ae/fe);let Te=c(be,Me,ne,P);n(Te,R)<=Ae+g*.7+1e-4&&(T.p=Te,T.yaw=ne);let Ce=n(R,T.p)/(g||1),L=e.ground(...T.p)<(d.tide||0)*3-.37,E=Vi(T.yaw)*.55*P,Q=js(T.yaw)*.55*P,Ee=(ue,xe)=>e.ground(T.p[0]+ue,T.p[1]+xe),we=L?0:Co(Ee(E,Q)-Ee(-E,-Q),1.1*P),Ne=L?0:Co(Ee(Q,-E)-Ee(-Q,E),1.1*P);T.pitch+=(-Js(we,-.48,.48)-T.pitch)*(1-$p(-16*g)),T.lean+=(Js(Ne,-.27,.27)-T.lean)*(1-$p(-14*g)),t(N,T.p),N.root.rotation.set(T.pitch,T.yaw,T.lean,"YXZ");let De=Ce>2.94?"run":Ce>.24?"walk":$?"feed":"idle";N.update(g,De,Jw,h)}}}var Ox=[3,7,12],rf=[16756264,1763327,16730525,7995325],Pl=["Amber beach","Mirror pool","Thorn bank","Race home"],of={legs:["Spring vault","Leap farther with each dash. Run faster between jumps."],armor:["Shell breaker","Hit harder with bites and charges. Take less damage."],fins:["Slipstream","Swim faster, heal in water and recharge dashes sooner."],wings:["Gale burst","Your dash sends out a gust that stuns nearby hunters."]},jw=[0,17],{sin:em,cos:Bx,hypot:tm,min:Cr,max:ds,round:Fx}=Math,$w=[[[0,13],[-5,12.5],[5,12.5],[-10,9],[10,9]],[[-8,5.6],[8,5.6],[-3.8,2.5],[3.8,2.5],[-6,-3],[6,-3],[0,-6.9]],[[-12,-6],[-8,-11],[-3.2,-13.3],[3.2,-13.3],[8,-11],[12,-6],[-14,.5],[14,.5]],[jw]],Qw=[[-10.5,9.3],[11,8],[-6,-11],[6,-11],[0,-17]];function kx(i=0,e=!1){let t=Ar();return t.rush={seed:i,king:e,clock:e?45:75,started:!1,stage:0,score:0,chain:0,streak:0,best:0,total:0,taken:[],wave:0,waveHit:!1,interval:6.5,perfect:0},t.hunters.forEach((n,s)=>{n.pos=[...Qw[s]],n.cool=1}),t}function af(i){let{stage:e,seed:t,clock:n}=i,s=[];for(let[r,o]of $w[e].entries()){if(i.taken.includes(r))continue;let a=(e===1?.83:e===2?.38:0)*(i.king?1.6:1);s.push({i:r,p:[o[0]+a*em(t+r*3+n*1.3),o[1]+a*Bx(t+r*3+n)]})}return s}function cf(i){let e=null,t=1/0;for(let n of af(i.rush)){let s=Gt(i.pos,n.p);s<t&&(t=s,e=n.p)}return e}function lf(i,e){if(!i)return 0;i.streak=i.chain>0?Cr(8,i.streak+1):1,i.best=ds(i.best,i.streak),i.chain=i.king?3.75:5;let t=e*i.streak;return i.score+=t,t}function zx(i){let e=i.rush;return!e||e.total!==Ox[e.stage]||i.gen!==e.stage+2?!1:(e.stage++,e.taken=[],e.interval=3.5,e.wave=0,i.hp=Cr(100,i.hp+22),!0)}function Hx(i,e){let t=i.rush;if(!t.started||t.finished||i.meals>=3)return"";if(t.clock=ds(0,t.clock-e),!t.clock)return t.finished="timeout","timeout";t.chain=ds(0,t.chain-e),t.chain||(t.streak=0),i.tide=t.king?Cr(.42,.095+(45-t.clock)*.005+t.stage*.041):Cr(.34,(75-t.clock)*.003+t.stage*.042),(t.stage>0||t.king)&&(t.interval-=e,t.interval<=0&&(t.wave=.01,t.waveHit=!1,t.interval=(t.king?7.3:9)-t.stage),t.wave>0&&(t.wave+=e*(t.king?6.3:4.8),t.wave>26&&(t.wave=0)));for(let{i:n,p:s}of af(t))if(!(Gt(i.pos,s)>(t.stage===3?2.35:1.53)))return t.stage===3?(t.finished="win",t.bonus=Fx(t.clock*15)+Fx(i.hp*3),t.score+=t.bonus,"win"):(t.taken.push(n),t.total++,i.breath=Cr(100,i.breath+22),i.hp=Cr(100,i.hp+5),t.last=lf(t,100),t.total===Ox[t.stage]?(i.meals=3,"grow"):"pearl");return""}function Gx(i,e,t){let n=i.rush;return!n.started||n.finished||i.meals>=3||!n.wave||n.waveHit||Math.abs(tm(...i.pos)-n.wave)>.8?"":(n.waveHit=!0,e||t&&i.breath>=3?(n.perfect++,n.last=lf(n,75),"ride"):(i.hp=ds(0,i.hp-13+2*i.rank.armor),n.chain=n.streak=0,"hurt"))}function Vx(i,e){if(!i.route)return"";let t=Ro(i)-i.remaining,n=Math.floor(t/7);if(i.crest=12+7.3*(t-n*7),i.safeWave===n)return"";let s=tm(...i.pos)-i.crest;return Math.abs(s)>.97?s>0&&s<6?"warning":"":(i.safeWave=n,e?(i.breath=100,"ride"):(i.remaining=ds(0,i.remaining-2),"delay"))}function nm(){return{cool:0,boost:0,span:0,turn:0,grace:0,targets:new Set,flash:0,gust:0}}function Wx(i,e,t){return i.cool>0||i.boost>0?!1:(i.cool=2.6-.42*e.rank.fins,i.boost=i.span=.31+.045*e.rank.legs,i.turn=t,i.targets.clear(),i.grace=ds(i.grace,i.span+.08),i.gust=e.rank.wings>0?3.5+1.4*e.rank.wings:0,!0)}function Xx(i,e,t,n){if(i.cool=ds(0,i.cool-t),i.grace=ds(0,i.grace-t),i.flash=ds(0,i.flash-t),!i.boost)return 0;let s=Cr(i.boost,t),r=15+1.4*e.rank.legs;for(let o=s;o>0;o-=.022){let a=Cr(o,.022)*r;e.pos=n(e.pos,em(i.turn)*a,Bx(i.turn)*a)}return e.heading=i.turn,i.boost=ds(0,i.boost-s),em(Math.PI*i.boost/i.span)*(.61+.37*e.rank.legs)}function qx(i,e){let t=i.rush,n=t.wave&&!t.waveHit&&Math.abs(tm(...i.pos)-t.wave)<4,s=t.started?n?"Wave! Dash through it or hold Brace.":t.stage===3?"Bring Pip to the green beacon on the beach!":["Run through gold pearls. Dash into a hunter!","Catch blue pearls. Dash across the foam.","Grab pink pearls. Brace as hunters strike."][t.stage]:e?"Steer with the stick. Dash through pearls.":"WASD or arrows to move \xB7 Space to dash";return[(t.king?"King Tide":Pl[t.stage])+" \xB7 "+t.total+"/12",s,Math.ceil(t.clock)+"s"]}var{min:uf,max:ps,hypot:TA,atan2:Yx,sin:Nl,cos:Dl}=Math,Ll=(i,e)=>Yx(e[0]-i[0],e[1]-i[1]),eT=(i,e,t)=>i+Yx(Nl(e-i),Dl(e-i))*t;function tT(i,e){let t=Ll(i.pos,e.pos),n=Gt(i.pos,e.pos)+1.08;i.aim=[i.pos[0]+Nl(t)*n,i.pos[1]+Dl(t)*n],i.delay=e.rush?.king?.73:e.rush?.stage>=2?.86:1.08,i.attack=i.delay,i.angle=t}function im(i,e){i.stun=e,i.attack=i.lunge=0,i.cool=ps(1,i.cool||0)}function Kx(i){if(i.rush||i.gen>=4||i.track||i.won)return!1;let e=1/0,t;for(let n of i.hunters){let s=Gt(n.pos,i.pos);n.hp>0&&s<e&&s<23&&(t=n,e=s)}return!t||t.alert>0?!1:(t.alert=14,!0)}function Zx(i,e,t,n,s,r){if(i.hp<=0)return null;let o=i.rush,a=null,c=12,l=null,u=n.guard&&i.breath>2;e.braced=u?(e.braced||0)+t:0,e.bite=ps(0,(e.bite||0)-t);let h=(f,d)=>{let p=Cx(i,f,d!=="bite");if(!p)return;d==="bite"?(e.bite=.51,i.heading=Ll(i.pos,f.pos)):(im(f,d==="counter"?1.6:.91),d==="counter"&&(e.cool=0,e.grace=.45,i.breath=uf(100,i.breath+16))),p===2&&(f.death=1,im(f,0),!o&&i.gen<4&&!i.track&&!i.won&&(i.huntMedal=!0));let v=p===2?180:d==="counter"?100:d==="dash"?55:0,m=v?lf(o,v):0;r(d,f,p===2,m)};for(let[f,d]of i.hunters.entries()){if(d.action="idle",d.death=ps(0,(d.death||0)-t),d.hp<=0)continue;let p=Gt(d.pos,i.pos);Number.isFinite(d.angle)||(d.angle=Ll(d.pos,i.pos)),d.alert=ps(0,(d.alert||0)-t),d.cool=ps(0,d.cool-t),d.stun=ps(0,(d.stun||0)-t);let v=!i.route&&!n.protected&&(o?o.started&&p<(o.king?17:12)+o.stage*2.3&&(o.king||f<=o.stage+1||o.stage>=2):d.alert>0||p<9&&Gt(d.pos,Ks[f])<16);if(v||(d.attack=d.lunge=0),e.gust>0&&p<e.gust&&(im(d,.9),r("gust",d)),!(e.boost>0&&p<=2.56&&!e.targets.has(f)&&(e.targets.add(f),h(d,"dash"),!d.hp))&&(p<c&&!i.route&&(c=p,a=d),!d.stun))if(v&&d.attack>0&&d.aim)d.attack=ps(0,d.attack-t),d.action="brace",d.attack?(!l||d.attack<l.attack)&&(l=d):(d.lunge=.29,d.length=Gt(d.aim,d.pos));else if(v&&d.lunge>0){let m=uf(d.lunge,t)*d.length/.29;if(d.lunge=ps(0,d.lunge-t),d.action="bite",d.pos=s(d.pos,Nl(d.angle)*m,Dl(d.angle)*m),Gt(d.pos,i.pos)<2.45&&(d.lunge=0,!e.grace))if(u&&e.braced<=.59)h(d,"counter");else{e.grace=.94,e.flash=.24;let g=u?4:ps(7,(o?24:17)-3*i.rank.armor);if(i.hp=ps(0,i.hp-g),o&&!u&&(o.streak=o.chain=0),r(u?"block":"hurt",d,!1,g),!i.hp)return null}d.lunge||(d.cool=1.05)}else if(v&&p<=4.9&&!d.cool)tT(d,i),r("alert",d),l=d;else{let m=v?i.pos:o?null:Ks[f];if(!m)continue;let g=Gt(d.pos,m);if((v||g>.35)&&(d.angle=eT(d.angle,Ll(d.pos,m),uf(1,t*10))),g>(v?2.28:.36)){let _=uf(g,t*(v?o?(o.king?4.26:3.5)+.49*o.stage:4.3:2.05));d.pos=s(d.pos,Nl(d.angle)*_,Dl(d.angle)*_),d.action=v?"run":"walk"}}}e.gust=0,n.bite&&!e.bite&&!e.boost&&(!a||c>3.05?r("miss"):i.breath<10?r("tired"):h(a,"bite"));for(let f of i.hunters){let d=Gt(f.pos,i.pos);if(!f.hp||d>=1.86||e.boost)continue;let p=d===0?f.angle+Math.PI:Ll(i.pos,f.pos);f.pos=s(f.pos,(1.86-d)*Nl(p),(1.86-d)*Dl(p))}return l?.hp>0?l:a?.hp>0&&Gt(a.pos,i.pos)<8.2?a:null}var nT=Math.PI*2,{max:hf,sin:Wa,cos:ff}=Math;function Jx(i,e){let t=new Dt;i.add(t);let n=(I,k=1)=>new Bt({color:I,side:Ct,transparent:!0,opacity:k,depthWrite:!1});function s(I,k,T){let N=new gt(k,T);return I.add(N),N}let r=new An({uniforms:{tint:{value:new Oe(rf[0])}},vertexShader:`varying vec3 n;
    void main(){
      n=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`uniform vec3 tint;
    varying vec3 n;
    void main(){
     vec3 q=normalize(n);
     float light=dot(q,normalize(vec3(-.52,.83,.55)));
     float rim=pow(1.-max(0.,q.z),2.);
     float spec=pow(max(0.,dot(q,normalize(vec3(-.42,.53,1.)))),56.);
     float under=pow(max(0.,dot(q,normalize(vec3(.14,-1.,.35)))),4.);
     vec3 color=tint*(.38+.72*max(0.,light)+1.6*under)+vec3(.9,1.,1.)*(.035+spec+rim*.92);
     gl_FragColor=vec4(color,1.);
     #include <colorspace_fragment>
    }`}),o=n(16774338,.94),a=n(16764495,.92),c=new Qi(.52,24,18),l=new ro(.77,.031,6,42),u=new gr(.83,.94,42).rotateX(-Math.PI/2),h=document.createElement("canvas");h.width=h.height=96;let f=h.getContext("2d"),d=f.createRadialGradient(48,48,0,48,48,48);d.addColorStop(0,"#fff"),d.addColorStop(.24,"rgba(255,255,255,.95)"),d.addColorStop(.61,"rgba(255,255,255,.22)"),d.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=d,f.fillRect(0,0,96,96);let p=new ga({map:new Ls(h),depthWrite:!1,transparent:!0,opacity:.65,blending:po}),v=Array.from({length:8},()=>{let I=new Dt;t.add(I);let k=s(I,c,r),T=s(I,l,o),N=s(I,new so(.105),o),R=s(t,u,a),P=new Tc(p);return I.add(P),P.scale.setScalar(3.75),{orb:I,gem:k,arc:T,moon:N,wake:R}}),m=new ba;m.moveTo(-.42,-.27),m.lineTo(0,.08),m.lineTo(.42,-.27),m.lineTo(.32,-.4),m.lineTo(0,-.16),m.lineTo(-.32,-.4),m.closePath();let g=new Gc(m).rotateX(-Math.PI/2),_=Array.from({length:3},()=>{let I=s(t,g,n(16774596)),k=s(I,g,n(275764,.8));return k.scale.set(1.24,1,1.35),k.position.y=-.026,I.renderOrder=3,k.renderOrder=2,I}),b=new Dt;t.add(b);let y=s(b,new hi(.51,1.85,7,32,1,!0),n(6815689,.21));y.position.y=3.5;for(let I=0;I<3;I++){let k=s(b,u,I===2?o:a);k.scale.setScalar(2.15-.34*I),k.position.y=.08+I*.24}let S=new yt,M=128,x=new Vt(new Float32Array((M+1)*9),3);x.setUsage(Gs),S.setAttribute("position",x);let w=[];for(let I=0;I<M;I++)for(let k=0;k<2;k++){let T=I*3+k;w.push(T,T+1,T+3,T+1,T+4,T+3)}S.setIndex(w);let F=s(t,S,n(9240575,.81));F.frustumCulled=!1;let C=Array.from({length:5},()=>{let I=new Dt;t.add(I);let k=s(I,new Fn(1.95,1).rotateX(-Math.PI/2),n(16727325,.49)),T=s(I,new Fn(1.15,1).rotateX(-Math.PI/2),n(16766307,.95));for(let R of[-1,1])s(I,new Fn(.09,1).rotateX(-Math.PI/2),n(16773044,.9)).position.set(R,0,.5);let N=s(I,new gr(.91,1.07,32).rotateX(-Math.PI/2),n(16737078));return{lane:I,plate:k,fill:T,mark:N}});function B(I,k){let T=I.rush,N=T?af(T):[],R=ie=>hf(I.tide*3,e(...ie))+.12;t.visible=!0,T&&(r.uniforms.tint.value.set(rf[T.stage]),a.color.set(rf[T.stage]),p.color.copy(a.color)),b.visible=T?.stage===3;let P=T&&cf(I),G=P?P[0]-I.pos[0]:0,D=P?P[1]-I.pos[1]:0,H=Math.hypot(G,D)||1;for(let ie=0;ie<_.length;ie++){let K=_[ie],U=2.05+ie*.67;if(K.visible=!!P&&H>U+1,!K.visible)continue;let z=I.pos[0]+U*G/H,W=I.pos[1]+U*D/H;K.position.set(z,R([z,W])+.12,W),K.rotation.y=Math.atan2(-G,-D),K.material.opacity=.74+.26*ff(k*8-ie*1.6),K.material.color.copy(a.color).lerp(o.color,.53)}for(let[ie,{orb:K,gem:U,arc:z,moon:W,wake:re}]of v.entries()){let ee=N[ie]?.p;if(re.visible=K.visible=!!ee,!ee)continue;let ge=R(ee);b.visible&&b.position.set(ee[0],ge,ee[1]),K.position.set(ee[0],ge+1.08+.14*Wa(k*3+ie*2),ee[1]),K.scale.setScalar(b.visible?1.5:1),re.position.set(ee[0],ge,ee[1]),re.scale.setScalar(1.18+.15*Wa(k*4+ie)),z.rotation.set(.72+.38*Wa(k+ie),.25,k*.84),W.position.set(.75*Wa(k*2+ie),.6*ff(k*2+ie),.44*ff(k*2+ie)),U.rotation.y=k}let Z=T?.wave||(I.route?I.crest:0);if(F.visible=!!Z,F.visible){for(let ie=0;ie<=M;ie++){let K=ie*nT/M;for(let U=0;U<3;U++){let z=hf(.01,Z+(U-1)*.59),W=Wa(K)*z,re=ff(K)*z;x.setXYZ(ie*3+U,W,R([W,re])+(U===1?.48+.22*Wa(ie*.48+k*8):0),re)}}F.material.color.set(T?.waveHit?11394778:6879999),F.material.opacity=T?.waveHit?.39:.88,x.needsUpdate=!0}for(let[ie,{lane:K,plate:U,fill:z,mark:W}]of C.entries()){let re=I.hunters[ie];if(K.visible=re.hp>0&&re.attack>0&&!!re.aim,!K.visible)continue;let ee=re.pos,ge=re.aim,Be=hf(.5,Gt(ge,ee)),te=1-re.attack/(re.delay||1),Se=R(ee)+.06;K.position.set(ee[0],Se,ee[1]),K.rotation.set(-Math.atan2(R(ge)+.06-Se,Be),Math.atan2(ge[0]-ee[0],ge[1]-ee[1]),0,"YXZ"),K.scale.z=Be,U.position.z=.5,z.scale.z=hf(.001,te),z.position.set(0,.025,te*.5),W.position.z=1,W.scale.z=1/Be,U.material.color.set(te>.63?16720140:16737329)}}return{update:B,hide:()=>{t.visible=!1}}}var{sin:Io,cos:sm,PI:Po,min:Pr,max:cm,hypot:iT}=Math,rm=2*Po,om=i=>Pr(1,cm(0,i)),[$s,Xa,Ir,df,am,sT,jx,$x]=[16762673,16773020,5636047,643043,12581631,16745758,16730159,16732294].map(i=>new Oe(i));function Qx(i,e,t,n){let s=e?13:9,r=new Is(new Float32Array(t*(n+1)*2*s),s);r.setUsage(Gs);let o=new yt;function a(f,d,p){o.setAttribute(f,new ji(r,d,p))}a("position",3,0),a("uv",2,3),a("ink",4,5),e&&a("stroke",4,9);let c=[];for(let f=0;f<t;f++)for(let d=0;d<n;d++){let p=(f*(n+1)+d)*2;c.push(p,p+1,p+2,p+1,p+3,p+2)}o.setIndex(c);let l=new An({transparent:!0,side:Ct,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      attribute vec4 ink;
      ${e?"attribute vec4 stroke;":""}
      varying vec4 tint;
      varying vec2 st;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        tint=ink;
        st=uv;
        ${e?`
          vec2 velocity=(mat3(modelViewMatrix)*stroke.xyz).xy;
          float speed=length(velocity);
          vec2 axis=speed>.0001 ? velocity/speed : vec2(0.,1.);
          vec2 across=vec2(axis.y,-axis.x);
          p.xy+=across*uv.x*stroke.w+axis*uv.y*(stroke.w+speed);
        `:""}
        tint.a*=smoothstep(.38,1.42,-p.z);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec4 tint;
      varying vec2 st;
      void main(){
        ${e?`
          vec2 q=abs(st);
          float d=length(q);
          float glow=max(0.,1.-d);
          float crossLight=max(0.,1.-max(q.x,q.y)-q.x*q.y*28.);
          float heat=1.-smoothstep(.045,.28,d);
          float strength=min(1.,glow*glow*.63+crossLight+heat);
        `:`
          float d=abs(st.x);
          float heat=1.-smoothstep(.08,.38,d);
          float strength=1.-smoothstep(.18,1.,d);
        `}
        gl_FragColor=vec4(mix(tint.rgb,vec3(1.,.997,.95),.84*heat*heat),strength*tint.a);
        #include <colorspace_fragment>
      }`}),u=new gt(o,l);u.name=e?"Lantern sparks":"Tidal ripples",u.frustumCulled=!1,u.renderOrder=e?5:4,i.add(u);function h(f){u.visible=f!==0,o.setDrawRange(0,f*n*6),f&&(r.clearUpdateRanges(),r.addUpdateRange(0,f*(n+1)*2*s),r.needsUpdate=!0)}return{buffer:r.array,finish:h}}function e_(i,e){let t=new Dt;t.name="Shore effects",i.add(t);let n=40,s=.29,r=Array.from({length:224},()=>({live:!1})),o=Array.from({length:14},()=>({live:!1})),a=Array.from({length:n+1},()=>({time:-1})),c=Array.from({length:16},()=>({})),l=Qx(t,!0,r.length,1),u=Qx(t,!1,o.length+2,n),h=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,b=17;function y(){return b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296}let S=(N,R)=>cm(m,e(N,R));function M(){h=f=d=p=v=_=m=g=0,b=17;for(let N of r)N.live=!1;for(let N of o)N.live=!1;l.finish(0),u.finish(0),t.visible=!1}function x(N,R){if(!R||!Number.isFinite(R[0])||!Number.isFinite(R[1]))return;let P=c[Pr(d,c.length-1)];P.kind=N,P.x=R[0],P.z=R[1],d=Pr(c.length,d+1)}function w(N,R,P,G,D,H,Z,ie,K,U,z,W,re,ee){let ge=r[h];h=(h+1)%r.length,ge.live=!0,ge.x=N,ge.y=R,ge.z=P,ge.color=G,ge.age=-D,ge.life=H,ge.size=Z,ge.a=ie,ge.r=K,ge.dr=U,ge.spin=z,ge.rise=W,ge.gravity=re,ge.stretch=ee}function F(N,R,P,G,D,H,Z,ie,K=0,U=rm,z=0){let W=o[f];f=(f+1)%o.length,W.live=!0,W.x=N,W.z=R,W.color=P,W.age=-G,W.life=D,W.start=H,W.end=Z,W.width=ie,W.bearing=K,W.span=U,W.lift=z}function C({kind:N,x:R,z:P}){let G=S(R,P);if(N==="dash"){F(R,P,Ir,0,.42,.37,1.56,.105,g+Po,4.77),F(R,P,Xa,.042,.34,.47,1.12,.051,g+Po,3.2);for(let D=0;D<18;D++){let H=g+Po+(y()-.5)*3.9;w(R,G+.11,P,D%4?Ir:$s,0,.29+.24*y(),.052+.079*y(),H,.23,2.1+2.6*y(),0,1.05+y(),8,.042)}}else if(N==="splash"){F(R,P,am,0,.83,.33,1.87,.084),F(R,P,df,.14,.78,.29,1.55,.054);for(let D=0;D<21;D++){let H=1.2+y()*2.6;w(R,G+.04,P,D%3?am:df,.04*y(),2*H/10,.083+.06*y(),D*2.4,.28,.71+1.19*y(),0,H,10,.027)}}else if(N==="pickup"){F(R,P,$s,0,.51,.26,1.23,.062);for(let D=0;D<17;D++){let H=D/17;w(R,G+.22,P,D%4?$s:Xa,H*.21,.57+.31*y(),.088+.097*y(),D*2.4,.43+y()*.21,-.62,3.2,1.9+y()*.93,1.7,.017)}w(R,G+1.56,P,Xa,.47,.42,.32,0,0,0,0,.71,0,0)}else if(N==="hit"||N==="counter"||N==="hurt"){let D=N==="counter",H=N==="hurt",Z=D?df:H?jx:sT,ie=D?Xa:H?$x:$s;if(H?F(R,P,jx,0,.4,1.72,.48,.131,g,4.81):F(R,P,Z,0,D?.58:.36,.5,D?2.45:1.46,D?.118:.092),D){F(R,P,$s,.055,.45,.48,1.83,.069);for(let U of[-1,1])F(R,P,Ir,0,.34,.72,1.26,.081,g+U*1.6,2.8,.79)}let K=D?31:H?21:17;for(let U=0;U<K;U++){let z=U*rm/K+y()*.11;H?w(R,G+.6+y()*.32,P,U%4?Z:ie,.073*y(),.29+.16*y(),.118+.067*y(),z,1.31,-1.89,1.37,y()*1.4,11,.048):w(R,G+(D?.41:.63),P,U%3?Z:ie,0,.28+.21*y(),.085+.061*y(),z,.27,2.15+y()*2.9,D?.89:0,y()*4-.21,8.3,.064)}}else if(N==="evolve"||N==="victory"){let D=N==="victory";F(R,P,Ir,0,1.08,.51,D?3.68:2.23,.13),F(R,P,$s,.12,.87,.3,D?2.87:1.84,.081);for(let H=0;H<30;H++)for(let Z=0;Z<2;Z++){let ie=H/30,K=Z*Po+ie*9.43;w(R,G+.1+ie*1.92,P,Z?Ir:$s,ie*.85,.71+.25*y(),.102+.085*y(),K,1.16-.71*ie,-.17,2.26,.55+.19*y(),.63,.015)}F(R,P,Xa,.7,.61,.57,D?3.54:2.72,.058);for(let H=0;H<(D?81:18);H++){let Z=2.39996*H,ie=D?1:.51;w(R,G+1.75,P,[$s,am,$x,Ir][H%4],.73+.24*y(),D?1.43:.78,.103+y()*.12,Z,.16,ie*(1.31+y()*2.32),.23,ie*(1.68+y()*2.51),6.42,.017)}w(R,G+1.84,P,Xa,.68,.48,.51,0,0,0,0,.69,0,0)}}function B(N){let R=l.buffer,P=0,G=0;for(let D of r){if(!D.live||(D.age+=N,D.age<0))continue;if(D.age>=D.life){D.live=!1;continue}let H=D.age,Z=H/D.life,ie=D.a+D.spin*H,K=D.r+D.dr*H,U=Io(ie),z=sm(ie),W=D.x+U*K,re=D.z+z*K,ee=D.y+H*(D.rise-.5*D.gravity*H);if(ee<S(W,re)-.04)continue;let ge=Pr(1,.47+Z*6,(1-Z)*2.6),Be=D.size*ge,te=D.stretch*ge*(1-.78*Z),Se=te*(U*D.dr+z*D.spin*K),ce=te*(z*D.dr-U*D.spin*K),ye=te*(D.rise-D.gravity*H);for(let Fe=0;Fe<4;Fe++)R[G++]=W,R[G++]=ee,R[G++]=re,R[G++]=(Fe&1)*2-1,R[G++]=(Fe>>1)*2-1,R[G++]=D.color.r,R[G++]=D.color.g,R[G++]=D.color.b,R[G++]=Pr(1,(1-Z)*3.5),R[G++]=Se,R[G++]=ye,R[G++]=ce,R[G++]=Be;P++}return l.finish(P),P}function I(N,R,P,G){for(;p&&v-a[p-1].time>s;)p--;if(!G){_=0;return}let D=a[0],H=p?iT(R-D.x,P-D.z):0;if(H>3.7&&(p=0,_=0),p&&v-D.time<.009&&H<.14||p&&H<.016)return;let Z=p?Math.atan2(R-D.x,P-D.z):g,ie=sm(Z),K=-Io(Z);if(p){for(let z=.21-_;z<=H;z+=.21){let W=z/H,re=D.x+(R-D.x)*W,ee=D.z+(P-D.z)*W,ge=(y()>.5?1:-1)*(.28+y()*.27);w(re+ie*ge,S(re,ee)+.095,ee+K*ge,y()<.28?$s:Ir,-(1-W)*N,.24+y()*.2,.074+.048*y(),Z+Po,0,.56,0,1.27,5,.014)}_=(_+H)%.21}let U=a[n];for(let z=n;z>0;z--)a[z]=a[z-1];a[0]=U,U.x=R,U.z=P,U.sideX=ie,U.sideZ=K,U.time=v,p=Pr(n+1,p+1)}function k(N){let R=u.buffer,P=0,G=0;function D(H,Z,ie,K,U,z,W){R[G++]=H,R[G++]=Z,R[G++]=ie,R[G++]=K,R[G++]=U,R[G++]=z.r,R[G++]=z.g,R[G++]=z.b,R[G++]=W}for(let H of o){if(!H.live||(H.age+=N,H.age<0))continue;if(H.age>=H.life){H.live=!1;continue}let Z=H.age/H.life,ie=H.start+(H.end-H.start)*Z*(2-Z);for(let K=0;K<=n;K++){let U=K/n,z=H.bearing+H.span*(U-.5),W=Io(z),re=sm(z),ee=H.span===rm?1:Pr(1,U*4,(1-U)*4),ge=om((1-Z)*1.63)*(.84+.16*Io(z*6-Z*7))*ee,Be=H.width*(1-.66*Z)*ee,te=.053+H.lift*Io(Z*Po),Se=ie+Be,ce=ie-Be,ye=H.x+W*ce,Fe=H.z+re*ce,Je=H.x+W*Se,_e=H.z+re*Se;D(ye,S(ye,Fe)+te,Fe,-1,U,H.color,ge),D(Je,S(Je,_e)+te,_e,1,U,H.color,ge)}P++}if(p>1)for(let H=-1;H<=1;H+=2){for(let Z=0;Z<=n;Z++){let ie=a[Pr(Z,p-1)],K=om((v-ie.time)/s),U=(1-K)*om((p-1-Z)*.65),z=H*(.425+.32*K+.055*Io(15*ie.time)),W=ie.x+ie.sideX*z,re=ie.z+ie.sideZ*z,ee=S(W,re)+.26+.15*K+.062*Io(ie.time*17+H),ge=.095*U,Be=H*ge*ie.sideX,te=H*ge*ie.sideZ;D(W-Be,ee-ge*.64,re-te,-1,K,df,.94*U),D(W+Be,ee+ge*.64,re+te,1,K,Ir,.94*U)}P++}return u.finish(P),P}function T(N,R,P=!1){let G=cm(0,N);v+=G,g=R.heading||0,m=3*(R.tide||0);for(let Z=0;Z<d;Z++)C(c[Z]);d=0,I(G,R.pos[0],R.pos[1],P);let D=B(G),H=k(G);t.visible=D+H>0}return M(),{burst:x,update:T,reset:M}}var rT={d:62,e:64,f:66,g:67,a:69,b:71,c:73,D:74,E:76,F:78},oT={D:[38,54,57,59],A:[45,52,55,61],B:[47,54,57,62],G:[43,50,55,59],E:[40,52,55,62],F:[42,52,57,61]},lm=[["D","d-fa-b-a"],["A","-e--a-e-"],["B","f-fab-a-"],["G","g---e-d-"],["D","d-fa-b-D"],["B","--b-a-f-"],["E","e-g-f-e-"],["A","a------e"],["D","f---a-f-"],["F","-e--c---"],["G","b-a-g-b-"],["A","a---e---"],["B","f-ab-D-b"],["G","-g--b-a-"],["E","e-g-b-g-"],["A","e---a-c-"],["D","D---a---"],["G","-----g-b"],["F","a-------"],["B","----f-a-"],["E","b---g--e"],["G","d-------"],["A","----e---"],["A","----a-c-"],["D","D-af-d-f"],["A","-e--a-e-"],["B","f-fab-D-"],["G","b---g-e-"],["F","f-ac-E-c"],["G","b-a-g-b-"],["A","a-e-f-c-"],["D","D-------"]],t_=[["B","b-f-b-D-"],["G","-b-ga-b-"],["D","a-f-a-D-"],["A","c-e-a---"],["B","b-f-b-DE"],["G","D-b-g-b-"],["E","e-gb-E-D"],["A","c-a---ec"]],Qs=i=>440*2**((i-69)/12);function n_(i){function e(K,U=1){let z=i.createGain();return z.gain.value=U,z.connect(K),z}let t=e(i.destination,0),n=e(i.destination,.8),s=e(t),r=i.createDelay(.5);r.delayTime.value=.229,r.connect(e(s,.125));function o(K,U=!1){let z=i.createStereoPanner();return z.pan.value=K,z.connect(s),U&&z.connect(r),z}let a=o(-.15,!0),c=o(.28,!0),l=o(-.3),u=o(.39),h=K=>i.createPeriodicWave(new Float32Array(K.length+1),new Float32Array([0,...K])),f=h([1,.075,.012,.059]),d=h([1,.46,.24,.125,.046,.026]),p=h([1,.135,.042]),v=i.createBuffer(1,Math.ceil(i.sampleRate*3),i.sampleRate),m=v.getChannelData(0);for(let K=0;K<m.length;K++)m[K]=Math.random()*2-1;let g=new Set,_=new Map,b=!1,y=!0,S=0,M=0,x=0,w=0,F=0,C=lm[0];function B(K,U,z,W,re,ee,ge,Be=0){let te=e(z,0);U.connect(te);let Se=te.gain;Se.setValueAtTime(0,W),Se.linearRampToValueAtTime(re,W+ge),Se.exponentialRampToValueAtTime(re*.001,W+ee),Se.linearRampToValueAtTime(0,W+ee+.009);let ce={source:K,music:z!==n,end:W+ee+.012};g.add(ce),K.onended=()=>{K.disconnect(),K!==U&&U.disconnect(),te.disconnect(),g.delete(ce)},Be?K.start(W,Be):K.start(W),K.stop(ce.end)}function I(K,U,z,W,re,ee,ge=.004,Be=z,te=.063){let Se=i.createOscillator();ee&&Se.setPeriodicWave(ee),Se.frequency.setValueAtTime(z,U),Be!==z&&Se.frequency.exponentialRampToValueAtTime(Be,U+Math.min(te,re)),B(Se,Se,K,U,W,re,ge)}function k(K,U,z,W,re,ee,ge=.003){let Be=i.createBufferSource(),te=i.createBiquadFilter();Be.buffer=v,te.type="bandpass",te.Q.value=.87,te.frequency.setValueAtTime(z,U),te.frequency.exponentialRampToValueAtTime(W,U+ee),Be.connect(te),B(Be,te,K,U,re,ee,ge,Math.random()*(v.duration-ee-.02))}function T(K,U,z,W,re){let ee=Qs(z);I(K,U,ee,W,re,f,.006),I(K,U,ee*3.986,W*.23,.095,null,.002)}function N(K,U,z,W){let re=Qs(U);I(s,K,re*1.046,z,W,d,.007,re,.036)}function R(K,U,z,W){I(K,U,z*1.72,W,.278,null,.003,z,.051),I(K,U,z*1.39,W*.29,.162,null,.003,z*1.31),k(K,U,1850,550,W*.29,.061)}function P(K,U){let z=M;z||(C=F>.53?t_[x%t_.length]:lm[x]);let[W,re,ee,ge]=oT[C[0]],Be=C[1],te=F<.35&&x>=16&&x<24;if(z===0&&(x%4===0&&k(c,K,340,1360,.036,2.64,.93),I(c,K,Qs(re),.027,U*7,p,.22),I(c,K+.039,Qs(ge)*1.002,.025,U*7,p,.29),N(K,W,.103,U*2.9)),z===3&&N(K,W+7,.069,U*1.6),z===5&&N(K,W+(x%2?12:0),.079,U*2.15),z===7&&F>.32&&N(K,W+7,.068,U),z===1||z===4||z===7&&x%2){let ce=z===4?re:ee,ye=z===4?ee:ge;I(c,K,Qs(ce),.037,U*1.8,d),I(c,K+.023,Qs(ye),.032,U*1.6,d)}let Se=rT[Be[z]];if(Se){let ce=Be[z+1]==="-",ye=(z===0?.115:z%2?.088:.101)*(1-.12*F);T(a,K,Se,ye,U*(ce?3.2:1.98)),ce&&(te||w%2&&x%4===1)&&I(c,K+.038,Qs(Se)*.998,.042,U*3.85,p,.121)}else te&&(z===2||z===5)&&T(c,K,z===2?ee+12:ge+12,.05,U*2.6);(!te||z===0)&&((z===0||z===5)&&R(s,K,82,.102+F*.028),(z===3||z===6)&&R(l,K,z===3?169:201,.063+F*.023),(z%2||F>.3)&&k(u,K,4200,2150,z%2?.043:.024,.128)),F>.24&&(z===2||z===4||z===7)&&R(l,K+U*.52,z===4?224:142,.068*F),F>.72&&((z===2||z===4)&&R(s,K,93,.087),z%2===0&&k(u,K+U*.51,3600,1900,.042,.088),z===6&&T(c,K,ge+12,.052,.325)),++M===8&&(M=0,++x===lm.length&&(x=0,w++))}function G(K,U,z,W){K.cancelScheduledValues(z),K.setTargetAtTime(U,z,W)}function D(K,U){for(let z of g)(U||z.music)&&z.end>K+.078&&(z.end=K+.078,z.source.stop(z.end))}function H(K,U){let z=i.currentTime,W=U&&K!=="quiet"&&i.state==="running";if(y!==U&&(y=U,G(n.gain,U?.8:0,z,.01),U||(D(z,!0),_.clear())),b!==W&&(b=W,G(t.gain,W?.48:0,z,W?.065:.011),W?S=z+.009:D(z,!1)),!W)return;let re=K==="urgent"?1:K==="chase"?.59:0;if(S<z&&(S=z+.009),S<z+.105){F+=(re-F)*(re>F?.27:.143);let ee=30/(99+F*32);P(S,ee),S+=ee*(1+(M%2?.086:-.086)*(1-F*.6))}}function Z(K){if(!y||i.state!=="running")return;let U=i.currentTime+.005;if(U<(_.get(K)??0))return;let z=(re,ee,ge,Be)=>re.forEach((te,Se)=>T(n,U+Se*ee,te,ge,Be)),W=.095;switch(K){case"dash":k(n,U,520,3e3,.185,.36,.062),I(n,U,142,.056,.28,p,.027,312,.247),W=.23;break;case"counter":R(n,U,128,.176),k(n,U,3500,780,.179,.159),z([69,76,78],.058,.092,.51);break;case"hit":R(n,U,75+Math.random()*12,.214),k(n,U,2130,380,.245,.149);break;case"hurt":R(n,U,71,.163),I(n,U,295,.108,.421,d,.006,84,.261),k(n,U,1110,320,.162,.25);break;case"pickup":z([74,81],.081,.106,.54);break;case"evolve":k(n,U,390,2570,.128,1.13,.269),z([62,66,69,71,76,78],.109,.102,.896),I(n,U+.34,Qs(62),.077,1.51,p,.28),W=.66;break;case"victory":R(n,U,84,.182),z([62,66,69],.132,.135,.77);for(let[re,ee]of[[.495,71],[.69,69],[.949,74],[1.031,78],[1.14,81]])T(n,U+re,ee,.11,1.33);for(let re of[50,57,66,74])I(n,U+.93,Qs(re),.065,2.05,p,.085);k(n,U+.62,800,4030,.127,1.58,.395),W=1.85;break;case"alert":for(let re of[0,.158])I(n,U+re,430,.104,.257,p,.009,334,.129);W=.43;break;case"miss":k(n,U,1750,380,.209,.245,.036),I(n,U,177,.052,.209,null,.012,103,.158);break;default:return}_.set(K,U+W),(K==="evolve"||K==="victory"||K==="alert")&&(G(s.gain,.54,U,.024),s.gain.setTargetAtTime(1,U+W,.26))}function ie(){H("quiet",!1)}return{update:H,cue:Z,stop:ie}}var{sin:No,cos:pf,PI:r_,max:Lo,min:i_,abs:NA}=Math,um=r_*2,aT=Y,{clamp:o_}=Vs,s_=["legs","armor","fins","wings"],cT=[16759127,16751188,5307356,16767604];function a_(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function lT(){let i=document.createElement("canvas"),e=i.width=960,t=i.height=560,n=i.getContext("2d"),s=a_(7531),r=n.createLinearGradient(0,0,0,t);["#365754","#8bb99b","#ffdf92","#548f78","#10383e"].forEach((u,h)=>r.addColorStop(h/4,u)),n.fillStyle=r,n.fillRect(0,0,e,t);let o=n.createRadialGradient(693,104,0,693,104,361);o.addColorStop(0,"#fff5bd"),o.addColorStop(.43,"#ffe49699"),o.addColorStop(1,"#ffd67900"),n.fillStyle=o,n.fillRect(0,0,e,t);let a=(u,h,f,d,p,v=0)=>{n.fillStyle=p,n.beginPath(),n.ellipse(u,h,f,d,v,0,um),n.fill()};n.save(),n.filter="blur(7px)";for(let u=0;u<3;u++){let h=["#5786774f","#2b64596b","#123f3d98"][u];for(let f=0;f<14;f++){let d=f%2?-20+s()*(605-u*225):e+20-s()*(605-u*225),p=9+s()*8+u*5;n.strokeStyle=h,n.lineWidth=p,n.beginPath(),n.moveTo(d,400),n.quadraticCurveTo(d+s()*110-55,220,d-40,-50),n.stroke();for(let v=0;v<5;v++)a(d-75+s()*139,-62+s()*156,65,41,h,s()*.8-.4)}for(let f=0;f<39;f++)a(s()*e,349+u*52+s()*67,129,31+s()*25,h,s()*.19-.09)}for(let u=0;u<7;u++){let h=530+s()*300;n.fillStyle="#ffeb9c17",n.beginPath(),n.moveTo(h,-30),n.lineTo(h-345,406),n.lineTo(h-253,406),n.lineTo(h+28,-30),n.fill()}n.restore();for(let u=0;u<120;u++){let h=s()*e,f=s()*t,d=s()>.6,p=d?4+s()*11:1+s()*2;a(h,f,p,p,d?"#fff4a919":"#fffac47b")}let c=n.createRadialGradient(e/2,211,165,e/2,211,534);c.addColorStop(0,"#0b242900"),c.addColorStop(1,"#03202ae3"),n.fillStyle=c,n.fillRect(0,0,e,t);let l=new Ls(i);return l.colorSpace=en,l}function uT(i){let e=a_(821),t=new hi(1.37,1.19,.38,54,9),n=t.getAttribute("position"),s=new Oe,r=[];for(let _=0;_<n.count;_++){let b=n.getX(_),y=n.getY(_)-.19,S=n.getZ(_),M=Math.atan2(S,b),x=1+.029*No(3*M+.3)+.019*pf(11*M)+.012*No(19*M)+.016*No(35*y);Math.hypot(b,S)>.9&&(y-=.015+.008*No(13*M),b*=x,S*=x),n.setXYZ(_,b,y,S),s.setHex(y>-.048?5796675:y>-.104?4544068:y>-.19?2967618:1848887),s.multiplyScalar(.82+e()*.35),r.push(s.r,s.g,s.b)}t.setAttribute("color",new $e(r,3)),t.computeVertexNormals();let o=new Jn({vertexColors:!0}),a=new gt(t,o);a.receiveShadow=!0,i.add(a);let c=new gr(0,1.31,74,13);c.rotateX(-r_/2);let l=c.getAttribute("position"),u=[],h=new Oe(11770983),f=new Oe(7902805);for(let _=0;_<l.count;_++){let b=l.getX(_),y=l.getZ(_),S=Math.hypot(b,y),M=o_((S-.48)*1.7,0,1),x=1-.59*Math.exp(-6.3*b*b-2.5*y*y);s.copy(h).lerp(f,M).multiplyScalar(x*(.76+e()*.32)),u.push(s.r,s.g,s.b),l.setY(_,.001-M*(.007+e()*.009))}c.setAttribute("color",new $e(u,3));let d=new gt(c,o);d.receiveShadow=!0,i.add(d);let p=new Xn(new mr(1,0),new Jn,174),v=new Rt,m=0;function g(_,b,y,S,M,x,w,F,C){v.position.set(_,y,b),v.rotation.set(w,F,0,"YXZ"),v.scale.set(S,M,x),v.updateMatrix(),p.setMatrixAt(m,v.matrix),p.setColorAt(m++,s.setHex(C))}for(let _=0;_<29;_++){let b=um*_/29,y=1.14+.18*e(),S=pf(b)*y,M=No(b)*y;g(S,M,-.026,.061+e()*.092,.074,.09,0,-b,_%3?3629380:4084038);for(let x=0;x<4;x++){let w=.039+.052*e(),F=x*2.4;g(S+.035*No(F),M+.035*pf(F),w*.45,.023,w,.012,.42+e()*.83,F,x%2?5608790:9812569)}_%3===0&&g(S,M,.105,.029,.041,.027,.38,-b,_%2?16755780:16772524)}p.count=m,i.add(p)}function hT(i){i.add(new lo(16774368,11853534,1.57));let e=new Ui(16770227,2.47);e.position.set(3.5,5,3),e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-2,right:2,bottom:-2,top:2,near:.1,far:12}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.009,e.shadow.bias=-56e-5,i.add(e);let t=new Ui(16763767,3.11);t.position.set(.24,2,-4);let n=new Ui(10611966,.93);n.position.set(-3,.65,2),i.add(t,n)}function fT(){let i=new WeakMap,e={value:new At},t={value:new Oe},n=[/^(Fl|Fr|Hl|Hr)(Upper|Lower|Hock|Foot)$/,/^(Ram|Shield|Plate)/,/^(Gill|Tip|Web)/,/^Sail/];function s(r){if(!r.isSkinnedMesh)return;let o=i.get(r.geometry);if(!o){let a=r.geometry.clone(),c=r.material.clone(),l=a.attributes.skinIndex,u=a.attributes.skinWeight,h=r.skeleton.bones.map(d=>n.findIndex(p=>p.test(d.name))),f=new Float32Array(l.count*4);for(let d=0;d<l.count;d++)for(let p=0;p<4;p++){let v=h[l.getComponent(d,p)];v>=0&&(f[4*d+v]+=u.getComponent(d,p))}a.setAttribute("traitLink",new Vt(f,4)),c.onBeforeCompile=d=>{d.uniforms.traitFocus=e,d.uniforms.traitLight=t,d.vertexShader=`attribute vec4 traitLink; varying vec4 marking;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
marking=traitLink;`),d.fragmentShader=`varying vec4 marking; uniform vec4 traitFocus; uniform vec3 traitLight;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=traitLight*dot(marking,traitFocus);`)},o={geometry:a,material:c},i.set(r.geometry,o)}r.geometry=o.geometry,r.material=o.material}return{highlight:s,glow(r,o){e.value.set(0,0,0,0).setComponent(r,1);let a=(.078+.233*Math.exp(-o*1.79)+.052*pf(o*3.4))*(r===0?.61:1);t.value.setHex(cT[r]).multiplyScalar(a)}}}function dT(){let i=new aT,e=new Wn,t=new nt,n=new nt;return(r,o)=>(e.makeEmpty(),r.parent.updateMatrixWorld(!0),r.traverseVisible(a=>{if(!a.isMesh)return;let c=a.geometry.attributes.position;if(a.isInstancedMesh)for(let l=0;l<a.count;l++){a.getMatrixAt(l,n),t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld).multiply(n);for(let u=0;u<c.count;u+=4)e.expandByPoint(i.fromBufferAttribute(c,u).applyMatrix4(t))}else{t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld);for(let l=0;l<c.count;l+=9)e.expandByPoint(a.getVertexPosition(l,i).applyMatrix4(t))}}),e)}function c_(){let i=new Da({antialias:!0,alpha:!1,powerPreference:"low-power"});i.shadowMap.enabled=!0,i.shadowMap.type=ho;let e=new fr,t=new Bs(-2,2,1,-1,.1,16);t.position.set(0,1.13,6),t.lookAt(0,0,0),t.updateMatrixWorld(),e.background=lT();let n=new Dt;e.add(n),hT(e),uT(n);let s=fT(),r=dT(),o,a,c,l=null,u=0,h=0,f=0,d=0,p="",v="",m,g,_,b,y=null;function S(){c?.abort(),c=null,l=null,o=a=null}function M(C){S(),o=C,a=C.getContext("2d"),c=new AbortController;let B={signal:c.signal};C.style.touchAction="pan-y",C.style.cursor="grab",C.addEventListener("pointerdown",I=>{I.isPrimary&&(l={id:I.pointerId,start:I.clientX,angle:u},C.setPointerCapture(I.pointerId),C.style.cursor="grabbing")},B),C.addEventListener("pointermove",I=>{l?.id===I.pointerId&&(u=l.angle+(I.clientX-l.start)*um/Lo(1,C.clientWidth))},B),C.addEventListener("lostpointercapture",()=>{l=null,C.style.cursor="grab"},B)}function x(C){if(!C)return;n.remove(C.root);let B=new Set;C.root.traverse(I=>{I.isSkinnedMesh&&!B.has(I.skeleton)?(B.add(I.skeleton),I.skeleton.dispose()):I.isInstancedMesh&&I.dispose()})}function w(){S(),h=f=u=d=0,b=void 0,y=null}function F(C,B,I,k,T=!1){if(!C)return;let N=C.clientWidth,R=C.clientHeight;if(!N||!R)return;let P=i_(2,Lo(1.5,window.devicePixelRatio||1),960/N),G=Math.round(N*P),D=Math.round(R*P),H=s_.concat("star").map(te=>I[te]||0).join(","),Z=H!==p||v!==k,ie=o!==C||C.width!==G||C.height!==D;if(d+=o_(Number(B)||0,0,.12),!ie&&!Z&&b===T&&d<1/24)return;let K=d;d=0,h+=K,o!==C&&M(C),ie&&(C.width=G,C.height=D,i.setSize(G,D,!1),y=null),Z&&(p=H,v=k,x(m),x(g),m=Ws("reed"),g=Ws("reed"),g.root.traverse(s.highlight),n.add(m.root,g.root),_={...I,[k]:i_(3,(I[k]||0)+1)}),f=Z||b!==T?0:f+K,b=T,m.update(K,"idle",I,h),g.update(K,"idle",_,h);let U=Lo(0,s_.indexOf(k)),z=[1.05,.91,.94,1.13][U];n.rotation.y=z+u+.079*No(h*.71),s.glow(U,f),g.root.visible=!0;let W=r(g.root,t);m.root.visible=T,g.root.visible=!T;let re=G/D,ee=Lo(1.89,(W.max.x-W.min.x)/.85,(W.max.y-W.min.y)*re/.745),ge=(W.max.x+W.min.x)/2,Be=(W.max.y+W.min.y)/2-ee/re*.045;if(!y||l||Z)y={x:ge,y:Be,wide:ee};else{let te=1-Math.exp(-K*7);y.x+=(ge-y.x)*te,y.y+=(Be-y.y)*te,y.wide+=(ee-y.wide)*te}y.wide=Lo(y.wide,Lo(y.x-W.min.x,W.max.x-y.x)*2.15,Lo(y.y-W.min.y,W.max.y-y.y)*re*2.18),t.left=y.x-y.wide/2,t.right=y.x+y.wide/2,t.top=y.y+y.wide/re/2,t.bottom=y.y-y.wide/re/2,t.updateProjectionMatrix(),i.render(e,t),a.drawImage(i.domElement,0,0,G,D)}return{render:F,reset:w}}var ut=i=>document.getElementById(i),mm=i=>document.querySelectorAll(i),{sin:gs,cos:Uo,atan2:Fl,hypot:Br,PI:Ol,min:qi,max:ri}=Math,pT=Y,wn=(i,e)=>{ut(i).textContent!==e&&(ut(i).textContent=e)},jt=(i,e)=>{ut(i).hidden=!e},p_="tidekin.coast.v1",m_="tidekin.settings";function gm(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}function xm(i,e){try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}}var xn={sound:!0,music:!0,quality:1,reverse:!1,sensitivity:1,...gm(m_)},V=Ar(),Yi=gm(p_),Pt="title",It="",oi=0,g_=0,x_=0,kr=null,er=null,Ka,Ft,Go,Ai,si,Fr,ln,_s,Ki,gf,hm,__,tr=0,Bo=.31,xf=5,Ja="",nr=0,ir=0,ko=0,fm=0,Lr,dm=0,on=nm(),_f=!1,zr,_m,Mf,Nr,zo="",Do=!1;function yf(i){xn.sound&&Mf?.cue(i)}function yi(i,e){i==="victory"&&(dm=2.45),zr.burst(i,e),yf(i)}function wf(){let i=V.rush?.clock<15||V.route&&V.remaining<14,e=It||Pt==="title"||document.hidden||!xn.music?"quiet":i?"urgent":_f||V.rush?.started||V.route?"chase":"calm";Mf?.update(e,xn.sound)}var Xi,ym="",Wt={},ms={},Wi=null,Ya=null,Fo=[0,0],l_=0,y_=(i,e,t)=>i+Fl(gs(e-i),Uo(e-i))*t;function kt(i,e=3.5){wn("notice",i),x_=e}function zn(){Pt!=="shore"||V.hp<=0||V.rush||(Yi=JSON.parse(JSON.stringify(V)),xm(p_,Yi)||kt("Storage unavailable. Keep this tab open to continue."),g_=5)}function v_(){!Xi&&window.AudioContext&&(Xi=new AudioContext,Mf=n_(Xi),wf()),Xi?.state==="suspended"&&Xi.resume()}function Ur(i,e=.045,t=.3){!xn.sound||!Xi||Xi.state!=="running"||i.forEach((n,s)=>{let r=Xi.createOscillator(),o=Xi.createGain(),a=Xi.currentTime+s*.105;r.type=n<140?"triangle":"sine",r.frequency.setValueAtTime(n,a),r.frequency.exponentialRampToValueAtTime(n*(n<140?.49:1.012),a+t),o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(e,a+.022),o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o),o.connect(Xi.destination),r.start(a),r.stop(a+t+.02)})}var mT=matchMedia("(pointer:coarse)");function Oo(){return mT.matches||innerWidth<=850}function vm(){Wt={},ms={},Wi=Ya=null,Fo=[0,0],ut("stick").firstElementChild.style.transform=""}function b_(i){for(let e of["splash","toolbar","hud"])ut(e).inert=i}function Pn(i,e,t){b_(!0),It=i,vm(),jt("modal",!0),ut("sheet").dataset.page=i;let n=i==="help"?"back":i==="map"?"close":"",s=n?'<button class="dismiss" aria-label="Close" data-go="'+n+'">\xD7</button>':"";ut("body").innerHTML=s+'<div class="section">Tidekin &nbsp; / &nbsp; '+(Pt==="title"?"THE LONG TIDE":"GENERATION "+V.gen)+'</div><h2 id="dialog-heading">'+e+"</h2>"+t,ut("sheet").scrollTop=0,ut("sheet").focus({preventScroll:!0})}function Dr(){It==="evolve"&&Nr&&Nr.reset(),Do=!1,b_(!1),It="",jt("modal",!1),vm()}function S_(){if(ym=It,V.rush){Pn("help","Wild Rush",xT());return}Pn("help","How to play",Px(Pt==="title"&&za(Yi)?Yi:V,Pt,Ai.fruit))}function vf(){It!=="settings"&&(ym=It),Pn("settings","Settings",it("full","Fullscreen <span>"+(document.fullscreenElement?"Exit":"Enter")+"</span>")+it("sound","Sound <span>"+(xn.sound?"On":"Off")+"</span>")+it("music","Music <span>"+(xn.music?"On":"Off")+"</span>")+it("quality","Graphics <span>"+["Low","Balanced","High"][xn.quality]+"</span>")+it("reverse","Invert vertical look <span>"+(xn.reverse?"On":"Off")+"</span>")+it("sense","Look sensitivity <span>"+Math.round(xn.sensitivity*100)+"%</span>")+"<p>Autosaves on shore in this browser. Each device has a separate family.</p>"+it("back","Done","",!0))}function Ul(){if(!(Pt==="title"||It)){if(V.rush){Pn("pause","Wild Rush",it("close","Resume","",!0)+it("help","How to play")+it("settings","Settings")+it(V.rush.king?"king":"normal","Restart run")+it("title","Leave run"));return}zn(),Pn("pause","Game paused",(Pt==="shore"?"<p>"+Cl(V,Ai.fruit)+"</p>":"")+it("close","Resume","",!0)+(Pt==="shore"?V.route?it("rest","Return to the pond"):it("map","Map & adventures"):Pt!=="cell"?it("leave","Return to shore"):"")+it("help","How to play")+it("settings","Settings")+it("title","Return to title"))}}function bm(){if(V.rush)return;if(Pt!=="shore"||V.route){V.route&&kt("Finish the escape or use Pause to rest.");return}let i=Ga(V,Ai.fruit),e=V.won?it("ending","Story complete","View your rescue and family record",!0):it("main",V.track==="star"?"Return to the family story":"Follow the family story",Cl(V,Ai.fruit),!0);Pn("map","Your coast",'<div class="atlas"><div>'+e+sf(V)+'<canvas id="chart" width="760" height="422" aria-label="Island map"></canvas></div><div>'+Lx(V)+"</div></div>"+it("close","Back to shore"));let t=ut("chart").getContext("2d");t.save(),t.translate(380,210);for(let s=-72;s<72;s++)for(let r=-72;r<72;r++){let o=Sn(r,s);Br(r,s)>70||(t.fillStyle=o<0?"#166682":o<.5?"#c6b682":o<3?"#397565":o<6?"#50816e":"#a7b397",t.fillRect(r*2.78,s*2.78,3,3))}t.textBaseline="middle",t.font="600 28px system-ui";function n(s,r,o,a=1){let[c,l]=s.map(u=>u*2.78);t.beginPath(),t.arc(c,l,9,0,Ol*2),t.fillStyle=o,t.fill(),t.textAlign=a===1?"left":"right",t.strokeStyle="#09282b",t.lineWidth=5,t.strokeText(r,c+a*15,l),t.fillText(r,c+a*15,l)}n([0,-38],"Starfall","#e3c5ed"),n(Al,"Village","#faf0bc"),n(Tr.east,"Dawn Spires","#fff3cc"),n(Tr.west,"Moonwood","#fff3cc",-1),i&&n(i[0],"Goal","#ffd062"),n(V.pos,"You","#acfdec",-1),t.restore()}function ja(){zn();let i=V.rush,e=V.meals>=3||V.huntMedal?"":tf(V),t=e?e==="star"?"Lantern call":Zs[ii[e].reward][0]:"",n=i?Pl[i.stage]+" cleared \xB7 "+Math.ceil(i.clock)+"s left":V.huntMedal?"Bankstalker defeated":e?Ha(e)+" complete \xB7 "+t+" earned":"Pip ate three sunfruit",s=Object.keys(Zs).filter(r=>V.rank[r]<3);zo=s[V.gen===1?0:s.indexOf("wings")>=0?s.indexOf("wings"):0],Do=!1,Pn("evolve",i?"Adapt for "+(i.stage===2?"the sprint":Pl[i.stage+1]):"Generation "+(V.gen+1)+" of 4",'<div class="growView"><div><canvas id="creature" aria-label="Drag to turn your creature"></canvas><div class="compare"><span>'+n+'</span><button id="compare">Hold to compare</button></div></div><div class="traits">'+s.map((r,o)=>it("pick-"+r,(Oo()?"":o+1+" \xB7 ")+Zs[r][0]+" <span>"+V.rank[r]+" \u2192 "+(V.rank[r]+1)+"</span>",of[r][1])).join("")+it("inherit","Evolve","",!0)+"</div></div>"),M_(zo),ut("compare").onpointerdown=r=>{r.currentTarget.setPointerCapture(r.pointerId),Do=!0},ut("compare").onlostpointercapture=()=>{Do=!1},ut("compare").onkeydown=r=>{["Enter","Space"].includes(r.code)&&(Do=!0)},ut("compare").onkeyup=ut("compare").onblur=()=>{Do=!1}}function M_(i){zo=i;for(let e of mm('.traits [data-go^="pick-"]'))e.setAttribute("aria-pressed",String(e.dataset.go==="pick-"+i));document.querySelector('[data-go="inherit"]').textContent="Evolve \xB7 "+Zs[i][0]}var w_="tidekin.rush.high";function Or(i=!1){let e=gm(i?"tidekin.rush.king":w_);return typeof e=="number"&&Number.isFinite(e)?e:0}function gT(){Pn("tides","Which tide?",it("normal","Wild Rush <span>75s</span>","Personal best \xB7 "+Or().toLocaleString(),!0)+it("king","King Tide <span>45s</span>",(Or(!0)?"Best "+Or(!0).toLocaleString()+" \xB7 ":"")+"Moonlight, faster hunters and a shorter streak window.")+it("close","Back"))}function u_(i=!1){V=kx(Math.random()*Ol*2,i),ir=ko=0,xs(),kt(Oo()?"Steer with the stick. Run through 12 pearls, then get home.":"Grab 12 pearls and race home. The clock starts when you move.",5)}function T_(i){let e=V.rush;if(It==="result")return;e.finished=i;let t=i==="win",n=Or(e.king),s=t&&e.score>n&&xm(e.king?"tidekin.rush.king":w_,e.score);t?yi("victory",V.pos):yf("miss"),Pn("result",t?"Pip made it home":i==="timeout"?"The tide caught you":"The pack caught you",'<div class="runscore"><strong>'+e.score.toLocaleString()+"</strong> points <span>"+(s?"New best!":n?"Best "+n.toLocaleString():e.king?"King Tide":"Wild Rush")+'</span></div><div class="runfacts"><b>'+e.total+"/12<small>Pearls</small></b><b>\xD7"+e.best+"<small>Best streak</small></b><b>"+V.kills+"<small>Hunters</small></b><b>"+e.perfect+"<small>Waves dodged</small></b></div><p>"+(t?"You banked "+e.bonus+" extra points for time and health."+(e.king?" You beat King Tide.":n?"":" King Tide unlocked!"):i==="timeout"?"Dash through groups of pearls. Follow the arrow to the closest one.":"When a hunter crouches, dash through it or brace just before it pounces.")+"</p>"+it(e.king?"king":"normal","Run again","Your story save stays safe.",!0)+(!e.king&&(t||Or())?it("king","King Tide \xB7 45 seconds","Tougher hunters under moonlight."):"")+it("title","Return to title"))}function xT(){return"<p><strong>Bring Pip home in "+(V.rush.king?45:75)+" seconds.</strong> Collect three gold pearls on the beach, four blue in the pool and five pink on the far bank. Run into the green beacon to finish. The clock pauses while you evolve.</p><p><strong>Move</strong> with WASD, arrows or the stick. Run through pearls to collect them. Follow the compass to the closest one. Hold Shift or Run to sprint.</p><p><strong>Dash</strong> with Space or Dash. Pass through a hunter to hit it. Brace as the red stripe fills to counter and refresh your dash. Dash or hold Brace through a wave.</p><p><strong>Score.</strong> Pick up another pearl or land a charge within "+(V.rush.king?"3.75":"five")+" seconds to grow the multiplier up to \xD78. Unblocked hits break it. Only successful escapes set a record.</p>"+it("back","Got it","",!0)}function Sm(){let i=V.finish?" at "+jp(V.finish):"";Pn("win","Above the tide",'<div class="nextstep"><strong>Story complete</strong><p>You called Pip to safety'+i+". The waters receded and your family survived.</p></div>"+sf(V)+"<p>Escape time <strong>"+V.best.toFixed(1)+" s</strong> \xB7 Hunters defeated <strong>"+V.kills+"</strong> \xB7 Adventures <strong>"+Rr(V).length+" / 4</strong></p>"+it("title","Finish & return to title","Your completed story is saved.",!0)+it("roam","Explore freely","No timer or required quests."))}function E_(i,e){if(Rl(V)){ja();return}let t=i==="star"?"Lantern call":Zs[ii[i].reward][0];Pn("reward",Ha(i)+" complete",'<div class="nextstep"><strong>'+Rr(V).length+" of 4 adventures complete</strong><p>"+(e?t+" unlocked.":"Replay finished. You already earned this trait.")+"</p></div><p>"+Cl(V,Ai.fruit)+"</p>"+it(V.won?"roam":"main",V.won?"Explore freely":"Follow the family story","",!0)+it("map","View map"))}function Mm(){Pn("escape","The Long Tide","<p>Choose high ground. Lead Pip to the marker and call the family together. You have <strong>"+Ro(V)+" seconds</strong> from the moment you choose. Reach the gold diamond and use Call to finish. Dash or brace through waves to avoid a two-second penalty.</p>"+it("east","Dawn Spires","Cross the red stone ridge.")+it("west","Moonwood","Climb the forest trail.")+it("close","Choose later"))}function Bl(i){Pt=i,Dr(),on=nm(),_f=!1,zr.reset(),_m.hide(),Ai.group.visible=!V.rush,ut("game").classList.toggle("wild",!!V.rush);let e=!!V.rush?.king;Lr.sky.color.set(e?10401023:16775924),Lr.sky.groundColor.set(e?5261456:11322546),Lr.sky.intensity=e?.76:1.83,Lr.star.color.set(e?10083070:16773064),Lr.star.intensity=e?1.29:2.36,Lr.aura.visible=e,ut("count").classList.remove("lastCall"),jt("rushStats",!!V.rush),jt("dashbar",i==="shore"),ut("vignette").style.opacity="0",Ft.fov=49,Ft.updateProjectionMatrix(),jt("splash",i==="title"),jt("hud",i!=="title");let t=i==="cell"||i==="orbit",n=i==="shore";jt("sea",!t),jt("micro",t),jt("stats",n),jt("target",!1),jt("nav",n),ut("hudbuttons").querySelector('[data-go="map"]').hidden=!n||!!V.rush,document.querySelector('[data-go="pause"]').hidden=i==="title",ut("moves").classList.toggle("single",!n);for(let s of mm("#moves button:not(#primary)"))s.hidden=!n;if(jt("primary",!0),jt("pulse",!1),kt("",0),nr=0,i==="title"){let s=document.querySelector('[data-go="continue"]');s.hidden=!za(Yi),s.textContent=Yi?.won&&!Yi.track?"View completed story":"Continue family",ut("rush").querySelector("small").textContent=Or()?"Best "+Or().toLocaleString():"75 seconds"}}function xs(i=!0){if(kr&&er){si.add(ln.root);let n=new Set;er.traverse(s=>{for(let r of[s.geometry,...Array.isArray(s.material)?s.material:[s.material]])r&&!n.has(r)&&(r.dispose(),n.add(r))})}kr=er=null,Bl("shore"),i&&(tr=V.heading-Ol,Bo=.32,xf=5.35),ln.root.rotation.set(0,V.heading,0);let[e,t]=V.pos;ys(ln,V.pos),_s.root.rotation.y=Ki.root.rotation.y=V.heading,ys(_s,Go.resolve(e-1.8,t+1.9)),ys(Ki,Go.resolve(e+1.6,t+2)),_s.root.visible=Ki.root.visible=!0,zn(),Rl(V)&&ja()}function h_(i){if(i==="continue"){if(!za(Yi))return;V=JSON.parse(JSON.stringify(Yi)),V.won&&(V.route="",V.remaining=V.tide=0),(V.star===3||V.route)&&(V.track=""),xs(),V.won&&!V.track?Sm():!It&&Ga(V,Ai.fruit)&&Ho();return}if(za(Yi)&&It!=="replace"){Pn("replace","Start a new family?","<p>This replaces the family saved in this browser when you reach shore.</p>"+it("new-"+i,"Start again")+it("close","Keep my family","",!0));return}V=Ar(),ir=ko=0,i==="cell"?(Bl(i),kr=xx(ut("micro"))):(xs(),kt("Three evolutions unlock the village. Open Map to see your path."))}function pm(i){if(V.track="",zn(),Bl(i),i==="orbit"){kr=vx(ut("micro"));return}er=new fr,er.background=new Oe(8902374),A_(er),ln.root.scale.setScalar(1),kr=Tx(i,er,Ft,ln)}async function _T(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw Error()}catch{Pn("full","Fullscreen unavailable","<p>Open the game in a standalone browser tab. On iPhone, choose Share and Add to Home Screen.</p>"+it("close","Close"))}}function qa(i){if(v_(),i==="full"){_T();return}if(Ur([434,640],.025,.15),i==="rush")Or()?gT():u_();else if(i==="normal"||i==="king")u_(i==="king");else if(i.startsWith("pick-")&&It==="evolve")M_(i.slice(5));else if(["cell","shore","continue"].includes(i))h_(i);else if(i.startsWith("new-"))h_(i.slice(4));else if(i==="pause")Ul();else if(i==="settings")vf();else if(i==="help")S_();else if(i==="back")Dr(),ym==="pause"&&Ul();else if(i==="close")Dr();else if(i==="map")bm();else if(i==="title")zn(),kr&&Pt!=="cell"&&xs(),kr=null,V=Ar(),Bl("title");else if(i==="leave")xs();else if(i==="main"||i==="star"||i==="roam")V.track=i==="star"&&V.star<3?"star":"",Dr(),Ho(),zn();else if(i==="ending"&&V.won)Sm();else if(i==="lantern")!It&&Pt==="shore"&&R_();else if(i.startsWith("replay-")&&V.trips.includes(i.slice(7))){let e=i.slice(7);Pn("replay","Replay "+ii[e].name+"?","<p>You already finished this adventure. Replaying it is optional and won\u2019t advance the story.</p>"+it("map","Back to map","",!0)+it("again-"+e,"Replay adventure"))}else i.startsWith("again-")&&V.trips.includes(i.slice(6))?pm(i.slice(6)):ii[i]&&!V.trips.includes(i)?pm(i):i==="retry"?(V.route="",V.remaining=V.tide=0,V.pos=[0,35],V.hp=100,xs(),Mm()):i==="rest"?(V.route="",V.remaining=V.tide=0,V.pos=[0,17],V.hp=V.breath=100,xs()):Tr[i]&&Ex(V,i)?(Dr(),Ho(),zn()):i==="inherit"&&It==="evolve"?Ax(V,zo)&&(Dr(),yi("evolve",V.pos),ir=2.35,on.cool=0,V.rush?(zx(V),kt(of[zo][0]+" \xB7 "+(V.rush.stage===3?"Race home to the green beacon!":Pl[V.rush.stage]+" next."))):(Ho(),zn(),Rl(V)?ja():kt(of[zo][0]+" unlocked \xB7 "+(V.gen===4?"Build two towers.":4-V.gen+" more evolution"+(V.gen===3?"":"s")+" to unlock the village.")))):["sound","music","reverse","quality","sense"].includes(i)&&(i==="sense"?xn.sensitivity=xn.sensitivity>=1.5?.5:xn.sensitivity+.25:xn[i]=i==="quality"?(xn[i]+1)%3:!xn[i],xm(m_,xn),wf(),bf(),vf())}function Ho(){let i=mf()?.[0];i&&(tr=Fl(V.pos[0]-i[0],V.pos[1]-i[1]),Bo=.33)}function bf(){let i=innerWidth,e=innerHeight,t=qi(devicePixelRatio,[.75,1.2,1.8][xn.quality],Math.sqrt(24e5/(i*e)));Ka.setPixelRatio(t),Ka.setSize(i,e,!1),Ft.aspect=i/e,Ft.updateProjectionMatrix(),ut("micro").width=Math.round(i*qi(1.5,devicePixelRatio)),ut("micro").height=Math.round(e*qi(1.5,devicePixelRatio))}function A_(i){let e=new lo(16775924,11322546,1.83),t=new Ui(16773064,2.36);if(t.position.set(24,44,20),i.add(t,e),i===si){let n=new uo(16770215,43,9,2);i.add(n),Lr={sky:e,star:t,aura:n}}}function ys(i,e,t=0){i.root.position.set(e[0],ri(Sn(...e),V.tide*3-.37)+t,e[1])}function Za(i,e,t,n=70){let s=i[0]+e,r=i[1]+t,o=qi(1,n/ri(.01,Br(s,r)));s*=o,r*=o;for(let a=0;a<V.towers;a++){let c=a?3.1:-3.1,l=Br(s-c,r-38);l<1.82&&(s=c+1.82*(s-c)/(l||1),r=38+1.82*(r-38)/(l||1))}return Go.resolve(s,r)}function yT(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(12,27,13,.72)"),s.addColorStop(.55,"rgba(12,27,13,.36)"),s.addColorStop(1,"rgba(12,27,13,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new gt(new Fn(2*e,2.6*e),new Bt({map:new Ls(t),transparent:!0,depthWrite:!1}));r.rotation.x=-Ol/2,r.scale.set(.64,1,1),r.position.y=.063,i.root.add(r)}function f_(i,e,t,n,s,r={}){let o=i.root.position,a=Br(e-o.x,t-o.z),c=qi(a,n*(5+qi(10,a))),l=(e-o.x)/(a||1),u=(t-o.z)/(a||1);i.root.scale.setScalar(s),a>.25?(ys(i,Za([o.x,o.z],l*c,u*c)),i.root.rotation.y=y_(i.root.rotation.y,Fl(l,u),qi(1,n*8))):ys(i,[o.x,o.z]),i.update(n,a>2?"run":a>.25?"walk":"idle",r,oi)}function mf(){return V.rush?[cf(V),"Wild Rush","Dash",""]:Ga(V,Ai.fruit)}function d_(i){return!!i&&Gt(V.pos,i[0])<=(i[2]==="Feed"?2.48:2.95)}function vT(i,e){if(!i){bm();return}let[t,,n]=i;if(!e){Ho();return}if(nr=.75,Ja="feed",n==="Feed"){let s=Ai.fruit.indexOf(t);if(s<0||V.eaten.includes(s))return;V.eaten.push(s),V.meals++,V.hp=qi(100,V.hp+15),yi("pickup",t),V.meals===1&&Kx(V)?kt("A hunter caught your scent. Dodge it or defeat it to evolve.",4):kt("Pip ate a sunfruit  \xB7  "+V.meals+" of 3"),V.meals===3&&ja()}else if(n==="Sing"){if(Ja="sing",Math.abs(ko-.5)>.175){Ur([210]),kt("Tap inside the green band.",1);return}if(V.notes++,ko=0,Ur([490,646,785]),V.notes>=2+V.star){if(V.notes=0,V.rank.star=++V.star,V.hp=100,ir=12,V.star===3){V.track="",zn(),E_("star",!0);return}kt(["Star feelers  \xB7  Find fruit from farther away","Amber fins  \xB7  Cheaper sprints","Lantern plume  \xB7  R calls the flock"][V.star-1])}}else if(n==="Gather")V.wood++,kt("Reeds gathered. Return to the village."),Ur([380,590]);else if(n==="Build")V.towers++,kt(V.towers===1?"First tower raised \xB7 Gather the second bundle.":"Both towers lit \xB7 Launch into orbit here."),Ur([280,380,580,750]);else if(n==="Launch")pm("orbit");else if(n==="Escape")Mm();else if(n==="Call"){if(Ki.root.position.distanceTo(ln.root.position)>5){kt("Wait for Pip to reach you.");return}Ix(V)&&(zn(),Fr.visible=!1,yi("victory",V.pos),Sm())}zn()}function R_(){V.star===3&&!V.ward&&(V.ward=24,ir=6,Ja="sing",nr=1.2,kt("Lantern call  \xB7  Family protected for 6 seconds"),Ur([510,730,984]),zn())}function bT(i,e,t,n){if(i==="alert"){yf("alert");return}if(i==="miss"||i==="tired"){i==="miss"&&(Ja="bite",nr=.44,on.bite=.38,yf(i)),V.rush||kt(i==="miss"?"Get closer to bite.":"Rest to recover breath.",1);return}if(i==="hurt"||i==="block"){yi("hurt",V.pos),kt((i==="block"?"Brace \xB7 ":"")+"\u2212"+n+" health",.75);return}if(i==="gust"){zr.burst("counter",e.pos);return}i==="bite"&&(Ja="bite",nr=.44),i==="counter"?yi("counter",V.pos):yi("hit",e.pos);let s=n?" +"+n:"";t?(kt("Bankstalker down!"+s,1.25),zn()):i==="counter"?kt("Counter! Dash recharged"+s,1.25):i==="dash"&&kt("Direct hit!"+s,.79)}function ST(i,e){let t=Zx(V,on,i,{...e,protected:ir>0},Za,bT);_f=!!t;for(let[n,s]of V.hunters.entries()){let r=gf[n],o=Gt(s.pos,V.pos);r.root.visible=s.hp>0?o<36:s.death>0,r.root.visible&&(ys(r,s.pos),r.root.rotation.set(0,s.angle||0,s.hp?0:1.33*(1-s.death)),r.root.scale.setScalar(1.13*(s.hp?1:Er(s.death*3))),r.update(i,s.action||"idle",{},oi))}if(jt("target",_f),t){let n=t.attack>0,s=n&&t.attack<=.5;wn("targetname",n?s?"Brace now!":"Dodge the red stripe":t.stun>0?"Stunned \xB7 Bite!":Gt(t.pos,V.pos)<3.05?"Bite!  \xB7  "+t.hp+" HP":"Bankstalker  \xB7  "+t.hp+" HP");let r=ut("target").lastElementChild.firstElementChild;r.style.background=n?"#ffcc68":"#ff8965",r.style.width=(n?100*(1-t.attack/t.delay):t.hp)+"%"}}function MT(i,e){let t=V.rush,n=Hx(V,i);if(n==="timeout"||n==="win"){T_(n);return}if(n==="grow"||n==="pearl"){if(yi("pickup",V.pos),n==="grow"){ja();return}kt("+"+t.last+"  \xB7  \xD7"+t.streak,.65)}let s=Gx(V,on.boost>0||on.grace>.01&&on.dodging,e.guard);s==="hurt"?(yi("hurt",V.pos),kt("Wave hit \xB7 Dash or brace!",1.1)):s==="ride"&&(yi("counter",V.pos),kt("Wave rider  +"+t.last,1))}function wT(){let i=V.rush;Sf(...qx(V,Oo()),on.cool>0?on.cool.toFixed(1)+"s":"Dash"),wn("rushScore",i.score.toLocaleString()),wn("chain",i.streak?"\xD7"+i.streak:"Score"),ut("rushStats").style.setProperty("--chain",i.chain*20+"%"),ut("count").classList.toggle("lastCall",i.clock<15),wn("kb","WASD  Move    Space  Dash    Shift  Sprint    F  Bite    B  Brace    H  Help")}function TT(i,e){if(V.time+=i,V.ward=ri(0,V.ward-i),ir=ri(0,ir-i),nr=ri(0,nr-i),V.route&&(V.remaining=ri(0,V.remaining-i),V.tide=1-V.remaining/Ro(V),!V.remaining)){Pn("lost","The tide arrived","<p>Pip is safe at the village. Choose a ridge and try again. All your traits are intact.</p>"+it("retry","Try again","",!0)+it("rest","Return to shore"));return}let t=V.rush,n=mf(),s=e.x,r=e.y;n&&!t&&(Wt.ArrowUp||Wt.follow)&&!Wt.KeyW&&(Ho(),s=0,r=Gt(V.pos,n[0])<1.5?0:1);let o=qi(1,Br(s,r)),a=Sn(...V.pos)<V.tide*3-.31;t&&!t.started&&(o>.08||e.dash||e.tap||e.bite)&&(t.started=!0,kt(t.king?"Keep a streak going. You have 3.75s between pickups.":"Keep a streak going. You have 5s between pickups.",2.7));let c=o>.05&&e.speed&&V.breath>1&&!e.guard,l=o>.05?tr+Fl(s,-r):V.heading;(e.dash||t&&e.tap)&&Wx(on,V,l)&&(yi("dash",V.pos),nr=0,on.dodging=!0,V.rank.wings&&zr.burst("counter",V.pos));let u=on.boost>0,h=Xx(on,V,i,Za);if(on.grace<=0&&(on.dodging=!1),V.breath=Er(V.breath+i*(c?-13+V.rank.legs+(V.rank.star>1?3:0):e.guard?-4:14),0,100),o>.05&&!u){let b=(4.1+V.rank.legs*.54)*(a?.64+.2*V.rank.fins:1)*(c?1.62+V.rank.wings*.09:e.guard?.4:1)*o;V.heading=y_(V.heading,l,1-Math.exp(-13*i)),V.pos=Za(V.pos,i*b*gs(l),i*b*Uo(l)),fm-=i,fm<0&&(fm=c?.21:.37,(a||c)&&zr.burst("splash",V.pos),Ur([a?149:70],.006,.13))}if(a&&(V.hp=qi(100,V.hp+i*(1.5+V.rank.fins))),t)MT(i,e);else{if(V.route){let b=Vx(V,on.boost>0||e.guard&&V.breath>1||ir>0);b==="warning"&&kt(Oo()?"Wave! Brace or tap Run.":"Wave! Brace or dash.",.55),b==="ride"&&(yi("counter",V.pos),kt("Wave rider \xB7 Breath restored!",1.1)),b==="delay"&&(yi("hurt",V.pos),kt("Swept back \xB7 \u22122 seconds",1.2))}ko=(ko+i/(1.75-V.star*.14))%1,n=mf(),e.tap&&vT(n,d_(n)),e.call&&R_()}if(Pt!=="shore"||It)return;if(ST(i,e),V.huntMedal&&!t&&V.hp){ja();return}if(!V.hp&&t){T_("down");return}if(!V.hp){Pn("lost","Return to the pond","<p>Your family pulled you out of danger. Rest at the pond, then try a counter just before the next bite.</p>"+it("rest","Rejoin Pip","",!0));return}let[f,d]=V.pos;ln.root.rotation.y=V.heading,ys(ln,V.pos,h),ln.update(i,u?V.rank.wings?"glide":"jump":nr?Ja:e.guard?"brace":a?"swim":c?"run":o?"walk":"idle",V.rank,oi);let p=gs(V.heading),v=Uo(V.heading);f_(_s,f-1.45*p+1.75*v,d-1.45*v-1.75*p,i,.92,V.rank),f_(Ki,f-p-1.55*v,d-v+1.55*p,i,.53+V.meals*.1,V.rank);for(let[b,y,S]of[[_s,ln,1.75],[Ki,ln,1.38],[Ki,_s,1.41]]){let M=b.root.position,x=y.root.position,w=Br(M.x-x.x,M.z-x.z);w<S&&ys(b,Za([x.x,x.z],S*(M.x-x.x)/(w||1),S*(M.z-x.z)/(w||1)))}t||Ai.update(oi,V),t?.king&&Lr.aura.position.set(f,ln.root.position.y+2.8,d+1.4),Go.update(oi,V.tide,t?.king),ET(i),n=mf(),Fr.visible=!!n&&!t,jt("nav",!!n);let m=d_(n),g=m&&n[2]==="Sing";if(jt("pulse",g),n){let b=n[0],y=Gt(V.pos,b);Fr.position.set(b[0],ri(V.tide*3,Sn(...b))+2.28+gs(oi*2.9)*.15,b[1]),Fr.rotation.y=oi*1.3,g&&(ut("pulse").firstElementChild.style.left=ko*99+"%"),t||Sf(...Nx(V,n,m,Oo()),m?n[2]:"Follow");let S=Fl(b[0]-f,-(b[1]-d))+tr;ut("bearing").style.transform="rotate("+(S-Ol/2)+"rad)",wn("meters",Math.round(y)+" m")}else Sf("Story complete","Explore freely. Open Map for optional adventures.",Rr(V).length+" / 4","Map");jt("lantern",V.star===3),jt("area",V.star!==3),ut("lantern").disabled=V.ward>0,wn("lantern",V.ward>0?"Lantern \xB7 "+Math.ceil(V.ward)+"s":Oo()?"Lantern call":"R \xB7 Lantern call"),wn("area",t?t.king?"King Tide":"Wild Rush":f>34?"Dawn Spires":f<-34?"Moonwood":d<-25?"Starfall":d>29?"The village":"Silt Basin"),ut("health").firstElementChild.style.width=V.hp+"%",ut("breath").firstElementChild.style.width=V.breath+"%",wn("gen","Gen "+V.gen+"  \xB7  "+V.kills+" kills"),ut("vignette").style.opacity=String(on.flash>0?on.flash*3:V.hp<28?.19+.08*gs(V.time*4):0);let _=on.cool;wn("dashText",_>0?"Dash "+_.toFixed(1)+"s":Oo()?t?"Dash ready":"Run \xB7 Dash":"Space \xB7 Dash"),ut("dashbar").style.setProperty("--power",100*(1-Er(_/(2.6-.42*V.rank.fins)))+"%"),t?wT():wn("kb","WASD  Move    Drag  Look    Shift  Sprint    "+(n?m?"E  "+n[2]:"\u2191  Follow":"Free roam")+"    F  Bite    M  Map    H  Help"),!t&&(g_-=i)<=0&&zn()}function ET(i){let e=on.boost>0?58:49;if(Ft.fov+=(e-Ft.fov)*(1-Math.exp(-11*i)),Ft.updateProjectionMatrix(),V.rush){let r=ln.root.position,o=Ft.aspect<.9?15.5:11.8,a=ri(Sn(...V.pos),V.tide*3-.37)+.42;Ft.position.set(r.x+gs(tr)*o*.6,a+o*.82,r.z+Uo(tr)*o*.6),Ft.lookAt(r.x,a,r.z);return}let t=ln.root.position.clone();t.y=ri(Sn(...V.pos),V.tide*3-.37)+.96;let n=new pT(gs(tr)*Uo(Bo),gs(Bo),Uo(tr)*Uo(Bo)),s=xf*(Ft.aspect<1?1.18:1);for(let r=1.1;r<s;r+=.32){let o=t.clone().addScaledVector(n,r),[a,c]=Za([o.x,o.z],0,0,1/0);if(Sn(o.x,o.z)>o.y-.25||Br(o.x-a,o.z-c)>.015){s=ri(1.65,r-.35);break}}Ft.position.copy(t).addScaledVector(n,s),Ft.position.y=ri(Ft.position.y,Sn(Ft.position.x,Ft.position.z)+.55,V.tide*3+.55),Ft.lookAt(t)}function Sf(i,e,t,n){wn("chapter",i),wn("hint",e),wn("count",t),wn("primary",n)}function AT(i){let e=Ft.aspect<.8,t=oi*.19;ys(ln,[0,17]),ln.root.rotation.set(0,-.93+.085*gs(t),0),ln.update(i,"idle",{star:1,legs:1},oi);let s=ln.root.position.clone();s.y+=.54;let r=e?(innerHeight<650?3.68:2.95)/ri(.38,Ft.aspect):ri(2.82,5.65/Ft.aspect);Ft.position.set(.21+.32*gs(t),s.y+.79,17+r),Ft.lookAt(s.x-(e?0:r*Ft.aspect*.189),s.y+(e?.04:0),17),Ai.update(oi,{...V,eaten:[0,1,2,3,4]}),Go.update(oi,0),Fr.visible=!1,_s.root.visible=Ki.root.visible=!1,gf.forEach(o=>o.root.visible=!1)}function RT(i,e){let t=kr.step(i,e);if(Sf(t.title,t.hint,t.progress,t.action),jt("primary",!t.returning),wn("kb",t.returning?"Returning to shore\u2026":"WASD  Steer       Space  "+t.action+"       P  Pause"),t.done){let n=Pt;if(Ur([392,523,659,784]),n==="cell")V=Ar(),V.rank.fins=t.gifts>0?1:0,xs(),kt("Welcome to shore! Feed Pip or try an adventure in Map.");else if(n==="orbit")V.charted=!0,xs(),Mm();else{let s=Rx(V,n,t.seeds||0);xs(),It||E_(n,s)}}}function C_(i){let e=qi(.075,(i-l_)*.001)||.016;if(l_=i,!It||Pt==="title"){oi+=e,(x_-=e)<=0&&wn("notice","");let t={x:Er(Fo[0]+!!Wt.KeyD-!!Wt.KeyA+!!Wt.ArrowRight-!!Wt.ArrowLeft,-1,1),y:Er(Fo[1]+!!Wt.KeyW-!!Wt.KeyS+!!Wt.ArrowUp-!!Wt.ArrowDown,-1,1),tap:!!ms.act,held:!!Wt.act,dash:!!ms.dash||!V.rush&&!!ms.runTouch,bite:!!ms.bite,guard:!!Wt.guard,speed:!!Wt.speed,call:!!ms.KeyR,rank:V.rank};ms={},Fr.visible=Pt==="shore",Pt==="title"?AT(e):Pt==="shore"?TT(e,t):RT(e,t),Pt==="shore"||Pt==="title"?(__(e,oi,V.rush?"title":Pt,V,Ft,_s,Ki),Pt==="shore"&&(_m.update(V,oi),zr.update(e,V,on.boost>0)),Ka.render(si,Ft)):er&&Ka.render(er,Ft)}else if(It==="evolve"){if(Nr!==!1)try{Nr||(Nr=c_()),Nr.render(ut("creature"),e,V.rank,zo,Do)}catch(t){console.warn("Evolution preview unavailable",t),Nr=!1}Nr===!1&&(jt("creature",!1),jt("compare",!1))}else(It==="win"||It==="result")&&dm>0&&(dm-=e,zr.update(e,V,!1),Ka.render(si,Ft));wf(),requestAnimationFrame(C_)}function CT(){let i={KeyE:"act",Enter:"act",Space:"act",KeyF:"bite",ShiftLeft:"speed",ShiftRight:"speed",KeyB:"guard"},e=r=>r==="Space"&&Pt==="shore"?"dash":i[r]||r,t=r=>{Wt[r]||(ms[r]=!0),Wt[r]=!0};window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat)return;let o=r.code;if(!(r.target.closest?.("button[data-go]")&&["Space","Enter"].includes(o))){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(o)&&!It&&Pt!=="title"&&r.preventDefault(),o==="F2"){r.preventDefault(),It?It==="settings"&&Dr():vf();return}if(o==="Escape"||o==="KeyP"){It?["evolve","lost","win","result"].includes(It)||Dr():Ul();return}if(It==="evolve"&&r.target.id!=="compare"){if(/^Digit[1-4]$/.test(o)){let a=mm('.traits [data-go^="pick-"]')[Number(o.slice(-1))-1];a&&qa(a.dataset.go)}o==="Enter"&&(r.preventDefault(),qa("inherit"));return}if(!It){if(Pt==="title"){o==="Digit1"&&qa("cell"),o==="Digit2"&&qa("shore"),o==="Enter"&&za(Yi)&&r.target.tagName!=="BUTTON"&&qa("continue");return}o==="KeyM"?bm():o==="KeyH"?S_():o==="KeyQ"&&Pt==="shore"&&!V.rush?Ho():t(e(o))}}}),onkeyup=r=>{Wt[e(r.code)]=!1,r.code==="Space"&&(Wt.dash=Wt.act=!1)},onblur=()=>{vm(),Ul(),wf()},document.addEventListener("visibilitychange",()=>{document.hidden&&(zn(),Ul())}),window.addEventListener("pagehide",()=>{zn(),Mf?.stop()}),document.addEventListener("fullscreenchange",()=>{bf(),It==="settings"&&vf()}),document.addEventListener("contextmenu",r=>r.preventDefault()),document.addEventListener("click",r=>{let o=r.target.closest("button[data-go]");o&&(!It||o.closest("#sheet"))&&(o.blur(),qa(o.dataset.go))}),document.addEventListener("pointerdown",r=>{if(v_(),It||Pt==="title")return;let o=r.target.closest("button");if(o){o.dataset.bind&&(o.setPointerCapture(r.pointerId),o.id==="primary"&&Pt==="shore"&&o.textContent==="Follow"&&(Wt.follow=!0),o.dataset.bind==="speed"&&(ms.runTouch=!0),t(o.dataset.bind));return}if(r.target.closest("#stick")){Ya=r.pointerId,ut("stick").setPointerCapture(Ya),n(r);return}if(r.button===2){t("guard");return}Wi={x:r.clientX,y:r.clientY,id:r.pointerId,d:0}});function n(r){let o=ut("stick").getBoundingClientRect(),a=(r.clientX-o.left)/o.width*2-1,c=(r.clientY-o.top)/o.height*2-1,l=ri(.59,Br(a,c));Fo=[a/l,-c/l],ut("stick").firstElementChild.style.transform="translate("+Fo[0]*36+"px,"+-Fo[1]*36+"px)"}document.addEventListener("pointermove",r=>{if(Ya===r.pointerId){n(r);return}if(Wi?.id!==r.pointerId)return;let o=r.clientX-Wi.x,a=r.clientY-Wi.y;Wi.x=r.clientX,Wi.y=r.clientY,Wi.d+=Math.abs(o)+Math.abs(a),Pt==="shore"&&!V.rush&&(tr-=o*.006*xn.sensitivity,Bo=Er(Bo+a*.004*(xn.reverse?-1:1),-.08,1.03))});function s(r){let o=r.target.closest("button");o?.dataset.bind&&(Wt[o.dataset.bind]=!1),o?.id==="primary"&&(Wt.follow=!1),r.button===2&&(Wt.guard=!1),Ya===r.pointerId&&(Ya=null,Fo=[0,0],ut("stick").firstElementChild.style.transform=""),Wi?.id===r.pointerId&&(Wi.d<8&&r.type==="pointerup"&&(ms[Pt==="shore"?"bite":"act"]=!0),Wi=null)}document.addEventListener("pointerup",s),document.addEventListener("pointercancel",s),window.addEventListener("wheel",r=>{It||(xf=Er(xf+r.deltaY*.004,3.3,8))}),window.addEventListener("resize",bf)}async function IT(){Ka=new Da({canvas:ut("sea"),antialias:!0,powerPreference:"high-performance"}),Ft=new un(49,1,.05,430),bf(),si=new fr,si.background=new Oe(12051434),si.fog=new bc(12706014,.016),A_(si),Go=mx(si),Ai=Sx(si,Sn),_m=Jx(si,Sn),zr=e_(si,Sn),await dx(),ln=Ws(),_s=Ws(),Ki=Ws(),gf=Ks.map(()=>Ws("hunter")),hm=Array.from({length:3},()=>Ws("shell")),__=Ux(hm,Go,ys,Gt);for(let i of[ln,Ki,_s,...gf,...hm])si.add(i.root),yT(i,1.04);Fr=new gt(new so(.3),new Bt({color:16767849})),si.add(Fr),CT(),Bl("title"),jt("beginnings",!0),jt("loading",!1),requestAnimationFrame(C_)}IT().catch(i=>{console.error(i),wn("loading","Could not load Tidekin. Use a browser with WebGL 2 and reload this page.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
